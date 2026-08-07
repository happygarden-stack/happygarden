import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import logo from '../assets/image_a9e5cd.jpg';

const Navbar = () => {
  const { t, i18n } = useTranslation();
  // useLocation() re-renders this component on every route change, which is
  // enough to keep the login-state read below fresh without needing its own
  // effect/state — login/logout both navigate, which re-triggers this render.
  useLocation();
  const navigate = useNavigate();
  // State za kontrolu mobilnog menija
  const [isOpen, setIsOpen] = useState(false);

  const user = (() => {
    try {
      return JSON.parse(localStorage.getItem('user'));
    } catch {
      return null;
    }
  })();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    closeMenu();
    navigate('/');
  };

  const glowClass = "hover:[text-shadow:0_0_8px_rgba(212,175,55,1),0_0_24px_rgba(212,175,55,0.8)]";

  // Funkcije za otvaranje/zatvaranje menija
  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const navLinks = ['home', 'club', 'facilities', 'prices', 'parties', 'gallery', 'faq', 'contact'];

  return (
    <>
      <nav className="fixed top-0 z-[1000] w-full h-24 flex items-center justify-between px-6 lg:px-12 backdrop-blur-md bg-black/50 border-b border-gold/10 transition-all">
        {/* LOGO */}
        <Link to="/" onClick={closeMenu}>
          <img
            src={logo}
            alt="Happy Garden"
            className="h-16 object-contain rounded-full border border-gold/20 shadow-[0_0_15px_rgba(212,175,55,0.15)] transition-all duration-300 ease-in-out hover:scale-105 hover:border-gold/60 hover:shadow-[0_0_30px_rgba(212,175,55,0.6)] cursor-pointer"
          />
        </Link>

        {/* DESKTOP NAVIGACIJA (Vidljiva samo na velikim ekranima lg+) */}
        <div className="hidden lg:flex gap-6 xl:gap-8 uppercase tracking-[0.2em] text-[11px] xl:text-xs font-semibold">
          {navLinks.map(k => (
            <Link
              key={k}
              to={k === 'home' ? '/' : `/${k}`}
              className={`text-gray-200 hover:text-gold ${glowClass} transition-all duration-300 font-serif whitespace-nowrap`}
            >
              {t(`nav_${k}`)}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-6 font-semibold text-sm">
          {/* AUTH BUTTONS */}
          <div className="flex items-center gap-3">
            {user ? (
              <>
                {(user.role === 'admin' || user.role === 'manager') && (
                  <Link
                    to="/admin"
                    onClick={closeMenu}
                    className="px-4 py-2 text-xs uppercase tracking-widest border border-gold/40 text-gray-200 rounded-full hover:text-gold hover:border-gold transition-all duration-300 font-serif"
                  >
                    Dashboard
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 text-xs uppercase tracking-widest bg-gold text-black rounded-full hover:bg-yellow-400 transition-all duration-300 font-serif"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={closeMenu}
                  className="px-4 py-2 text-xs uppercase tracking-widest border border-gold/40 text-gray-200 rounded-full hover:text-gold hover:border-gold transition-all duration-300 font-serif"
                >
                  Login
                </Link>

                <Link
                  to="/signup"
                  onClick={closeMenu}
                  className="px-4 py-2 text-xs uppercase tracking-widest bg-gold text-black rounded-full hover:bg-yellow-400 transition-all duration-300 font-serif"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
          {/* JEZICI */}
          <div className="flex gap-2">
            <button
              onClick={() => { i18n.changeLanguage('de'); closeMenu(); }}
              className={`${i18n.language === 'de' ? 'text-gold drop-shadow-[0_0_8px_rgba(212,175,55,0.5)]' : 'text-gray-400'} hover:text-gold ${glowClass} transition-all duration-300`}
            >
              DE
            </button>
            <span className="text-gray-600 font-light">|</span>
            <button
              onClick={() => { i18n.changeLanguage('en'); closeMenu(); }}
              className={`${i18n.language === 'en' ? 'text-gold drop-shadow-[0_0_8px_rgba(212,175,55,0.5)]' : 'text-gray-400'} hover:text-gold ${glowClass} transition-all duration-300`}
            >
              EN
            </button>
          </div>

          {/* HAMBURGER DUGME (Vidljivo na mobitelima i tabletima ispod lg ekrana) */}
          <button
            className="lg:hidden text-gold focus:outline-none"
            onClick={toggleMenu}
            aria-label="Toggle Menu"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                // X Ikonica kada je meni otvoren
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                // Tri linije kada je meni zatvoren
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* MOBILNI MENI OVERLAY (Prikazuje se samo na klik) */}
      <div className={`fixed inset-0 bg-[#050505]/95 backdrop-blur-xl z-[999] transition-transform duration-500 ease-in-out lg:hidden ${isOpen ? 'translate-x-0' : 'translate-x-full'} flex flex-col justify-center items-center`}>
        {/* Smanjen gap-8 na gap-6 zbog više linkova */}
        <div className="flex flex-col gap-6 text-center uppercase tracking-[0.2em] text-base md:text-lg font-semibold overflow-y-auto max-h-[80vh] w-full px-4 py-8 scrollbar-hide">
          {navLinks.map(k => (
            <Link
              key={k}
              to={k === 'home' ? '/' : `/${k}`}
              onClick={closeMenu}
              className="text-gray-200 hover:text-gold transition-colors duration-300 font-serif py-2"
            >
              {t(`nav_${k}`)}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};

export default Navbar;