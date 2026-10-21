import { useEffect } from 'react';
import { Lock } from 'lucide-react';

function Suspended() {
  useEffect(() => {
    document.title = 'Website vorübergehend gesperrt';
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-bg px-6 py-16">
      <div className="max-w-xl w-full text-center border border-gold/30 bg-dark-surface rounded-2xl p-8 md:p-12 animate-fade-in">
        <Lock className="w-12 h-12 text-gold mx-auto mb-6" />

        <h1 className="text-2xl md:text-3xl mb-4">Website vorübergehend gesperrt</h1>
        <p className="text-gray-300 leading-relaxed">
          Diese Website wurde aufgrund ausstehender Lizenzgebühren vorübergehend deaktiviert.
        </p>
        <p className="text-gray-500 text-sm leading-relaxed mt-2">
          This website has been temporarily suspended due to outstanding licence fees.
        </p>

        <div className="mt-8 pt-6 border-t border-white/10">
          <p className="text-gray-400 text-sm mb-2">Bei Fragen wenden Sie sich bitte an:</p>
          <p className="text-white font-medium">Media Marketing LTD</p>
          <p className="text-gray-500 text-sm">(ehemals AB Media Team)</p>
          <a href="tel:+4920370907262" className="inline-block mt-2 text-gold hover:text-gold-light">
            +49 203 7090 7262
          </a>
        </div>
      </div>
    </div>
  );
}

export default Suspended;
