import React, { useState } from "react";
import "./Our_Projects.css";
import useSiteContent from "../../website/useSiteContent";
import { assetUrl } from "../../services/api";

/* 🔥 RESIDENTIAL */
import r1 from "../../assets/ress1.png";
import r2 from "../../assets/ress2.png";
import r3 from "../../assets/ress3.png";
import r4 from "../../assets/ress4.png";
import r5 from "../../assets/ress5.png";
import r6 from "../../assets/ress6.png";

/* 🔥 COMMERCIAL */
import c1 from "../../assets/comm1.png";
import c2 from "../../assets/comm2.png";
import c3 from "../../assets/comm3.png";
import c4 from "../../assets/comm4.png";
import c5 from "../../assets/comm5.png";
import c6 from "../../assets/comm6.png";

/* 🔥 INTERIOR */
import i1 from "../../assets/project1.png";
import i2 from "../../assets/project2.png";
import i3 from "../../assets/project3.png";
import i4 from "../../assets/project4.png";
import i5 from "../../assets/project5.png";
import i6 from "../../assets/project6.png";

const filters = [
  "Residential Construction",
  "Commercial Construction",
  "Interior Design",
];

const defaultProjectsData = {
  "Residential Construction": [r1, r2, r3, r4, r5, r6],
  "Commercial Construction": [c1, c2, c3, c4, c5, c6],
  "Interior Design": [i1, i2, i3, i4, i5, i6],
};

const CATEGORY_LABELS = {
  residential: "Residential Construction",
  commercial: "Commercial Construction",
  interior: "Interior Design",
};

export default function Projects() {
  const [active, setActive] = useState("Residential Construction");

  // Managed in Admin > Projects (falls back to the images above)
  const projectsData = useSiteContent(
    (c) => {
      if (!c.projects.length) return null;
      const grouped = Object.fromEntries(filters.map((f) => [f, []]));
      c.projects.forEach((p) => grouped[CATEGORY_LABELS[p.category]]?.push(assetUrl(p.image)));
      return grouped;
    },
    defaultProjectsData
  );

  return (
    <section className="projects-section">
      <div className="projects-container">

        <h2 className="projects-title">Excellence in Every Scale</h2>

        <p className="projects-subtitle">
          Filter through our diverse portfolio of structural
          achievements and design innovations.
        </p>

        {/* FILTER */}
        <div className="projects-filter">
          {filters.map((item) => (
            <button
              key={item}
              className={`projects-filter-btn ${active === item ? "active" : ""}`}
              onClick={() => setActive(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {/* GRID */}
        <div className="projects-grid">
          {(projectsData[active] || []).map((img, index) => (
            <div className="project-card" key={index}>
              <img src={img} alt="project" />

              
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}