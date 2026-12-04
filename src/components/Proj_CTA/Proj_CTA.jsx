import React from "react";
import { Link } from "react-router-dom";
import "./Proj_CTA.css";

function CTA() {
  return (
    <section className="proj-cta">

      <div className="proj-cta-box">

        {/* LEFT */}
        <div className="proj-cta-text">
          <h2>Have a Project in Mind?</h2>

          <p>
            Let's build something extraordinary together. From initial blueprint
            to final handover, we ensure precision at every step.
          </p>
        </div>

        {/* RIGHT */}
        <div className="proj-cta-buttons">
          <Link to="/contact" className="proj-primary-btn">
            Start Your Project
          </Link>

          <Link to="/package" className="proj-secondary-btn">
            View Pricing
          </Link>
        </div>

      </div>

{/* 🔥 ADD THIS */}
  <div className="projDivider"></div>

    </section>
  );
}

export default CTA;