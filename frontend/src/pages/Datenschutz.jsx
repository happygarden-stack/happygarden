import bgImage from '../assets/gal_bg.webp'; 

const Datenschutz = () => {
  return (
    <div 
      className="relative w-full min-h-screen bg-fixed bg-cover bg-center font-sans text-gray-200 animate-fade-in"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="absolute inset-0 bg-black/90 backdrop-blur-[2px]"></div>
      
      <div className="relative z-10 pt-40 pb-24 px-6 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-serif text-white mb-12 tracking-wider border-b border-gold/20 pb-6">
          Datenschutzerklärung
        </h1>
        
        <div className="space-y-8 text-gray-300 font-light leading-relaxed">
          <section>
            <h2 className="text-xl font-serif text-gold mb-4">1. Datenschutz auf einen Blick</h2>
            <p>
              <strong>Allgemeine Hinweise</strong><br />
              Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif text-gold mb-4">2. Allgemeine Hinweise und Pflichtinformationen</h2>
            <p>
              <strong>Datenschutz</strong><br />
              Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend der gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.
            </p>
            <p className="mt-4">
              <strong>Verantwortliche Stelle</strong><br />
              Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:<br />
              Saunaclub Happy Garden (Inh. Jean H. Koffi)<br />
              Butzenstraße 41<br />
              47918 Tönisvorst<br />
              Telefon: +49 176 15368889<br />
              E-Mail: happygarden754@gmail.com
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif text-gold mb-4">3. Datenerfassung auf dieser Website</h2>
            <p>
              <strong>Kontaktformular</strong><br />
              Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Wir nutzen für unser Kontaktformular einen Drittanbieter (Web3Forms), der die Daten sicher überträgt.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif text-gold mb-4">4. Plugins und Tools</h2>
            <p>
              <strong>Google Maps</strong><br />
              Diese Seite nutzt über eine API den Kartendienst Google Maps. Anbieter ist die Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. Zur Nutzung der Funktionen von Google Maps ist es notwendig, Ihre IP-Adresse zu speichern. Diese Informationen werden in der Regel an einen Server von Google in den USA übertragen und dort gespeichert.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Datenschutz;