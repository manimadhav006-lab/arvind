export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Skill {
  name: string;
  percentage: number;
  category: "Core" | "Analysis" | "Planning";
}

export interface TimelineItem {
  id: string;
  year: string;
  title: string;
  company: string;
  description: string;
  points: string[];
}

export interface Certificate {
  id: string;
  title: string;
  authority: string;
  year: string;
  licenseNumber?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  text: string;
  rating: number;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  image: string;
}
