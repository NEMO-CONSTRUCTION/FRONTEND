import React from "react";
import "./HomeAbout.css";

import aboutImg from "../../assets/homeabout.png";
import icon1 from "../../assets/iconab1.png";
import icon2 from "../../assets/iconab2.png";
import icon3 from "../../assets/iconab3.png";

const HomeAbout = () => {
  return (
    <section className="about-section">
      <div className="about-container">

        {/* LEFT IMAGE */}
        <div className="about-left">
          <img src={aboutImg} alt="About" />

          <div className="about-badge">
            <h3>10+ Years</h3>
            <p>Experience</p>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="about-right">

          <span className="about-label">ABOUT US</span>

          <h2>About Nemo Construction</h2>

          <p>
            We deliver high-quality residential and commercial construction
            with modern design and precision engineering.
          </p>

          <ul>

            <li>
              <div className="about-icon">
                <img src={icon1} alt="" />
              </div>
              Experienced Engineers
            </li>

            <li>
              <div className="about-icon">
                <img src={icon2} alt="" />
              </div>
              Quality Materials
            </li>

            <li>
              <div className="about-icon">
                <img src={icon3} alt="" />
              </div>
              On-Time Delivery
            </li>

          </ul>

        </div>
      </div>
    </section>
  );
};

export default HomeAbout;