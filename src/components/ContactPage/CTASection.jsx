import "./ContactPage.css";
import { FiPhone } from "react-icons/fi";

export default function CTASection() {
  return (
    <section className="cta-section">
      <div className="cta-section__inner">
        <h2 className="cta-section__title">Let's Start Your Project Today</h2>
        <a href="tel:+914423456789" className="cta-section__btn">
          <div className="cta-section__btn-icon">
            <FiPhone size={24} color="#F4A62A" />
          </div>
          <span>Call Now</span>
        </a>
      </div>
    </section>
  );
}