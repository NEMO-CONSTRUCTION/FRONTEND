import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Commercial_Hero.css";

import hero1 from "../../assets/comerhero.png";
import hero2 from "../../assets/commercial2.jpeg";
import hero3 from "../../assets/commercial3.jpeg";
import hero4 from "../../assets/hero3.png";

function NemoCommercialHero() {
  const images = [hero1, hero2, hero3, hero4];

  const [current, setCurrent] = useState(0);
  const [animate, setAnimate] = useState(false);

 // ✅ ONLY RUN ON PAGE LOAD
  useEffect(() => {
    setAnimate(true);
  }, []);

  // ✅ SLIDER ONLY (NO ANIMATION CONTROL)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [images.length]);


  return (
    <section className="nemo-commercial-hero">

      {/* BACKGROUND SLIDER */}
      {images.map((img, index) => (
        <div
          key={index}
          className={`nemo-commercial-hero-slide ${index === current ? "active" : ""}`}
          style={{ backgroundImage: `url(${img})` }}
        />
      ))}

      {/* CONTENT */}
      <div className="nemo-commercial-hero-inner">
        <div className={`nemo-commercial-hero-content ${animate ? "show" : ""}`}>

          <p className="nemo-commercial-hero-eyebrow">
            EXPERTISE IN SCALE
          </p>

          <h1 className="nemo-commercial-hero-title">
            <span className="nemo-commercial-white">Commercial</span>
            <span className="nemo-commercial-gold">Construction</span>
          </h1>

          <p className="nemo-commercial-hero-subtitle">
            Building high-performance commercial spaces with<br />
            modern infrastructure and precision.
          </p>

          <div className="nemo-commercial-hero-buttons">
            <Link to="/contact" className="nemo-commercial-btn-primary">
              Get Free Quote
            </Link>

            <Link to="/projects" className="nemo-commercial-btn-secondary">
              View Our Projects
            </Link>
          </div>

        </div>
      </div>

    </section>
  );
}

export default NemoCommercialHero;