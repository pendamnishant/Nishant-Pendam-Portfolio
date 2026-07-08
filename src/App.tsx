import ScrollProgressBar from "./components/ScrollProgressBar";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Portfolio from "./components/Portfolio";
import About from "./components/About";
import Services from "./components/Services";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingContact from "./components/FloatingContact";

export default function App() {
  return (
    <div className="relative min-h-screen bg-background text-white selection:bg-gold selection:text-black">
      {/* High-end subtle grain overlay */}
      <div className="noise-overlay" />

      {/* Elegant Dark luxury gold dot pattern grid */}
      <div className="absolute inset-0 opacity-15 pointer-events-none z-0" style={{ backgroundImage: 'radial-gradient(#D4AF37 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }} />

      {/* Elegant Dark luxury soft gold ambient glow top blur */}
      <div className="absolute top-[-5%] left-[-10%] w-[60%] h-[60%] bg-[#D4AF37] opacity-[0.03] blur-[120px] rounded-full pointer-events-none z-0" />

      {/* Decorative vertical ambient lines representing cinematic grids */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 select-none">
        <div className="max-w-7xl mx-auto h-full px-6 flex justify-between opacity-15">
          <div className="w-[1px] h-full bg-gradient-to-b from-white/10 via-white/5 to-transparent" />
          <div className="hidden sm:block w-[1px] h-full bg-gradient-to-b from-white/10 via-white/5 to-transparent" />
          <div className="hidden md:block w-[1px] h-full bg-gradient-to-b from-white/10 via-white/5 to-transparent" />
          <div className="w-[1px] h-full bg-gradient-to-b from-white/10 via-white/5 to-transparent" />
        </div>
      </div>

      {/* Top Scroll Indicator */}
      <ScrollProgressBar />

      {/* Sticky Top Header */}
      <Navbar />

      {/* Fullscreen Atmospheric Hero Banner */}
      <Hero />

      {/* Portfolio Selector Showcase */}
      <Portfolio />

      {/* Profile Bio & Skillsets */}
      <About />

      {/* Technical Production Catalog */}
      <Services />

      {/* Professional Journey Timeline */}
      <Experience />

      {/* Client Brief Coordinates & Interactive Form */}
      <Contact />

      {/* Copyright Footer */}
      <Footer />

      {/* Floating Active Contact Orb */}
      <FloatingContact />
    </div>
  );
}
