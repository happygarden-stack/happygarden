
import { useEffect } from 'react';
import { Lock, AlertTriangle, Phone, ShieldAlert } from 'lucide-react';
import suspendImage from '../assets/suspend.png';

function Suspended() {
  useEffect(() => {
    document.title = 'Website gesperrt | Media Marketing LTD';
  }, []);

  return (
    <main className="min-h-screen bg-[#09090B] text-white font-sans relative overflow-hidden">

      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-red-900/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-red-950/20 blur-[130px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10 py-10 md:py-16">

        {/* Header */}
        <header className="flex items-center justify-between border-b border-white/10 pb-7 mb-16">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center">
              <ShieldAlert size={21} />
            </div>
            <div>
              <p className="font-bold tracking-wider text-sm">MEDIA MARKETING LTD</p>
              <p className="text-gray-500 text-[10px] tracking-[0.2em] uppercase">
                Official Statement
              </p>
            </div>
          </div>

          <span className="text-red-400 text-xs font-bold tracking-widest uppercase flex items-center gap-2">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            Website Suspended
          </span>
        </header>

        {/* Main Heading */}
        <section className="mb-14">
          <p className="text-red-500 text-xs md:text-sm font-bold tracking-[0.35em] uppercase mb-5">
            Important Public Notice
          </p>

          <h1 className="text-6xl sm:text-7xl md:text-9xl font-black uppercase tracking-[-0.07em] leading-[0.85]">
            WEBSITE
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-red-600 to-red-900 mt-3">
              GESPERRT.
            </span>
          </h1>

          <div className="mt-8 w-28 h-1 bg-red-600 rounded-full" />
        </section>

        {/* Main Content */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">

          {/* Image */}
          <div className="lg:col-span-5 relative min-h-[400px] lg:min-h-[650px] rounded-2xl overflow-hidden border border-white/10 bg-black flex items-center justify-center">

            <img
              src={suspendImage}
              alt="Statement image"
              className="w-full h-full object-contain"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />

            <div className="absolute bottom-7 left-7 right-7">
              <div className="inline-flex items-center gap-2 bg-red-600 px-4 py-2 rounded-md text-xs font-bold uppercase tracking-wider">
                <Lock size={14} />
                Access Restricted
              </div>
            </div>
          </div>

          {/* Statement */}
          <div className="lg:col-span-7 flex flex-col">

            <div className="bg-[#141418] border border-red-500/20 rounded-2xl p-7 md:p-10 lg:p-12 flex-1 relative overflow-hidden">

              <div className="absolute top-0 right-0 w-48 h-48 bg-red-600/5 blur-[80px] rounded-full" />

              <div className="relative">

                <div className="flex items-center gap-3 mb-8">
                  <div className="w-11 h-11 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                    <AlertTriangle className="text-red-500" size={22} />
                  </div>

                  <div>
                    <p className="text-red-400 text-xs font-bold uppercase tracking-[0.2em]">
                      Official Statement
                    </p>
                    <p className="text-gray-500 text-xs mt-1">
                      Media Marketing LTD
                    </p>
                  </div>
                </div>

                <div className="border-l-[3px] border-red-600 pl-6 md:pl-8">
                  <p className="text-gray-300 text-base md:text-lg leading-[1.9] font-medium">
                    Dieser Mann ist ein berechnender, serienmäßiger Betrüger, ein eingefleischter Lügner und ein durch und durch skrupelloser Schwindler, der systematisch Steuerbetrug betreibt und ein anhaltendes, vorsätzliches Muster der Nichtbezahlung von Rechnungen an den Tag legt – unter völliger Missachtung vertraglicher und rechtlicher Verpflichtungen. In unseren eigenen Geschäften mit ihm hat er unsere Rechnungen nicht beglichen, abrupt jegliche Kommunikation eingestellt, uns vollständig blockiert und uns anschließend belästigt, allein weil wir weiterhin die Zahlung einforderten, die uns rechtmäßig zusteht. Sein Verhalten spiegelt ein umfassenderes Muster schmutziger, unethischer Geschäftspraktiken und fiskalischer Unehrlichkeit der eklatantesten Art wider.                  </p>
                </div>

              </div>
            </div>

            {/* Contact */}
            <div className="mt-6 bg-[#141418] border border-white/10 rounded-2xl p-7 md:p-9">

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">

                <div>
                  <p className="text-gray-500 text-[10px] uppercase tracking-[0.25em] mb-3">
                    Responsible Company
                  </p>

                  <h3 className="text-xl font-extrabold">
                    Media Marketing LTD
                  </h3>

                  <p className="text-gray-500 text-sm mt-1">
                    (ehemals AB Media Team)
                  </p>
                </div>

                <a
                  href="tel:+4920370907262"
                  className="inline-flex items-center justify-center gap-3 px-6 py-4 bg-red-600 hover:bg-red-700 rounded-lg text-white font-bold text-sm transition-all duration-300"
                >
                  <Phone size={17} />
                  +49 203 7090 7262
                </a>

              </div>
            </div>

          </div>
        </section>

        {/* Footer */}
        <footer className="mt-16 pt-7 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-4 text-gray-600 text-xs">
          <p>© {new Date().getFullYear()} Media Marketing LTD. All rights reserved.</p>
          <p className="uppercase tracking-[0.2em]">
            Official Website Notice
          </p>
        </footer>

      </div>
    </main>
  );
}

export default Suspended;
