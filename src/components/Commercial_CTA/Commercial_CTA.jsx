import "./Commercial_CTA.css";
import { Link } from "react-router-dom";

export default function Commercial_CTA() {
  return (
    <section className="cta-unique-section">
      <div className="cta-unique-box">

        {/* GOLD OVERLAY */}
        <div className="cta-unique-overlay" />

        {/* CONTENT */}
        <div className="cta-unique-inner">

          <div className="cta-unique-left">
            <h2 className="cta-unique-heading">
              Let’s Build Your Commercial Project
            </h2>

            <p className="cta-unique-para">
              Join hands with the industry leaders in precision construction.
              From concept to handover, we are your partner in architectural excellence.
            </p>
          </div>

          <div className="cta-unique-right">
            <Link to="/contact" className="cta-unique-btn">
              Start Your Project
            </Link>
          </div>

        </div>

      </div>
       




       
        {/* 🔥 ADD THIS LINE */}
  <div className="ctaDivider"></div>
    </section>
   
  );
}