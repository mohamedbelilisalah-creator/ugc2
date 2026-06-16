import PageIntro from "@/components/PageIntro";
import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import Brands from "@/components/sections/Brands";
import Showcase from "@/components/sections/Showcase";
import Services from "@/components/sections/Services";
import Results from "@/components/sections/Results";
import About from "@/components/sections/About";
import ContactCTA from "@/components/sections/ContactCTA";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <PageIntro />
      <ScrollProgress />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Brands />
        <Showcase />
        <Services />
        <Results />
        <About />
        <ContactCTA />
        <Footer />
      </main>
    </>
  );
}
