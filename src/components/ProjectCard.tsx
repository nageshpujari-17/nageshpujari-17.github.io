import type { Project } from '../data/projects';
import { projectArt } from './projectArt';

export function ProjectCard({ project }: { project: Project }) {
  const { title, art, ai, summary, contributions, sectionId, tech } = project;

  return (
    <article className="card">
      <svg viewBox="0 0 320 150" aria-hidden="true">
        {projectArt[art]}
      </svg>
      <div className="body">
        <h3>{title}</h3>
        {ai && <p className="ai">{ai}</p>}
        <p>{summary}</p>
        {contributions && (
          <details>
            <summary>What I did</summary>
            <ul>
              {contributions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </details>
        )}
        {sectionId && (
          <p className="more">
            <a href={`#${sectionId}`}>See the full project</a>
          </p>
        )}
        <p className="tech">{tech.join(', ')}</p>
      </div>
    </article>
  );
}
