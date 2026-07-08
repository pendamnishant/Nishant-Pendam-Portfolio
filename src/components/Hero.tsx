import { motion } from "motion/react";
import { ArrowDown, Play, FileVideo } from "lucide-react";

export default function Hero() {
  const handleScrollTo = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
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

  // Stagger configurations for entrance
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const glowVariants = {
    animate1: {
      scale: [1, 1.1, 0.95, 1.05, 1],
      x: [0, 50, -30, 20, 0],
      y: [0, -40, 60, -30, 0],
      transition: {
        duration: 15,
        repeat: Infinity,
        ease: "easeInOut"
      }
    },
    animate2: {
      scale: [1, 0.9, 1.15, 1, 0.9],
      x: [0, -60, 40, -20, 0],
      y: [0, 50, -50, 40, 0],
      transition: {
        duration: 18,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <section
      id="home"
      className="relative w-full h-screen min-h-[650px] flex items-center justify-center overflow-hidden bg-background px-6"
    >
      {/* Cinematic animated background - Glowing gold arrays */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 select-none">
        <motion.div
          variants={glowVariants}
          animate="animate1"
          className="absolute -top-[10%] -left-[10%] w-[50vw] h-[50vw] rounded-full bg-gold/5 blur-[100px]"
        />
        <motion.div
          variants={glowVariants}
          animate="animate2"
          className="absolute bottom-0 right-[5%] w-[45vw] h-[45vw] rounded-full bg-gold-dark/5 blur-[120px]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)] opacity-30" />
      </div>

      {/* Hero content */}
      <div className="relative max-w-5xl mx-auto text-center z-10 pt-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Subheader category token */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border border-gold/10 hover:border-gold/30 transition-all mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
            <span className="font-mono text-[10px] md:text-xs uppercase tracking-[0.25em] text-gold-light font-medium">
              Creative Video Editor & Motion Graphics Artist
            </span>
          </motion.div>

          {/* Majestic title heading with Playfair/Syne font combinations */}
          <motion.h1
            variants={itemVariants}
            className="font-display font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-white leading-[1.1] mb-6 select-none"
          >
            I Create <span className="gold-gradient-text italic font-serif font-semibold">Cinematic</span> Videos
            <br />
            That Grow Brands.
          </motion.h1>

          {/* Structured bio/subheading */}
          <motion.p
            variants={itemVariants}
            className="font-sans text-gray-400 font-light text-base sm:text-lg md:text-xl max-w-3xl leading-relaxed mb-12 select-none"
          >
            Professional Video Editor specializing in <span className="text-white font-medium">Motion Graphics</span>,{" "}
            <span className="text-white font-medium">Commercial Ads</span>, Reels, Social Media Content, and{" "}
            <span className="text-white font-medium">Brand Films</span>. Bringing elite aesthetic quality that triggers audience growth.
          </motion.p>

          {/* Action Call to Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center gap-5 w-full sm:w-auto"
          >
            <button
              onClick={() => handleScrollTo("projects")}
              className="group flex items-center justify-center gap-2.5 w-full sm:w-auto bg-gold hover:bg-gold-light text-black font-semibold text-sm tracking-wider uppercase px-8 py-4.5 rounded-full shadow-[0_4px_20px_rgba(212,175,55,0.25)] hover:shadow-[0_8px_30px_rgba(212,175,55,0.4)] transition-all duration-300 transform active:scale-95 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-black text-black" />
              View Portfolio
            </button>
            <button
              onClick={() => handleScrollTo("contact")}
              className="group flex items-center justify-center gap-2.5 w-full sm:w-auto glass-card hover:bg-white/5 border border-white/10 hover:border-white/30 text-white font-semibold text-sm tracking-wider uppercase px-8 py-4.5 rounded-full transition-all duration-300 transform active:scale-95 cursor-pointer"
            >
              <FileVideo className="w-4 h-4 text-gold" />
              Hire Me
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating indicators / Scroll hint */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ delay: 1.5, duration: 2, repeat: Infinity }}
        onClick={() => handleScrollTo("projects")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer z-10 group opacity-50 hover:opacity-100 transition-opacity duration-300"
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-white/50 group-hover:text-gold transition-colors">
          Explore Projects
        </span>
        <ArrowDown className="w-4 h-4 text-gold" />
      </motion.div>
    </section>
  );
}
