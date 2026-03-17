export interface Bio {
  name: string;
  tagline: string;
  shortBio: string;
  location: string;
  vision: string;
  mission: string;
  howIWork: string;
  whatSuccessLooksLike: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  highlights: string[];
}

export interface Project {
  id: string;
  title: string;
  company: string;
  estimatedAnnualValue: string | null;
  summary: string;
  impact: string[];
  tags: string[];
  liveUrl?: string;
}

export interface Skill {
  name: string;
  level: string;
}

export interface SkillCategory {
  name: string;
  skills: Skill[];
}

export interface Skills {
  categories: SkillCategory[];
}

export interface Education {
  institution: string;
  qualification: string;
  startDate: string;
  endDate: string;
  current: boolean;
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
}

export interface Contact {
  email: string;
  phone: string;
  linkedin: string;
  location: string;
  resumeDownload: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  placeholder?: boolean;
}
