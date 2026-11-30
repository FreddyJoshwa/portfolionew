import { forwardRef, useState } from 'react';
import { projects } from '../data/portfolioData';

/**
 * `progress` (0–1) is this building's share of the overall scroll journey.
 * We split it evenly across the projects so scrolling through the building
 * cycles Project 1 → 2 → 3, as requested.
 */
const ProjectsBuilding = forwardRef(function ProjectsBuilding({ progress = 0 }, ref) {
  const [hovered, setHovered] = useState(false);
  const activeIndex = Math.min(
    projects.length - 1,
    Math.floor(progress * projects.length)
  );
  const project = projects[activeIndex];

  return (
    <div ref={ref} className="building-panel projects-panel" style={{ left: '6%', top: '12%' }}>
      <span className="panel-eyebrow">Building Screens · Building 03</span>
      <h2 className="panel-title">MY MISSIONS</h2>

      <div
        className="project-screen"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{ transform: hovered ? 'scale(1.02)' : 'scale(1)', transition: 'transform 0.25s ease' }}
      >
        <img src={project.image} alt={`${project.name} screenshot`} />
      </div>

      <h3 style={{ fontFamily: 'var(--font-body)', fontWeight: 600, margin: '0.9rem 0 0.3rem' }}>
        {project.name}
      </h3>
      <p style={{ color: 'var(--ink-dim)', fontSize: '0.88rem', lineHeight: 1.55, margin: '0 0 0.4rem' }}>
        {project.description}
      </p>
      <div className="tech-tags">
        {project.tech.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
      <div className="project-links">
        <a href={project.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href={project.demo} target="_blank" rel="noreferrer">
          Live Demo
        </a>
      </div>
      <div className="project-dots">
        {projects.map((p, i) => (
          <span key={p.id} className={i === activeIndex ? 'active' : ''} />
        ))}
      </div>
    </div>
  );
});

export default ProjectsBuilding;
