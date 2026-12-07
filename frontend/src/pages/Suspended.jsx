
import { useEffect } from 'react';
import { Lock, AlertTriangle, Phone, ShieldAlert } from 'lucide-react';
import suspendImage from '../assets/suspend.png';

function Suspended() {
  useEffect(() => {
    document.title = 'Website gesperrt ';
  }, []);

  return (
    <main className="min-h-screen bg-[#09090B] text-white font-sans relative overflow-hidden">


    </main>
  );
}

export default Suspended;
