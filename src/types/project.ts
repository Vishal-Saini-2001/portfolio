export type ProjectFilterId =
  | 'all'
  | 'saas-products'
  | 'ai-projects'
  | 'client-projects';

export interface ProjectFilterOption {
  id: ProjectFilterId;
  label: string;
}

export interface TechStackGroups {
  frontend?: string[];
  backend?: string[];
  database?: string[];
  authSecurity?: string[];
  testing?: string[];
  toolsLibraries?: string[];
}

export interface ProjectOverview {
  what: string;
  problem: string;
  audience: string;
  contribution: string;
}

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface ProjectChallenge {
  challenge: string;
  solution: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectTechnicalDetails {
  summary: string;
  highlights: string[];
}

export interface ProjectSeo {
  title: string;
  description: string;
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  filterCategory: Exclude<ProjectFilterId, 'all'>;
  shortDescription: string;
  overview: ProjectOverview;
  thumbnail: string;
  thumbnailAlt: string;
  screenshots: ProjectScreenshot[];
  technologies: TechStackGroups;
  cardTags: string[];
  features: ProjectFeature[];
  technicalDetails: ProjectTechnicalDetails;
  challenges?: ProjectChallenge[];
  liveUrl: string;
  githubUrl?: string;
  featured: boolean;
  displayOrder: number;
  seo: ProjectSeo;
}

export interface DeveloperProfile {
  name: string;
  initials: string;
  title: string;
  experienceShort: string;
  experienceDetail: string;
  education: string;
  availability: string;
  coreTechnologies: string[];
  additionalTechnologies: string[];
  links: {
    linkedin: string;
    github: string;
    portfolio: string;
    resume: string;
    resumeFileName: string;
  };
}
