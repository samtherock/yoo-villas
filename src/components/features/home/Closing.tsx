"use client";

import { useEffect, useRef } from "react";

import { canPinScroll, fadeEach, loadGsap, prefersReducedMotion, revealPieces } from "@/lib/gsap";
import type { ClosingContent } from "@/types/home";

interface ClosingProps {
  data: ClosingContent;
  onShowcase: () => void;
  onSiteVisit: () => void;
}

export function Closing({ data, onShowcase, onSiteVisit }: ClosingProps) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const rootEl = root.current;
    if (!rootEl || prefersReducedMotion()) return;

    let ctx: { revert: () => void } | undefined;
    let active = true;

    void loadGsap().then(({ gsap }) => {
      if (!active) return;
      ctx = gsap.context(() => {
        if (!canPinScroll()) {
          fadeEach(gsap, ".close-reveal");
          return;
        }
        revealPieces(gsap, rootEl, ".close-reveal");
      }, rootEl);
    });

    return () => {
      active = false;
      ctx?.revert();
    };
  }, []);

  return (
    <section ref={root} className="relative min-h-screen w-full overflow-hidden bg-charcoal">
      <img
        src={data.image}
        alt=""
        aria-hidden
        width={1920}
        height={1080}
        className="pointer-events-none absolute -top-10 -left-10 h-[calc(100%+5rem)] w-[calc(100%+5rem)] max-w-none animate-[drift_30s_ease-in-out_infinite] object-cover"
      />
      <div className="absolute inset-0 bg-photo-shade/45" />

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-5 py-24 text-center md:px-8 xl:px-10">
        <img
          src={data.logo}
          alt="YOO Villas"
          width={160}
          height={40}
          className="close-reveal h-8 w-auto object-contain brightness-0 invert md:h-9"
        />
        <div className="close-reveal mt-8 text-[11px] tracking-[0.32em] text-photo-text/90 uppercase [text-shadow:0_1px_12px_rgba(0,0,0,0.6)]">
          {data.invitation}
        </div>
        <h2 className="close-reveal mt-6 max-w-3xl font-serif text-4xl leading-[1.08] font-light text-photo-text [text-shadow:0_2px_24px_rgba(0,0,0,0.55)] md:text-6xl">
          {data.title}
          <br />
          {data.italic}
        </h2>
        <p className="close-reveal mt-6 max-w-md text-base leading-relaxed text-photo-text/90 [text-shadow:0_1px_12px_rgba(0,0,0,0.6)]">
          {data.body}
        </p>

        <div className="close-reveal mt-8 flex flex-col items-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onShowcase}
            className="bg-bronze px-5 py-3 text-[11px] tracking-[0.16em] text-white uppercase transition-colors hover:bg-bronze/90"
          >
            {data.showcaseLabel} →
          </button>
          <button
            type="button"
            onClick={onSiteVisit}
            className="border border-photo-text/80 bg-transparent px-5 py-3 text-[11px] tracking-[0.16em] text-photo-text uppercase transition-colors hover:bg-photo-text/10"
          >
            {data.visitLabel} →
          </button>
        </div>
      </div>
    </section>
  );
}
