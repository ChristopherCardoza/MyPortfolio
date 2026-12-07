import { useEffect, type RefObject } from "react";

const clamp = (value: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));

/** Ease-out cubic, same curve as the approved prototype. */
const easeOut = (t: number) => 1 - (1 - t) ** 3;

type FloatItem = { el: HTMLElement; depth: number; x: number };

/**
 * Scroll-scrub the pinned hero: subline fades, the name lifts and shrinks,
 * the cutout rises in front of the blue circle, caption tags hold, then
 * the section unpins so the photo scrolls away.
 *
 * Timing matches the prototype (rise finishes at 62% of the pin,
 * tags enter from 50% to 70%). Reduced motion skips the scrub.
 */
export function useHeroScroll(heroRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const photo = hero.querySelector<HTMLElement>("#photo");
    const halo = hero.querySelector<HTMLElement>("#halo");
    const copy = hero.querySelector<HTMLElement>("#copy");
    const sub = hero.querySelector<HTMLElement>("#sub");
    const eyebrow = hero.querySelector<HTMLElement>("#eyebrow");
    const cta = hero.querySelector<HTMLElement>("#cta");
    const cue = hero.querySelector<HTMLElement>("#cue");
    const tagL = hero.querySelector<HTMLElement>("#tagL");
    const tagR = hero.querySelector<HTMLElement>("#tagR");
    const floatRoot = hero.querySelector<HTMLElement>("#floats");

    if (
      !photo ||
      !halo ||
      !copy ||
      !sub ||
      !eyebrow ||
      !cta ||
      !cue ||
      !tagL ||
      !tagR ||
      !floatRoot
    ) {
      return;
    }

    const floats: FloatItem[] = Array.from(
      floatRoot.querySelectorAll<HTMLElement>(".float"),
    ).map((el) => ({
      el,
      depth: Number(el.dataset.depth ?? 0),
      x: Number(el.dataset.x ?? 50),
    }));

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const clearInline = (el: HTMLElement) => {
      el.style.transform = "";
      el.style.opacity = "";
      el.style.visibility = "";
      el.style.pointerEvents = "";
    };

    let frame = 0;

    const update = () => {
      frame = 0;

      if (motion.matches) {
        for (const el of [photo, halo, copy, sub, eyebrow, cta, cue, tagL, tagR]) {
          clearInline(el);
        }
        for (const item of floats) item.el.style.transform = "";
        tagL.setAttribute("aria-hidden", "false");
        tagR.setAttribute("aria-hidden", "false");
        return;
      }

      const range = hero.offsetHeight - window.innerHeight;
      const y = window.scrollY;
      const progress = range <= 0 ? 0 : clamp(y / range);
      const rise = easeOut(clamp(progress / 0.62));
      const mobile = window.innerWidth < 640;

      photo.style.transform = `translate(-50%, ${(1 - rise) * 105}%)`;
      halo.style.opacity = String(clamp(rise * 1.4));
      halo.style.transform = `translateX(-50%) scale(${0.2 + 0.8 * rise})`;

      const fade = clamp(progress / 0.28);
      const faded = String(1 - fade);
      const fadeShift = `translateY(${-fade * 24}px)`;
      sub.style.opacity = cta.style.opacity = eyebrow.style.opacity = faded;
      sub.style.transform = cta.style.transform = eyebrow.style.transform = fadeShift;
      cue.style.opacity = String(1 - clamp(progress / 0.12));

      const lift = mobile ? -rise * 10 : -rise * 24;
      const shrink = mobile ? 0.1 : 0.2;
      copy.style.transform = `translateY(${lift}vh) scale(${1 - rise * shrink})`;
      const controlsHidden = fade >= 1 ? "hidden" : "";
      sub.style.visibility = cta.style.visibility = eyebrow.style.visibility = controlsHidden;
      sub.style.pointerEvents =
        cta.style.pointerEvents =
        eyebrow.style.pointerEvents =
          fade > 0.8 ? "none" : "";

      const tags = easeOut(clamp((progress - 0.5) / 0.2));
      tagL.style.opacity = tagR.style.opacity = String(tags);
      tagL.style.transform = `translateX(${(1 - tags) * -24}px)`;
      tagR.style.transform = `translateX(${(1 - tags) * 24}px)`;
      const tagVisibility = tags <= 0 ? "hidden" : "visible";
      tagL.style.visibility = tagR.style.visibility = tagVisibility;
      const tagHidden = tags <= 0.05 ? "true" : "false";
      tagL.setAttribute("aria-hidden", tagHidden);
      tagR.setAttribute("aria-hidden", tagHidden);

      const traveled = Math.min(y, Math.max(range, 0));
      const push = mobile ? 6 : 38;
      for (const item of floats) {
        const outward =
          (item.x < 50 ? -1 : 1) * rise * push * (0.4 + Math.abs(item.depth));
        item.el.style.transform = `translate3d(${outward}px, ${traveled * item.depth * 0.35}px, 0)`;
      }
    };

    const requestUpdate = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    motion.addEventListener("change", requestUpdate);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      motion.removeEventListener("change", requestUpdate);
    };
  }, [heroRef]);
}
