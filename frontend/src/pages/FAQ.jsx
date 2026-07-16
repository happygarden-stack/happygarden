import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import bgImage from '../assets/gal1.webp'; 

const FAQ = () => {
  const { t } = useTranslation();
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    { q: 'faq_q1', a: 'faq_a1' },
    { q: 'faq_q2', a: 'faq_a2' },
    { q: 'faq_q3', a: 'faq_a3' },
    { q: 'faq_q4', a: 'faq_a4' }
  ];

  return (
    <div className="relative w-full min-h-screen font-sans text-gray-200 animate-fade-in">
      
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
      
      <div className="relative z-10 pt-40 pb-24 px-6 max-w-4xl mx-auto flex flex-col items-center">
        
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-serif text-white mb-6 tracking-wider drop-shadow-lg">
            {t('faq_title')}
          </h1>
          <p className="text-lg font-light text-gold tracking-widest uppercase">
            {t('faq_subtitle')}
          </p>
        </div>

        <div className="w-full flex flex-col gap-4 mb-24">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="border border-gold/20 bg-black/60 backdrop-blur-md overflow-hidden transition-all duration-300"
            >
              <button 
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center p-6 text-left hover:bg-white/[0.05] transition-colors"
              >
                <span className="text-lg font-serif text-gold tracking-wide">
                  {t(faq.q)}
                </span>
                <span className="text-gold text-2xl font-light">
                  {openIndex === index ? '−' : '+'}
                </span>
              </button>
              
              <div 
                className={`transition-all duration-500 ease-in-out ${
                  openIndex === index ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="p-6 pt-0 text-gray-300 font-light leading-relaxed">
                  {t(faq.a)}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="w-full text-center mb-24">
          <h2 className="text-3xl font-serif text-white mb-2 tracking-wide">{t('reviews_title')}</h2>
          <p className="text-gold tracking-widest text-xs uppercase mb-8">{t('reviews_subtitle')}</p>
          
          <a 
            href="https://www.google.com/maps/search/?api=1&query=Saunaclub+Happy+Garden+Butzenstraße+41+Tönisvorst" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-4 mb-12 px-8 py-3 bg-black/40 border border-gold/30 rounded-full hover:bg-white/[0.05] hover:scale-105 hover:border-gold/60 transition-all duration-300 group shadow-[0_0_15px_rgba(212,175,55,0.1)]"
            title="Auf Google ansehen"
          >
            <span className="text-4xl font-serif text-white group-hover:text-gold transition-colors">4,7</span>
            <div className="flex text-gold text-2xl drop-shadow-md">
              <span>★</span><span>★</span><span>★</span><span>★</span>
              <span className="text-gold/60">★</span> 
            </div>
            <span className="text-gray-400 text-sm font-light uppercase tracking-widest pl-4 border-l border-gray-700">
              {t('reviews_overall')}
            </span>
          </a>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <div key={num} className="bg-black/50 backdrop-blur-md p-6 border border-white/5 shadow-xl text-left flex flex-col justify-between hover:border-gold/20 transition-colors duration-300">
                <div>
                  <div className="flex text-gold text-lg mb-4">
                    {['★', '★', '★', '★', '★'].map((star, i) => <span key={i}>{star}</span>)}
                  </div>
                  <p className="text-gray-300 text-sm font-light leading-relaxed italic">
                    "{t(`review_${num}_text`)}"
                  </p>
                </div>
                <div className="mt-6 border-t border-white/10 pt-3 text-xs font-semibold text-gold tracking-wider uppercase">
                  {t(`review_${num}_author`)}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full bg-black/60 backdrop-blur-md border-l-4 border-gold p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute -right-4 -top-4 text-gold/5 text-9xl">⚖</div>
          <h3 className="relative z-10 text-2xl font-serif text-white mb-4 tracking-wide">
            {t('faq_etiquette_title')}
          </h3>
          <p className="relative z-10 text-gray-300 font-light leading-relaxed">
            {t('faq_etiquette_text')}
          </p>
        </div>

      </div>
    </div>
  );
};

export default FAQ;