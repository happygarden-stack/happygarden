import { useEffect, useState } from 'react';
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { apiClient } from '../../utils/api';
import { slugify } from '../../utils/slug';

// Helper: convert a datetime-local input value <-> ISO string for the API.
const toInputValue = (isoString) => {
    if (!isoString) return '';
    const d = new Date(isoString);
    if (Number.isNaN(d.getTime())) return '';
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

const isExpired = (popup) => {
    if (!popup.active_until) return false;
    return new Date(popup.active_until).getTime() < Date.now();
};

export default function Popups() {
    const [popups, setPopups] = useState([]);
    const [parties, setParties] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [editing, setEditing] = useState(null);
    const [mediaPreview, setMediaPreview] = useState('');
    const [uploadingMedia, setUploadingMedia] = useState(false);
    const [form, setForm] = useState({
        title: '', description: '', link_url: '', active_from: '', active_until: '', media_url: '', media_type: '', published: true
    });
    const token = localStorage.getItem('token');

    const load = async () => {
        setLoading(true);
        setError('');
        try {
            const data = await apiClient.getPopups(token);
            setPopups(Array.isArray(data) ? data : (data.popups || []));

            const partiesData = await apiClient.getParties().catch(() => []);
            setParties(Array.isArray(partiesData) ? partiesData : (partiesData.parties || []));
        } catch (err) {
            setError(err.message || 'Failed to load popups');
        } finally {
            setLoading(false);
        }
    };

    const handlePartySelect = (e) => {
        const partyId = e.target.value;
        if (!partyId) return;
        const selected = parties.find((p) => String(p.id) === String(partyId));
        if (!selected) return;

        const title = selected.title_en || selected.title_de || selected.eventName || '';
        const partySlug = selected.slug || slugify(title, selected.id);

        let activeUntilIso = '';
        if (selected.event_date || selected.date) {
            const dateStr = selected.event_date || selected.date;
            const parsed = new Date(dateStr.includes('T') ? dateStr : `${dateStr}T23:59:59`);
            if (!isNaN(parsed.getTime())) {
                activeUntilIso = toInputValue(parsed.toISOString());
            }
        }

        setForm((prev) => ({
            ...prev,
            title: prev.title || title,
            description: prev.description || selected.special_offers || selected.description_en || selected.location || '',
            link_url: `/parties/${partySlug}`,
            media_url: prev.media_url || selected.media_url || '',
            media_type: prev.media_type || selected.media_type || '',
            active_until: prev.active_until || activeUntilIso
        }));

        if (selected.media_url && !mediaPreview) {
            setMediaPreview(selected.media_url);
        }
    };

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- standard fetch-on-mount pattern
        load();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleMediaFile = async (e) => {
        const file = e.target.files?.[0];
        if (!file || !token) return;

        setError('');
        setUploadingMedia(true);
        setMediaPreview(URL.createObjectURL(file));
        setForm((prev) => ({ ...prev, media_type: file.type }));

        try {
            const response = await apiClient.uploadPopupMedia(file, token);
            setForm((prev) => ({ ...prev, media_url: response.url, media_type: response.type || file.type }));
            setMessage('Media uploaded successfully.');
        } catch (err) {
            setError(err.message || 'Media upload failed');
        } finally {
            setUploadingMedia(false);
        }
    };

    const handleEdit = (popup) => {
        setEditing(popup);

        setForm({
            title: popup.title_en || '',
            description: popup.description_en || '',
            link_url: popup.link_url || '',
            active_from: toInputValue(popup.active_from),
            active_until: toInputValue(popup.active_until),
            media_url: popup.media_url || '',
            media_type: popup.media_type || '',
            published: popup.published ?? true
        });

        setMediaPreview(popup.media_url || '');
        setMessage('');
        setError('');
    };

    const resetForm = () => {
        setEditing(null);
        setForm({ title: '', description: '', link_url: '', active_from: '', active_until: '', media_url: '', media_type: '', published: true });
        setMediaPreview('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError('');
        setMessage('');

        if (uploadingMedia) {
            setError('Please wait until media upload finishes.');
            return;
        }

        if (!form.title) {
            setError('Popup title is required.');
            return;
        }

        if (form.active_from && form.active_until && new Date(form.active_from) > new Date(form.active_until)) {
            setError('"Show from" date must be before "Show until" date.');
            return;
        }

        try {
            const popupPayload = {
                title_en: form.title,
                title_de: form.title,

                description_en: form.description || '',
                description_de: form.description || '',

                link_url: form.link_url || null,

                // datetime-local has no timezone info; new Date() parses it as local time,
                // then toISOString() converts it to UTC for storage.
                active_from: form.active_from ? new Date(form.active_from).toISOString() : null,
                active_until: form.active_until ? new Date(form.active_until).toISOString() : null,

                media_url: form.media_url || null,
                media_type: form.media_type || null,

                published: form.published
            };

            if (editing) {
                await apiClient.updatePopup(editing.id, popupPayload, token);
                setMessage('Popup updated successfully.');
            } else {
                await apiClient.createPopup(popupPayload, token);
                setMessage('Popup created successfully.');
            }

            await load();
            resetForm();
        } catch (err) {
            console.error(err);
            setError(err.message || 'Failed to save popup');
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Delete this popup?')) return;
        try {
            await apiClient.deletePopup(id, token);
            setMessage('Popup deleted successfully.');
            load();
        } catch (err) {
            setError(err.message || 'Delete failed');
        }
    };

    return (
        <div>
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between mb-8">
                <div>
                    <h1 className="text-3xl text-white font-bold">Manage Popups</h1>
                    <p className="text-gray-400 mt-1">Site-wide announcement popups shown to visitors until they close them or the active window ends.</p>
                </div>
                <button onClick={resetForm} className="flex items-center gap-2 bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-6 py-3 rounded-xl transition">
                    <FiPlus size={18} />
                    New Popup
                </button>
            </div>

            <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
                <div>
                    <div className="rounded-3xl border border-yellow-500/20 bg-[#111] p-6 mb-6">
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="rounded-3xl border border-yellow-500/10 bg-black/60 p-5">
                                <div className="text-sm uppercase tracking-widest text-yellow-400">Total Popups</div>
                                <div className="mt-4 text-4xl font-bold">{popups.length}</div>
                                <div className="text-gray-400 mt-2">All created popups</div>
                            </div>
                            <div className="rounded-3xl border border-yellow-500/10 bg-black/60 p-5">
                                <div className="text-sm uppercase tracking-widest text-yellow-400">Published</div>
                                <div className="mt-4 text-4xl font-bold">{popups.filter((p) => p.published && !isExpired(p)).length}</div>
                                <div className="text-gray-400 mt-2">Currently live on site</div>
                            </div>
                            <div className="rounded-3xl border border-yellow-500/10 bg-black/60 p-5">
                                <div className="text-sm uppercase tracking-widest text-yellow-400">Expired</div>
                                <div className="mt-4 text-4xl font-bold">{popups.filter((p) => isExpired(p)).length}</div>
                                <div className="text-gray-400 mt-2">Past their "show until" date</div>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-3xl border border-yellow-500/20 bg-[#111] overflow-hidden">
                        <table className="w-full text-left">
                            <thead className="bg-[#181818]">
                                <tr className="text-sm text-yellow-400">
                                    <th className="p-5">Popup</th>
                                    <th className="p-5">Active Window</th>
                                    <th className="p-5">Status</th>
                                    <th className="p-5 text-right">Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {loading ? (
                                    <tr><td colSpan="4" className="p-5 text-gray-400">Loading...</td></tr>
                                ) : popups.length === 0 ? (
                                    <tr><td colSpan="4" className="p-5 text-gray-400">No popups available.</td></tr>
                                ) : popups.map((popup) => {
                                    const expired = isExpired(popup);
                                    const status = !popup.published ? 'Draft' : expired ? 'Expired' : 'Live';
                                    const statusClass = status === 'Live'
                                        ? 'bg-green-500/20 text-green-400'
                                        : status === 'Expired'
                                            ? 'bg-gray-500/20 text-gray-400'
                                            : 'bg-red-500/20 text-red-400';

                                    return (
                                        <tr key={popup.id} className="border-t border-yellow-500/10 hover:bg-[#1b1b1b]">
                                            <td className="p-5 text-white">{popup.title_en || popup.title_de}</td>
                                            <td className="p-5 text-gray-300 text-sm">
                                                {popup.active_from ? new Date(popup.active_from).toLocaleString() : 'Any time'}
                                                {' → '}
                                                {popup.active_until ? new Date(popup.active_until).toLocaleString() : 'No end date'}
                                            </td>
                                            <td className="p-5">
                                                <span className={`px-4 py-1 rounded-full text-sm ${statusClass}`}>{status}</span>
                                            </td>
                                            <td className="p-5 text-right">
                                                <div className="inline-flex items-center gap-3">
                                                    <button onClick={() => handleEdit(popup)} className="p-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white"><FiEdit2 size={18} /></button>
                                                    <button onClick={() => handleDelete(popup.id)} className="p-2 rounded-lg bg-red-500 hover:bg-red-600 text-white"><FiTrash2 size={18} /></button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="rounded-3xl border border-yellow-500/20 bg-[#111] p-6">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h2 className="text-2xl font-bold">{editing ? 'Edit Popup' : 'Create Popup'}</h2>
                            <p className="text-gray-400 mt-1">Set an active window so it disappears automatically once it's over.</p>
                        </div>
                        <span className="rounded-full bg-yellow-500/10 px-3 py-1 text-sm text-yellow-300">Preview</span>
                    </div>

                    {message && <div className="mb-4 rounded-2xl bg-green-500/10 border border-green-500/20 p-4 text-green-200">{message}</div>}
                    {error && <div className="mb-4 rounded-2xl bg-red-500/10 border border-red-500/20 p-4 text-red-200">{error}</div>}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {parties.length > 0 && (
                            <div className="p-4 rounded-2xl bg-yellow-500/10 border border-yellow-500/20">
                                <label className="block text-xs font-semibold uppercase tracking-widest text-yellow-400 mb-2">Import from Party (Optional)</label>
                                <select
                                    onChange={handlePartySelect}
                                    defaultValue=""
                                    className="w-full rounded-xl border border-gray-700 bg-gray-900 text-white px-4 py-2 text-sm outline-none cursor-pointer"
                                >
                                    <option value="">-- Choose a Party to auto-fill Link & Details --</option>
                                    {parties.map((party) => {
                                        const partyTitle = party.title_en || party.title_de;
                                        const partySlug = party.slug || slugify(partyTitle, party.id);
                                        return (
                                            <option key={party.id} value={party.id}>
                                                {partyTitle} (/parties/{partySlug})
                                            </option>
                                        );
                                    })}
                                </select>
                            </div>
                        )}
                        <div>
                            <label className="block text-sm text-gray-300 mb-2">Popup Title</label>
                            <input name="title" value={form.title} onChange={handleChange} className="w-full rounded-3xl border border-gray-800 bg-black/70 px-4 py-3 text-white outline-none" placeholder="Halloween Sauna Night" />
                        </div>
                        <div>
                            <label className="block text-sm text-gray-300 mb-2">Description</label>
                            <textarea name="description" value={form.description} onChange={handleChange} rows={3} className="w-full rounded-3xl border border-gray-800 bg-black/70 px-4 py-3 text-white outline-none" placeholder="Join us for a special night..." />
                        </div>
                        <div>
                            <label className="block text-sm text-gray-300 mb-2">Link URL (optional, e.g. /parties)</label>
                            <input name="link_url" value={form.link_url} onChange={handleChange} className="w-full rounded-3xl border border-gray-800 bg-black/70 px-4 py-3 text-white outline-none" placeholder="/parties" />
                        </div>
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div>
                                <label className="block text-sm text-gray-300 mb-2">Show From (optional)</label>
                                <input
                                    type="datetime-local"
                                    name="active_from"
                                    value={form.active_from}
                                    onChange={handleChange}
                                    className="w-full rounded-xl border border-gray-700 bg-gray-900 text-white px-4 py-3 cursor-pointer [&::-webkit-calendar-picker-indicator]:invert"
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-300 mb-2">Show Until (party end)</label>
                                <input
                                    type="datetime-local"
                                    name="active_until"
                                    value={form.active_until}
                                    onChange={handleChange}
                                    className="w-full rounded-xl border border-gray-700 bg-gray-900 text-white px-4 py-3 cursor-pointer [&::-webkit-calendar-picker-indicator]:invert"
                                />
                                <p className="text-xs text-gray-500 mt-2">Popup auto-hides after this date/time. Leave blank to show indefinitely.</p>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm text-gray-300 mb-2">Popup Media (image or video)</label>
                            <input type="file" accept="image/*,video/*" onChange={handleMediaFile} className="w-full text-sm text-gray-200 file:mr-4 file:rounded-full file:border-0 file:bg-yellow-500 file:px-4 file:py-2 file:text-black" />
                            <p className="text-xs text-gray-500 mt-2">Choose an image or video to upload and generate a public media URL.</p>
                        </div>
                        <div>
                            <label className="flex items-center gap-3 text-sm text-gray-300 mb-2">
                                <input
                                    type="checkbox"
                                    name="published"
                                    checked={form.published}
                                    onChange={(e) => setForm((prev) => ({ ...prev, published: e.target.checked }))}
                                    className="h-4 w-4 rounded border-gray-700 bg-black/70 text-yellow-500 focus:ring-yellow-500"
                                />
                                Publish this popup now
                            </label>
                        </div>
                        <div>
                            <label className="block text-sm text-gray-300 mb-2">Media URL (fallback)</label>
                            <input name="media_url" value={form.media_url} onChange={handleChange} className="w-full rounded-3xl border border-gray-800 bg-black/70 px-4 py-3 text-white outline-none" placeholder="https://..." />
                        </div>

                        {mediaPreview || form.media_url ? (
                            <div className="rounded-3xl overflow-hidden border border-yellow-500/20 bg-black/70 p-4">
                                <p className="text-sm text-yellow-400 mb-2">Media preview</p>
                                {(form.media_type || '').startsWith('video') ? (
                                    <video src={mediaPreview || form.media_url} controls className="max-h-96 w-full rounded-3xl object-contain bg-black" />
                                ) : (
                                    <img src={mediaPreview || form.media_url} alt="Media preview" className="max-h-96 w-full rounded-3xl object-contain bg-black" />
                                )}
                            </div>
                        ) : null}

                        <div className="rounded-3xl border border-yellow-500/20 bg-[#080808] p-5 mt-4">
                            <p className="text-sm uppercase tracking-widest text-yellow-400 mb-4">Live popup preview</p>
                            <div className="space-y-3 text-white">
                                <div className="text-xl font-bold">{form.title || 'Popup title will appear here'}</div>
                                {form.description && <div className="text-sm text-gray-300">{form.description}</div>}
                                <div className="text-sm text-gray-400">
                                    {form.active_from ? new Date(form.active_from).toLocaleString() : 'Shows immediately'}
                                    {' → '}
                                    {form.active_until ? new Date(form.active_until).toLocaleString() : 'No end date'}
                                </div>
                                <div className="text-xs uppercase tracking-[0.3em] text-yellow-300">{form.published ? 'Published' : 'Draft'}</div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={uploadingMedia}
                            className="w-full rounded-3xl bg-yellow-500 px-6 py-3 font-bold text-black transition hover:bg-yellow-400 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {uploadingMedia ? 'Uploading media...' : editing ? 'Update Popup' : 'Create Popup'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
