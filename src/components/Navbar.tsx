import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Simple active section highlights
      const sections = ["home", "projects", "about", "services", "contact"];
      const scrollPos = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = ["Home", "Projects", "About", "Services", "Contact"];

  const handleNavClick = (sectionId: string) => {
    setIsOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <header>
      <nav
        id="navbar"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-black/70 backdrop-blur-md py-4 border-b border-white/5"
            : "bg-transparent py-6 border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("home");
            }}
            className="flex flex-col text-left group"
          >
            <span className="font-display font-extrabold text-lg md:text-xl tracking-wider text-white uppercase transition-colors duration-300 group-hover:text-gold">
              Nishant Pendam
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-gold/80 group-hover:text-gold">
              Creative Editor & Motion Artist
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-10">
            {menuItems.map((item) => {
              const secId = item.toLowerCase();
              const isActive = activeSection === secId;
              return (
                <a
                  key={item}
                  href={`#${secId}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(secId);
                  }}
                  className={`relative font-mono text-xs uppercase tracking-widest transition-colors duration-300 hover:text-gold ${
                    isActive ? "text-gold" : "text-white/60"
                  }`}
                >
                  {item}
                  {isActive && (
                    <motion.span
                      layoutId="navActiveLine"
                      className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gold"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <button
              onClick={() => handleNavClick("contact")}
              className="group flex items-center gap-2 border border-gold/40 hover:border-gold bg-transparent hover:bg-gold/5 px-5 py-2.5 rounded-full text-xs font-mono tracking-wider uppercase text-gold transition-all duration-300"
            >
              Start Project
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* Hamburger toggle button */}
          <button
            id="mobile-nav-toggle"
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white/80 hover:text-gold transition-colors p-2"
            aria-label="Toggle Navigation Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 top-[65px] bg-black/95 backdrop-blur-xl z-30 md:hidden flex flex-col justify-between py-16 px-8 border-t border-white/5"
          >
            <div className="flex flex-col gap-8 text-center">
              {menuItems.map((item) => {
                const secId = item.toLowerCase();
                const isActive = activeSection === secId;
                return (
                  <a
                    key={item}
                    href={`#${secId}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(secId);
                    }}
                    className={`font-display font-bold text-3xl tracking-wide uppercase transition-colors ${
                      isActive ? "text-gold" : "text-white/70 hover:text-white"
                    }`}
                  >
                    {item}
                  </a>
                );
              })}
            </div>

            <div className="flex flex-col items-center gap-4 text-center">
              <button
                onClick={() => handleNavClick("contact")}
                className="w-full max-w-[280px] bg-gold hover:bg-gold-light text-black py-4 rounded-full font-mono text-sm tracking-widest uppercase font-bold transition-all"
              >
                Let's Work Together
              </button>
              <span className="font-mono text-xs text-white/40">
                Available for worldwide assignments
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
