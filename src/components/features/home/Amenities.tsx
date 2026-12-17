"use client";

import { useEffect, useRef } from "react";

import { canPinScroll, fadeEach, loadGsap, prefersReducedMotion, revealPieces } from "@/lib/gsap";
import type { AmenitiesContent } from "@/types/home";

interface AmenitiesProps {
  data: AmenitiesContent;
}

export function Amenities({ data }: AmenitiesProps) {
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
          fadeEach(gsap, ".amenity-intro, .amenity-block img, .amenity-text > *");
          return;
        }
        revealPieces(gsap, rootEl, ".amenity-intro", "top 82%");
        gsap.utils.toArray<HTMLElement>(".amenity-block").forEach((element) => {
          gsap.set(element, { y: 36, opacity: 0 });
          gsap.to(element, {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: { trigger: element, start: "top 84%" },
          });
        });
      }, rootEl);
    });

    return () => {
      active = false;
      ctx?.revert();
    };
  }, []);

  return (
    <section
      ref={root}
      id="amenities"
      className="relative w-full overflow-hidden bg-charcoal py-24 md:py-32"
    >
      <div className="mx-auto w-full max-w-[1760px] px-5 md:px-8 xl:px-10">
        <div className="amenity-intro mb-16 text-sm tracking-[0.22em] text-bronze uppercase">
          {data.chapter}
        </div>
        <div className="space-y-24 md:space-y-40">
          {data.blocks.map((block, index) => (
            <div
              key={block.chapter}
              className="amenity-block grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12"
            >
              <div className={`md:col-span-8 ${index % 2 ? "md:col-start-5 md:row-start-1" : ""}`}>
                <div className={`${block.aspect} relative w-full overflow-hidden bg-warm-light`}>
                  <img
                    src={block.image}
                    alt={block.imageAlt}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
              </div>
              <div
                className={`amenity-text md:col-span-4 ${index % 2 ? "md:col-start-1 md:row-start-1" : ""}`}
              >
                <div className="text-sm tracking-[0.22em] text-bronze uppercase">
                  {block.chapter}
                </div>
                <h3 className="mt-4 font-serif text-3xl leading-tight font-light text-stone md:text-4xl">
                  {block.title}
                  <span className="block text-body italic">{block.italic}</span>
                </h3>
                {block.copy ? (
                  <p className="mt-6 text-base leading-relaxed text-body">{block.copy}</p>
                ) : null}
                {block.items.length > 0 ? (
                  <ul className="mt-6 space-y-3 text-sm text-stone/85">
                    {block.items.map((item) => (
                      <li key={item} className="flex items-baseline gap-3">
                        <span aria-hidden className="text-bronze">
                          —
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
