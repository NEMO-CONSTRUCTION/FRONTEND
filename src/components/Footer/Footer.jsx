import "./Footer.css";
import { Link } from "react-router-dom";
import footerLogo from "../../assets/footerlogo.jpg";

import { FaInstagram, FaFacebookF, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";
import useSiteContent from "../../website/useSiteContent";

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Project", to: "/projects" },
  { label: "Packages", to: "/package" },
  { label: "Contact", to: "/contact" }
];

const services = [
  { label: "Commercial Construction", to: "/nemocommercial" },
  { label: "Residential Construction", to: "/residential" },
  { label: "Interior Design", to: "/interior" }
];

const defaultInfo = {
  footerText: "Setting the standard for architectural excellence and structural integrity in modern construction across India.",
  phones: ["+91 4364-452981", "+918220809407"],
  emails: ["karthik.kannan2626@gmail.com"],
  address: "No.17/64, JPL complex,\nMayiladuthurai-609001.",
  social: {
    instagram: "https://www.instagram.com/nemo_construction_myl?igsh=MXMwcTNreXlmOXYxNw==",
    facebook: "https://www.facebook.com/share/18CLtD68WH/",
    linkedin: "https://www.linkedin.com/in/nemo-construction-interior-b674b6401",
    youtube: "",
  },
};

export default function Footer() {
  // Managed in Admin > Site Settings (falls back to the values above)
  const s = useSiteContent((c) => c.settings, null);
  const info = {
    footerText: s?.footerText || defaultInfo.footerText,
    phones: s?.phones?.length ? s.phones : defaultInfo.phones,
    emails: s?.emails?.length ? s.emails : defaultInfo.emails,
    address: s?.address || defaultInfo.address,
    social: { ...defaultInfo.social, ...Object.fromEntries(Object.entries(s?.social || {}).filter(([, v]) => v)) },
  };

  return (
    <footer className="footer">
      <div className="footer-container">

        {/* BRAND */}
        <div className="footer-brand">
          <img src={footerLogo} alt="logo" />

          <p>{info.footerText}</p>

          <div className="footer-socials">
            <a href={info.social.instagram || "#"} target="_blank" rel="noopener noreferrer" className="social instagram"><FaInstagram /></a>
            <a href={info.social.facebook || "#"} target="_blank" rel="noopener noreferrer" className="social facebook"><FaFacebookF /></a>
            <a href={info.social.linkedin || "#"} target="_blank" rel="noopener noreferrer" className="social linkedin"><FaLinkedinIn /></a>
            <a href={info.social.youtube || "#"} target="_blank" rel="noopener noreferrer" className="social youtube"><FaYoutube /></a>
          </div>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-column">
          <h4>Quick Links</h4>
          <ul>
            {quickLinks.map((item) => (
              <li key={item.label}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* SERVICES */}
        <div className="footer-column">
          <h4>Services</h4>
          <ul>
            {services.map((item) => (
              <li key={item.label}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* CONTACT */}
        <div className="footer-column contact">
          <h4>Contact Info</h4>

          <div className="contact-item">
            <FiPhone className="contact-icon" />
            <span>{info.phones.join(", ")}</span>
          </div>

          <div className="contact-item">
            <FiMail className="contact-icon" />
            <span>{info.emails.map((e, i) => <span key={e}>{i > 0 && <br />}{e}</span>)}</span>
          </div>

          <div className="contact-item">
            <FiMapPin className="contact-icon" />
            <span>
              {info.address.split("\n").map((line, i) => (
                <span key={i}>{i > 0 && <br />}{line}</span>
              ))}
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}