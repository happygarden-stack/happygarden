import './i18n';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import Suspended from './pages/Suspended.jsx';
import './index.css';
import './App.css';

// Set to false to restore the site once the outstanding licence fees are paid.
const SITE_SUSPENDED = true;

ReactDOM.createRoot(document.getElementById('root')).render(SITE_SUSPENDED ? <Suspended /> : <App />);
