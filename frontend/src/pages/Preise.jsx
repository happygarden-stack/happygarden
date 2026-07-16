import { useTranslation } from 'react-i18next';
import bgImage from '../assets/preise_bg.webp'; 

const Preise = () => {
  const { t } = useTranslation();

  return (
    <div className="relative w-full min-h-screen font-sans text-gray-200 animate-fade-in pb-32">
      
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

      <div className="fixed inset-0 bg-black/85 backdrop-blur-[2px] -z-10"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050505]/50 to-[#050505] -z-10"></div>

      <section className="relative w-full h-[45vh] flex flex-col items-center justify-center pt-32">
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-6xl font-serif text-white tracking-widest mb-6 drop-shadow-xl uppercase">
            {t('preise_header_title')}
          </h1>
          <div className="w-16 h-0.5 bg-gold mx-auto mb-6 opacity-50"></div>
          <p className="text-gold font-light tracking-[0.2em] uppercase text-sm md:text-base">
            {t('preise_header_sub')}
          </p>
        </div>
      </section>

      <div className="relative z-20 max-w-6xl mx-auto px-6 -mt-8 mb-32">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          
          <div className="bg-black/40 backdrop-blur-md p-10 border-t border-gold/40 shadow-[0_10px_30px_rgba(0,0,0,0.8)] hover:-translate-y-2 transition-transform duration-500 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <h2 className="text-3xl font-serif text-gold mb-2 tracking-wide">{t('happy_hour_title')}</h2>
            <p className="text-gold font-semibold mb-6">{t('happy_hour_time')}</p>
            <div className="text-5xl font-light text-white mb-6 border-b border-white/10 pb-6">
              40 € <span className="text-sm text-gray-500 uppercase tracking-widest font-sans">/ Person</span>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed font-light">{t('happy_hour_desc')}</p>
            <p className="text-gray-400 italic font-light">{t('happy_hour_inc')}</p>
          </div>

          <div className="bg-black/40 backdrop-blur-md p-10 border-t border-gold/40 shadow-[0_10px_30px_rgba(0,0,0,0.8)] hover:-translate-y-2 transition-transform duration-500 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <h2 className="text-3xl font-serif text-gold mb-4 tracking-wide">{t('preise_title')}</h2>
            <div className="flex items-baseline gap-4 border-b border-white/10 pb-6 mb-6">
              <span className="text-5xl font-light text-white">40 €</span>
              <span className="text-gray-500">/</span>
              <span className="text-5xl font-light text-white">50 €</span>
            </div>
            <p className="text-gray-300 mb-4 font-light">{t('preise_mo_di')}</p>
            <p className="text-gray-300 mb-6 font-light">{t('preise_mi_so')}</p>
            <p className="text-gray-400 italic font-light">{t('preise_inc')}</p>
          </div>

        </div>
      </div>

      <div className="relative z-20 max-w-5xl mx-auto px-6 text-center">
        <h3 className="text-3xl font-serif text-white mb-12 tracking-wide uppercase">
          {t('included_title')}
        </h3>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {['buffet', 'drinks', 'spa', 'bbq', 'towels', 'privacy'].map((item) => (
            <div key={item} className="p-8 border border-white/5 bg-black/40 backdrop-blur-sm flex flex-col items-center justify-center gap-4 hover:border-gold/30 transition-all duration-300 shadow-xl">
              <div className="w-2 h-2 rounded-full bg-gold shadow-[0_0_8px_rgba(212,175,55,0.8)]"></div>
              <p className="text-gray-300 font-light text-sm md:text-base uppercase tracking-wider text-center">
                {t(`inc_${item}`)}
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default Preise;