import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import logo from '../assets/image_a9e5cd.jpg'; 

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="w-full bg-[#050505] border-t border-gold/20 pt-16 pb-8 px-6 md:px-12 font-sans text-gray-300 relative z-40">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        
        {/* Logo, Opis i Društvene Mreže */}
        <div className="flex flex-col items-start">
          <img src={logo} alt="Happy Garden" className="h-24 mb-6 rounded-full border border-gold/20 opacity-90 shadow-[0_0_15px_rgba(212,175,55,0.1)]" />
          <p className="text-sm font-light leading-relaxed text-gray-400 mb-8 max-w-sm">
            {t('footer_desc')}
          </p>
          
          {/* Ikonice Društvenih Mreža */}
          <div className="flex gap-4">
            <a href="https://www.tiktok.com/@saunaclubhappy.garden" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-[#050505] transition-all duration-300 hover:scale-110 hover:shadow-[0_0_15px_rgba(212,175,55,0.4)]">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 448 512">
                <path d="M448 209.9a210.1 210.1 0 0 1 -122.8 -39.3V349.4A162.6 162.6 0 1 1 185 188.3V278.2a74.6 74.6 0 1 0 52.2 71.2V0l88 0a121.2 121.2 0 0 0 1.9 22.2h0A122.2 122.2 0 0 0 381 102.4a121.4 121.4 0 0 0 67 20.1z"/>
              </svg>
            </a>
            <a href="https://www.instagram.com/happygarden787/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-[#050505] transition-all duration-300 hover:scale-110 hover:shadow-[0_0_15px_rgba(212,175,55,0.4)]">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
            </a>
            <a href="https://www.facebook.com/groups/1599914327001666/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-[#050505] transition-all duration-300 hover:scale-110 hover:shadow-[0_0_15px_rgba(212,175,55,0.4)]">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
            </a>
          </div>
        </div>

        {/* Brzi Linkovi */}
        <div>
          <h4 className="text-gold uppercase tracking-[0.2em] text-sm font-semibold mb-8">{t('quick_links')}</h4>
          <ul className="space-y-4 text-sm font-light uppercase tracking-wider">
            <li><Link to="/club" className="hover:text-gold transition-colors">{t('nav_club')}</Link></li>
            <li><Link to="/facilities" className="hover:text-gold transition-colors">{t('nav_facilities', 'Ausstattung')}</Link></li>
            <li><Link to="/prices" className="hover:text-gold transition-colors">{t('nav_prices')}</Link></li>
            <li><Link to="/parties" className="hover:text-gold transition-colors">{t('nav_parties', 'Parties & Events')}</Link></li>
            <li><Link to="/gallery" className="hover:text-gold transition-colors">{t('nav_gallery')}</Link></li>
            <li><Link to="/faq" className="hover:text-gold transition-colors">FAQ</Link></li>
            <li><Link to="/contact" className="hover:text-gold transition-colors">{t('nav_contact')}</Link></li>
          </ul>
        </div>

        {/* Zakonski Linkovi */}
        <div>
          <h4 className="text-gold uppercase tracking-[0.2em] text-sm font-semibold mb-8">{t('legal')}</h4>
          <ul className="space-y-4 text-sm font-light">
            <li><Link to="/impressum" className="hover:text-gold transition-colors">{t('impressum')}</Link></li>
            <li><Link to="/datenschutz" className="hover:text-gold transition-colors">{t('privacy')}</Link></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto text-center border-t border-white/10 pt-8 text-xs text-gray-500 font-light tracking-wide">
        &copy; {new Date().getFullYear()} Happy Garden Saunaclub. Alle Rechte vorbehalten.
      </div>
    </footer>
  );
};

export default Footer;