import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./PackHero.css";

import hero1 from "../../assets/packhero1.png";
import hero2 from "../../assets/packhero2.png";
import hero3 from "../../assets/packhero3.png";
import hero4 from "../../assets/packhero4.png";

const images = [hero1, hero2, hero3, hero4];

export default function PackHero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="packHeroSection"
      style={{
        backgroundImage: `url(${images[current]})`,
      }}
    >
      <div className="packHeroOverlay"></div>

      <div className="packHeroContainer">

        <span className="packHeroTag">PRECISION ENGINEERING</span>

        <h1 className="packHeroTitle">
          Our Construction <br />
          <span>Packages</span>
        </h1>

        <p className="packHeroDesc">
          Flexible and transparent pricing plans tailored to your needs. Form foundational basics to luxury smart homes.
        </p>

        <Link to="/contact" className="packHeroBtn">
          Get Free Consultation
        </Link>

      </div>
    </section>
  );
}