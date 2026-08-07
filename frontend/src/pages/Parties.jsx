import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Clock, MapPin } from 'lucide-react';
import { apiClient } from '../utils/api';
import { slugify } from '../utils/slug';
import bgImage from '../assets/gal2.webp';

const normalizeParty = (party) => {
  const titleDe = party.title_de || (typeof party.title === 'object' ? party.title?.de : '') || '';
  const titleEn = party.title_en || (typeof party.title === 'object' ? party.title?.en : '') || '';
  const computedSlug = party.slug || slugify(titleEn || titleDe, party.id);

  return {
    ...party,
    computedSlug,
    title: {
      de: titleDe,
      en: titleEn
    },
    description: {
      de: party.description_de || (typeof party.description === 'object' ? party.description?.de : '') || '',
      en: party.description_en || (typeof party.description === 'object' ? party.description?.en : '') || ''
    }
  };
};

const Parties = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language === 'en' ? 'en' : 'de';
  const params = useParams();
  const [parties, setParties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    partyId: '',
    guests: '1'
  });
  const [status, setStatus] = useState({ success: false, error: false, loading: false });

  useEffect(() => {
    let active = true;
    apiClient.getParties()
      .then(data => {
        if (active) {
          // Hide past events (they'd otherwise stay listed — and bookable —
          // indefinitely unless manually unpublished) and show soonest first.
          const now = new Date();
          now.setHours(0, 0, 0, 0);

          const list = Array.isArray(data)
            ? data
                .filter((party) => party.published !== false)
                .filter((party) => {
                  const dateStr = party.event_date || party.date;
                  if (!dateStr) return true;
                  const d = new Date(dateStr);
                  if (isNaN(d.getTime())) return true;
                  return d >= now;
                })
                .sort((a, b) => {
                  const dateA = new Date(a.event_date || a.date || 0);
                  const dateB = new Date(b.event_date || b.date || 0);
                  if (isNaN(dateA.getTime()) || isNaN(dateB.getTime())) return 0;
                  return dateA - dateB;
                })
            : [];
          setParties(list.map(normalizeParty));
          setLoading(false);
        }
      })
      .catch(err => {
        console.error('Failed to fetch parties:', err);
        if (active) {
          setParties([]);
          setLoading(false);
        }
      });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (params.slug && parties.length > 0) {
      const targetSlug = params.slug.toLowerCase();
      const match = parties.find(
        (p) =>
          p.computedSlug === targetSlug ||
          slugify(p.title?.en, p.id) === targetSlug ||
          slugify(p.title?.de, p.id) === targetSlug ||
          String(p.id) === targetSlug
      );

      if (match) {
        const partyTitleText = match.title[currentLang] || match.title.en || match.title.de;
        // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing form selection to the URL slug is the intended effect
        setFormData((prev) => ({ ...prev, partyId: partyTitleText }));

        setTimeout(() => {
          document.getElementById(`party-${match.computedSlug}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 150);
      }
    }
  }, [params.slug, parties, currentLang]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectParty = (partyTitle) => {
    setFormData((prev) => ({ ...prev, partyId: partyTitle }));
    // Skrolaj do forme
    document.getElementById('registration-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setStatus({ success: false, error: false, loading: true });

    apiClient.reserve({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      party_title: formData.partyId, // partyId holds the title text in this component
      guests: formData.guests
    })
      .then(() => {
        setStatus({ success: true, error: false, loading: false });
        setFormData({
          name: '',
          email: '',
          phone: '',
          partyId: '',
          guests: '1'
        });
        event.target.reset();
      })
      .catch((error) => {
        console.error('Registration error:', error);
        setStatus({ success: false, error: true, loading: false });
      });
  };

  return (
    <div className="relative w-full min-h-screen font-sans text-gray-200 animate-fade-in pb-20">

      {/* Background Image */}
      <div
        className="fixed inset-0 w-full h-full -z-20"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          backgroundRepeat: 'no-repeat'
        }}
      ></div>

      {/* Overlays */}
      <div className="fixed inset-0 bg-black/85 backdrop-blur-[2px] -z-10"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050505]/50 to-[#050505] -z-10"></div>

      <div className="relative z-10 pt-40 pb-16 px-6 max-w-7xl mx-auto text-center">
        <h1 className="text-5xl md:text-6xl font-serif text-white mb-6 tracking-wider drop-shadow-lg">
          {t('parties_title')}
        </h1>
        <p className="text-lg font-light text-gold tracking-widest uppercase mb-12">
          {t('parties_subtitle')}
        </p>

        {/* Content Layout */}
        <div className="grid lg:grid-cols-12 gap-12 mt-8 text-left">

          {/* Parties List (Left Column) */}
          <div className="lg:col-span-7 space-y-8">
            {loading ? (
              <div className="bg-black/60 backdrop-blur-md p-8 border border-gold/20 text-center text-gray-400">
                Loading events...
              </div>
            ) : parties.length === 0 ? (
              <div className="bg-black/60 backdrop-blur-md p-8 border border-gold/20 text-center text-gray-400">
                {t('parties_no_events')}
              </div>
            ) : (
              parties.map((party) => {
                const isSelected = params.slug && (
                  params.slug.toLowerCase() === party.computedSlug ||
                  params.slug.toLowerCase() === String(party.id)
                );

                return (
                  <div
                    key={party.id}
                    id={`party-${party.computedSlug}`}
                    className={`relative overflow-hidden rounded-3xl border transition-all duration-500 group flex flex-col justify-between ${
                      isSelected
                        ? 'border-gold shadow-[0_0_45px_rgba(212,175,55,0.35)] ring-2 ring-gold/50 bg-neutral-900'
                        : 'border-gold/15 bg-gradient-to-b from-neutral-900/80 to-black/95 hover:border-gold/45 hover:shadow-[0_0_35px_rgba(212,175,55,0.15)]'
                    }`}
                  >
                  {/* Media Wrapper */}
                  <div className="relative w-full aspect-[16/10] overflow-hidden border-b border-gold/15 bg-neutral-950">
                    {party.media_url ? (() => {
                      const isVideo = (party.media_type && party.media_type.startsWith('video')) || (party.media_url && /\.(mp4|webm|ogg)$/i.test(party.media_url));
                      return isVideo ? (
                        <video src={party.media_url} className="w-full h-full object-contain opacity-75 group-hover:scale-105 group-hover:opacity-90 transition-all duration-700 ease-out" controls />
                      ) : (
                        <img
                          src={party.media_url}
                          alt={party.title[currentLang]}
                          className="w-full h-full object-contain opacity-75 group-hover:scale-105 group-hover:opacity-90 transition-all duration-700 ease-out"
                        />
                      );
                    })() : (
                      <div className="w-full h-full bg-neutral-950 flex items-center justify-center text-gray-600">No media</div>
                    )}

                    {/* Linear gradient fade overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent pointer-events-none" />

                    {/* Floating Date Badge */}
                    <div className="absolute top-5 left-5">
                      <span className="px-4 py-1.5 bg-black/85 backdrop-blur-md border border-gold/30 text-gold font-bold text-xs tracking-widest uppercase rounded-full shadow-[0_4px_10px_rgba(0,0,0,0.5)]">
                        {party.event_date || party.date}
                      </span>
                    </div>

                    {/* Floating Price Badge */}
                    <div className="absolute top-5 right-5">
                      <span className="px-4 py-1.5 bg-gold text-black font-extrabold text-sm tracking-wider rounded-full shadow-[0_4px_10px_rgba(0,0,0,0.5)]">
                        {party.price}
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-8 flex flex-col flex-grow justify-between">
                    <div>
                      <h3 className="text-3xl font-serif text-white mb-4 group-hover:text-gold transition-colors duration-300 tracking-wide leading-tight">
                        {party.title[currentLang]}
                      </h3>

                      <p className="text-gray-400 font-light text-sm leading-relaxed mb-6">
                        {party.description[currentLang]}
                      </p>
                    </div>

                    <div>
                      {/* Event Details Row */}
                      <div className="flex flex-wrap gap-4 border-t border-gold/15 pt-6 mb-4 text-xs text-gray-400 font-light">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-gold/80" />
                          <span>{t('hours_title')}: <span className="text-gray-300 font-medium">{party.event_time || party.time}</span></span>
                        </div>
                        {party.location && (
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-gold/80" />
                            <span className="text-gray-300 font-medium">{party.location}</span>
                          </div>
                        )}
                      </div>

                      {/* VIP Table & Special Offers */}
                      {party.vip_table && (
                        <div className="mb-3">
                          <span className="inline-block px-3 py-1 bg-gold/10 border border-gold/30 text-gold text-xs font-semibold rounded-full tracking-wider">
                            🥂 VIP: {party.vip_table}
                          </span>
                        </div>
                      )}
                      {party.special_offers && (
                        <div className="mb-3">
                          <span className="inline-block px-3 py-1 bg-green-900/20 border border-green-500/30 text-green-300 text-xs font-semibold rounded-full tracking-wider">
                            🎁 {party.special_offers}
                          </span>
                        </div>
                      )}

                      <button
                        onClick={() => handleSelectParty(party.title[currentLang])}
                        className="w-full py-4 bg-transparent border border-gold/40 text-gold font-sans font-bold text-xs tracking-widest uppercase rounded-full hover:bg-gold hover:text-black hover:border-gold transition-all duration-300 shadow-[0_0_15px_rgba(212,175,55,0.05)] hover:shadow-[0_0_25px_rgba(212,175,55,0.2)]"
                      >
                        {t('btn_details', 'DETAILS')} &amp; {t('register_title')}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
            )}
          </div>

          {/* Registration Form (Right Column) */}
          <div id="registration-form" className="lg:col-span-5">
            <div className="bg-black/60 backdrop-blur-md p-8 border border-gold/20 shadow-2xl sticky top-28">
              <h3 className="text-2xl font-serif text-gold mb-2">
                {t('register_title')}
              </h3>
              <p className="text-gray-400 font-light text-xs leading-relaxed mb-6 border-b border-gold/20 pb-4">
                {t('register_subtitle')}
              </p>

              {status.success && (
                <div className="bg-green-900/30 border border-green-500 text-green-200 p-4 mb-6 text-sm font-light">
                  {t('register_success')}
                </div>
              )}

              {status.error && (
                <div className="bg-red-900/30 border border-red-500 text-red-200 p-4 mb-6 text-sm font-light">
                  {t('register_error')}
                </div>
              )}

              <form name="party-registration" onSubmit={handleSubmit} className="space-y-5">
                <input type="hidden" name="form-name" value="party-registration" />

                <div>
                  <label className="block text-gold text-xs tracking-widest uppercase mb-1.5">{t('register_name')} *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-black/50 border border-gray-700 focus:border-gold outline-none text-white px-4 py-3 text-sm transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-gold text-xs tracking-widest uppercase mb-1.5">{t('register_email')} *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-black/50 border border-gray-700 focus:border-gold outline-none text-white px-4 py-3 text-sm transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-gold text-xs tracking-widest uppercase mb-1.5">{t('register_phone')}</label>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-black/50 border border-gray-700 focus:border-gold outline-none text-white px-4 py-3 text-sm transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-gold text-xs tracking-widest uppercase mb-1.5">{t('register_party_select')} *</label>
                  <select
                    name="partyId"
                    required
                    value={formData.partyId}
                    onChange={handleChange}
                    className="w-full bg-black/90 border border-gray-700 focus:border-gold outline-none text-white px-4 py-3 text-sm transition-colors"
                  >
                    <option value="" disabled>{t('register_select_default')}</option>
                    {parties.map((party) => (
                      <option key={party.id} value={party.title[currentLang]}>
                        {party.event_date || party.date} - {party.title[currentLang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-gold text-xs tracking-widest uppercase mb-1.5">{t('register_guests')} *</label>
                  <input
                    type="number"
                    name="guests"
                    required
                    min="1"
                    max="10"
                    value={formData.guests}
                    onChange={handleChange}
                    className="w-full bg-black/50 border border-gray-700 focus:border-gold outline-none text-white px-4 py-3 text-sm transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status.loading}
                  className={`w-full py-4 bg-gold text-dark-bg font-sans font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-black transition-all duration-300 shadow-[0_0_15px_rgba(212,175,55,0.2)] ${status.loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {status.loading ? '...' : t('register_send')}
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Parties;
