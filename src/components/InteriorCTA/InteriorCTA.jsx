import React from "react";
import { Link } from "react-router-dom";
import "./InteriorCTA.css";

function InteriorCTA() {
  return (
    <section className="int-cta-section">

      <div className="int-cta-card">

        {/* LEFT */}
        <div className="int-cta-content">
          <h2 className="int-cta-title">Design Your Perfect Space</h2>

          <p className="int-cta-desc">
            Let's collaborate to bring your dream interior to life. Expert
            craftsmanship and editorial vision at your service.
          </p>
        </div>

        {/* RIGHT */}
        <div className="int-cta-action">
          <Link to="/contact" className="int-cta-button">
            Start Your Project
          </Link>
        </div>

      </div>
 {/* 🔥 ADD THIS */}
  <div className="intDivider"></div>
    </section>
  );
}

export default InteriorCTA;