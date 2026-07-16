import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Čim se promijeni ruta (pathname), skrolaj na 0,0 (vrh ekrana)
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export default ScrollToTop;