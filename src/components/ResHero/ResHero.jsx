import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./ResHero.css";

import slide1 from "../../assets/res1.png";
import slide2 from "../../assets/res2.png";
import slide3 from "../../assets/res3.png";
import slide4 from "../../assets/res4.png";

const slides = [slide1, slide2, slide3, slide4];

export default function ResHero() {
  const [current, setCurrent] = useState(0);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <section className="reshero">

      {slides.map((img, i) => (
        <div
          key={i}
          className={`reshero-slide ${i === current ? "active" : ""}`}
          style={{ backgroundImage: `url(${img})` }}
        />
      ))}

      <div className="reshero-overlay" />

      <div className={`reshero-center ${animate ? "show" : ""}`}>
        <div className="reshero-tag">Premium Living</div>

        <div className="reshero-heading">
          Residential <span>Construction</span>
        </div>

        <div className="reshero-sub">
          Crafting homes that combine comfort, durability,<br></br>
          and modern design. We transform blueprints into architectural masterpieces.
        </div>

        <div className="reshero-buttons">
          <Link to="/contact" className="reshero-btn-primary">Get Free Quote</Link>
          <Link to="/projects" className="reshero-btn-outline">View Our Projects</Link>
        </div>
      </div>

    </section>
  );
}