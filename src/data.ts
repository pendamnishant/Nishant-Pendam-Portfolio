import { Project, Skill, Service, TimelineItem, StatItem } from "./types";

export const PROJECTS: Project[] = [
  {
    id: "wepopin-studio",
    title: "WePopin Studio Motion Graphics",
    category: "Motion Graphics",
    img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-glowing-circuit-board-tracks-42211-large.mp4",
    description: "An immersive, futuristic cyber-tech motion graphics system developed for WePopin Studio's brand launch, utilizing procedural vector design and advanced node compositing.",
    duration: "4 Weeks",
    role: "Lead Motion Designer",
    client: "WePopin Studio"
  },
  {
    id: "motion-showreel",
    title: "Motion Graphics Showreel",
    category: "Motion Graphics",
    img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-abstract-glowing-particles-background-loop-41614-large.mp4",
    description: "A showcase of dynamic spatial graphics, gold particle simulations, kinetic typography, and 3D camera projections tracking abstract architectural structures.",
    duration: "Ongoing",
    role: "Motion Graphic Director",
    client: "Self-Published Showcase"
  },
  {
    id: "bino-edit",
    title: "Bino Edit",
    category: "Video Editing",
    img: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=800&auto=format&fit=crop",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-keyboard-and-hands-of-a-video-editor-41865-large.mp4",
    description: "High-paced narrative video editing sequence utilizing invisible speed-ramped transitions, sound-design-led visual cuts, and subtle cinematic chromatic aberrations.",
    duration: "2 Weeks",
    role: "Lead Post-Production Editor",
    client: "Bino Media Group"
  },
  {
    id: "podcast-clip",
    title: "Podcast Clip",
    category: "Podcast",
    img: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?q=80&w=800&auto=format&fit=crop",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-neon-light-from-a-camera-viewfinder-41851-large.mp4",
    description: "Engaging, social-optimized podcast editing layout featuring multi-cam switching, auto-tracking zoom accents, motion caption typography, and audio cleanups.",
    duration: "1 Week",
    role: "Podcast Editor & Graphic Lead",
    client: "The Tech Wave Podcast"
  },
  {
    id: "riyaash-jewellers",
    title: "Riyaash Fine Jewellers Commercial",
    category: "Commercial Ads",
    img: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=800&auto=format&fit=crop",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-cinematic-drone-shot-of-a-misty-forest-42502-large.mp4",
    description: "Luxury commercial advertisement focusing on raw brilliance. Crafted using DaVinci Resolve color pipelines, custom macro flare transitions, and slow-paced acoustic grading.",
    duration: "6 Weeks",
    role: "Cinematographer & Colorist",
    client: "Riyaash Fine Jewellers"
  },
  {
    id: "voya-marketing",
    title: "VOYA Marketing Ad",
    category: "Commercial Ads",
    img: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?q=80&w=800&auto=format&fit=crop",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-urban-traffic-at-night-42244-large.mp4",
    description: "Fast-loading digital agency marketing advertisement that fuses high-energy lifestyle cuts, custom 2D vector graphic overlays, and aggressive compression optimization.",
    duration: "3 Weeks",
    role: "VFX & Motion Graphics Artist",
    client: "VOYA Marketing"
  }
];

export const SKILLS: Skill[] = [
  { name: "Adobe Premiere Pro", category: "Software" },
  { name: "After Effects", category: "Software" },
  { name: "DaVinci Resolve", category: "Software" },
  { name: "Photoshop", category: "Software" },
  { name: "Illustrator", category: "Software" },
  { name: "CapCut", category: "Software" },
  { name: "AI Video Tools", category: "Software" },
  { name: "Cinematic Storytelling", category: "Creative" },
  { name: "Commercial Ads", category: "Creative" },
  { name: "Motion Graphics", category: "Creative" },
  { name: "Color Grading (LUT/Rec.709)", category: "Creative" },
  { name: "Sound Design & Foley", category: "Creative" },
  { name: "Dynamic Typography", category: "Creative" },
  { name: "Instagram & TikTok Algorithms", category: "Platform" },
  { name: "YouTube Content Strategist", category: "Platform" },
  { name: "Awwwards-Level Quality Control", category: "Platform" }
];

export const SERVICES: Service[] = [
  {
    id: "commercial-ads",
    title: "Commercial Ads",
    description: "High-impact, performance-oriented advertising commercials built to captivate international audiences, maximize click-through rates, and elevate luxury positioning.",
    details: ["Brand Positioning & Scripting", "3D Motion Graphic Integration", "Advanced Soundscapes & Mixing", "Cinematic Aspect-Ratio Exports"],
    iconName: "Tv"
  },
  {
    id: "motion-graphics",
    title: "Motion Graphics",
    description: "High-concept vector animations, 3D text layers, character keyframing, and custom intro/outro motion packages matching your aesthetic guidelines precisely.",
    details: ["Kinetic Typographical Assets", "Logo & Icon Reveals", "SVG Web Asset Animations", "Explainer Video Graphics"],
    iconName: "Sparkles"
  },
  {
    id: "video-editing",
    title: "Video Editing",
    description: "Premium post-production workflow handling multicam syncing, flawless speed-ramping, noise removals, seamless cutaways, and advanced color correction.",
    details: ["High-Fidelity Assembly Cuts", "Invisible Frame Transitions", "Sound Effects & Foley Audio", "Comprehensive Rec.709 Grading"],
    iconName: "Film"
  },
  {
    id: "brand-films",
    title: "Brand Films",
    description: "Documentary-style corporate stories and luxury brand campaigns presenting your unique vision with deep emotional resonance and breathtaking visuals.",
    details: ["Artistic Storyboarding", "Mood-Board & Script Alignment", "Color Corrected Cinematic Look", "Multiple Aspect Ratios (9:16, 16:9)"],
    iconName: "Video"
  },
  {
    id: "instagram-reels",
    title: "Instagram Reels & TikToks",
    description: "Attention-grabbing, short-form editing with retention-driven hooks, animated subtitle blocks, high-paced sound effects, and viral trend pacing.",
    details: ["Dynamic Hook Optimizations", "Stylized Floating Subtitles", "Perfect Audio-Sync Transitions", "Algorithm-Friendly Export Presets"],
    iconName: "Smartphone"
  },
  {
    id: "youtube-videos",
    title: "YouTube Videos",
    description: "Full-length episodic editing designed to keep viewer attention retention high, featuring clean lower-thirds, graphic-supported explanations, and sound cues.",
    details: ["Engagement Analytics Auditing", "Premium Custom Thumbnails", "Structured Chapters & Intros", "Subtle Sound FX & Dynamic SFX"],
    iconName: "Youtube"
  },
  {
    id: "color-grading",
    title: "Color Grading & LUT Design",
    description: "Professional colorist workflows inside DaVinci Resolve, handling Rec.709 color space transforms, custom LUT application, and unified skin-tone matches.",
    details: ["DaVinci Resolve PowerGrades", "Unified Skin-Tone Correction", "Cinematic Mood Styling", "Atmospheric Ambient Shading"],
    iconName: "Palette"
  },
  {
    id: "sound-design",
    title: "Sound Design & SFX",
    description: "Multi-layered auditory landscapes that double the impact of visual frames. Features sound design, sub-bass impacts, swishes, risers, and vocal balancing.",
    details: ["Binaural Stereo Pan Design", "Whoosh & Swoosh Impact Accents", "Background Music Equalization", "Professional Vocal Restoration"],
    iconName: "Volume2"
  }
];

export const TIMELINE: TimelineItem[] = [
  {
    role: "Freelance Creative Lead & Video Editor",
    company: "Nishant Pendam Creative",
    duration: "2023 - Present",
    description: "Partnering directly with international agencies, premium luxury brands, and content creators to produce top-tier video campaigns and custom motion graphics.",
    achievements: [
      "Scaled brand visibility for 20+ global clients by generating interactive reels and commercials.",
      "Engineered a customized post-production pipeline that reduced client revision times by 35%.",
      "Directed cinematic showreels that gained collective counts of over 5 million social views."
    ]
  },
  {
    role: "Senior Video Editor & Colorist",
    company: "VOYA Marketing",
    duration: "2021 - 2023",
    description: "Led the post-production department, handling commercials, social ad campaigns, corporate profiles, and promotional media designs.",
    achievements: [
      "Managed editing and color workflows for highly successful digital ads with over $2M in ad spend.",
      "Pioneered DaVinci Resolve color grading protocols to ensure consistent brand identity across multi-platform ads.",
      "Trained junior editors in standard Adobe After Effects asset packaging and dynamic typography."
    ]
  },
  {
    role: "Motion Graphics Designer",
    company: "SG Media",
    duration: "2019 - 2021",
    description: "Crafted vector-based explaining graphics, television style intros, overlay assets, and 3D mockups for broadcast clients.",
    achievements: [
      "Designed and animated 50+ unique brand transition packs utilized in commercial broadcasts.",
      "Optimized motion graphic templates to empower non-technical creators to assemble brand assets quickly.",
      "Awarded Best Agency Motion Designer in 2020 for delivering high-impact broadcast graphic sets."
    ]
  }
];

export const STATS: StatItem[] = [
  { id: "years-experience", label: "Years of Experience", value: 7, suffix: "+" },
  { id: "storytelling", label: "Creative Storytelling", value: 100, suffix: "%" },
  { id: "video-editing", label: "Videos Delivered", value: 350, suffix: "+" },
  { id: "motion-graphics", label: "Motion Graphic assets", value: 120, suffix: "+" },
  { id: "commercial-adv", label: "Commercial Campaigns", value: 45, suffix: "+" }
];
