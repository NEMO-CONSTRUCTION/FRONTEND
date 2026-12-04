import "./PackFooter.css";
import footerLogo from "../../assets/footerlogo.jpg";

const socials = [
  { src: "https://cdn-icons-png.flaticon.com/512/2111/2111463.png", alt: "Instagram" },
  { src: "https://cdn-icons-png.flaticon.com/512/733/733547.png", alt: "Facebook" },
  { src: "https://cdn-icons-png.flaticon.com/512/145/145807.png", alt: "LinkedIn" },
  { src: "https://cdn-icons-png.flaticon.com/512/1384/1384060.png", alt: "YouTube" },
];

const quickLinks = ["Home", "About", "Services", "Project", "Packages", "Contact"];

const services = [
  "Commercial Construction",
  "Residential Construction",
  "Interior Design"
];

const imgFooterPhone = "https://cdn-icons-png.flaticon.com/512/724/724664.png";
const imgFooterEmail = "https://cdn-icons-png.flaticon.com/512/732/732200.png";
const imgFooterLoc   = "https://cdn-icons-png.flaticon.com/512/684/684908.png";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* BRAND */}
        <div className="footer-brand">
          <img src={footerLogo} alt="logo" />

          <p>
            Setting the standard for architectural excellence and structural
            integrity in modern construction across India.
          </p>

          <div className="footer-socials">
            {socials.map((s) => (
              <a key={s.alt} href="#">
                <img src={s.src} alt={s.alt} />
              </a>
            ))}
          </div>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-column">
          <h4>Quick Links</h4>
          <ul>
            {quickLinks.map((l) => (
              <li key={l}><a href="#">{l}</a></li>
            ))}
          </ul>
        </div>

        {/* SERVICES */}
        <div className="footer-column">
          <h4>Services</h4>
          <ul>
            {services.map((s) => (
              <li key={s}><a href="#">{s}</a></li>
            ))}
          </ul>
        </div>

        {/* CONTACT */}
        <div className="footer-column contact">
          <h4>Contact Info</h4>

          <div className="contact-item">
            <img src={imgFooterPhone} alt="" />
            <span>+91 4364-452981, +918220809407</span>
          </div>

          <div className="contact-item">
            <img src={imgFooterEmail} alt="" />
            <span>Karthik.kannan2626@gmail.com</span>
          </div>

          <div className="contact-item">
            <img src={imgFooterLoc} alt="" />
            <span>
              No.17/64, JPL complex,<br />
              Mayiladuthurai-609001.
            </span>
          </div>
        </div>

      </div>

    </footer>
  );
}