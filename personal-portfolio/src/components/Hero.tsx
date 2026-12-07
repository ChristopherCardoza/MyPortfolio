import { useRef } from "react";

import { hero, heroTags, profile, publicUrl } from "@/data/site";
import { useHeroScroll } from "@/hooks/useHeroScroll";

import { FloatingLogos } from "./FloatingLogos";

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  useHeroScroll(heroRef);

  return (
    <section className="hero" id="top" ref={heroRef}>
      <div className="stage" id="stage">
        <div className="grid-bg" aria-hidden="true" />
        <div className="halo" id="halo" aria-hidden="true" />
        <FloatingLogos />

        <div className="copy" id="copy">
          <div className="eyebrow cta-fade" id="eyebrow">
            <span className="dot" aria-hidden="true" />
            {hero.availability}
          </div>
          <h1 id="name">
            {hero.firstName}
            <br />
            <span>{hero.lastName}</span>
          </h1>
          <p className="sub cta-fade" id="sub">
            {hero.summaryLead}
            {hero.stack.map((item, index) => {
              const separator =
                index === 0
                  ? " "
                  : index === hero.stack.length - 1
                    ? " and "
                    : ", ";
              return (
                <span key={item}>
                  {separator}
                  <strong>{item}</strong>
                </span>
              );
            })}
            .
          </p>
          <div className="cta cta-fade" id="cta">
            <a className="btn btn-primary" href={hero.primaryHref}>
              {hero.primaryCta} <span aria-hidden="true">→</span>
            </a>
            <a className="btn btn-ghost" href={publicUrl(profile.cv)} download>
              Download CV
            </a>
          </div>
        </div>

        <div className="photo" id="photo">
          <img
            src={publicUrl(profile.photo)}
            alt={profile.photoAlt}
            width={612}
            height={1111}
          />
        </div>

        <div className="tags-row">
          {heroTags.map((tag) => (
            <div
              key={tag.id}
              className={`tag ${tag.side}`}
              id={tag.id}
              aria-hidden="true"
            >
              <small>{tag.kicker}</small>
              {tag.lines.map((line, lineIndex) => (
                <span key={line}>
                  {lineIndex > 0 ? <br /> : null}
                  {line}
                </span>
              ))}
            </div>
          ))}
        </div>

        <div className="scrollcue" id="cue" aria-hidden="true">
          <i />
          Scroll
        </div>
      </div>
    </section>
  );
}
