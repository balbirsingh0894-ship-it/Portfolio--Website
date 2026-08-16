export interface WorkExperience {
  id: string;
  role: string;
  company: string;
  period: string;
  location?: string;
  category: 'Operations & Insurance' | 'Customer Support & Telecom' | 'Hospitality & Services';
  responsibilities?: string[];
  skillsHighlighted: string[];
}

export interface SkillCategory {
  title: string;
  description: string;
  iconName: string;
  skills: {
    name: string;
    focus: string;
    level: 'Core Strength' | 'Professional Experience' | 'Applied Knowledge' | 'Continuous Exploration';
  }[];
}

export interface AIDigitalSkill {
  title: string;
  tagline: string;
  description: string;
  iconName: string;
  practicalApplications: string[];
  tag: string;
}

export interface ProjectConcept {
  id: string;
  title: string;
  badge: 'Concept / Personal Exploration';
  summary: string;
  iconName: string;
  tags: string[];
  problemStatement: string;
  explorationApproach: string;
  keyOutcomes: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  location?: string;
}

export interface CertificationItem {
  title: string;
  category: string;
}

export interface ContactInfo {
  name: string;
  email: string;
  phone: string;
  phoneDisplay: string;
  location: string;
  linkedinUrl: string;
  roleTitle: string;
}
