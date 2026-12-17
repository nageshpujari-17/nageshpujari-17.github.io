import type { ArtName } from '../components/projectArt';

export type ProjectGroup = 'ml' | 'full' | 'cms';

export interface Project {
  title: string;
  art: ArtName;
  groups: ProjectGroup[];
  /** Short label shown when AI or machine learning is part of the project. */
  ai?: string;
  summary: string;
  contributions?: string[];
  /** Id of the page section that covers this project in detail. */
  sectionId?: string;
  tech: string[];
}

export const projectFilters: { id: ProjectGroup | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'ml', label: 'AI and machine learning' },
  { id: 'full', label: 'Full-stack' },
  { id: 'cms', label: 'WordPress and CMS' },
];

export const projects: Project[] = [
  {
    title: 'Property Management Portal',
    art: 'propertyPortal',
    groups: ['ml', 'full'],
    ai: 'AI: GPT-4o vision',
    summary:
      'AI Smart Import for handwritten leases, digital signatures, generated lease PDFs, and portals for landlords, tenants, caretakers and admins.',
    sectionId: 'property-portal',
    tech: ['React', 'Node.js', 'Express', 'TypeScript', 'PostgreSQL', 'Prisma', 'PDFKit', 'AWS SES'],
  },
  {
    title: 'Lavan School',
    art: 'lavanSchool',
    groups: ['ml', 'full'],
    ai: 'AI: Claude and RAG',
    summary:
      'Drafts self-evaluations, improvement plans and lesson plans for school leaders, using only the evidence they upload.',
    sectionId: 'projects',
    tech: ['NestJS', 'TypeScript', 'PostgreSQL', 'pgvector', 'Prisma', 'React', 'AWS'],
  },
  {
    title: 'Debt Collection Platform',
    art: 'debtPlatform',
    groups: ['full'],
    summary:
      'A client app and an admin app on one shared API. Admins import and track cases, manage clients and tasks, and review reports.',
    contributions: [
      'Built the REST API with JWT authentication, role-based access, invitations, password resets and Swagger documentation.',
      'Added case import and export from XLSX files, including Dutch column headers.',
      'Integrated AWS S3 storage and email delivery, and containerised the backend with Docker.',
      'Developed the admin app: statistics dashboard, filters, client, case and task management, and reports.',
    ],
    tech: ['NestJS', 'TypeScript', 'PostgreSQL', 'TypeORM', 'React', 'Vite', 'Tailwind CSS', 'Docker'],
  },
  {
    title: 'CarpeDiem Tours',
    art: 'carpeDiem',
    groups: ['full'],
    summary: 'Ongoing development for a tour booking platform covering multiple European destinations.',
    contributions: [
      'Redesigned the homepage, about, collection and product pages with responsive components.',
      'Built booking widgets, tour filters, promotional banners and interactive galleries.',
      'Developed activity logging for user interactions, bookings and admin actions.',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'MongoDB', 'Payload CMS', 'Tailwind CSS'],
  },
  {
    title: 'Book Store Web App',
    art: 'bookStore',
    groups: ['full'],
    summary:
      'A MERN book store with user authentication, APIs documented and tested in Postman, and a responsive React frontend.',
    tech: ['MongoDB', 'Express', 'React', 'Node.js', 'Postman'],
  },
  {
    title: 'E-Plant House',
    art: 'plantHouse',
    groups: ['full'],
    summary: 'An e-commerce website for buying plants online.',
    tech: ['HTML', 'CSS', 'JavaScript', 'PHP'],
  },
  {
    title: 'Paris Ghost Tours',
    art: 'ghostTours',
    groups: ['cms'],
    summary:
      'A custom WordPress theme built from scratch, turning Figma designs into responsive landing and contact pages. Reusable ACF sections let the team edit content from the dashboard.',
    tech: ['WordPress', 'PHP', 'ACF', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    title: 'Debt Collection Website',
    art: 'debtWebsite',
    groups: ['cms'],
    summary:
      'A Craft CMS site for debt recovery services, with reusable components and a content structure that scales across continent and country pages.',
    tech: ['Craft CMS', 'Twig'],
  },
  {
    title: 'Stand Together Platform',
    art: 'standTogether',
    groups: ['cms'],
    summary:
      'A customised support and learning platform, with a scripted landing page, responsive layouts and better-organised content.',
    tech: ['Zendesk', 'LearnWorlds', 'JavaScript'],
  },
  {
    title: 'Fast Food E-commerce Website',
    art: 'fastFood',
    groups: ['cms'],
    summary: 'A responsive online store with product catalog, shopping cart and checkout.',
    tech: ['WordPress', 'WooCommerce', 'ShopPress', 'Elementor', 'Kata theme'],
  },
  {
    title: 'WordPress Business Websites',
    art: 'businessSites',
    groups: ['cms'],
    summary:
      'Custom themes built from Figma designs, with editable ACF sections and cross-browser support on desktop and mobile.',
    tech: ['WordPress', 'PHP', 'ACF', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    title: 'Voice-Based Mobile Phone Brand Identification',
    art: 'voiceId',
    groups: ['ml'],
    ai: 'ML: Random Forest',
    summary:
      "Identifies a phone's brand from a voice recording, using MFCC audio features and a Random Forest model. Published with IEEE.",
    tech: ['Python', 'MFCC', 'Random Forest'],
  },
  {
    title: 'Customer Churn Prediction Web App',
    art: 'churn',
    groups: ['ml'],
    ai: 'ML: churn prediction',
    summary:
      'A Flask app that predicts customer churn with 92% accuracy, on a dataset of 7,044 entries and 21 features.',
    tech: ['Python', 'Flask'],
  },
];
