import { devpost, projects, projectsSection, publicUrl } from "@/data/site";

import { ProjectCard } from "./ProjectCard";
import { SectionHeading } from "./SectionHeading";

export function Projects() {
  const { project } = devpost;

  return (
    <>
      <SectionHeading
        kicker={projectsSection.kicker}
        title={projectsSection.title}
        lead={projectsSection.lead}
      />
      <div className="projects">
        {projects.map((item, index) => (
          <ProjectCard key={item.title} project={item} index={index} />
        ))}
      </div>

      <div className="devpost">
        <div className="sec-head rv">
          <div>
            <div className="kicker">Devpost</div>
            <h2>{devpost.title}</h2>
          </div>
          <a
            className="btn btn-primary"
            href={devpost.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              className="btn-logo"
              src={publicUrl("logos/devpost.png")}
              alt=""
            />
            Devpost
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        <a
          className="feature rv"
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
            <div className="ribbon" aria-hidden="true">
              <div className="ribbon-track">
                <span>{project.ribbon}</span>
                <span>{project.ribbon}</span>
              </div>
            </div>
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
        <figure className="polaroid-wrap rv">
          <div className="polaroid">
            <img
              src={publicUrl(project.teamPhoto.image)}
              alt={project.teamPhoto.imageAlt}
              width={project.teamPhoto.width}
              height={project.teamPhoto.height}
              loading="lazy"
              decoding="async"
            />
            <figcaption>{project.teamPhoto.caption}</figcaption>
          </div>
        </figure>
      </div>
    </>
  );
}
