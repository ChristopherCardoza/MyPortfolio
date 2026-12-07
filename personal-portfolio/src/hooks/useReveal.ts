import { useEffect } from "react";

/** Fade sections up as they enter, matching the prototype’s `.rv` observer. */
export function useReveal() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(".rv"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const showAll = () => {
      for (const el of nodes) el.classList.add("in");
    };

    if (reduced.matches || typeof IntersectionObserver === "undefined") {
      showAll();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12 },
    );

    nodes.forEach((el, index) => {
      el.style.transitionDelay = `${(index % 3) * 80}ms`;
      observer.observe(el);
    });

    const onChange = () => {
      if (!reduced.matches) return;
      observer.disconnect();
      for (const el of nodes) {
        el.style.transitionDelay = "";
        el.classList.add("in");
      }
    };
    reduced.addEventListener("change", onChange);

    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", onChange);
    };
  }, []);
}
