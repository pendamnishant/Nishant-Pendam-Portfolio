import { Calendar, Briefcase, Award, Milestone } from "lucide-react";
import { TIMELINE } from "../data";

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 bg-white/[0.01]">
      {/* Background visual graphics */}
      <div className="absolute top-[20%] right-[15%] w-[450px] h-[450px] rounded-full bg-gold/2 blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Section Header Block */}
        <div className="max-w-xl mb-16 text-center mx-auto">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-ping" />
            <span className="font-mono text-xs uppercase tracking-widest text-gold">
              Professional Journey
            </span>
          </div>
          <h2 className="font-display font-black text-4xl md:text-5xl uppercase tracking-tight text-white leading-tight">
            Work <span className="gold-gradient-text italic font-serif lowercase font-normal">and</span> Impact.
          </h2>
          <p className="font-sans text-gray-400 font-light mt-4 text-xs sm:text-sm leading-relaxed">
            Over the years, I've integrated directly into agency boards and worked as a secret weapon for premium creative entities, producing results that scale.
          </p>
        </div>

        {/* Timeline track wrapper */}
        <div className="relative border-l border-white/10 ml-4 md:ml-32 pl-8 md:pl-12 space-y-16">
          {TIMELINE.map((item, index) => (
            <div key={index} className="relative group">
              {/* Timeline Year Indicator Left Side (Responsive) */}
              <div className="hidden md:block absolute right-full mr-12 top-1 text-right w-24">
                <span className="font-mono text-xs text-white/40 group-hover:text-gold transition-colors duration-300 font-bold block mb-1">
                  {item.duration}
                </span>
                <span className="font-mono text-[9px] text-white/25 uppercase tracking-widest block">
                  TENURE
                </span>
              </div>

              {/* Glowing Indicator Dot on the Timeline Track */}
              <div className="absolute -left-[41px] md:-left-[57px] top-1.5 w-6 h-6 rounded-full bg-background border border-white/15 group-hover:border-gold flex items-center justify-center transition-all duration-300">
                <div className="w-2 h-2 rounded-full bg-white/40 group-hover:bg-gold transition-all duration-300" />
              </div>

              {/* Timeline Item Content Card */}
              <div className="glass-card p-6 md:p-8 rounded-2xl border border-white/5 group-hover:border-gold/20 transition-all duration-300">
                {/* Mobile Duration Tag */}
                <div className="inline-block md:hidden mb-2 px-2.5 py-1 bg-white/5 rounded-md font-mono text-[10px] text-gold-light uppercase tracking-wider">
                  {item.duration}
                </div>

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="font-display font-extrabold text-xl md:text-2xl text-white tracking-wide group-hover:text-gold transition-colors duration-300">
                      {item.role}
                    </h3>
                    <p className="font-mono text-xs text-white/50 tracking-wider uppercase mt-1">
                      {item.company}
                    </p>
                  </div>
                </div>

                <p className="font-sans text-sm text-gray-400 font-light leading-relaxed mb-6">
                  {item.description}
                </p>

                {/* Achievements block */}
                <div className="space-y-3.5 border-t border-white/5 pt-5">
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold block mb-2">
                    Key Performance Metrics & Deliverables
                  </span>
                  {item.achievements.map((achievement, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
                      <div className="w-1.5 h-1.5 rounded-full bg-gold mt-1.5 shrink-0" />
                      <p className="font-sans font-light leading-relaxed">
                        {achievement}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
