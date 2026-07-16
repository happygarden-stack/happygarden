import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';

import bgImage from '../assets/facilities.webp'; 
import imgSauna from '../assets/wellness1.webp'; 
import imgPool from '../assets/wellness2.webp'; 
import imgMassage from '../assets/wellness3.webp'; 
import imgRooms from '../assets/wellness4.webp'; 
import imgBar from '../assets/gastronomie1.webp'; 
import imgBuffet from '../assets/gastronomie2.webp'; 
import imgBBQ from '../assets/gastronomie3.webp'; 

const Facilities = () => {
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
      
      <div className="relative z-10 w-full flex items-center justify-center pt-36 pb-8">
        <div className="text-center px-6 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-serif text-white tracking-widest uppercase mb-6 drop-shadow-xl">{t('fac_page_title')}</h1>
          <div className="w-20 h-0.5 bg-gold mx-auto mb-6 opacity-70"></div>
          <p className="text-gray-300 font-light leading-relaxed text-base drop-shadow-md">{t('fac_intro')}</p>
        </div>
      </div>

      <div className="relative z-10 max-w-[1600px] mx-auto px-6 lg:px-12 pt-4 flex flex-col lg:flex-row gap-12 lg:gap-0">
        
        <div className="flex-1 lg:w-1/2 lg:pr-16 flex flex-col">
          <div className="text-center mb-16">
            <h2 className="text-2xl md:text-3xl font-serif text-white tracking-widest uppercase mb-4">{t('well_page_title')}</h2>
            <p className="text-gray-400 font-light text-sm max-w-lg mx-auto">{t('well_intro')}</p>
          </div>

          <div className="flex flex-col gap-20">
            {[ 
              { img: imgSauna, title: t('well_sauna_title'), desc: t('well_sauna_desc') },
              { img: imgPool, title: t('well_pool_title'), desc: t('well_pool_desc') },
              { img: imgMassage, title: t('well_massage_title'), desc: t('well_massage_desc') },
              { img: imgRooms, title: t('well_rooms_title'), desc: t('well_rooms_desc') }
            ].map((item, index) => (
              <div key={index} className="flex flex-col gap-6 items-center">
                <div 
                  className="w-full overflow-hidden border border-gold/20 shadow-[0_0_15px_rgba(212,175,55,0.1)] cursor-pointer"
                  onClick={() => setSelectedImg(item.img)}
                >
                  <img src={item.img} alt={item.title} className="w-full h-[280px] object-cover hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="text-center max-w-lg">
                  <h3 className="text-xl font-serif text-gold mb-3 uppercase tracking-widest">{item.title}</h3>
                  <p className="text-gray-300 font-light leading-relaxed text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="hidden lg:flex flex-col items-center justify-center opacity-70">
          <div className="w-[1px] h-32 bg-gradient-to-b from-transparent to-gold"></div>
          <div className="w-[1px] h-full bg-gold"></div>
          <div className="my-6 text-gold text-2xl font-light">✧</div>
          <div className="w-[1px] h-full bg-gold"></div>
          <div className="w-[1px] h-32 bg-gradient-to-t from-transparent to-gold"></div>
        </div>
        <div className="lg:hidden w-full flex items-center justify-center my-16 opacity-70">
          <div className="w-1/3 h-[1px] bg-gradient-to-r from-transparent to-gold"></div>
          <div className="mx-4 text-gold text-2xl font-light">✧</div>
          <div className="w-1/3 h-[1px] bg-gradient-to-l from-transparent to-gold"></div>
        </div>

        <div className="flex-1 lg:w-1/2 lg:pl-16 flex flex-col">
          <div className="text-center mb-16">
            <h2 className="text-2xl md:text-3xl font-serif text-white tracking-widest uppercase mb-4">{t('gastro_page_title')}</h2>
            <p className="text-gray-400 font-light text-sm max-w-lg mx-auto">{t('gastro_intro')}</p>
          </div>

          <div className="flex flex-col gap-20">
            {[ 
              { img: imgBar, title: t('gastro_bar_title'), desc: t('gastro_bar_desc') },
              { img: imgBuffet, title: t('gastro_buffet_title'), desc: t('gastro_buffet_desc') },
              { img: imgBBQ, title: t('gastro_bbq_title'), desc: t('gastro_bbq_desc') }
            ].map((item, index) => (
              <div key={index} className="flex flex-col gap-6 items-center">
                <div 
                  className="w-full overflow-hidden border border-gold/20 shadow-[0_0_15px_rgba(212,175,55,0.1)] cursor-pointer"
                  onClick={() => setSelectedImg(item.img)}
                >
                  <img src={item.img} alt={item.title} className="w-full h-[280px] object-cover hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="text-center max-w-lg">
                  <h3 className="text-xl font-serif text-gold mb-3 uppercase tracking-widest">{item.title}</h3>
                  <p className="text-gray-300 font-light leading-relaxed text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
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

export default Facilities;