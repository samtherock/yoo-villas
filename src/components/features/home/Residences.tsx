"use client";

import { useEffect, useRef, useState } from "react";

import { canPinScroll, fadeEach, loadGsap, prefersReducedMotion } from "@/lib/gsap";
import type { ResidencesContent } from "@/types/home";

interface ResidencesProps {
  data: ResidencesContent;
}

export function Residences({ data }: ResidencesProps) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState<"v2" | "v3">("v2");
  const [index, setIndex] = useState(0);
  const current =
    data.residences.find((residence) => residence.id === active) ?? data.residences[0];

  const shown = useRef({ active, index });

  useEffect(() => {
    const rootEl = root.current;
    if (!rootEl || prefersReducedMotion()) return;

    let ctx: { revert: () => void } | undefined;
    let mounted = true;

    void loadGsap().then(({ gsap }) => {
      if (!mounted) return;
      ctx = gsap.context(() => {
        const pieces = ".res-head > *, .res-tabs, .res-media, .res-body > *";
        if (!canPinScroll()) {
          fadeEach(gsap, pieces);
          return;
        }
        gsap.set(pieces, { y: 32, opacity: 0 });
        gsap.to(pieces, {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.85,
          ease: "power2.out",
          scrollTrigger: { trigger: rootEl, start: "top 78%" },
        });
      }, rootEl);
    });

    return () => {
      mounted = false;
      ctx?.revert();
    };
  }, []);

  useEffect(() => {
    const rootEl = root.current;
    const previous = shown.current;
    shown.current = { active, index };
    if (!rootEl || prefersReducedMotion()) return;
    if (previous.active === active && previous.index === index) return;

    let tween: { kill: () => void }[] = [];
    let mounted = true;

    void loadGsap().then(({ gsap }) => {
      if (!mounted || !root.current) return;
      tween = [
        gsap.fromTo(
          root.current.querySelector(".res-img"),
          { opacity: 0, scale: 1.04 },
          { opacity: 1, scale: 1, duration: 1.1, ease: "power2.out" },
        ),
        gsap.fromTo(
          root.current.querySelectorAll(".res-body > *"),
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.08, duration: 0.9, ease: "power2.out" },
        ),
      ];
    });

    return () => {
      mounted = false;
      tween.forEach((item) => item.kill());
    };
  }, [active, index]);

  const switchTab = (id: "v2" | "v3") => {
    if (id === active) return;
    setActive(id);
    setIndex(0);
  };

  return (
    <section ref={root} id="residences" className="relative w-full overflow-hidden bg-charcoal">
      <div className="mx-auto w-full max-w-[1760px] px-5 md:px-8 xl:px-10">
        <div className="res-head pt-24 pb-8 md:pt-28">
          <div className="text-sm tracking-[0.22em] text-bronze uppercase">{data.chapter}</div>
          <h2 className="mt-5 max-w-3xl font-serif text-4xl leading-[1.15] font-light text-stone md:text-5xl lg:text-[3.25rem]">
            {data.title}
            <br />
            <span className="text-body italic">{data.italic}</span>
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-body">{data.body}</p>
        </div>

        <div className="res-tabs">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 border-b border-stone/15 pb-5 md:gap-12">
            {data.residences.map((residence) => {
              const isActive = residence.id === active;
              return (
                <button
                  key={residence.id}
                  type="button"
                  onClick={() => switchTab(residence.id)}
                  className="group flex items-center gap-3 text-left"
                >
                  <span
                    className={`font-serif text-sm tracking-wide uppercase  transition-colors ${
                      isActive ? "text-stone" : "text-stone/35"
                    }`}
                  >
                    {residence.numeral}.
                  </span>
                  <span
                    className={`text-sm tracking-[0.22em] uppercase transition-colors ${
                      isActive ? "text-stone" : "text-stone/35 group-hover:text-stone/60"
                    }`}
                  >
                    {residence.label}
                  </span>
                  <span
                    className={`h-px bg-bronze transition-all duration-500 ${
                      isActive ? "w-14" : "w-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid items-start gap-10 py-12 md:grid-cols-12 md:gap-14 md:py-16">
          <div className="res-media min-w-0 md:col-span-7">
            <div className="relative aspect-[3/2] w-full overflow-hidden bg-warm-light">
              <img
                key={`${active}-${index}`}
                src={current.slides[index].src}
                alt={current.slides[index].caption}
                width={1600}
                height={1066}
                className={`res-img absolute inset-0 h-full w-full ${
                  current.slides[index].fit === "contain" ? "object-contain" : "object-cover"
                }`}
              />
            </div>
            <p className="mt-10 text-xl text-body italic">
              {current.slides[index].caption}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-1.5">
              {current.slides.map((slide, slideIndex) => (
                <button
                  key={slide.caption}
                  type="button"
                  onClick={() => setIndex(slideIndex)}
                  aria-label={`Slide ${slideIndex + 1}`}
                  className={`h-[8px] transition-all duration-500 ${
                    slideIndex === index ? "w-10 bg-bronze" : "w-5 bg-stone/20 hover:bg-stone/40"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="res-body min-w-0 md:col-span-5 md:pt-2">
            <div className="text-sm tracking-[0.22em] text-bronze uppercase">
              {current.eyebrow}
            </div>
            <h3 className="mt-4 font-serif text-3xl leading-[1.1] font-light text-stone md:text-[2.6rem]">
              {current.title}
              <br />
              <span className="text-body italic">{current.italic}</span>
            </h3>
            <p className="mt-5 max-w-md text-base leading-relaxed text-body">{current.copy}</p>
            <dl className="mt-10">
              {current.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-baseline justify-between gap-6 border-b border-stone/15 py-3.5"
                >
                  <dt className="text-[13px] tracking-[0.18em] text-bronze uppercase">
                    {spec.label}
                  </dt>
                  <dd className="text-right font-serif text-lg leading-none text-stone md:text-xl">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
