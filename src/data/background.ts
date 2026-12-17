export interface Entry {
  title: string;
  when?: string;
  text?: string;
}

export const background: { title: string; entries: Entry[] }[] = [
  {
    title: 'Work',
    entries: [
      {
        title: 'Software Engineer, LogiQuad Solutions',
        when: 'Dec 2025 – present',
        text: 'Generative AI features, full-stack platforms, and WordPress and Shopify sites for clients.',
      },
      {
        title: 'Software Engineer Intern, LogiQuad Solutions',
        when: 'Jun 2025 – Dec 2025',
      },
    ],
  },
  {
    title: 'Education',
    entries: [
      {
        title: 'B.Tech, Electronics and Telecommunication',
        when: '2021 – 2025',
        text: 'Vishwakarma Institute of Technology, Pune. GPA 8.22.',
      },
      {
        title: 'Higher Secondary (HSC), Class XII',
        when: '2020 – 2021',
        text: 'Manere Highschool and Junior College. 93.50%.',
      },
    ],
  },
  {
    title: 'IEEE publications',
    entries: [
      {
        title: 'Voice-based Mobile Phone Brand Identification',
      },
      {
        title: 'Customer Segmentation and Prediction with Logistic Regression and Flask Technology',
      },
    ],
  },
  {
    title: 'Awards and certificates',
    entries: [
      {
        title: 'Smart India Hackathon 2023',
        text: 'Finalist, winner in the internal phase.',
      },
      {
        title: 'Certificate of Excellence, Retool Platform',
      },
      {
        title: 'Course certificates',
        text: 'Java Programming; Web Development with HTML, CSS and JavaScript; Git and GitHub; and Cloud Computing, all on Coursera. Also Developing Front-End Apps with React.',
      },
    ],
  },
  {
    title: 'Volunteering',
    entries: [
      {
        title: 'Aatmabodh, VIT Social Welfare and Development Committee',
        text: 'Taught technology to senior citizens in a digital literacy program and helped promote its events.',
      },
    ],
  },
];

export const skills: { title: string; text: string }[] = [
  {
    title: 'Generative AI',
    text: 'Claude API, OpenAI API (GPT-4o, vision, JSON mode), prompt engineering, RAG, Voyage AI embeddings, pgvector, streaming, output validation, human review',
  },
  {
    title: 'AI coding tools',
    text: 'Claude, Cursor, GitHub Copilot and ChatGPT, used in my development workflow',
  },
  {
    title: 'Languages',
    text: 'JavaScript, TypeScript, Python, Java, PHP, SQL',
  },
  {
    title: 'Backend',
    text: 'Node.js, Express, NestJS, FastAPI, Spring Boot, REST APIs',
  },
  {
    title: 'Frontend',
    text: 'React, Next.js, Redux Toolkit, Tailwind CSS, Bootstrap, HTML, CSS',
  },
  {
    title: 'Databases',
    text: 'PostgreSQL, MySQL, MongoDB, Prisma, TypeORM',
  },
  {
    title: 'CMS and stores',
    text: 'WordPress, ACF, WooCommerce, Elementor, Shopify, Craft CMS',
  },
  {
    title: 'Cloud and tools',
    text: 'AWS S3 and SES, Docker, Git, GitHub, GitLab, Postman, Figma, VS Code, Zendesk, LearnWorlds',
  },
  {
    title: 'Fundamentals',
    text: 'Data structures, object-oriented programming, operating systems, database management systems',
  },
];
