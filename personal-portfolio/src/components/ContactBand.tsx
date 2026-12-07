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
            <svg className="btn-logo" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45C23.2 24 24 23.23 24 22.27V1.73C24 .77 23.2 0 22.23 0z"
              />
            </svg>
            LinkedIn
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            className="btn btn-outline-w"
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg className="btn-logo" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M12 .5C5.37.5.5 5.37.5 12a11.5 11.5 0 0 0 7.86 10.9c.58.1.79-.25.79-.56v-2.17c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.37 18.63.5 12 .5z"
              />
            </svg>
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
