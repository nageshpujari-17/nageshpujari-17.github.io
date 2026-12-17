import { lavanAi, lavanDevelopment, lavanFlow } from '../data/featured';
import { PointGrid } from './PointGrid';

export function LavanSchool() {
  return (
    <section id="projects">
      <div className="wrap">
        <div className="lead-head">
          <h2>Lavan School: AI school improvement platform</h2>
          <div>
            <p className="role">Full-stack developer and AI engineer</p>
            <p>
              School leaders in England upload their policies, reports and monitoring notes. The platform
              finds the relevant evidence and drafts self-evaluations, gap analyses, improvement priorities
              and lesson plans, aligned to the Ofsted inspection toolkit. I worked on both the full-stack
              development and the AI integration.
            </p>
          </div>
        </div>

        <div className="feature">
          <h3>AI integration</h3>
        </div>
        <ol className="flow" aria-label="How a draft is produced">
          {lavanFlow.map(({ title, text }) => (
            <li key={title}>
              <strong>{title}</strong>
              {text}
            </li>
          ))}
        </ol>
        <PointGrid points={lavanAi} twoColumns />

        <div className="feature">
          <h3>Full-stack development</h3>
        </div>
        <PointGrid points={lavanDevelopment} twoColumns />

        <p className="stack">
          <b>AI used</b> Claude, RAG, Voyage AI embeddings, pgvector search, prompt engineering
          <br />
          <b>Built with</b> NestJS, TypeScript, PostgreSQL, Prisma, React, AWS S3 and SES
        </p>
      </div>
    </section>
  );
}
