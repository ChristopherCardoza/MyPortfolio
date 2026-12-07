import { experience, experienceSection, publicUrl } from "@/data/site";

import { SectionHeading } from "./SectionHeading";

export function Experience() {
  return (
    <div className="xp" id="experience">
      <SectionHeading
        kicker={experienceSection.kicker}
        title={experienceSection.title}
        lead={experienceSection.lead}
      />
      <div className="xp-list">
        {experience.map((job) => (
          <article className="xp-card rv" key={`${job.org}-${job.title}`}>
            <div className={job.logo ? "xp-mark has-logo" : "xp-mark"}>
              {job.logo ? (
                <img src={publicUrl(job.logo)} alt="" />
              ) : (
                job.mark
              )}
            </div>
            <div className="xp-head">
              <span className="badge badge-incoming">{job.badge}</span>
              <span className="when">{job.when}</span>
            </div>
            <div>
              <h3>{job.title}</h3>
              <div className="where">{job.org}</div>
              <p className="desc">{job.description}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
