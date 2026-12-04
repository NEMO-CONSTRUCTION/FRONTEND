import Navbar from "../../components/Navbar/Navbar";
import ResHero from "../../components/ResHero/ResHero";
import ResOffer from "../../components/ResOffer/ResOffer";
import Specializations1 from "../../components/Specializations1/Specializations1";
import ResProcess from "../../components/ResProcess/ResProcess";
import ResPortfolio from "../../components/ResPortfolio/ResPortfolio";
import ResCTA from "../../components/ResCTA/ResCTA";
import Footer from "../../components/Footer/Footer";

export default function Residential() {
  return (
    <>
      <Navbar />
      <ResHero />
      <ResOffer />
      <Specializations1 />
      <ResProcess />
      <ResPortfolio />
      <ResCTA />
      <Footer />
    </>
  );
}