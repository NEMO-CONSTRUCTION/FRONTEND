import "./ContactPage.css";
import { FiPhone, FiMail, FiMapPin, FiClock } from "react-icons/fi";
import { FaInstagram, FaFacebookF, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import useSiteContent from "../../website/useSiteContent";

/* ================= CONTACT DATA ================= */
const defaultContacts = [
  { icon: FiPhone, label: "CALL US", value: "+91 44 2345 6789" },
  { icon: FiMail, label: "EMAIL US", value: "build@nemoconstruction.com" },
  { icon: FiMapPin, label: "VISIT OFFICE", value: "Chennai, Tamil Nadu,\nIndia - 600001" },
  { icon: FiClock, label: "WORKING HOURS", value: "Mon - Sat: 9:00 AM - 6:00 PM" },
];

/* ================= SOCIAL LINKS ================= */
const defaultSocials = [
  {
    icon: FaInstagram,
    alt: "Instagram",
    link: "https://www.instagram.com/nemo_construction_myl?igsh=MXMwcTNreXlmOXYxNw==",
  },
  {
    icon: FaFacebookF,
    alt: "Facebook",
    link: "https://www.facebook.com/share/18CLtD68WH/",
  },
  {
    icon: FaLinkedinIn,
    alt: "LinkedIn",
    link: "https://www.linkedin.com/in/nemo-construction-interior-b674b6401",
  },
  {
    icon: FaYoutube,
    alt: "YouTube",
    link: "https://www.youtube.com/@yourchannel",
  },
];

export default function ContactInfo() {
  // Managed in Admin > Site Settings (falls back to the values above)
  const settings = useSiteContent((c) => c.settings, null);
  const contacts = settings
    ? [
        { icon: FiPhone, label: "CALL US", value: (settings.phones || []).join(", ") || defaultContacts[0].value },
        { icon: FiMail, label: "EMAIL US", value: settings.emails?.[0] || defaultContacts[1].value },
        { icon: FiMapPin, label: "VISIT OFFICE", value: settings.address || defaultContacts[2].value },
        { icon: FiClock, label: "WORKING HOURS", value: settings.workingHours || defaultContacts[3].value },
      ]
    : defaultContacts;
  const socials = defaultSocials.map((s) => {
    const key = s.alt.toLowerCase();
    return settings?.social?.[key] ? { ...s, link: settings.social[key] } : s;
  });

  return (
    <div className="contact-info-card">

      {/* ================= TITLE ================= */}
      <h2 className="contact-info-card__title">Contact Information</h2>

      {/* ================= CONTACT LIST ================= */}
      <ul className="contact-info-card__list">
        {contacts.map((item) => {
          const IconComponent = item.icon;
          return (
            <li key={item.label} className="contact-info-card__item">

              <div className="contact-info-card__icon">
                <IconComponent size={24} color="#F4A62A" />
              </div>

              <div className="contact-info-card__text">
                <span className="contact-info-card__item-label">
                  {item.label}
                </span>

                <p className="contact-info-card__item-value">
                  {item.value.split("\n").map((line, i) => (
                    <span key={i}>
                      {line}
                      {i < item.value.split("\n").length - 1 && <br />}
                    </span>
                  ))}
                </p>
              </div>

            </li>
          );
        })}
      </ul>

      {/* ================= DIVIDER ================= */}
      <div className="contact-info-card__divider" />

      {/* ================= SOCIAL ================= */}
      <div className="contact-info-card__social">
        <span className="contact-info-card__social-label">
          FOLLOW US
        </span>

        <div className="contact-info-card__social-icons">
          {socials.map((s) => {
            const IconComponent = s.icon;
            return (
              <a
                key={s.alt}
                href={s.link}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-info-card__social-link"
                aria-label={s.alt}
              >
                <IconComponent size={20} />
              </a>
            );
          })}
        </div>
      </div>

    </div>
  );
}