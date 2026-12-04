import { useEffect, useState, useRef } from "react";

import c1 from "../../assets/l1.png";
import c2 from "../../assets/l2.png";
import c3 from "../../assets/l3.png";

import r1 from "../../assets/l4.png";
import r2 from "../../assets/l5.png";
import r3 from "../../assets/l6.png";

import i1 from "../../assets/l7.jpg";
import i2 from "../../assets/l8.jpg";
import i3 from "../../assets/l9.jpg";

import icon from "../../assets/homesericon.png";

import "./HomeService.css";
import useSiteContent from "../../website/useSiteContent";
import { assetUrl } from "../../services/api";

export default function HomeService() {
  const [cIndex, setCIndex] = useState(0);
  const [rIndex, setRIndex] = useState(0);
  const [iIndex, setIIndex] = useState(0);
  const [tick, setTick] = useState(0); // slideshow for extra services
  const [inView, setInView] = useState(false);

  const sectionRef = useRef(null);

  // Managed in Admin > Services (falls back to the built-in text and images)
  const interiorImages0 = i1;
  const defaults = {
    commercial: {
      title: "Commercial Construction",
      desc: "Delivering high-quality commercial spaces including offices, institutions, hospitals, and malls with strong structural integrity, modern design, and efficient execution.",
      images: [c1, c2, c3],
    },
    residential: {
      title: "Residential Construction",
      desc: "Building durable and elegant homes tailored to your lifestyle, from independent houses to luxury villas and apartments with superior craftsmanship.",
      images: [r1, r2, r3],
    },
    interior: {
      title: "Interior Design",
      desc: "Creating modern, functional, and aesthetically pleasing interiors that enhance comfort, style, and everyday living experiences.",
      images: [i1, i2, i3],
    },
  };
  const fromAdmin = useSiteContent(
    (c) => ({
      loaded: true,
      byKey: Object.fromEntries(c.services.filter((s) => s.key).map((s) => [s.key, s])),
      extras: c.services.filter((s) => !s.key),
    }),
    { loaded: false, byKey: {}, extras: [] }
  );
  const svc = (key) => {
    const s = fromAdmin.byKey[key];
    const d = defaults[key];
    return {
      // Hidden in the admin → not shown (once admin content has loaded)
      visible: !fromAdmin.loaded || Boolean(s),
      title: s?.title || d.title,
      desc: s?.description || d.desc,
      images: s?.images?.length ? s.images.map(assetUrl) : d.images,
    };
  };
  // Services added in the admin (beyond the three main ones)
  const extras = fromAdmin.extras.map((s) => ({
    id: s._id,
    title: s.title,
    desc: s.description,
    images: (s.images?.length ? s.images : [interiorImages0]).map(assetUrl),
  }));
  const commercial = svc("commercial");
  const residential = svc("residential");
  const interior = svc("interior");
  const commercialImages = commercial.images;
  const residentialImages = residential.images;
  const interiorImages = interior.images;

  // IMAGE SLIDER
  useEffect(() => {
    const c = setInterval(() => setCIndex(p => (p + 1) % 3), 4000);
    const r = setInterval(() => setRIndex(p => (p + 1) % 3), 5000);
    const i = setInterval(() => setIIndex(p => (p + 1) % 3), 6000);
    const t = setInterval(() => setTick(p => p + 1), 4500);

    return () => {
      clearInterval(c);
      clearInterval(r);
      clearInterval(i);
      clearInterval(t);
    };
  }, []);

  // SCROLL ANIMATION
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll(".service-card");
            cards.forEach((card) => {
              card.classList.add("show");
            });
            setInView(true);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="services" ref={sectionRef}>
      <h2 className="services-title">Core Services</h2>

      <div className="services-container">

        {/* LEFT */}
        <div className="services-left">

          {commercial.visible && (
            <div className="service-card">
              <div
                className="service-bg"
                style={{ backgroundImage: `url(${commercialImages[cIndex % commercialImages.length]})` }}
              />
              <div className="overlay">
                <div className="icon-circle">
                  <img src={icon} alt="" />
                </div>
                <h3>{commercial.title}</h3>
                <p>{commercial.desc}</p>
                <span>Learn More →</span>
              </div>
            </div>
          )}

          {residential.visible && (
            <div className="service-card">
              <div
                className="service-bg"
                style={{ backgroundImage: `url(${residentialImages[rIndex % residentialImages.length]})` }}
              />
              <div className="overlay">
                <div className="icon-circle">
                  <img src={icon} alt="" />
                </div>
                <h3>{residential.title}</h3>
                <p>{residential.desc}</p>
                <span>Learn More →</span>
              </div>
            </div>
          )}

        </div>

        {/* RIGHT */}
        <div className="services-right">
          {interior.visible && (
            <div className="service-card big">
              <div
                className="service-bg"
                style={{ backgroundImage: `url(${interiorImages[iIndex % interiorImages.length]})` }}
              />
              <div className="overlay">
                <div className="icon-circle">
                  <img src={icon} alt="" />
                </div>
                <h3>{interior.title}</h3>
                <p>{interior.desc}</p>
                <span>Learn More →</span>
              </div>
            </div>
          )}
        </div>

      </div>

      {/* EXTRA SERVICES — added in Admin > Services */}
      {extras.length > 0 && (
        <div className="services-extra">
          {extras.map((x) => (
            <div className={`service-card${inView ? " show" : ""}`} key={x.id}>
              <div
                className="service-bg"
                style={{ backgroundImage: `url(${x.images[tick % x.images.length]})` }}
              />
              <div className="overlay">
                <div className="icon-circle">
                  <img src={icon} alt="" />
                </div>
                <h3>{x.title}</h3>
                {x.desc && <p>{x.desc}</p>}
                <span>Learn More →</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
