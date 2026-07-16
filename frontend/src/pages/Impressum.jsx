import bgImage from '../assets/gal_bg.webp'; 

const Impressum = () => {
  return (
    <div 
      className="relative w-full min-h-screen bg-fixed bg-cover bg-center font-sans text-gray-200 animate-fade-in"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="absolute inset-0 bg-black/90 backdrop-blur-[2px]"></div>
      
      <div className="relative z-10 pt-40 pb-24 px-6 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-serif text-white mb-12 tracking-wider border-b border-gold/20 pb-6">
          Impressum
        </h1>
        
        <div className="space-y-8 text-gray-300 font-light leading-relaxed">
          <section>
            <h2 className="text-xl font-serif text-gold mb-4">Angaben gemäß § 5 TMG</h2>
            <p>
              Saunaclub Happy Garden<br />
              Butzenstraße 41<br />
              47918 Tönisvorst<br />
              Deutschland
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif text-gold mb-4">Vertreten durch</h2>
            <p>Jean H. Koffi</p>
          </section>

          <section>
            <h2 className="text-xl font-serif text-gold mb-4">Kontakt</h2>
            <p>
              Telefon: +49 176 15368889<br />
              E-Mail: happygarden754@gmail.com
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif text-gold mb-4">Umsatzsteuer-ID</h2>
            <p>
              Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:<br />
              [DE123456789]
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif text-gold mb-4">Haftungsausschluss</h2>
            <p>
              <strong>Haftung für Inhalte</strong><br />
              Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Impressum;