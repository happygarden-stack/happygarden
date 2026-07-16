import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { apiClient } from '../utils/api';
import bgImage from '../assets/gal2.webp';

const normalizeParty = (party) => {
  if (party.title && typeof party.title === 'object') {
    return party;
  }
  return {
    ...party,
    title: {
      de: party.title_de || '',
      en: party.title_en || ''
    },
    description: {
      de: party.description_de || '',
      en: party.description_en || ''
    }
  };
};

const Parties = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language === 'en' ? 'en' : 'de';
  const [parties, setParties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    apiClient.getParties()
      .then(data => {
        if (active) {
          const list = Array.isArray(data) ? data.filter((party) => party.published !== false) : [];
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

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    partyId: '',
    guests: '1'
  });
  const [status, setStatus] = useState({ success: false, error: false, loading: false });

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

    const form = event.target;
    const data = new FormData(form);

    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(data).toString()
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
        form.reset();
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
              parties.map((party) => (
                <div 
                  key={party.id} 
                  className="bg-black/60 backdrop-blur-md p-8 border border-gold/10 hover:border-gold/30 transition-all duration-300 shadow-2xl flex flex-col justify-between group"
                >
                  <div className="relative overflow-hidden rounded-3xl bg-black/50 border border-gold/10">
                    {party.media_url && (() => {
                      const isVideo = (party.media_type && party.media_type.startsWith('video')) || (party.media_url && /\.(mp4|webm|ogg)$/i.test(party.media_url));
                      return isVideo ? (
                        <video src={party.media_url} className="h-48 w-full object-cover opacity-80" controls />
                      ) : (
                        <img
                          src={party.media_url}
                          alt={party.title[currentLang]}
                          className="h-48 w-full object-cover opacity-80"
                        />
                      );
                    })()}
                    <div className="p-8">
                      <div className="flex justify-between items-start gap-4 mb-4">
                        <span className="px-3 py-1 bg-bordeaux/40 border border-bordeaux text-gold font-semibold text-xs tracking-wider uppercase rounded-sm">
                          {party.event_date || party.date}
                        </span>
                        <span className="text-gold font-serif text-xl font-semibold">
                          {party.price}
                        </span>
                      </div>

                      <h3 className="text-2xl font-serif text-white mb-3 group-hover:text-gold transition-colors duration-300">
                        {party.title[currentLang]}
                      </h3>

                      <p className="text-gray-400 font-light text-sm leading-relaxed mb-6">
                        {party.description[currentLang]}
                      </p>

                      <div className="text-xs text-gray-400 font-light space-y-1 mb-6">
                        <p>⏱ {t('hours_title')}: <span className="text-gray-300 font-medium">{party.event_time || party.time}</span></p>
                      </div>
                    </div>

                    <button 
                      onClick={() => handleSelectParty(party.title[currentLang])}
                      className="self-start px-6 py-2.5 bg-transparent border border-gold/40 text-gold font-sans font-semibold text-xs tracking-widest uppercase hover:bg-gold hover:text-dark-bg transition-all duration-300"
                    >
                      {t('btn_details', 'DETAILS')} & {t('register_title')}
                    </button>
                  </div>
                </div>
              ))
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
                    name="partyName" 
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
