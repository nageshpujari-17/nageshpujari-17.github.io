export interface Point {
  title: string;
  text: string;
}

export const lavanFlow: Point[] = [
  {
    title: 'Evidence in',
    text: 'Documents and monitoring records are split into chunks',
  },
  {
    title: 'Embed',
    text: 'Voyage AI turns each chunk into a 1024-dimension vector',
  },
  {
    title: 'Retrieve',
    text: 'pgvector finds the closest chunks, within that school only',
  },
  {
    title: 'Draft',
    text: 'Claude writes from those chunks and streams to the screen',
  },
  {
    title: 'Review',
    text: 'Every output is marked as a draft for senior leaders to check',
  },
];

export const lavanAi: Point[] = [
  {
    title: '20+ prompt workflows',
    text: 'Designed system and task prompts for Claude, each with its own role, rules and output format.',
  },
  {
    title: 'Hallucination controls',
    text: 'Claude writes only what the evidence supports, names gaps instead of filling them, and never names staff or pupils or awards a grade.',
  },
  {
    title: 'Criteria testing',
    text: 'Official grade descriptors go into the prompt, and each criterion comes back as met, partial or missing.',
  },
  {
    title: 'Structured output',
    text: 'Ranked priorities and timed action plans return as JSON against defined schemas, with tolerant parsing.',
  },
];

export const lavanDevelopment: Point[] = [
  {
    title: 'Backend features',
    text: 'Built in NestJS and TypeScript, on PostgreSQL with Prisma.',
  },
  {
    title: 'Secure access',
    text: "JWT authentication and role-based access, with each school's data kept separate.",
  },
  {
    title: 'Documents and reports',
    text: 'Evidence files stored in AWS S3, Word report generation, and email through AWS SES.',
  },
  {
    title: 'Streaming interface',
    text: 'Drafts appear in the React interface as they are written, using Server-Sent Events.',
  },
];

export const smartImport: Point[] = [
  {
    title: 'Extraction pipeline',
    text: 'Multi-page, high-detail image input to GPT-4o, returning a fixed JSON schema for property, tenants, terms, bank details and signatures.',
  },
  {
    title: 'Prompts for handwriting',
    text: 'Ink takes priority over printed text, names are never autocorrected, and several tenants on one contract stay separate.',
  },
  {
    title: 'Fewer mixed-up fields',
    text: 'Each bank field is filled only from its own line, then checked in post-processing, with confidence data on the review screen.',
  },
  {
    title: 'No repeat calls',
    text: 'A SHA-256 file fingerprint reuses earlier results, and the cache clears whenever the prompt version changes.',
  },
];

export const portalPlatform: Point[] = [
  {
    title: 'Portals for every role',
    text: 'Responsive portals for landlords, super admins, tenants and caretakers.',
  },
  {
    title: 'Move-in and move-out',
    text: 'Handover workflows with signed protocols at both ends of a tenancy.',
  },
  {
    title: 'Secure access',
    text: "JWT authentication and role-based access, with each landlord's data kept separate.",
  },
  {
    title: 'Audit trail',
    text: 'Audit logging and user activity tracking across the platform.',
  },
  {
    title: 'Automated email',
    text: 'Invitations and notifications sent through AWS SES.',
  },
  {
    title: 'Typed API',
    text: 'Node.js, Express and TypeScript on PostgreSQL with Prisma.',
  },
];
