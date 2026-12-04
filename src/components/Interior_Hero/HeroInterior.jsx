import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./HeroInterior.css";

import img1 from "../../assets/interoffer.jpeg";
import img2 from "../../assets/inter1.png";
import img3 from "../../assets/inter2.png";
import img4 from "../../assets/inter3.png";

export default function HeroInterior() {

  const images = [img1, img2, img3, img4];

  const [current, setCurrent] = useState(0);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section className="herointerior">

      {images.map((img, i) => (
        <div
          key={i}
          className={`herointerior__slide ${i === current ? "active" : ""}`}
          style={{ backgroundImage: `url(${img})` }}
        />
      ))}

      <div className={`herointerior__content ${animate ? "show" : ""}`}>
        <p className="herointerior__tag">EXQUISITE SPACES</p>

        <h1 className="herointerior__title">
          Interior <span>Design</span>
        </h1>

        <p className="herointerior__sub">
          Transforming spaces into elegant, functional, and inspiring environments
          that redefine the art of living.
        </p>

        <div className="herointerior__buttons">
          <Link to="/contact" className="herointerior-btn herointerior-btn--primary">
            Get Free Quote
          </Link>

          <Link to="/projects" className="herointerior-btn herointerior-btn--outline">
            View Our Projects
          </Link>
        </div>
      </div>

    </section>
  );
}