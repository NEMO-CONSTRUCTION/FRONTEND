import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./HomeHero.css";

import hero1 from "../../assets/packhero1.png";
import hero2 from "../../assets/packhero2.png";
import hero3 from "../../assets/packhero3.png";
import hero4 from "../../assets/packhero4.png";

export default function HomeHero() {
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
    <section className="home-hero">

      {/* SLIDES */}
      {images.map((img, i) => (
        <div
          key={i}
          className={`home-hero__slide ${i === current ? "active" : ""}`}
          style={{ backgroundImage: `url(${img})` }}
        />
      ))}

      {/* OVERLAY */}
      <div className="home-hero__overlay">

        {/* CONTENT (🔥 KEY FIX HERE) */}
        <div
          key={current}
          className={`home-hero__content ${animate ? "show" : ""}`}
        >

          <h1 className="home-hero__title">
            Building Strong <span>Foundations</span> for <br />
            a Better Tomorrow
          </h1>

          <p className="home-hero__text">
            We deliver high-quality residential and commercial construction
            with modern design and precision engineering
          </p>

          <div className="home-hero__buttons">
            <Link to="/contact" className="home-hero__btn home-hero__btn--primary">
              Get Free Quote
            </Link>
            <Link to="/projects" className="home-hero__btn home-hero__btn--outline">
              View Projects
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}