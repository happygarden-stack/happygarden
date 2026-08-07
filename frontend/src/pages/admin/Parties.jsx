import { useEffect, useState } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiBell } from 'react-icons/fi';
import { apiClient } from '../../utils/api';
import { slugify } from '../../utils/slug';

export default function Parties() {
    const [parties, setParties] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [editing, setEditing] = useState(null);
    const [bannerPreview, setBannerPreview] = useState('');
    const [uploadingBanner, setUploadingBanner] = useState(false);
    const [form, setForm] = useState({
        eventName: '', location: '', date: '', time: '', price: '', dress_code: '', special_offers: '', vip_table: '', media_url: '', media_type: '', published: true
    });
    const token = localStorage.getItem('token');

    const load = async () => {
        setLoading(true);
        setError('');
        try {
            const data = await apiClient.getParties();
            setParties(Array.isArray(data) ? data : (data.parties || []));
        } catch (err) {
            setError(err.message || 'Failed to load parties');
        } finally {
            setLoading(false);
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

    const handleBannerFile = async (e) => {
        const file = e.target.files?.[0];
        if (!file || !token) return;

        setError('');
        setUploadingBanner(true);
        setBannerPreview(URL.createObjectURL(file));
        setForm((prev) => ({ ...prev, media_type: file.type }));

        try {
            const response = await apiClient.uploadBanner(file, token);
            setForm((prev) => ({ ...prev, media_url: response.url, media_type: response.type || file.type }));
            setMessage('Media uploaded successfully.');
        } catch (err) {
            setError(err.message || 'Media upload failed');
        } finally {
            setUploadingBanner(false);
        }
    };

    const handleEdit = (party) => {
        setEditing(party);

        setForm({
            eventName: party.title_en || '',
            location: party.location || '',
            date: party.event_date || '',
            time: party.event_time || '',
            price: party.price || '',
            dress_code: party.dress_code || '',
            special_offers: party.special_offers || '',
            vip_table: party.vip_table || '',
            media_url: party.media_url || '',
            media_type: party.media_type || '',
            published: party.published ?? true
        });

        setBannerPreview(party.media_url || '');
        setMessage('');
        setError('');
    };

    const resetForm = () => {
        setEditing(null);
        setForm({ eventName: '', location: '', date: '', time: '', price: '', dress_code: '', special_offers: '', vip_table: '', media_url: '', media_type: '', published: true });
        setBannerPreview('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError('');
        setMessage('');

        if (uploadingBanner) {
            setError("Please wait until media upload finishes.");
            return;
        }

        if (!form.eventName || !form.date || !form.time) {
            setError("Event name, date and time are required.");
            return;
        }


        try {

            const partyPayload = {
                title_en: form.eventName,
                title_de: form.eventName,

                description_en: form.special_offers || '',
                description_de: form.special_offers || '',

                event_date: form.date,
                event_time: form.time,

                price: form.price,
                location: form.location,

                dress_code: form.dress_code,
                special_offers: form.special_offers,
                vip_table: form.vip_table,


                // IMPORTANT
                media_url: form.media_url || null,
                media_type: form.media_type || null,

                published: form.published
            };


            if (editing) {

                await apiClient.updateParty(
                    editing.id,
                    partyPayload,
                    token
                );

                setMessage("Party updated successfully.");

            } else {

                await apiClient.createParty(
                    partyPayload,
                    token
                );

                setMessage("Party created successfully.");
            }


            await load();
            resetForm();


        } catch (err) {

            console.error(err);
            setError(
                err.message || "Failed to save party"
            );
        }
    };
    const handleCreatePopupFromParty = async (party) => {
        const title = party.title_en || party.title_de || party.eventName;
        if (!confirm(`Create a site-wide popup announcement for "${title}"?`)) return;

        const eventDateStr = party.event_date || party.date;
        let activeUntilIso = null;
        if (eventDateStr) {
            const parsedDate = new Date(eventDateStr.includes('T') ? eventDateStr : `${eventDateStr}T23:59:59`);
            if (!isNaN(parsedDate.getTime())) {
                activeUntilIso = parsedDate.toISOString();
            }
        }

        const partySlug = party.slug || slugify(title, party.id);

        try {
            await apiClient.createPopup({
                title_en: title,
                title_de: party.title_de || title,
                description_en: party.special_offers || party.description_en || party.location || '',
                description_de: party.special_offers || party.description_de || party.location || '',
                link_url: `/parties/${partySlug}`,
                media_url: party.media_url || null,
                media_type: party.media_type || null,
                active_until: activeUntilIso,
                published: true
            }, token);

            setMessage(`Popup announcement for "${title}" created and published!`);
        } catch (err) {
            setError(err.message || 'Failed to create popup from party');
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Delete this party?')) return;
        try {
            await apiClient.deleteParty(id, token);
            setMessage('Party deleted successfully.');
            load();
        } catch (err) {
            setError(err.message || 'Delete failed');
        }
    };

    return (
        <div>
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between mb-8">
                <div>
                    <h1 className="text-3xl text-white font-bold">Manage Parties</h1>
                    <p className="text-gray-400 mt-1">Publish announcements for upcoming Happy Garden events.</p>
                </div>
                <button onClick={resetForm} className="flex items-center gap-2 bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-6 py-3 rounded-xl transition">
                    <FiPlus size={18} />
                    New Party
                </button>
            </div>

            <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
                <div>
                    <div className="rounded-3xl border border-yellow-500/20 bg-[#111] p-6 mb-6">
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="rounded-3xl border border-yellow-500/10 bg-black/60 p-5">
                                <div className="text-sm uppercase tracking-widest text-yellow-400">Upcoming Parties</div>
                                <div className="mt-4 text-4xl font-bold">{parties.length}</div>
                                <div className="text-gray-400 mt-2">Live and upcoming announcements</div>
                            </div>
                            <div className="rounded-3xl border border-yellow-500/10 bg-black/60 p-5">
                                <div className="text-sm uppercase tracking-widest text-yellow-400">Published</div>
                                <div className="mt-4 text-4xl font-bold">{parties.filter((party) => party.published).length}</div>
                                <div className="text-gray-400 mt-2">Published events</div>
                            </div>
                            <div className="rounded-3xl border border-yellow-500/10 bg-black/60 p-5">
                                <div className="text-sm uppercase tracking-widest text-yellow-400">Drafts</div>
                                <div className="mt-4 text-4xl font-bold">{parties.filter((party) => !party.published).length}</div>
                                <div className="text-gray-400 mt-2">Unpublished events</div>
                            </div>

                        </div>
                    </div>

                    <div className="rounded-3xl border border-yellow-500/20 bg-[#111] overflow-hidden">
                        <table className="w-full text-left">
                            <thead className="bg-[#181818]">
                                <tr className="text-sm text-yellow-400">
                                    <th className="p-5">Event</th>
                                    <th className="p-5">Date</th>
                                    <th className="p-5">Status</th>
                                    <th className="p-5 text-right">Actions</th>
                                </tr>
                            </thead>


                            <tbody>
                                {loading ? (
                                    <tr><td colSpan="4" className="p-5 text-gray-400">Loading...</td></tr>
                                ) : parties.length === 0 ? (
                                    <tr><td colSpan="4" className="p-5 text-gray-400">No parties available.</td></tr>
                                ) : parties.map((party) => {
                                    const partySlug = party.slug || slugify(party.title_en || party.title_de, party.id);
                                    return (
                                        <tr key={party.id} className="border-t border-yellow-500/10 hover:bg-[#1b1b1b]">
                                            <td className="p-5 text-white">
                                                <div className="font-semibold">{party.title_en || party.title_de}</div>
                                                <div className="text-xs text-yellow-400/80 mt-1 flex items-center gap-2">
                                                    <span>/parties/{partySlug}</span>
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            const fullUrl = `${window.location.origin}/parties/${partySlug}`;
                                                            navigator.clipboard.writeText(fullUrl);
                                                            setMessage(`Copied link to clipboard: ${fullUrl}`);
                                                        }}
                                                        className="text-[10px] bg-yellow-500/20 hover:bg-yellow-500/40 text-yellow-300 px-2 py-0.5 rounded transition"
                                                        title="Copy full URL"
                                                    >
                                                        Copy Link
                                                    </button>
                                                </div>
                                            </td>
                                            <td className="p-5 text-gray-300">{party.event_date || party.date}</td>
                                        <td className="p-5">
                                            <span className={`px-4 py-1 rounded-full text-sm ${party.published ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                                                {party.published ? 'Published' : 'Draft'}
                                            </span>
                                        </td>
                                        <td className="p-5 text-right">
                                            <div className="inline-flex items-center gap-2">
                                                <button onClick={() => handleCreatePopupFromParty(party)} title="Create Popup Announcement" className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-yellow-500 hover:bg-yellow-400 text-black font-semibold text-xs transition">
                                                    <FiBell size={14} /> Create Popup
                                                </button>
                                                <button onClick={() => handleEdit(party)} title="Edit Party" className="p-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white"><FiEdit2 size={16} /></button>
                                                <button onClick={() => handleDelete(party.id)} title="Delete Party" className="p-2 rounded-lg bg-red-500 hover:bg-red-600 text-white"><FiTrash2 size={16} /></button>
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
                            <h2 className="text-2xl font-bold">{editing ? 'Edit Party' : 'Create Party'}</h2>
                            <p className="text-gray-400 mt-1">Fill the form and press publish when ready.</p>
                        </div>
                        <span className="rounded-full bg-yellow-500/10 px-3 py-1 text-sm text-yellow-300">Preview</span>
                    </div>

                    {message && <div className="mb-4 rounded-2xl bg-green-500/10 border border-green-500/20 p-4 text-green-200">{message}</div>}
                    {error && <div className="mb-4 rounded-2xl bg-red-500/10 border border-red-500/20 p-4 text-red-200">{error}</div>}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm text-gray-300 mb-2">Event Name</label>
                            <input name="eventName" value={form.eventName} onChange={handleChange} className="w-full rounded-3xl border border-gray-800 bg-black/70 px-4 py-3 text-white outline-none" placeholder="Sunday Sunset Lounge" />
                        </div>
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div>
                                <label className="block text-sm text-gray-300 mb-2">Location</label>
                                <input name="location" value={form.location} onChange={handleChange} className="w-full rounded-3xl border border-gray-800 bg-black/70 px-4 py-3 text-white outline-none" placeholder="Beach Bar" />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-300 mb-2">Date</label>
                                <input
                                    type="date"
                                    name="date"
                                    value={form.date}
                                    onChange={handleChange}
                                    min={new Date().toISOString().split('T')[0]}
                                    className="w-full rounded-xl border border-gray-700 bg-gray-900 text-white px-4 py-3 cursor-pointer [&::-webkit-calendar-picker-indicator]:invert"
                                />              </div>
                        </div>
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div>
                                <label className="block text-sm text-gray-300 mb-2">Time</label>
                                <input
                                    type="time"
                                    name="time"
                                    value={form.time}
                                    onChange={handleChange}
                                    className="w-full rounded-xl border border-gray-700 bg-gray-900 text-white px-4 py-3 cursor-pointer [&::-webkit-calendar-picker-indicator]:invert"
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-300 mb-2">Price</label>
                                <input name="price" value={form.price} onChange={handleChange} className="w-full rounded-3xl border border-gray-800 bg-black/70 px-4 py-3 text-white outline-none" placeholder="€60" />
                            </div>
                        </div>
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div>
                                <label className="block text-sm text-gray-300 mb-2">Dress Code</label>
                                <input name="dress_code" value={form.dress_code} onChange={handleChange} className="w-full rounded-3xl border border-gray-800 bg-black/70 px-4 py-3 text-white outline-none" placeholder="Smart Casual" />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-300 mb-2">VIP Table</label>
                                <input name="vip_table" value={form.vip_table} onChange={handleChange} className="w-full rounded-3xl border border-gray-800 bg-black/70 px-4 py-3 text-white outline-none" placeholder="Yes/No" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm text-gray-300 mb-2">Special Offers</label>
                            <input name="special_offers" value={form.special_offers} onChange={handleChange} className="w-full rounded-3xl border border-gray-800 bg-black/70 px-4 py-3 text-white outline-none" placeholder="2-for-1 cocktails" />
                        </div>
                        <div>
                            <label className="block text-sm text-gray-300 mb-2">Event Media (image or video)</label>
                            <input type="file" accept="image/*,video/*" onChange={handleBannerFile} className="w-full text-sm text-gray-200 file:mr-4 file:rounded-full file:border-0 file:bg-yellow-500 file:px-4 file:py-2 file:text-black" />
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
                                Publish this party now
                            </label>
                        </div>
                        <div>
                            <label className="block text-sm text-gray-300 mb-2">Media URL (fallback)</label>
                            <input name="media_url" value={form.media_url} onChange={handleChange} className="w-full rounded-3xl border border-gray-800 bg-black/70 px-4 py-3 text-white outline-none" placeholder="https://..." />
                        </div>
                        {bannerPreview || form.media_url ? (

                            <div className="rounded-3xl overflow-hidden border border-yellow-500/20 bg-black/70 p-4">

                                <p className="text-sm text-yellow-400 mb-2">
                                    Media preview
                                </p>


                                {
                                    (form.media_type || '').startsWith("video") ? (

                                        <video
                                            src={bannerPreview || form.media_url}
                                            controls
                                            className="max-h-96 w-full rounded-3xl object-contain bg-black"
                                        />

                                    ) : (


                                        <img
                                            src={bannerPreview || form.media_url}
                                            alt="Media preview"
                                            className="max-h-96 w-full rounded-3xl object-contain bg-black"
                                        />

                                    )

                                }


                            </div>

                        ) : null}

                        <div className="rounded-3xl border border-yellow-500/20 bg-[#080808] p-5 mt-4">
                            <p className="text-sm uppercase tracking-widest text-yellow-400 mb-4">Live party preview</p>
                            <div className="space-y-3 text-white">
                                <div className="text-xl font-bold">{form.eventName || 'Event title will appear here'}</div>
                                <div className="text-sm text-gray-400">{form.date || 'Date not set'} · {form.time || 'Time not set'}</div>
                                {form.location && <div className="text-sm text-gray-300">Location: {form.location}</div>}
                                {form.price && <div className="text-sm text-gray-300">Price: {form.price}</div>}
                                {form.vip_table && <div className="text-sm text-yellow-300">🥂 VIP: {form.vip_table}</div>}
                                {form.special_offers && <div className="text-sm text-green-300">🎁 {form.special_offers}</div>}
                                {form.media_url && <div className="text-sm text-gray-400">Media URL loaded</div>}
                                <div className="text-xs uppercase tracking-[0.3em] text-yellow-300">{form.published ? 'Published' : 'Draft'}</div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={uploadingBanner}
                            className="
w-full rounded-3xl
bg-yellow-500
px-6 py-3
font-bold
text-black
transition
hover:bg-yellow-400
disabled:opacity-50
disabled:cursor-not-allowed
"
                        >

                            {
                                uploadingBanner
                                    ? "Uploading media..."
                                    : editing
                                        ? "Update Party"
                                        : "Create Party"
                            }

                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
