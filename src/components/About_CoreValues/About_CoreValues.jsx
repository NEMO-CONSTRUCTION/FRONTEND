import React, { useEffect, useRef } from "react";
import "./About_CoreValues.css";

import {
  FaShieldAlt,
  FaHandshake,
  FaClock,
  FaLightbulb,
} from "react-icons/fa";

const VALUES = [
  {
    id: 1,
    icon: <FaShieldAlt />,
    title: "Quality",
    desc: "Uncompromising standards in every brick laid and every joint finished.",
    dark: true,
  },
  {
    id: 2,
    icon: <FaHandshake />,
    title: "Integrity",
    desc: "Transparent processes and honest communication at every project stage.",
    dark: false,
  },
  {
    id: 3,
    icon: <FaClock />,
    title: "Commitment",
    desc: "On-time delivery ensuring your timeline remains our absolute priority.",
    dark: true,
  },
  {
    id: 4,
    icon: <FaLightbulb />,
    title: "Innovation",
    desc: "Modern techniques for sustainable and future-proof building solutions.",
    dark: false,
  },
];

export default function AboutCoreValues() {

  const cardsRef = useRef([]);
  const headerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.2 }
    );

    // 🔥 Observe cards
    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    // 🔥 Observe header (YOU MISSED THIS)
    if (headerRef.current) {
      observer.observe(headerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="cv">
      <div className="cv__inner">

        {/* Header */}
        <div ref={headerRef} className="cv__header">
          <p className="cv__eyebrow">FOUNDATIONAL PILLARS</p>
          <h2 className="cv__heading">Our Core Values</h2>
        </div>

        {/* Cards */}
        <div className="cv__grid">
          {VALUES.map((v, i) => (
            <div
              key={v.id}
              ref={(el) => (cardsRef.current[i] = el)}
              className={`cv__card ${
                v.dark ? "cv__card--dark" : "cv__card--light"
              }`}
            >
              <div className="cv__icon-bg">{v.icon}</div>

              <h3 className="cv__card-title">{v.title}</h3>
              <p className="cv__card-desc">{v.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}