import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { apiClient } from "../utils/api";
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

        const publishedParties = Array.isArray(data)
          ? data.filter((party) => party.published !== false)
          : [];

        setParties(publishedParties);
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



      {/* CARDS */}

      <section className="w-full py-24 px-4 md:px-12">

        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">

          {[1,2,3].map((i)=>(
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


        parties.slice(0,2).map((party)=>{


          const title =
            currentLang === "en"
              ? party.title_en
              : party.title_de;


          const description =
            currentLang === "en"
              ? party.description_en
              : party.description_de;



          const mediaUrl = party.media_url;


          const isVideo =
            party.media_type?.startsWith("video");



          return (

            <div
              key={party.id}
              className="relative min-h-[420px] overflow-hidden rounded-3xl border border-gold/20 bg-black"
            >


              {/* MEDIA */}

              {mediaUrl && (

                isVideo ? (

                  <video
                    src={mediaUrl}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                  />

                ) : (

                  <img
                    src={mediaUrl}
                    alt={title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />

                )

              )}



              {/* DARK OVERLAY */}

              {mediaUrl && (
                <div className="absolute inset-0 bg-black/60" />
              )}



              {/* CONTENT */}

              <div className="relative z-10 h-full flex flex-col justify-end p-8">


                <div className="flex justify-between mb-4">

                  <span className="text-gold text-sm">
                    {party.event_date}
                  </span>


                  <span className="text-gold font-bold">
                    {party.price}
                  </span>

                </div>



                <h3 className="text-3xl font-serif text-white mb-3">
                  {title}
                </h3>



                <p className="text-gray-200 mb-5">
                  {description}
                </p>



                <p className="text-gray-300 text-sm mb-6">
                 {party.event_time}
                </p>



                <Link
                  to="/parties"
                  className="w-fit border border-gold px-6 py-3 text-gold uppercase text-xs hover:bg-gold hover:text-black transition"
                >
                  {t("btn_details","DETAILS")}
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
        {t("btn_view_all_parties","ALL PARTIES")}
      </Link>

    </div>


  </div>


</section>

    </div>
  );
};


export default Home;