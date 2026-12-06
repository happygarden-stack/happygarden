import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Clock, MapPin } from "lucide-react";
import { apiClient } from "../utils/api";
import { slugify } from "../utils/slug";
import heroVideo from "../assets/hero-video.mp4";

const Home = () => {
  const { t, i18n } = useTranslation();

  const currentLang = i18n.language === "en" ? "en" : "de";

  const [parties, setParties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    apiClient
      .getParties()
      .then((data) => {
        if (!active) return;

        // Only show parties that are published AND haven't already happened,
        // soonest first, so the homepage never surfaces a past event ahead
        // of a genuinely upcoming one.
        const now = new Date();
        now.setHours(0, 0, 0, 0);

        const upcomingParties = Array.isArray(data)
          ? data
              .filter((party) => party.published !== false)
              .filter((party) => {
                const dateStr = party.event_date || party.date;
                if (!dateStr) return true;
                const d = new Date(dateStr);
                if (isNaN(d.getTime())) return true; // keep descriptive dates
                return d >= now;
              })
              .sort((a, b) => {
                const dateA = new Date(a.event_date || a.date || 0);
                const dateB = new Date(b.event_date || b.date || 0);
                if (isNaN(dateA.getTime()) || isNaN(dateB.getTime())) return 0;
                return dateA - dateB;
              })
          : [];

        setParties(upcomingParties);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load parties:", err);

        if (active) {
          setParties([]);
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="w-full min-h-screen bg-dark-bg font-sans text-gray-200 overflow-x-hidden animate-fade-in">

      {/* HERO */}
      <section className="relative w-full min-h-screen flex flex-col items-center justify-center pb-20">

        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0"
        >
          <source src={heroVideo} type="video/mp4" />
          Vaš preglednik ne podržava video tag.
        </video>

        <div className="absolute inset-0 bg-black/50 z-0"></div>

        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-black/40 to-transparent z-0"></div>


        <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-5xl mx-auto pt-32 mt-12">


          <h1 className="text-6xl md:text-8xl font-serif text-white mb-6 tracking-wider drop-shadow-xl">
            {t("hero_title")}
          </h1>


          <h2 className="text-gold tracking-[0.4em] uppercase text-xs md:text-sm mb-8 font-semibold">
            {t("hero_intro")}
          </h2>


          <p className="text-gray-100 text-xl md:text-2xl font-light max-w-3xl mb-10">
            {t("hero_subtitle")}
          </p>


          <Link
            to="/club"
            className="px-10 py-5 bg-gold text-dark-bg font-bold uppercase tracking-widest text-sm hover:scale-105 transition-all mb-12"
          >
            {t("hero_btn_discover")}
          </Link>


          <div className="bg-black/60 backdrop-blur-md border border-gold/20 p-8 rounded-sm shadow-2xl w-full max-w-sm">

            <h3 className="text-gold tracking-[0.2em] uppercase text-sm font-semibold mb-6">
              {t("hours_title")}
            </h3>


            <ul className="text-gray-300 text-sm space-y-3">

              {[
                ["day_mo", "13:00 - 03:00"],
                ["day_tu", "13:00 - 03:00"],
                ["day_we", "13:00 - 03:00"],
                ["day_th", "13:00 - 03:00"],
                ["day_fr", "13:00 - 05:00"],
                ["day_sa", "13:00 - 05:00"],
                ["day_su", "13:00 - 03:00"],
              ].map(([day, time]) => (

                <li
                  key={day}
                  className="flex justify-between"
                >
                  <span>{t(day)}</span>
                  <span>{time}</span>
                </li>

              ))}


              <li className="text-gold text-center pt-4 border-t border-gold/20 italic">
                {t("happy_hour_notice")}
              </li>


            </ul>

          </div>


        </div>

      </section>

      {/* DOCUMENTED DISPUTE NOTICE */}
      <section className="w-full py-20 px-4 md:px-12 bg-dark-surface border-y border-gold/10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-[minmax(260px,0.8fr)_1.2fr] gap-10 items-center">
          <div
            className="min-h-[280px] flex items-center justify-center border border-dashed border-gold/40 bg-black/30 text-center p-8"
            aria-label={t("dispute_image_placeholder_alt")}
          >
            <p className="text-gold/80 text-sm uppercase tracking-[0.2em]">
              {t("dispute_image_placeholder")}
            </p>
          </div>

          <div>
            <p className="text-gold text-xs uppercase tracking-[0.25em] mb-4">
              {t("dispute_notice_label")}
            </p>
            <h2 className="text-3xl md:text-4xl font-serif text-white mb-6">
              {t("dispute_notice_title")}
            </h2>
            <p className="text-gray-300 leading-relaxed mb-5">
              {t("dispute_notice_text")}
            </p>
            <p className="text-gray-500 text-sm leading-relaxed">
              {t("dispute_notice_disclaimer")}
            </p>
          </div>
        </div>
      </section>



      {/* CARDS */}

      <section className="w-full py-24 px-4 md:px-12">

        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">

          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="bg-dark-surface p-10 border border-gold/10 text-center"
            >

              <h3 className="text-2xl font-serif text-gold mb-6">
                {t(`card${i}_title`)}
              </h3>

              <p className="text-gray-400">
                {t(`card${i}_text`)}
              </p>

            </div>
          ))}

        </div>

      </section>

      {/* PARTIES */}

      <section className="w-full py-24 px-4 md:px-12 bg-black/40 border-t border-gold/10">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">

            <h2 className="text-4xl md:text-5xl font-serif text-white uppercase">
              {t("home_parties_title", "Parties & Events")}
            </h2>

          </div>


          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">


            {loading ? (

              <div className="col-span-2 text-center text-gray-400">
                Loading events...
              </div>


            ) : parties.length === 0 ? (

              <div className="col-span-2 bg-black/60 p-12 text-center text-gray-400">
                No published parties available.
              </div>


            ) : (


              parties.slice(0, 2).map((party) => {
                const title = currentLang === "en" ? party.title_en : party.title_de;
                const description = currentLang === "en" ? party.description_en : party.description_de;
                const mediaUrl = party.media_url;
                const isVideo = party.media_type?.startsWith("video");

                return (
                  <div
                    key={party.id}
                    className="relative min-h-[460px] overflow-hidden rounded-3xl border border-gold/15 bg-neutral-950 flex flex-col justify-end group transition-all duration-500 hover:border-gold/45 hover:shadow-[0_0_35px_rgba(212,175,55,0.15)]"
                  >
                    {/* MEDIA BACKGROUND */}
                    {mediaUrl && (
                      isVideo ? (
                        <video
                          src={mediaUrl}
                          autoPlay
                          muted
                          loop
                          playsInline
                          className="absolute inset-0 w-full h-full object-cover opacity-75 group-hover:scale-105 group-hover:opacity-85 transition-all duration-700 ease-out"
                        />
                      ) : (
                        <img
                          src={mediaUrl}
                          alt={title}
                          className="absolute inset-0 w-full h-full object-cover opacity-75 group-hover:scale-105 group-hover:opacity-85 transition-all duration-700 ease-out"
                        />
                      )
                    )}

                    {/* GRADIENT OVERLAY */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent pointer-events-none" />

                    {/* FLOATING BADGES */}
                    <div className="absolute top-5 left-5 z-15">
                      <span className="px-4 py-1.5 bg-black/85 backdrop-blur-md border border-gold/30 text-gold font-bold text-xs tracking-widest uppercase rounded-full shadow-[0_4px_10px_rgba(0,0,0,0.5)]">
                        {party.event_date}
                      </span>
                    </div>

                    <div className="absolute top-5 right-5 z-15">
                      <span className="px-4 py-1.5 bg-gold text-black font-extrabold text-sm tracking-wider rounded-full shadow-[0_4px_10px_rgba(0,0,0,0.5)]">
                        {party.price}
                      </span>
                    </div>

                    {/* CONTENT */}
                    <div className="relative z-10 p-8 flex flex-col justify-end bg-gradient-to-t from-black via-black/80 to-transparent pt-32">
                      <h3 className="text-3xl font-serif text-white mb-3 group-hover:text-gold transition-colors duration-300 tracking-wide leading-tight">
                        {title}
                      </h3>

                      <p className="text-gray-300 font-light text-sm leading-relaxed mb-6">
                        {description}
                      </p>

                      {/* Event Details Grid */}
                      <div className="flex flex-wrap gap-6 border-t border-gold/15 pt-6 mb-6 text-xs text-gray-400 font-light">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-gold/80" />
                          <span>{t('hours_title')}: <span className="text-gray-300 font-medium">{party.event_time}</span></span>
                        </div>
                        {party.location && (
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-gold/80" />
                            <span className="text-gray-300 font-medium">{party.location}</span>
                          </div>
                        )}
                      </div>

                      <Link
                        to={`/parties/${party.slug || slugify(title, party.id)}`}
                        className="w-full py-4 text-center bg-transparent border border-gold/40 text-gold font-sans font-bold text-xs tracking-widest uppercase rounded-full hover:bg-gold hover:text-black hover:border-gold transition-all duration-300 shadow-[0_0_15px_rgba(212,175,55,0.05)] hover:shadow-[0_0_25px_rgba(212,175,55,0.2)]"
                      >
                        {t("btn_details", "DETAILS")}
                      </Link>
                    </div>
                  </div>
                );
              })

            )}


          </div>



          <div className="text-center mt-12">

            <Link
              to="/parties"
              className="inline-block border border-gold px-10 py-4 text-gold uppercase text-xs hover:bg-gold hover:text-black transition"
            >
              {t("btn_view_all_parties", "ALL PARTIES")}
            </Link>

          </div>


        </div>


      </section>

    </div>
  );
};


export default Home;
