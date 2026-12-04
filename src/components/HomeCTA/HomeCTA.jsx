import "./HomeCTA.css";
import { Link } from "react-router-dom";

export default function HomeCTA() {
  return (
    <section className="home-cta">
      <div className="home-cta__container">

        <h2 className="home-cta__title">
          Ready to Build Your Dream?
        </h2>

        <p className="home-cta__text">
          Let’s turn your vision into reality with expert construction solutions
          and architectural precision.
        </p>

        <Link to="/contact" className="home-cta__btn">
          Contact Us
        </Link>

      </div>
    </section>
  );
}