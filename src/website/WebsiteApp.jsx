import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";

import AboutPage from "./pages/About";
import ProjectsPage from "./pages/Projects";
import ContactPage from "./pages/Contact";
import Home from "./pages/Home";
import Package from "./pages/Package";
import Nemocommercial from "./pages/Nemocommercial";
import Residential from "./pages/Residential";
import Interior from "./pages/Interior";
import Services from "./pages/Services";

/* 🔥 SCROLL TO TOP COMPONENT (INLINE) */
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);   // 🔥 instant top
  }, [pathname]);

  return null;
}

function WebsiteApp() {
  return (
    <>

      {/* 🔥 ONLY ADDED THIS */}
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<Services />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/home" element={<Home />} />
        <Route path="/package" element={<Package />} />
        <Route path="/nemocommercial" element={<Nemocommercial />} />
        <Route path="/residential" element={<Residential />} />
        <Route path="/interior" element={<Interior />} />
      </Routes>

    </>
  );
}

export default WebsiteApp;