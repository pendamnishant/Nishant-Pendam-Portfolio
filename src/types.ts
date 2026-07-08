export interface Project {
  id: string;
  title: string;
  category: "Motion Graphics" | "Commercial Ads" | "Social Media" | "Podcast" | "Video Editing";
  img: string;
  videoUrl: string;
  description: string;
  duration?: string;
  role?: string;
  client?: string;
}

export interface Skill {
  name: string;
  category: "Software" | "Creative" | "Platform";
}

export interface Service {
  id: string;
  title: string;
  description: string;
  details: string[];
  iconName: string; // Will map to Lucide icons
}

export interface TimelineItem {
  role: string;
  company: string;
  duration: string;
  description: string;
  achievements: string[];
}

export interface StatItem {
  id: string;
  label: string;
  value: number;
  suffix: string;
}
