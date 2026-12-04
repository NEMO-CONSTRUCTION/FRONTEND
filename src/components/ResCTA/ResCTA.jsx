import "./ResCTA.css";
import { Link } from "react-router-dom";

export default function ResCTA() {
  return (
    <section className="rcta-section">
      <div className="rcta-box">

        {/* Diagonal overlay */}
        <div className="rcta-overlay" />

        {/* Inner row */}
        <div className="rcta-inner">

          {/* LEFT */}
          <div className="rcta-left">
            <div className="rcta-heading">
              Build Your Dream Home Today
            </div>
            <div className="rcta-para">
              Let's bring your vision to life with architectural precision
              and <br></br>uncompromising quality.
            </div>
          </div>

          {/* RIGHT */}
          <div className="rcta-right">
            <Link to="/contact" className="rcta-btn">
              Start Your Project
            </Link>
          </div>

        </div>
      </div>

  {/* 🔥 ADD THIS */}
  <div className="rctaDivider"></div>
    </section>
  );
}