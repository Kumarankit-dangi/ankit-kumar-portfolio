import type { Project, Service, SkillCategory } from '@/types';

/**
 * Projects — replace the LIVE_URL and GITHUB_URL placeholders with your real links.
 * Replace the `image` field with real screenshots placed in /public/projects/.
 */
export const PROJECTS: Project[] = [
  {
    id: 1,
    name: 'Ledger',
    category: 'Backend',
    description:
      'A Python backend project for managing ledger records and database-driven application workflows.',
    longDescription:
      'Ledger is a Python-based backend application focused on structured record management and database operations. It demonstrates backend development principles including data modeling, CRUD workflows, validation, and maintainable application logic.',
    features: [
      'Structured ledger record management',
      'Database-backed CRUD workflows',
      'Python Object-Oriented design',
      'Input validation and error handling',
      'Backend-focused application architecture',
    ],
    technologies: ['Python', 'SQL', 'Django', 'REST APIs'],
    liveUrl: '',
    githubUrl: '',
    image: '/projects/medical-shop.svg',
    gradient: 'from-emerald-500/20 to-teal-500/20',
  },
  {
    id: 2,
    name: 'Multi-Tenant Billing and Invoice API',
    category: 'Backend',
    description:
      'Backend REST APIs for invoice and transaction workflows in a multi-tenant billing system.',
    longDescription:
      'A practical backend API project involving invoice updates, invoice deletion, tenant isolation, request validation, and idempotency handling. MongoDB is used to manage invoice and transaction data, with API behavior tested through Postman.',
    features: [
      'Update and delete invoice REST APIs',
      'Tenant isolation and request validation',
      'Idempotency handling',
      'MongoDB invoice and transaction data',
      'Postman endpoint testing',
    ],
    technologies: ['Python', 'REST APIs', 'MongoDB', 'Postman'],
    liveUrl: '',
    githubUrl: '',
    image: '/projects/job-portal.svg',
    gradient: 'from-purple-500/20 to-pink-500/20',
  },
];

export const PROJECT_FILTERS = ['All', 'Backend'] as const;

export const SERVICES: Service[] = [
  {
    id: 'business-website',
    icon: 'Building2',
    title: 'Business Websites',
    description:
      'Modern responsive websites designed to give businesses a professional online presence.',
  },
  {
    id: 'landing-page',
    icon: 'LayoutTemplate',
    title: 'Landing Pages',
    description:
      'High-quality landing pages for products, services, campaigns and businesses.',
  },
  {
    id: 'react-website',
    icon: 'Atom',
    title: 'React Websites',
    description:
      'Modern interactive React applications with clean component architecture.',
  },
  {
    id: 'ecommerce',
    icon: 'ShoppingCart',
    title: 'E-Commerce Websites',
    description:
      'Customer-friendly online stores with product showcases and shopping experiences.',
  },
  {
    id: 'website-fix',
    icon: 'Wrench',
    title: 'Website Fixes & Improvements',
    description:
      'Fix responsiveness, UI problems, JavaScript issues and website bugs.',
  },
  {
    id: 'deployment',
    icon: 'Rocket',
    title: 'Deployment & Setup',
    description:
      'Deploy websites through GitHub and Vercel and help configure domains.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Programming',
    icon: 'Code2',
    skills: ['Python', 'Object-Oriented Programming', 'Data Structures and Algorithms'],
  },
  {
    title: 'Python Backend',
    icon: 'Server',
    skills: ['Django', 'Django REST Framework', 'REST API Development', 'CRUD Operations', 'Authentication', 'MVT Architecture'],
  },
  {
    title: 'Database',
    icon: 'Database',
    skills: ['SQL', 'MySQL', 'MongoDB'],
  },
  {
    title: 'API Testing',
    icon: 'Wrench',
    skills: ['Postman', 'HTTP Methods', 'Status Codes', 'Request and Response Validation'],
  },
  {
    title: 'Tools',
    icon: 'Wrench',
    skills: ['Git', 'GitHub', 'VS Code'],
  },
  {
    title: 'Python Concepts',
    icon: 'Code2',
    skills: ['Exception Handling', 'File Handling', 'Modules and Packages', 'Debugging', 'Error Handling'],
  },
];

export const FOCUS_AREAS = [
  'Python Programming',
  'Backend Application Development',
  'REST API Development',
  'Database Management',
  'Django and Django REST Framework',
  'Problem-Solving',
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understand the business, target audience and requirements.',
    icon: 'Search',
  },
  {
    number: '02',
    title: 'Design',
    description: 'Create a clean and user-friendly interface.',
    icon: 'PenTool',
  },
  {
    number: '03',
    title: 'Develop',
    description: 'Build the website using modern technologies.',
    icon: 'Code2',
  },
  {
    number: '04',
    title: 'Deploy',
    description: 'Test, optimize and deploy the final website.',
    icon: 'Rocket',
  },
];

export const WHY_WORK_WITH_ME = [
  {
    icon: 'Sparkles',
    title: 'Clean Design',
    description: 'Responsive and professional interfaces.',
  },
  {
    icon: 'Smartphone',
    title: 'Responsive Development',
    description: 'Works across mobile, tablet and desktop.',
  },
  {
    icon: 'Briefcase',
    title: 'Business-Focused',
    description: 'Focus on solving real business needs.',
  },
  {
    icon: 'MessageSquare',
    title: 'Clear Communication',
    description: 'Simple and transparent communication.',
  },
  {
    icon: 'TrendingUp',
    title: 'Continuous Improvement',
    description: 'Always improving development skills and technology knowledge.',
  },
];

export const TRUST_CARDS = [
  {
    icon: 'Palette',
    title: 'Modern Design',
    description: 'Professional and user-friendly interfaces.',
  },
  {
    icon: 'Smartphone',
    title: 'Responsive',
    description: 'Works across mobile, tablet and desktop.',
  },
  {
    icon: 'Briefcase',
    title: 'Business Focused',
    description: 'Designed around real business requirements.',
  },
  {
    icon: 'Layers',
    title: 'Full-Stack',
    description: 'Frontend, backend and database integration.',
  },
];

/**
 * Maps a service card's label to the matching Project Type option in the contact form.
 */
export const SERVICE_TO_PROJECT_TYPE: Record<string, string> = {
  'Business Websites': 'Business Website',
  'Landing Pages': 'Landing Page',
  'React Websites': 'React Website',
  'E-Commerce Websites': 'E-Commerce',
  'Website Fixes & Improvements': 'Website Fix',
  'Deployment & Setup': 'Other',
};
