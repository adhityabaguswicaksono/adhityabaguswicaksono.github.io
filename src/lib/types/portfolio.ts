export interface PortfolioProfile {
  name: string;
  roles: string[];
  introduction: string;
  about: string[];
  email: string;
  linkedin: string;
  github: string;
  contactMessage: string;
  logo: string;
  verified: boolean;
}

export interface ProjectImage {
  src: string;
  alt: string;
  description?: string;
  group?: string;
}

export interface Project {
  id: string;
  title: string;
  categories: string[];
  role: string;
  description: string;
  features: string[];
  technologies: string[];
  layouts: ProjectImage[];
  layoutGroups?: Partial<Record<string, string>>;
  layoutDescription: string;
  url?: string;
  verified: boolean;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  employmentType: string;
  startDate: string;
  endDate: string | null;
  highlights: string[];
  technologies: string[];
  verified: boolean;
}

export interface SkillGroup {
  id: string;
  label: string;
  items: string[];
}
