import { ArrowUp } from "lucide-react";

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="border-t border-white/5 bg-black py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Side: Brand Credits */}
        <div className="text-center md:text-left">
          <span className="font-display font-black text-white text-base tracking-wider uppercase">
            Nishant Pendam
          </span>
          <p className="font-sans text-white/40 text-[10px] sm:text-xs tracking-wider uppercase mt-1">
            © 2026 Nishant Pendam. All rights reserved.
          </p>
        </div>

        {/* Center: Extra Editorial Agency Credits */}
        <div className="hidden lg:block text-center font-mono text-[9px] text-white/20 uppercase tracking-[0.25em]">
          Crafting Cinematic Excellence • Available Worldwide
        </div>

        {/* Right Side: Back to Top */}
        <button
          onClick={handleScrollToTop}
          className="group flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 hover:border-gold hover:bg-gold/5 rounded-full text-[10px] font-mono uppercase tracking-widest text-white/60 hover:text-gold transition-all duration-300"
          title="Scroll Back To Top"
        >
          Back To Top
          <ArrowUp className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
        </button>

      </div>
    </footer>
  );
}
