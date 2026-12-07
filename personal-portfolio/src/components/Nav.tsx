import { nav, profile, publicUrl } from "@/data/site";

export function Nav() {
  return (
    <header className="nav">
      <div className="nav-inner">
        <a className="logo" href="#top">
          <span className="logo-mark" aria-hidden="true">
            {profile.mark}
          </span>
          {profile.name}
        </a>
        <nav aria-label="Primary">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="btn btn-primary btn-sm" href={publicUrl(profile.cv)} download>
          Download CV
        </a>
      </div>
    </header>
  );
}
