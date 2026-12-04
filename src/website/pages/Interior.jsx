import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../components/Interior_Hero/HeroInterior";
import OfferInterior from "../../components/OfferInterior/OfferInterior";
import Specializations from "../../components/Specializations/Specializations";
import Interior_Process from "../../components/Interior_Process/Interior_Process";
import Portfolio from "../../components/Portfolio/Portfolio";
import InteriorCTA from "../../components/InteriorCTA/InteriorCTA";
import Footer from "../../components/Footer/Footer";

export default function Interior() {
  return (
    <>
      <Navbar />
      <Hero />
      <OfferInterior />
      <Specializations />
      <Interior_Process />
      <Portfolio />
      <InteriorCTA />
      <Footer />
    </>
  );
}