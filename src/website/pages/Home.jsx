
import Navbar from "../../components/Navbar/Navbar";
import HomeHero from "../../components/HomeHero/HomeHero";
import HomeAbout from "../../components/HomeAbout/HomeAbout";
import HomeService from "../../components/HomeService/HomeService";
import HomeProcess from "../../components/HomeProcess/HomeProcess";
import HomeStats from "../../components/HomeStat/HomeStats";
import HomeTestimonial from "../../components/HomeTestimonial/Hometestimonial";
import HomeBlog from "../../components/HomeBlog/HomeBlog";
import HomeCTA from "../../components/HomeCTA/HomeCTA";
import Footer from "../../components/Footer/Footer";


export default function Home() {
  return (
    <>
      <Navbar />
      <HomeHero />
      <HomeAbout />
      <HomeService />
      <HomeProcess />
      <HomeStats />
      <HomeTestimonial />
      <HomeBlog />
      <HomeCTA />
      <Footer />
    </>
  );
}