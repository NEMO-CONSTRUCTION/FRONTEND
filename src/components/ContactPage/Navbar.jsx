import React from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";
import "./Contact_Navbar.css";

const About_Navbar = () => {
  return (
    <div className="navbar">
      <div className="nav-container">

        {/* ===== LEFT (LOGO) ===== */}
        <div className="navbar-left">
          <img src={logo} alt="Nemo Logo" className="logo" />

        
        </div>

        {/* ===== NAV LINKS ===== */}
        <ul className="navbar-links">
  <li><Link to="/">Home</Link></li>
  <li><Link to="/about">About</Link></li>

  <li className="dropdown-parent">
    Services <span className="arrow">▼</span>
  </li>

  <li><Link to="/projects">Project</Link></li>
  <li>Packages</li>
  <li><Link to="/contact">Contact</Link></li>
</ul>

      </div>
    </div>
  );
};

export default Contact_Navbar;