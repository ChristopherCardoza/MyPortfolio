import { education, educationSection, publicUrl } from "@/data/site";

export function Education() {
  return (
    <div className="edu" id="education">
      <div className="rv">
        <div className="kicker">{educationSection.kicker}</div>
        <h2>{educationSection.title}</h2>
        <p className="lead edu-lead">{educationSection.lead}</p>
      </div>
      <div className="timeline">
        {education.map((school) => (
          <article
            key={school.title}
            className={school.planned ? "edu-card next rv" : "edu-card rv"}
          >
            <div className="when">{school.when}</div>
            <h3>
              {school.logo ? (
                <img
                  className="edu-logo"
                  src={publicUrl(school.logo)}
                  alt=""
                />
              ) : null}
              {school.title}
            </h3>
            <div className="where">{school.where}</div>
            <span className="badge">{school.badge}</span>
          </article>
        ))}
      </div>
    </div>
  );
}
