import { useState } from 'react';
import { projectFilters, projects } from '../data/projects';
import { ProjectCard } from './ProjectCard';

export function AllProjects() {
  const [filter, setFilter] = useState<(typeof projectFilters)[number]['id']>('all');
  const visible = projects.filter(({ groups }) => filter === 'all' || groups.includes(filter));

  return (
    <section id="all-projects">
      <div className="wrap">
        <div className="cards-head">
          <h2>All projects</h2>
          <div className="filters" role="group" aria-label="Filter projects">
            {projectFilters.map(({ id, label }) => (
              <button key={id} type="button" aria-pressed={id === filter} onClick={() => setFilter(id)}>
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="cards">
          {visible.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
