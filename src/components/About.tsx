import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "motion/react";
import { Award, Zap, HardDrive, Target, CheckCircle2 } from "lucide-react";
import { SKILLS, STATS } from "../data";

// Simple self-contained high-performance count-up counter
function CountUp({ value, duration = 1.5 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    const startValue = 0;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      const currentVal = Math.floor(progress * (value - startValue) + startValue);
      setCount(currentVal);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [value, duration, isInView]);

  return <span ref={ref}>{count}</span>;
}

export default function About() {
  const [activeCategory, setActiveCategory] = useState<"All" | "Software" | "Creative" | "Platform">("All");

  const filteredSkills =
    activeCategory === "All"
      ? SKILLS
      : SKILLS.filter((s) => s.category === activeCategory);

  return (
    <section id="about" className="relative py-28 bg-white/[0.01]">
      {/* Visual background details */}
      <div className="absolute top-[40%] right-[10%] w-[350px] h-[350px] rounded-full bg-gold-dark/3 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left Column: Vision & Achievements (7 cols) */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-gold" />
              <span className="font-mono text-xs uppercase tracking-widest text-gold">
                The Creative Director
              </span>
            </div>
            
            <h2 className="font-display font-black text-4xl sm:text-5xl uppercase tracking-tight text-white leading-tight mb-8">
              Visual Alchemy <span className="gold-gradient-text italic font-serif lowercase font-normal">for</span> Global Creators.
            </h2>

            <div className="space-y-6 font-sans text-gray-400 font-light text-base leading-relaxed">
              <p>
                I am <span className="text-white font-medium">Nishant Pendam</span>, a high-performance creative editor and motion graphics architect. Over the past <span className="text-gold font-medium">7+ years</span>, I've bridged the gap between raw artistic cinematography and hyper-tuned marketing conversions.
              </p>
              <p>
                Whether trimming sub-second gaps to perfect comedic timing for premium talk shows, calibrating cinematic LUT pipelines for luxury jewelry ads, or designing modular 3D templates, my methodology revolves around one core engine: <span className="text-white font-medium">Creative Storytelling</span>.
              </p>
              <p className="border-l-2 border-gold pl-4 italic text-sm text-gold-light/90">
                "In video editing, sound is the soul and pacing is the pulse. If the viewer notices the edit, we've failed. If they feel the edit, we've triumphed."
              </p>
            </div>

            {/* Dynamic Counter Statistics Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-14">
              {STATS.map((stat) => (
                <div key={stat.id} className="glass-card p-5 rounded-2xl text-left border border-white/5 hover:border-gold/20 transition-all duration-300">
                  <div className="text-3xl md:text-4xl font-display font-black text-white mb-2 tracking-tight flex items-baseline">
                    <CountUp value={stat.value} />
                    <span className="text-gold font-light">{stat.suffix}</span>
                  </div>
                  <div className="font-mono text-[10px] text-white/50 uppercase tracking-widest leading-normal">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Skills & Armament (5 cols) */}
          <div className="lg:col-span-5 glass-card p-6 md:p-8 rounded-3xl border border-white/5">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <HardDrive className="w-4 h-4 text-gold" />
                <h3 className="font-mono text-xs uppercase tracking-widest text-white font-bold">
                  The Armament & Skillsets
                </h3>
              </div>
            </div>

            {/* Skill Category Selector */}
            <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
              {(["All", "Software", "Creative", "Platform"] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-[10px] font-mono uppercase tracking-wider border transition-all ${
                    activeCategory === cat
                      ? "bg-gold/10 text-gold border-gold/40"
                      : "bg-transparent text-white/40 border-white/5 hover:border-white/15"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Structured Skills Grid */}
            <div className="space-y-4">
              {filteredSkills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.04, duration: 0.3 }}
                  className="flex items-center justify-between p-3.5 rounded-xl bg-white/[0.015] hover:bg-white/[0.04] border border-white/[0.03] hover:border-gold/15 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-gold/80 group-hover:text-gold transition-colors" />
                    <span className="font-sans text-xs sm:text-sm font-medium text-white/90 group-hover:text-white transition-colors">
                      {skill.name}
                    </span>
                  </div>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-white/30 group-hover:text-gold-light transition-colors">
                    {skill.category}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Call to action context */}
            <div className="mt-8 pt-6 border-t border-white/5 text-center">
              <p className="font-mono text-[10px] text-white/40 uppercase tracking-widest">
                Optimized for Rec.709 & HDR workflows
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
