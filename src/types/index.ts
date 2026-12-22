export interface Project {
  id: number;
  name: string;
  category: 'Backend';
  description: string;
  longDescription: string;
  features: string[];
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
  image: string;
  gradient: string;
}

export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: string[];
}

export interface ProjectEnquiry {
  id: string;
  name: string;
  email: string;
  project_type: string;
  budget: string;
  message: string;
  status: 'New' | 'Contacted' | 'Completed' | 'Archived';
  created_at: string;
}

export interface ProjectEnquiryInput {
  name: string;
  email: string;
  project_type: string;
  budget: string;
  message: string;
}

export type EnquiryStatus = 'New' | 'Contacted' | 'Completed' | 'Archived';

export const ENQUIRY_STATUSES: EnquiryStatus[] = ['New', 'Contacted', 'Completed', 'Archived'];

export const PROJECT_TYPES = [
  'Backend API',
  'Database Application',
  'Django Application',
  'REST API Integration',
  'Other',
] as const;

export const BUDGET_OPTIONS = [
  'Under ₹5,000',
  '₹5,000 – ₹10,000',
  '₹10,000 – ₹20,000',
  '₹20,000+',
  'Not Sure',
] as const;
