import { useEffect, useState } from 'react';
import { FiX } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { apiClient } from '../utils/api';

// Site-wide popup that shows the most relevant active, published popup
// (server already filters by published + active_from/active_until window).
// Closing it (X) only dismisses it for the current page load — it will
// reappear on the next visit as long as it's still within its active window.
export default function PromoPopup() {
    const { i18n } = useTranslation();
    const [popup, setPopup] = useState(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        let cancelled = false;

        apiClient.getActivePopups()
            .then((data) => {
                if (cancelled) return;
                const list = Array.isArray(data) ? data : (data.popups || []);
                if (list.length > 0) {
                    setPopup(list[0]);
                    setVisible(true);
                }
            })
            .catch((err) => {
                // Fail silently on the public site — a broken popup fetch
                // should never block the rest of the page from rendering.
                console.error('Failed to load popup:', err);
            });

        return () => { cancelled = true; };
    }, []);

    if (!popup || !visible) return null;

    const isDe = i18n.language?.startsWith('de');
    const title = (isDe ? popup.title_de : popup.title_en) || popup.title_en || popup.title_de;
    const description = (isDe ? popup.description_de : popup.description_en) || '';
    const isVideo = (popup.media_type || '').startsWith('video');

    const close = () => setVisible(false);

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm px-4"
            onClick={close}
        >
            <div
                className="relative w-full max-w-lg rounded-3xl border border-yellow-500/30 bg-[#111] shadow-2xl shadow-black/60 overflow-hidden"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={close}
                    aria-label="Close"
                    className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 text-white hover:bg-black/80 transition"
                >
                    <FiX size={20} />
                </button>

                {popup.media_url ? (
                    isVideo ? (
                        <video src={popup.media_url} autoPlay muted loop playsInline className="max-h-80 w-full object-contain bg-black" />
                    ) : (
                        <img src={popup.media_url} alt={title} className="max-h-80 w-full object-contain bg-black" />
                    )
                ) : null}

                <div className="p-6 space-y-3">
                    <h3 className="text-2xl font-bold text-white">{title}</h3>
                    {description && <p className="text-gray-300 text-sm whitespace-pre-line">{description}</p>}

                    {popup.link_url && (
                        popup.link_url.startsWith('http') ? (
                            <a
                                href={popup.link_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block mt-2 rounded-full bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-6 py-3 transition"
                                onClick={close}
                            >
                                Learn more
                            </a>
                        ) : (
                            <Link
                                to={popup.link_url}
                                className="inline-block mt-2 rounded-full bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-6 py-3 transition"
                                onClick={close}
                            >
                                Learn more
                            </Link>
                        )
                    )}
                </div>
            </div>
        </div>
    );
}
