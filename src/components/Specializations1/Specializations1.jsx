import React from "react";
import "./Specializations1.css";

import img1 from "../../assets/independent.png";
import img2 from "../../assets/villa.png";
import img3 from "../../assets/apartment.png";
import img4 from "../../assets/renovation.png";

const Specializations1 = () => {
  return (
    <section className="specializations1-section">

      {/* HEADER */}
      <div className="specializations1-section__header">
        <h2 className="specializations1-section__title">Our Specializations</h2>
        <div className="specializations1-section__underline" />
        <p className="specializations1-section__subtitle">
          Diverse residential solutions tailored to your unique requirements and aesthetic preferences.
        </p>
      </div>

      <div className="specializations1-grid">

        <div className="specializations1-card specializations1-card--small">
          <img src={img1} alt="" className="specializations1-card__image" />
          <div className="specializations1-card__overlay" />
          <div className="specializations1-card__content">
            <h3 className="specializations1-card__title">Independent Houses</h3>
          </div>
        </div>

        <div className="specializations1-card specializations1-card--big">
          <img src={img2} alt="" className="specializations1-card__image" />
          <div className="specializations1-card__overlay" />
          <div className="specializations1-card__content">
            <h3 className="specializations1-card__title">Luxury Villas</h3>
          </div>
        </div>

        <div className="specializations1-card specializations1-card--big">
          <img src={img3} alt="" className="specializations1-card__image" />
          <div className="specializations1-card__overlay" />
          <div className="specializations1-card__content">
            <h3 className="specializations1-card__title">Apartments</h3>
          </div>
        </div>

        <div className="specializations1-card specializations1-card--small">
          <img src={img4} alt="" className="specializations1-card__image" />
          <div className="specializations1-card__overlay" />
          <div className="specializations1-card__content">
            <h3 className="specializations1-card__title">Renovations</h3>
          </div>
        </div>

      </div>

    </section>
  );
};

export default Specializations1;