import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import About from "@/components/About";
import Prices from "@/components/Prices";
import Banners from "@/components/Banners";
import Prepare from "@/components/Prepare";
import Reviews from "@/components/Reviews";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import { serviceItems } from "@/lib/services";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Services totalServices={serviceItems.length} />
        <About />
        <Prices />
        <Banners />
        <Prepare />
        <Reviews />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
