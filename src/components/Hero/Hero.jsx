import React, { useEffect, useState } from "react";
import "./Hero.css";

import img1 from "../../assets/hero1.png";
import img2 from "../../assets/hero2.png";
import img3 from "../../assets/hero3.png";
import img4 from "../../assets/hero4.png";

const images = [img1, img2, img3, img4];

function Hero() {
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(false); // ✅ added

  useEffect(() => {
    setAnimate(true); // ✅ trigger animation
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <section className="hero">

        {/* BACKGROUND SLIDER */}
        {images.map((img, i) => (
          <div
            key={i}
            className={`hero-bg ${i === index ? "active" : ""}`}
            style={{ backgroundImage: `url(${img})` }}
          />
        ))}

        {/* OVERLAY */}
        <div className="overlay"></div>

        {/* CONTENT */}
        <div className="container">
          <div className={`hero-content ${animate ? "show" : ""}`}>
            <p className="sub-title">OUR PORTFOLIO</p>

            <h1>
              Our <span>Projects</span>
            </h1>

            <p className="description">
              Explore our completed and ongoing projects across residential, commercial, and interior spaces. Architectural precision meeting
              engineering excellence.
            </p>
          </div>
        </div>

        {/* STATS */}
        <div className="stats">
          <div>
            <h3>150+</h3>
            <p>PROJECTS COMPLETED</p>
          </div>
          <div>
            <h3>100+</h3>
            <p>HAPPY CLIENTS</p>
          </div>
          <div>
            <h3>12+</h3>
            <p>CITIES COVERED</p>
          </div>
          <div>
            <h3>08+</h3>
            <p>YEARS EXPERIENCE</p>
          </div>
        </div>

      </section>
    </>
  );
}

export default Hero;