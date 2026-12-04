import Navbar from "../../components/Navbar/Navbar";
import PackHero from "../../components/PackHero/PackHero";
import PackTab from "../../components/PackTab/PackTab";
import PackPrice from "../../components/PackPrice/PackPrice";
import PackCTA from "../../components/PackCTA/PackCTA";
import Footer from "../../components/Footer/Footer";

export default function Package() {
  return (
    <>
      <Navbar />
      <PackHero />

      {/* 🔥 TITLE + TABS SHOULD BE TOGETHER */}
      <PackPrice />   {/* contains "Packages" title */}
      <PackTab />     {/* tabs BELOW title */}

      <PackCTA />
      <Footer />
    </>
  );
}