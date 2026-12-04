import React from "react";
import "./MissionVision.css";

import { FaRocket, FaEye } from "react-icons/fa";

export default function MissionVision() {
  return (
    <section className="mv">
      <div className="mv__inner">

        {/* Mission */}
        <div className="mv__card mv__card--mission">
          <div className="mv__icon-wrap">
            <FaRocket className="mv__icon" />
          </div>

          <h2 className="mv__card-title">Our Mission</h2>

          <p className="mv__card-body">
            To deliver high-quality construction and interior solutions that
            exceed client expectations through innovation, precision, and
            timely execution.
          </p>
        </div>

        {/* Vision */}
        <div className="mv__card mv__card--vision">
          <div className="mv__icon-wrap">
            <FaEye className="mv__icon" />
          </div>

          <h2 className="mv__card-title">Our Vision</h2>

          <p className="mv__card-body">
            To become a trusted leader in the construction industry by
            creating sustainable, modern, and inspiring spaces for future
            generations.
          </p>
        </div>

      </div>
    </section>
  );
}