import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquareCode } from "lucide-react";

export default function FloatingContact() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show the button when scrolled more than 300px
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = contactSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          id="floating-hire-me"
          initial={{ opacity: 0, scale: 0.8, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 30 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          onClick={handleScrollToContact}
          className="fixed bottom-6 right-6 z-40 group flex items-center gap-2.5 bg-gold hover:bg-gold-light text-black pl-4 pr-5 py-3.5 rounded-full shadow-[0_10px_30px_rgba(212,175,55,0.3)] hover:shadow-[0_15px_40px_rgba(212,175,55,0.45)] transition-all duration-300 transform active:scale-95 cursor-pointer"
        >
          {/* Status Indicator pulse */}
          <div className="relative w-2 h-2 rounded-full bg-black shrink-0">
            <span className="absolute inset-0 rounded-full bg-black animate-ping opacity-75" />
          </div>

          <MessageSquareCode className="w-4.5 h-4.5 text-black" />

          <span className="font-mono text-xs uppercase tracking-widest font-black text-black">
            Hire Me
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
