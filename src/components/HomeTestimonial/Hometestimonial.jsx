import {
  FaQuoteLeft,
  FaStar,
  FaUserCircle
} from "react-icons/fa";

import "./Hometestimonial.css";
import useSiteContent from "../../website/useSiteContent";

export default function Hometestimonial() {

  const defaultTestimonials = [
    {
      text: "Nemo Construction transformed our home beyond expectations. The quality and finishing were outstanding.",
      name: "Arun Prakash",
      role: "Home Owner"
    },
    {
      text: "Our commercial building was completed on time with perfect execution. Highly professional team!",
      name: "Meena Sharma",
      role: "Business Owner"
    },
    {
      text: "The interior design work was absolutely stunning. Every detail was handled with perfection.",
      name: "Vikram Reddy",
      role: "Architect Client"
    },
    {
      text: "Nemo Construction delivered our dream office space ahead of schedule. Truly impressive execution.",
      name: "Rajesh Kumar",
      role: "Director"
    },
    {
      text: "Highly satisfied with the craftsmanship and attention to detail. Will definitely recommend.",
      name: "Suresh Patel",
      role: "Client"
    }
  ];

  // Managed in Admin > Testimonials (falls back to the list above)
  const testimonials = useSiteContent(
    (c) => c.testimonials.map((t) => ({ text: t.message, name: t.name, role: t.role, rating: t.rating })),
    defaultTestimonials
  );

  return (
    <section className="testimonial-section">

      <h2 className="testimonial-title">
        Client Testimonials
      </h2>

      <div className="testimonial-wrapper">

        {testimonials.map((item, index) => (
          <div className="testimonial-card" key={index}>

            {/* QUOTE ICON */}
            <div className="quote-box">
              <FaQuoteLeft />
            </div>

            {/* STARS */}
            <div className="stars">
              {[...Array(item.rating || 5)].map((_, i) => (
                <FaStar key={i} />
              ))}
            </div>

            {/* TEXT */}
            <p>{item.text}</p>

            {/* USER INFO */}
            <div className="user">
              <FaUserCircle className="avatar-icon" />

              <div>
                <h4>{item.name}</h4>
                <span>{item.role}</span>
              </div>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}