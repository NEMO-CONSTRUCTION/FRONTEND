import React from 'react'
import { Link } from 'react-router-dom'
import './About.css'
import imgProject from '../../assets/image.png'

export default function About() {
  return (
    <section className="about" id="about">

      <div className="about__container">

        {/* LEFT IMAGE */}
        <div className="about__img-frame">
          <img src={imgProject} alt="Project" className="about__img" />
        </div>

        {/* RIGHT CONTENT */}
        <div className="about__content">

          <span className="about__eyebrow">
            Architectural Precision
          </span>

          <h1 className="about__title">
            <span className="about__title-black">About </span>
            <span className="about__title-gold">Nemo</span><br />
            <span className="about__title-gold">Construction</span>
          </h1>

          <p className="about__body">
         Nemo Construction is committed to delivering high-quality
construction and interior solutions with precision, innovation, and
trust. We transform ideas into reality through expert craftsmanship
and modern techniques, ensuring every project meets the highest
standards.
          </p>

          {/* LIST */}
          <ul className="about__list">
            {[
              "Residential Construction",
              "Commercial Projects",
              "Interior Design"
            ].map((item) => (
              <li key={item} className="about__list-item">

             <span className="about__list-icon">
  <svg viewBox="0 0 24 24" fill="none">
    <path
      d="M7 12L11 16L17 8"
      stroke="currentColor"
      strokeWidth="3"   /* 🔥 bold like figma */
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
</span>
                <span className="about__list-label">{item}</span>

              </li>
            ))}
          </ul>

          {/* BUTTON */}
          <Link to="/services" className="about__btn">
            <span>Learn More</span>

            <svg className="about__btn-icon" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 12H19"
                stroke="#ffffff"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M13 6L19 12L13 18"
                stroke="#ffffff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>

        </div>
      </div>
    </section>
  )
}