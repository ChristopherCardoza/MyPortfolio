import { projects, projectsSection } from "@/data/site";

import { ProjectCard } from "./ProjectCard";
import { SectionHeading } from "./SectionHeading";

export function Projects() {
  return (
    <>
      <SectionHeading
        kicker={projectsSection.kicker}
        title={projectsSection.title}
        lead={projectsSection.lead}
      />
      <div className="projects">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </>
  );
}
