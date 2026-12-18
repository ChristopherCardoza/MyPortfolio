"use client";

import { useEffect, useRef } from "react";

import { creativityScenes, creativitySection, publicUrl } from "@/data/site";

import { SectionHeading } from "./SectionHeading";

export function Creativity() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const shifts = Array.from(root.querySelectorAll<HTMLElement>(".scene-shift"));
    let frame = 0;

    const clear = () => {
      for (const el of shifts) el.style.transform = "";
    };

    const update = () => {
      frame = 0;
      if (reduced.matches) {
        clear();
        return;
      }
      const view = window.innerHeight;
      for (const el of shifts) {
        const rect = el.getBoundingClientRect();
        const mid = rect.top + rect.height / 2;
        const t = Math.max(-1, Math.min(1, (mid - view / 2) / view));
        el.style.transform = `translateY(${(t * -16).toFixed(2)}px)`;
      }
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    reduced.addEventListener("change", onScroll);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      reduced.removeEventListener("change", onScroll);
      clear();
    };
  }, []);

  return (
    <section className="creativity" id="creativity" ref={rootRef}>
      <div className="container">
        <SectionHeading
          kicker={creativitySection.kicker}
          title={creativitySection.title}
        />
        <p className="creativity-lead rv">{creativitySection.lead}</p>
        <div className="story">
          {creativityScenes.map((scene) => (
            <figure
              className={`scene rv from-${scene.from}`}
              key={scene.caption}
            >
              <div className="scene-shift">
                <img
                  src={publicUrl(scene.image)}
                  alt={scene.alt}
                  width={scene.width}
                  height={scene.height}
                />
                <figcaption>{scene.caption}</figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
