import { Link } from "react-router-dom";
import "./PackCTA.css";

export default function PackCTA() {
  return (
    <section className="packCtaSection">
      
      {/* CTA BOX */}
      <div className="packCtaBox">
        <h2 className="packCtaTitle">
          Not Sure Which Package is Right for You?
        </h2>

        <p className="packCtaDesc">
          Our senior engineers are here to help you navigate the technical
          <br />
          specs and find the perfect balance for your dream project.
        </p>

        <Link to="/contact" className="packCtaBtn">
          Talk to Expert
        </Link>
      </div>

      {/* 🔥 FIGMA DIVIDER LINE */}
      <div className="packDivider"></div>

    </section>
  );
}