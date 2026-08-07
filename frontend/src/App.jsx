import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppBtn from './components/WhatsAppBtn';
import PromoPopup from './components/PromoPopup';
import Home from './pages/Home';
import Preise from './pages/Preise';
import Club from './pages/Club';
import Galerie from './pages/Galerie';
import FAQ from './pages/FAQ';
import Kontakt from './pages/Kontakt';
import Impressum from './pages/Impressum';
import Datenschutz from './pages/Datenschutz';
import Facilities from './pages/Facilities';
import Parties from './pages/Parties';
import Admin from './pages/Admin';
import Dashboard from './pages/admin/Dashboard';
import ManageParties from './pages/admin/Parties';
import ManagePopups from './pages/admin/Popups';
import Users from './pages/admin/Users';
import Settings from './pages/admin/Settings';
import AdminRoute from './components/AdminRoute';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';

// Popup is disabled on /admin/* routes so it never covers the admin dashboard.
function SitePromoPopup() {
  const location = useLocation();
  if (location.pathname.startsWith('/admin')) return null;
  return <PromoPopup />;
}

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-dark-bg">
        {/* Globalni Header/Navigacija */}
        <Navbar />
        <ScrollToTop />
        <SitePromoPopup />

        {/* Glavni sadržaj stranica */}
        <main className="flex-grow">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/" element={<Home />} />
            <Route path="/prices" element={<Preise />} />
            <Route path="/club" element={<Club />} />
            <Route path="/gallery" element={<Galerie />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contact" element={<Kontakt />} />
            <Route path="/impressum" element={<Impressum />} />
            <Route path="/datenschutz" element={<Datenschutz />} />
            <Route path="/facilities" element={<Facilities />} />
            <Route path="/parties" element={<Parties />} />
            <Route path="/parties/:slug" element={<Parties />} />
            <Route
              path="/admin"
              element={
                <AdminRoute>
                  <Admin />
                </AdminRoute>
              }
            >
              <Route index element={<Dashboard />} />
              <Route path="parties" element={<ManageParties />} />
              <Route path="popups" element={<ManagePopups />} />
              <Route path="users" element={<Users />} />
              <Route path="settings" element={<Settings />} />
            </Route>
          </Routes>
        </main>

        {/* Globalni Footer i Lebdeće Dugme */}
        <Footer />
        <WhatsAppBtn />
      </div>
    </Router>
  );
}

export default App;