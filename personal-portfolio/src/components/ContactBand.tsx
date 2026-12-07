import { contactSection, profile, publicUrl } from "@/data/site";

export function ContactBand() {
  return (
    <div className="cta-band rv" id="contact">
      <div>
        <div className="kicker on-blue">{contactSection.kicker}</div>
        <h2>{contactSection.title}</h2>
        <p>{contactSection.lead}</p>
      </div>
      <div className="cta-actions">
        <div className="row">
          <a className="btn btn-white" href={publicUrl(profile.cv)} download>
            <span aria-hidden="true">↓</span> Download CV
          </a>
          <a className="btn btn-outline-w" href={`mailto:${profile.email}`}>
            <span aria-hidden="true">✉</span> Contact me
          </a>
        </div>
        <div className="row">
          <a
            className="btn btn-outline-w"
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            className="btn btn-outline-w"
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        <div className="cta-meta">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <span aria-hidden="true"> · </span>
          {profile.location}
        </div>
      </div>
    </div>
  );
}
