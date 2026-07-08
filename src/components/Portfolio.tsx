import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, X, User, Briefcase, Calendar, Film } from "lucide-react";
import { PROJECTS } from "../data";
import { Project } from "../types";

const categories = [
  "All",
  "Motion Graphics",
  "Commercial Ads",
  "Social Media",
  "Podcast",
  "Video Editing"
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="relative py-28 bg-black/40">
      {/* Glow Effect */}
      <div className="absolute top-[30%] left-[5%] w-[400px] h-[400px] rounded-full bg-gold/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-gold" />
              <span className="font-mono text-xs uppercase tracking-widest text-gold">
                Featured Works
              </span>
            </div>
            <h2 className="font-display font-black text-4xl md:text-5xl lg:text-6xl uppercase tracking-tight text-white leading-tight">
              Crafted <span className="gold-gradient-text italic font-serif lowercase font-normal">in</span> Motion.
            </h2>
            <p className="font-sans text-gray-400 font-light mt-4 text-sm md:text-base leading-relaxed">
              Explore a curated selection of commercial advertisements, custom high-fidelity motion graphics designs, and retention-optimized social content engineered for massive growth.
            </p>
          </div>

          {/* Filter Navigation Buttons */}
          <div className="flex flex-wrap gap-2 md:max-w-2xl justify-start md:justify-end">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs font-mono tracking-wider uppercase transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-gold text-black font-semibold shadow-[0_4px_15px_rgba(212,175,55,0.2)]"
                    : "glass-card text-white/60 hover:text-white border border-white/5 hover:border-white/15"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid with Framer Motion AnimatePresence */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setSelectedProject(project)}
                className="group relative cursor-pointer overflow-hidden rounded-2xl glass-card aspect-[4/3] border border-white/5 hover:border-gold/30"
              >
                {/* Thumbnail Image */}
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-full object-cover opacity-70 grayscale group-hover:grayscale-0 group-hover:opacity-40 group-hover:scale-105 transition-all duration-700 ease-[0.16, 1, 0.3, 1]"
                  referrerPolicy="no-referrer"
                />

                {/* Grid Overlay with interactive information */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10 p-6 flex flex-col justify-end">
                  {/* Category Pill */}
                  <div className="mb-3">
                    <span className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-[10px] font-mono uppercase tracking-widest text-gold-light border border-white/5">
                      {project.category}
                    </span>
                  </div>

                  {/* Project Title */}
                  <h3 className="font-display font-bold text-xl md:text-2xl text-white tracking-wide group-hover:text-gold transition-colors duration-300">
                    {project.title}
                  </h3>

                  {/* CTA Text Reveal */}
                  <div className="overflow-hidden h-0 group-hover:h-8 transition-all duration-300 flex items-center gap-2 mt-2">
                    <span className="font-mono text-xs uppercase tracking-widest text-gold">
                      Launch Video Project
                    </span>
                    <Play className="w-3 h-3 text-gold fill-gold" />
                  </div>
                </div>

                {/* Premium Floating Play Badge */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-gold text-black flex items-center justify-center opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-500 ease-[0.16, 1, 0.3, 1] shadow-2xl">
                  <Play className="w-5 h-5 fill-black ml-0.5" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <p className="font-mono text-sm text-white/40">
              No project files found in this category.
            </p>
          </div>
        )}
      </div>

      {/* Cinematic Modal Player Overlay */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6">
            {/* Dark background backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 180 }}
              className="relative w-full max-w-5xl bg-background border border-white/10 rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(214,175,55,0.15)] z-10 flex flex-col lg:flex-row max-h-[90vh]"
            >
              {/* Left Column: Premium HTML5 Video Player */}
              <div className="relative w-full lg:w-2/3 bg-black flex items-center justify-center aspect-video lg:aspect-auto">
                <video
                  src={selectedProject.videoUrl}
                  className="w-full h-full object-contain"
                  controls
                  autoPlay
                  loop
                  playsInline
                />
                {/* Viewport frame decorative details */}
                <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 pointer-events-none">
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold flex items-center gap-1.5">
                    <Film className="w-3 h-3 animate-spin" /> PRO RES SOURCE
                  </span>
                </div>
              </div>

              {/* Right Column: Project Context Information Details */}
              <div className="w-full lg:w-1/3 p-6 md:p-8 flex flex-col justify-between overflow-y-auto max-h-[40vh] lg:max-h-none">
                <div>
                  <div className="flex justify-between items-start gap-4 mb-4">
                    <div>
                      <span className="font-mono text-xs uppercase tracking-widest text-gold block mb-1">
                        {selectedProject.category}
                      </span>
                      <h3 className="font-display font-bold text-2xl text-white tracking-wide">
                        {selectedProject.title}
                      </h3>
                    </div>

                    <button
                      onClick={() => setSelectedProject(null)}
                      className="p-1.5 rounded-full bg-white/5 hover:bg-white/15 hover:text-gold transition-all"
                      aria-label="Close Project Details"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <p className="font-sans text-sm text-gray-400 font-light leading-relaxed mb-6">
                    {selectedProject.description}
                  </p>

                  <div className="space-y-4 border-t border-white/5 pt-6">
                    {selectedProject.client && (
                      <div className="flex items-center gap-3">
                        <User className="w-4 h-4 text-gold/80" />
                        <div>
                          <span className="font-mono text-[10px] text-white/40 uppercase tracking-widest block">
                            Client
                          </span>
                          <span className="text-xs text-white">
                            {selectedProject.client}
                          </span>
                        </div>
                      </div>
                    )}

                    {selectedProject.role && (
                      <div className="flex items-center gap-3">
                        <Briefcase className="w-4 h-4 text-gold/80" />
                        <div>
                          <span className="font-mono text-[10px] text-white/40 uppercase tracking-widest block">
                            My Role
                          </span>
                          <span className="text-xs text-white">
                            {selectedProject.role}
                          </span>
                        </div>
                      </div>
                    )}

                    {selectedProject.duration && (
                      <div className="flex items-center gap-3">
                        <Calendar className="w-4 h-4 text-gold/80" />
                        <div>
                          <span className="font-mono text-[10px] text-white/40 uppercase tracking-widest block">
                            Project Duration
                          </span>
                          <span className="text-xs text-white">
                            {selectedProject.duration}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-white/5">
                  <button
                    onClick={() => {
                      setSelectedProject(null);
                      const element = document.getElementById("contact");
                      if (element) {
                        element.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                    className="w-full bg-gold hover:bg-gold-light text-black py-3 rounded-full font-mono text-xs uppercase tracking-widest font-bold transition-all"
                  >
                    Discuss Similar Project
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
