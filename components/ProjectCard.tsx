import { ArrowUpRight, Layers3 } from "lucide-react";
import type { Project } from "@/lib/portfolio";

// Inline SVG GitHub icon (lucide-react removed brand icons in newer versions)
function GitHubIcon({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <div className="project-card-top">
        <span className="project-number">{project.number} / PROJECT</span>
        <span className="project-period">{project.period}</span>
      </div>

      <div className="project-icon">
        <Layers3 size={21} />
      </div>

      <div className="project-meta">{project.type}</div>
      <h3>{project.name}</h3>
      <p className="project-description">{project.description}</p>

      <ul className="project-details">
        {project.details.map((detail) => (
          <li key={detail}>{detail}</li>
        ))}
      </ul>

      <div className="tag-list">
        {project.stack.map((item) => (
          <span className="tag" key={item}>
            {item}
          </span>
        ))}
      </div>

      {project.github || project.demo ? (
        <div className="project-links">
          {project.github ? (
            <a href={project.github} target="_blank" rel="noopener noreferrer">
              Source
              <GitHubIcon size={14} />
            </a>
          ) : null}
          {project.demo ? (
            <a href={project.demo} target="_blank" rel="noopener noreferrer">
              Live demo
              <ArrowUpRight size={14} />
            </a>
          ) : null}
        </div>
      ) : (
        <div className="project-links project-links-muted">
          Project details available on request
        </div>
      )}
    </article>
  );
}
