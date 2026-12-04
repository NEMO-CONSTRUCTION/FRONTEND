import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../components/Commercial_Hero/Commercial_Hero";
import Offer from "../../components/Offer/Offer";
import Sectors from "../../components/Sectors/Sectors";
import Process from "../../components/Process/Process";
import Commercial_Portfolio from "../../components/Commercial_Portfolio/Commercial_Portfolio";
import CTA from "../../components/Commercial_CTA/Commercial_CTA";
import Footer from "../../components/Footer/Footer";

function Nemocommercial() {
  return (
    <>
      <Navbar />
      <Hero />
      <Offer />
      <Sectors />
      <Process />
      <Commercial_Portfolio />
      <CTA />
      <Footer />
    </>
  )
}

export default Nemocommercial
