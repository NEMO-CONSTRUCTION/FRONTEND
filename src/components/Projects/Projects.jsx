import React, { useState } from "react";
import "./Projects.css";

import p1 from "../../assets/project1.png";
import p2 from "../../assets/project2.png";
import p3 from "../../assets/project3.png";
import p4 from "../../assets/project4.png";
import p5 from "../../assets/project5.png";
import p6 from "../../assets/project6.png";

const filters = [
  "Residential Construction",
  "Commercial Construction",
  "Interior Design",
];

const projects = [
  { category: "Interior Design", img: p1 },
  { category: "Interior Design", img: p2 },
  { category: "Interior Design", img: p3 },
  { category: "Interior Design", img: p4 },
  { category: "Interior Design", img: p5 },
  { category: "Interior Design", img: p6 },
];

const Projects = () => {
  const [active, setActive] = useState("Interior Design");

  const filteredProjects =
    active === "All"
      ? projects
      : projects.filter((p) => p.category === active);

  return (
    <section className="projects-section">
      <div className="container">

        <h2 className="title">Excellence in Every Scale</h2>

        <p className="subtitle">
          Filter through our diverse portfolio of structural
          achievements and design innovations.
        </p>

        <div className="filter-bar">
          {filters.map((item) => (
            <button
              key={item}
              className={`filter-btn ${active === item ? "active" : ""}`}
              onClick={() => setActive(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((proj, index) => (
            <div className="card" key={index}>
              <img src={proj.img} alt="project" />

              <span className="badge">
                {proj.category}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;