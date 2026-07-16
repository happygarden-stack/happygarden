import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import bgImage from '../assets/club_bg.webp'; 

import clubImg1 from '../assets/club1.webp'; 
import clubImg2 from '../assets/club2.webp'; 
import clubImg3 from '../assets/club3.webp'; 

const Club = () => {
  const { t } = useTranslation();

  const [selectedImg, setSelectedImg] = useState(null);

  useEffect(() => {
    if (selectedImg) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [selectedImg]);

  return (
    <div className="relative w-full min-h-screen font-sans text-gray-200 animate-fade-in pb-24">
      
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
      
      <div className="relative z-10 pt-40 px-6 max-w-7xl mx-auto flex flex-col items-center">
        
        <div className="text-center mb-6">
          <h1 className="text-4xl md:text-5xl font-serif text-white tracking-widest uppercase mb-6 drop-shadow-lg">
            {t('club_page_title')}
          </h1>
          <div className="w-16 h-0.5 bg-gold mx-auto opacity-50"></div>
        </div>

        <p className="text-gray-400 font-light italic text-sm md:text-base max-w-3xl mx-auto text-center mb-16 leading-relaxed">
          {t('club_intro_subtle')}
        </p>

        <div className="w-full max-w-4xl mx-auto mb-24 relative px-4">
          <div className="w-12 h-[1px] bg-gold/40 mx-auto mb-8"></div>
          <p className="text-gray-400 font-light leading-relaxed md:leading-loose text-sm md:text-base text-center">
            {t('club_main_desc')}
          </p>
          <div className="w-12 h-[1px] bg-gold/40 mx-auto mt-8"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-10 w-full max-w-7xl mb-24">
          <div className="group bg-black/40 backdrop-blur-md p-10 border border-white/5 hover:border-gold/30 transition-all duration-500 flex flex-col h-full shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="text-gold text-4xl mb-6 font-light">≈</div>
            <h3 className="text-2xl font-serif text-white mb-6 tracking-wide uppercase">{t('club_sec1_title')}</h3>
            <p className="text-gray-400 font-light leading-loose text-sm flex-grow">{t('club_sec1_desc')}</p>
          </div>

          <div className="group bg-black/40 backdrop-blur-md p-10 border border-white/5 hover:border-gold/30 transition-all duration-500 flex flex-col h-full shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="text-gold text-4xl mb-6 font-light">🥂</div>
            <h3 className="text-2xl font-serif text-white mb-6 tracking-wide uppercase">{t('club_sec2_title')}</h3>
            <p className="text-gray-400 font-light leading-loose text-sm flex-grow">{t('club_sec2_desc')}</p>
          </div>

          <div className="group bg-black/40 backdrop-blur-md p-10 border border-white/5 hover:border-gold/30 transition-all duration-500 flex flex-col h-full shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="text-gold text-4xl mb-6 font-light">✧</div>
            <h3 className="text-2xl font-serif text-white mb-6 tracking-wide uppercase">{t('club_sec3_title')}</h3>
            <p className="text-gray-400 font-light leading-loose text-sm flex-grow">{t('club_sec3_desc')}</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 w-full max-w-7xl mb-24">
          <div 
            className="overflow-hidden border border-gold/20 shadow-[0_0_20px_rgba(0,0,0,0.8)] cursor-pointer"
            onClick={() => setSelectedImg(clubImg1)}
          >
            <img src={clubImg1} alt="Club Impression" className="w-full h-64 md:h-80 object-cover hover:scale-105 transition-transform duration-700" />
          </div>
          <div 
            className="overflow-hidden border border-gold/20 shadow-[0_0_20px_rgba(0,0,0,0.8)] cursor-pointer"
            onClick={() => setSelectedImg(clubImg2)}
          >
            <img src={clubImg2} alt="Club Impression" className="w-full h-64 md:h-80 object-cover hover:scale-105 transition-transform duration-700" />
          </div>
          <div 
            className="overflow-hidden border border-gold/20 shadow-[0_0_20px_rgba(0,0,0,0.8)] cursor-pointer"
            onClick={() => setSelectedImg(clubImg3)}
          >
            <img src={clubImg3} alt="Club Impression" className="w-full h-64 md:h-80 object-cover hover:scale-105 transition-transform duration-700" />
          </div>
        </div>

        <Link to="/facilities" className="inline-block px-12 py-4 border border-gold/50 text-gold uppercase tracking-[0.2em] text-sm font-semibold hover:bg-gold hover:text-black transition-all duration-300">
          {t('btn_discover_facilities')}
        </Link>

      </div>

      {selectedImg && createPortal(
        <div 
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 backdrop-blur-md p-4 md:p-10 animate-fade-in"
          onClick={() => setSelectedImg(null)}
        >
          <button 
            className="absolute top-6 right-8 text-gray-400 hover:text-gold text-5xl font-light transition-colors z-[10000]"
            onClick={() => setSelectedImg(null)}
          >
            ×
          </button>
          <img 
            src={selectedImg} 
            alt="Uvećana slika" 
            className="max-w-full max-h-[90vh] object-contain border border-gold/20 shadow-[0_0_50px_rgba(212,175,55,0.15)] rounded-sm"
            onClick={(e) => e.stopPropagation()}
          />
        </div>,
        document.body
      )}

    </div>
  );
};

export default Club;