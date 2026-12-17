export async function loadGsap() {
  const { gsap } = await import("gsap");
  const { ScrollTrigger } = await import("gsap/ScrollTrigger");
  gsap.registerPlugin(ScrollTrigger);
  return { gsap, ScrollTrigger };
}

export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Pinned scroll sequences stay on desktop. Phones and tablets fade instead. */
export function canPinScroll(): boolean {
  return window.matchMedia("(min-width: 1024px)").matches;
}

interface FadeGsap {
  from: (target: Element, vars: object) => void;
  utils: {
    toArray: <T extends Element>(selector: string) => T[];
  };
}

/** Fade each match up as it enters. Call inside `gsap.context`. */
export function fadeEach(gsap: FadeGsap, selector: string, start = "top 88%") {
  gsap.utils.toArray<Element>(selector).forEach((element) => {
    gsap.from(element, {
      y: 24,
      opacity: 0,
      duration: 1.05,
      ease: "power3.out",
      scrollTrigger: { trigger: element, start, once: true },
    });
  });
}

/** Call inside `gsap.context` so the selector stays scoped to the section. */
export function revealPieces(
  gsap: {
    set: (target: string, vars: object) => void;
    to: (target: string, vars: object) => void;
  },
  trigger: Element,
  selector: string,
  start = "top 80%",
) {
  gsap.set(selector, { y: 32, opacity: 0 });
  gsap.to(selector, {
    y: 0,
    opacity: 1,
    stagger: 0.08,
    duration: 0.85,
    ease: "power2.out",
    scrollTrigger: { trigger, start },
  });
}
