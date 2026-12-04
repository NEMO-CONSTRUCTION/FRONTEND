import React, { useState } from "react";
import logo from "../../assets/logo.png";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [serviceOpen, setServiceOpen] = useState(false);

  return (
    <div className="navbar">
      <div className="nav-container">

        {/* LOGO */}
        <div className="navbar-left">
          <img src={logo} alt="Nemo Logo" className="logo" />
        </div>

        {/* HAMBURGER */}
        <div
          className={`hamburger ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* NAV LINKS */}
        <ul className={`navbar-links ${menuOpen ? "open" : ""}`}>

          <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
          <li><Link to="/about" onClick={() => setMenuOpen(false)}>About</Link></li>

          {/* SERVICES DROPDOWN (MOVED BEFORE PROJECT) */}
          <li className={`dropdown-parent ${serviceOpen ? "open" : ""}`}>
            <span
              className="dropdown-trigger"
              onClick={() => setServiceOpen(!serviceOpen)}
            >
              Services
              <span className="arrow">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M6 9L12 15L18 9"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </span>

            <div className={`dropdown-menu ${serviceOpen ? "show" : ""}`}>
              <Link to="/nemocommercial" onClick={() => setMenuOpen(false)}>
                Commercial Construction
              </Link>
              <Link to="/residential" onClick={() => setMenuOpen(false)}>
                Residential Construction
              </Link>
              <Link to="/interior" onClick={() => setMenuOpen(false)}>
                Interior Design
              </Link>
            </div>
          </li>

          {/* PROJECT AFTER SERVICES */}
          <li><Link to="/projects" onClick={() => setMenuOpen(false)}>Project</Link></li>

          <li><Link to="/package" onClick={() => setMenuOpen(false)}>Packages</Link></li>
          <li><Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link></li>

        </ul>
      </div>
    </div>
  );
};

export default Navbar;