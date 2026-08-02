import ParticleBackground from "@/components/ParticleBackground";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import WhyChooseUs from "@/components/WhyChooseUs";
import Process from "@/components/Process";
import EstimatorWidget from "@/components/EstimatorWidget";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#0B0F19] text-white">
      {/* Background Interactive Canvas */}
      <ParticleBackground />

      {/* Glassmorphic Navigation Header */}
      <Navbar />

      {/* Main Sections */}
      <Hero />
      <Services />
      <Portfolio />
      <WhyChooseUs />
      <Process />
      <EstimatorWidget />
      <Contact />

      {/* Footer */}
      <Footer />
    </main>
  );
}
