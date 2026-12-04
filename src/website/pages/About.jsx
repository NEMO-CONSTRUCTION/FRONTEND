import React from "react";

// Import components
import Navbar from "../../components/Navbar/Navbar";
import About from "../../components/About/About";
import About_CoreValues from "../../components/About_CoreValues/About_CoreValues";
import About_MissionVision from "../../components/About_MissionVision/MissionVision";
import About_CTA from "../../components/About_CTA/About_CTA";
import Footer from "../../components/Footer/Footer";

function AboutPage() {
  return (
    <>
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <About />
       <About_MissionVision />
      {/* Core Values */}
      <About_CoreValues />

      {/* Mission & Vision */}
      

      {/* CTA */}
      <About_CTA />

      {/* Footer */}
      <Footer />
    </>
  );
}

export default AboutPage;