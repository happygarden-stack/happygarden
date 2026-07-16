import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import "yet-another-react-lightbox/plugins/thumbnails.css";

import bgImage from '../assets/gal_bg.webp'; 

const imageModules = import.meta.glob('../assets/gallery/*.webp', { eager: true });
const galleryImages = Object.values(imageModules).map((module) => module.default || module);

const Galerie = () => {
  const { t } = useTranslation();
  const [index, setIndex] = useState(-1);
  const slides = galleryImages.map((src) => ({ src }));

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
      
      <div className="relative z-10 pt-40 pb-24 px-6 max-w-7xl mx-auto flex flex-col items-center">
        
        <div className="max-w-3xl text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-serif text-white mb-8 tracking-wider drop-shadow-lg">
            {t('gallery_title')}
          </h1>
          <p className="text-lg md:text-xl font-light text-gray-400 leading-relaxed">
            {t('gallery_desc')}
          </p>
          <div className="w-24 h-0.5 bg-gold mx-auto mt-10 opacity-50"></div>
        </div>

        <div className="w-full columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {galleryImages.map((img, i) => (
            <div 
              key={i} 
              onClick={() => setIndex(i)}
              className="relative overflow-hidden break-inside-avoid rounded-sm shadow-2xl bg-black group cursor-pointer border border-gold/10"
            >
              <img 
                src={img} 
                alt={`Happy Garden Gallery ${i + 1}`} 
                className="w-full h-auto object-cover opacity-60 brightness-75 grayscale-[30%] transition-all duration-700 ease-in-out group-hover:opacity-100 group-hover:brightness-110 group-hover:grayscale-0 group-hover:scale-105"
              />
              <div className="absolute inset-4 border border-gold/0 transition-all duration-700 ease-in-out group-hover:border-gold/40 z-10 pointer-events-none"></div>
            </div>
          ))}
        </div>
      </div>

      <Lightbox
        slides={slides}
        index={index}
        open={index >= 0}
        close={() => setIndex(-1)}
        plugins={[Thumbnails]}
        thumbnails={{
          position: "bottom",
          width: 120,
          height: 80,
          gap: 10,
          borderColor: "#D4AF37"
        }}
        styles={{
          container: { backgroundColor: "rgba(0, 0, 0, 0.95)" },
          thumbnailsContainer: { backgroundColor: "#111" },
        }}
      />
    </div>
  );
};

export default Galerie;