import { useTranslation } from 'react-i18next';
import bgImage from '../assets/gal4.webp'; 

const Kontakt = () => {
  const { t } = useTranslation();

  const handleSubmit = (event) => {
    event.preventDefault();
    const myForm = event.target;
    const formData = new FormData(myForm);

    fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(formData).toString(),
    })
      .then(() => {
        // Ovdje možeš dodati i neki bolji UI alert, za sada je obični
        alert("Poruka je uspješno poslana!");
        myForm.reset();
      })
      .catch((error) => {
        console.error("Greška prilikom slanja forme:", error);
        alert("Došlo je do greške. Molimo pokušajte ponovo.");
      });
  };

  return (
    <div className="relative w-full min-h-screen font-sans text-gray-200 animate-fade-in pb-20">
      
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
      
      <div className="relative z-10 pt-40 pb-16 px-6 max-w-7xl mx-auto text-center">
        <h1 className="text-5xl md:text-6xl font-serif text-white mb-6 tracking-wider drop-shadow-lg">
          {t('contact_title')}
        </h1>
        <p className="text-lg font-light text-gold tracking-widest uppercase mb-12">
          {t('contact_subtitle')}
        </p>

        <div className="flex justify-center items-center gap-6">
          <a href="https://www.tiktok.com/@saunaclubhappy.garden" target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-full bg-black/40 backdrop-blur-sm border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-[#050505] transition-all duration-300 hover:scale-110 hover:shadow-[0_0_20px_rgba(212,175,55,0.5)]">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 448 512">
              <path d="M448 209.9a210.1 210.1 0 0 1 -122.8 -39.3V349.4A162.6 162.6 0 1 1 185 188.3V278.2a74.6 74.6 0 1 0 52.2 71.2V0l88 0a121.2 121.2 0 0 0 1.9 22.2h0A122.2 122.2 0 0 0 381 102.4a121.4 121.4 0 0 0 67 20.1z"/>
            </svg>
          </a>
          <a href="https://www.instagram.com/happygarden787/" target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-full bg-black/40 backdrop-blur-sm border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-[#050505] transition-all duration-300 hover:scale-110 hover:shadow-[0_0_20px_rgba(212,175,55,0.5)]">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
            </svg>
          </a>
          <a href="https://www.facebook.com/groups/1599914327001666/" target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-full bg-black/40 backdrop-blur-sm border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-[#050505] transition-all duration-300 hover:scale-110 hover:shadow-[0_0_20px_rgba(212,175,55,0.5)]">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
            </svg>
          </a>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 mb-24">
        
        <div className="space-y-12">
          <div className="bg-black/60 backdrop-blur-md p-10 border border-gold/20 shadow-2xl">
            <h3 className="text-2xl font-serif text-gold mb-6">{t('address_title')}</h3>
            <p className="text-gray-300 font-light text-lg mb-6">{t('address_text')}</p>
            
            <h3 className="text-2xl font-serif text-gold mb-6">Kontakt</h3>
            <p className="text-gray-300 font-light text-lg mb-2">{t('phone')} +49 176 15368889</p>
            <p className="text-gray-300 font-light text-lg">{t('email')} happygarden754@gmail.com</p>
          </div>

          <div className="bg-black/60 backdrop-blur-md p-10 border border-gold/20 shadow-2xl">
            <h3 className="text-2xl font-serif text-gold mb-6">{t('hours_title')}</h3>
            <ul className="text-gray-300 text-base space-y-4 font-light tracking-wide">
              <li className="flex justify-between items-center"><span className="text-gray-400">{t('day_mo')}</span> <span>13:00 - 03:00</span></li>
              <li className="flex justify-between items-center"><span className="text-gray-400">{t('day_tu')}</span> <span>13:00 - 03:00</span></li>
              <li className="flex justify-between items-center"><span className="text-gray-400">{t('day_we')}</span> <span>13:00 - 03:00</span></li>
              <li className="flex justify-between items-center"><span className="text-gray-400">{t('day_th')}</span> <span>13:00 - 03:00</span></li>
              <li className="flex justify-between items-center"><span className="text-gold">{t('day_fr')}</span> <span className="text-white font-semibold">13:00 - 05:00</span></li>
              <li className="flex justify-between items-center"><span className="text-gold">{t('day_sa')}</span> <span className="text-white font-semibold">13:00 - 05:00</span></li>
              <li className="flex justify-between items-center"><span className="text-gray-400">{t('day_su')}</span> <span>13:00 - 03:00</span></li>
            </ul>
          </div>
        </div>

        <div className="bg-black/60 backdrop-blur-md p-10 border border-gold/20 shadow-2xl">
          {/* NETLIFY FORMA: onSubmit sada zove funkciju za fetch, name mora biti isti kao u index.html */}
          <form name="contact" onSubmit={handleSubmit} className="space-y-6 flex flex-col h-full justify-between">
            
            {/* OBAVEZAN HIDDEN INPUT: govori Netlify-u koju formu submitamo */}
            <input type="hidden" name="form-name" value="contact" />

            <div>
              <label className="block text-gold text-sm tracking-widest uppercase mb-2">{t('form_name')}</label>
              <input 
                type="text" 
                name="name" 
                required 
                className="w-full bg-black/50 border border-gray-700 focus:border-gold outline-none text-white p-4 transition-colors"
              />
            </div>

            <div>
              <label className="block text-gold text-sm tracking-widest uppercase mb-2">{t('form_email')}</label>
              <input 
                type="email" 
                name="email" 
                required 
                className="w-full bg-black/50 border border-gray-700 focus:border-gold outline-none text-white p-4 transition-colors"
              />
            </div>

            <div className="flex-grow">
              <label className="block text-gold text-sm tracking-widest uppercase mb-2">{t('form_message')}</label>
              <textarea 
                name="message" 
                rows="6" 
                required 
                className="w-full h-full min-h-[150px] bg-black/50 border border-gray-700 focus:border-gold outline-none text-white p-4 transition-colors resize-none"
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="w-full py-5 bg-gold text-dark-bg font-sans font-bold uppercase tracking-widest text-sm hover:bg-white hover:text-black transition-all duration-300 shadow-[0_0_15px_rgba(212,175,55,0.3)] mt-4"
            >
              {t('form_send')}
            </button>
          </form>
        </div>

      </div>

      <div className="relative z-10 w-full h-[500px] border-t border-b border-gold/20 overflow-hidden">
        <iframe 
          src="https://maps.google.com/maps?q=Butzenstra%C3%9Fe%2041,%2047918%20T%C3%B6nisvorst,%20Deutschland&t=&z=15&ie=UTF8&iwloc=&output=embed" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen="" 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          className="grayscale invert contrast-125 opacity-80"
        ></iframe>
      </div>
      
    </div>
  );
};

export default Kontakt;