
import Navbar from "../../components/Navbar/Navbar";
import ContactHero   from "../../components/ContactPage/ContactHero";
import ContactForm   from "../../components/ContactPage/ContactForm";
import ContactInfo   from "../../components/ContactPage/ContactInfo";
import MapSection   from "../../components/ContactPage/MapSection";
import CTASection   from "../../components/ContactPage/CTASection";
import Footer       from "../../components/Footer/Footer";
import "../../components/ContactPage/ContactPage.css";

const imgEllipseLeft  = "https://www.figma.com/api/mcp/asset/2abda1ba-b4a7-4d7d-b2dc-0ac1d726b20f";
const imgEllipseRight = "https://www.figma.com/api/mcp/asset/28ca91fa-2cc8-4896-9780-8f15c18d1d4e";

export default function ContactPage() {
  return (
    <div className="contact-page">
      {/* Decorative ambient blobs */}
      <img src={imgEllipseLeft}  alt="" className="contact-page__ellipse contact-page__ellipse--left"  aria-hidden="true" />
      <img src={imgEllipseRight} alt="" className="contact-page__ellipse contact-page__ellipse--right" aria-hidden="true" />

      {/* ── Sections ── */}
      <Navbar />
      <ContactHero />

      <section className="contact-page__body">
        <ContactForm />
        <ContactInfo />
      </section>

      <MapSection />
      <CTASection />
      <Footer />
    </div>
  );
}