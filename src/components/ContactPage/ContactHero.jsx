import "./ContactPage.css";

const imgConstructionBg = "https://www.figma.com/api/mcp/asset/f3497f39-452d-4228-921b-a2a2937c2fd7";

export default function ContactHero() {
  return (
    <section className="contact-hero">
      {/* Background image */}
      <div className="contact-hero__bg">
        <img src={imgConstructionBg} alt="" />
      </div>
      {/* Dark overlay */}
      <div className="contact-hero__overlay" />
      {/* Text */}
      <div className="contact-hero__content">
        <h1 className="contact-hero__title">GET IN TOUCH</h1>
        <p className="contact-hero__subtitle">
          Have a project in mind? Let's build it together.
        </p>
      </div>
    </section>
  );
}