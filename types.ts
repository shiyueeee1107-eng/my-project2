export enum AppView {
  PROFILE = 'PROFILE',
  EXPERIENCE = 'EXPERIENCE',
  EDUCATION = 'EDUCATION',
  PROJECTS = 'PROJECTS',
  SKILLS = 'SKILLS',
  CONTACT = 'CONTACT',
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location?: string;
  details: string[];
}

export interface EducationItem {
  school: string;
  degree: string;
  period: string;
  details: string[];
  honors?: string;
}