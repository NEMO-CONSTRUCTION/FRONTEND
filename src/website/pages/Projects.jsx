import React from "react";

// Import components
import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../components/Hero/Hero";
import Our_Projects from "../../components/Our_Projects/Our_Projects";
import Proj_CTA from "../../components/Proj_CTA/Proj_CTA";
import Footer from "../../components/Footer/Footer";

function ProjectsPage() {
  return (
    <>
      <Navbar />
      <Hero />
      <Our_Projects />
      <Proj_CTA />
      <Footer />
    </>
  );
}

export default ProjectsPage;