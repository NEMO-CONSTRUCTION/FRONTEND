import React from "react";
import { Link } from "react-router-dom";
import "./About_CTA.css";

function CTA() {
  return (
    <section className="ctaSection">

      <div className="ctaCard">

        {/* LEFT */}
        <div className="ctaContent">
          <h2 className="ctaTitle">Ready to Build your dream<br></br> project</h2>

          <p className="ctaDesc">
            Let Nemo Construction bring your vision
        to life with quality and<br></br> Expertise.
          </p>
        </div>

        {/* RIGHT */}
        <div className="ctaAction">
          <Link to="/contact" className="ctaButton">
            Contact us
          </Link>
        </div>

      </div>

    </section>
  );
}

export default CTA;