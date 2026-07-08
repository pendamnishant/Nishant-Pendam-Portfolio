import { ComponentType } from "react";
import { Tv, Sparkles, Film, Video, Smartphone, Youtube, Palette, Volume2, Check } from "lucide-react";
import { SERVICES } from "../data";

// Map string keys to Lucide React component instances
const IconMap: Record<string, ComponentType<{ className?: string }>> = {
  Tv,
  Sparkles,
  Film,
  Video,
  Smartphone,
  Youtube,
  Palette,
  Volume2
};

export default function Services() {
  return (
    <section id="services" className="relative py-28 bg-black/50">
      {/* Background circular lighting mesh */}
      <div className="absolute bottom-[10%] left-[10%] w-[350px] h-[350px] rounded-full bg-gold/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header Block */}
        <div className="max-w-xl mb-16">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            <span className="font-mono text-xs uppercase tracking-widest text-gold">
              Production Catalog
            </span>
          </div>
          <h2 className="font-display font-black text-4xl md:text-5xl lg:text-6xl uppercase tracking-tight text-white leading-tight">
            Elite <span className="gold-gradient-text italic font-serif lowercase font-normal">and</span> Tailored.
          </h2>
          <p className="font-sans text-gray-400 font-light mt-4 text-sm md:text-base leading-relaxed">
            From social retention engineering to television commercials, my technical arsenal covers the full scope of modern media production workflows.
          </p>
        </div>

        {/* Services Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {SERVICES.map((service) => {
            const IconComponent = IconMap[service.iconName] || Tv;
            return (
              <div
                key={service.id}
                className="group glass-card p-6 rounded-2xl flex flex-col justify-between border border-white/5 hover:border-gold/30 hover:bg-white/[0.03] transition-all duration-300"
              >
                <div>
                  {/* Icon Block with subtle glow */}
                  <div className="w-12 h-12 rounded-xl bg-white/[0.02] border border-white/10 group-hover:border-gold/40 flex items-center justify-center mb-6 text-white group-hover:text-gold transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.5)]">
                    <IconComponent className="w-5 h-5" />
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-display font-bold text-lg text-white mb-3 group-hover:text-gold-light transition-colors duration-300 uppercase tracking-wide">
                    {service.title}
                  </h3>
                  <p className="font-sans text-xs text-gray-400 font-light leading-relaxed mb-6 group-hover:text-gray-300 transition-colors">
                    {service.description}
                  </p>
                </div>

                {/* Sub Bulletpoints Offerings */}
                <ul className="space-y-2 border-t border-white/5 pt-5 mt-auto">
                  {service.details.map((detail, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-[10px] sm:text-xs text-gray-500 group-hover:text-gray-400 transition-colors">
                      <Check className="w-3.5 h-3.5 text-gold shrink-0" />
                      <span className="font-sans tracking-wide truncate">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
