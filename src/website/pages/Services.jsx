import React from "react";
import Navbar from "../../components/Navbar/Navbar";
import { Link } from "react-router-dom";
import Footer from "../../components/Footer/Footer";
import "./Services.css";

// Import assets
import c1 from "../../assets/l1.png";
import r1 from "../../assets/l4.png";
import i1 from "../../assets/l7.jpg";
import icon from "../../assets/homesericon.png";

export default function Services() {
  return (
    <>
      <Navbar />

      <section className="services-page">
        <div className="services-hero">
          <h1>Our Services</h1>
          <p>Comprehensive construction and design solutions tailored to your needs</p>
        </div>

        <div className="services-grid">
          {/* Commercial Construction */}
          <Link to="/nemocommercial" className="service-item">
            <div className="service-image" style={{ backgroundImage: `url(${c1})` }}></div>
            <div className="service-content">
              
              <h3>Commercial Construction</h3>
              <p>Delivering high-quality commercial spaces with precision and innovation. From office complexes to retail establishments.</p>
              <span className="learn-more">Learn More →</span>
            </div>
          </Link>

          {/* Residential Construction */}
          <Link to="/residential" className="service-item">
            <div className="service-image" style={{ backgroundImage: `url(${r1})` }}></div>
            <div className="service-content">
              
              <h3>Residential Construction</h3>
              <p>Building elegant homes tailored to your lifestyle. Creating comfortable, durable, and beautiful residential spaces.</p>
              <span className="learn-more">Learn More →</span>
            </div>
          </Link>

          {/* Interior Design */}
          <Link to="/interior" className="service-item">
            <div className="service-image" style={{ backgroundImage: `url(${i1})` }}></div>
            <div className="service-content">
              
              <h3>Interior Design</h3>
              <p>Creating modern and aesthetic interiors that transform spaces. Expert design solutions for residential and commercial projects.</p>
              <span className="learn-more">Learn More →</span>
            </div>
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
