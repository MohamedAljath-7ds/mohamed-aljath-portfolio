export interface Project {
  id: string;
  name: string;
  category: string;
  status: string;
  statusTone: 'live' | 'wip';
  summary: string;
  description: string;
  tech: string[];
  features: string[];
  highlight: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'cargoflow',
    name: 'CargoFlow',
    category: 'Full-Stack Logistics Management Application',
    status: 'Built',
    statusTone: 'live',
    summary:
      'A logistics management platform covering transportation requests, drivers, deliveries, invoices, and shipment tracking — built end to end.',
    description:
      'CargoFlow is a logistics management platform designed to manage transportation requests, drivers, deliveries, invoices, and shipment tracking. It was built end to end — from database relationships and REST API design through authentication and the user-facing interface.',
    tech: [
      'Java',
      'Spring Boot',
      'Spring Data JPA',
      'PostgreSQL',
      'Angular',
      'JWT Authentication',
      'REST APIs',
    ],
    features: [
      'User authentication with JWT-based security',
      'Driver management',
      'Shipment and transportation requests',
      'Accept, decline, and complete delivery workflows',
      'Shipment tracking',
      'Invoice management',
      'Product, distance, driver, and amount information handling',
      'WhatsApp-based rate confirmation workflow',
      'Administrative email notifications',
    ],
    highlight:
      'Backend architecture, REST API design, database relationships, business logic, authentication, and end-to-end application development.',
  },
  {
    id: 'tokenscope',
    name: 'TokenScope',
    category: 'AI Developer Productivity Platform',
    status: 'In Development / Concept',
    statusTone: 'wip',
    summary:
      'An AI usage monitoring platform concept to help developers understand token consumption across LLM models and providers.',
    description:
      'TokenScope is an AI usage monitoring platform concept designed to help developers understand token consumption across different LLM models and providers. It is currently in development — the capabilities below are the planned direction, not shipped functionality.',
    tech: ['Java', 'Spring Boot', 'Angular', 'Python', 'AI APIs'],
    features: [
      'Token usage monitoring (planned)',
      'Model-wise usage analytics (planned)',
      'Token consumption tracking (planned)',
      'Usage predictions (planned)',
      'Model comparison (planned)',
      'Dashboard for monitoring AI consumption (planned)',
    ],
    highlight:
      'Designing for a real developer need: making AI spend and consumption observable instead of a black box.',
  },
];
