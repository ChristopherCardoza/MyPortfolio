import type { Project } from "@/data/site";
import { publicUrl } from "@/data/site";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <a
      className="card rv"
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
    >
      <div className="shot">
        <img
          src={publicUrl(project.image)}
          alt={project.imageAlt}
          loading="lazy"
          decoding="async"
        />
        <span className="num">{number}</span>
      </div>
      <div className="body">
        <h3>
          {project.title}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M7 17 17 7M8 7h9v9" />
          </svg>
        </h3>
        <p>{project.description}</p>
        <div className="tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <span className="sr-only"> (opens in a new tab)</span>
      </div>
    </a>
  );
}
