"use client";

import { useEffect, useRef } from "react";

import { canPinScroll, fadeEach, loadGsap, prefersReducedMotion } from "@/lib/gsap";
import type { LegacyContent } from "@/types/home";

interface AboutPanchshilProps {
  data: LegacyContent;
}

export function AboutPanchshil({ data }: AboutPanchshilProps) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const rootEl = root.current;
    if (!rootEl) return;

    let ctx: { revert: () => void } | undefined;
    let active = true;

    void loadGsap().then(({ gsap }) => {
      if (!active) return;
      if (prefersReducedMotion()) {
        rootEl.querySelectorAll<HTMLElement>(".pan-stat-num").forEach((element) => {
          element.textContent = element.dataset.target ?? "0";
        });
        return;
      }
      ctx = gsap.context(() => {
        if (!canPinScroll()) {
          fadeEach(gsap, ".pan-img, .pan-text > *, .pan-stat");
        } else {
          gsap.fromTo(
            ".pan-img",
            { scale: 1.08, y: 40 },
            {
              scale: 1,
              y: -20,
              ease: "none",
              scrollTrigger: { trigger: rootEl, start: "top bottom", end: "bottom top", scrub: 1 },
            },
          );
          gsap.from(".pan-text > *", {
            scrollTrigger: { trigger: rootEl, start: "top 65%" },
            y: 40,
            opacity: 0,
            stagger: 0.15,
            ease: "power2.out",
            duration: 1.2,
          });
          gsap.from(".pan-stat", {
            scrollTrigger: { trigger: ".pan-stats", start: "top 80%" },
            y: 30,
            opacity: 0,
            stagger: 0.12,
            ease: "power2.out",
            duration: 1,
          });
        }

        gsap.utils.toArray<HTMLElement>(".pan-stat-num").forEach((element) => {
          const target = Number(element.dataset.target ?? "0");
          const decimals = target % 1 !== 0 ? 1 : 0;
          const counter = { val: 0 };
          gsap.to(counter, {
            val: target,
            duration: 2.2,
            ease: "power2.out",
            scrollTrigger: { trigger: ".pan-stats", start: "top 80%" },
            onUpdate: () => {
              element.textContent = counter.val.toFixed(decimals);
            },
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
    <section ref={root} id="legacy" className="relative w-full overflow-hidden bg-charcoal py-40">
      <div className="mx-auto w-full max-w-[1760px] px-5 md:px-8 xl:px-10">
        <div className="grid grid-cols-12 items-start gap-8 lg:gap-16">
          <div className="pan-text col-span-12 max-w-md md:col-span-5">
            <img
              src={data.logo}
              alt={data.logoAlt}
              width={64}
              height={64}
              className="h-16 w-16 object-contain"
            />
            <div className="mt-6 text-[11px] tracking-[0.28em] text-bronze uppercase">
              {data.chapter}
            </div>
            <h2 className="mt-4 font-serif text-4xl leading-[1.08] font-light text-stone md:text-5xl">
              {data.title}
              <br />
              {data.italic}
            </h2>
            <p className="mt-6 text-base leading-relaxed text-body">
              {data.paragraphs[0]}
            </p>
            <p className="mt-6 border-t border-border pt-6 text-base leading-relaxed text-body">
              {data.hospitalityBody}{" "}
              <span>
                (For details:{" "}
                <a
                  href={data.hospitalityUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-body"
                >
                  {data.hospitalityLabel}
                </a>
                )
              </span>
            </p>
          </div>

          <div className="relative col-span-12 overflow-hidden md:col-span-7">
            <div className="relative aspect-[1064/1162] w-full overflow-hidden bg-charcoal">
              <img
                src={data.image}
                alt={data.imageAlt}
                width={1064}
                height={1162}
                className="pan-img absolute inset-0 h-full w-full object-cover object-center will-change-transform"
              />
            </div>
          </div>
        </div>

        <div className="pan-stats mt-32 grid grid-cols-2 gap-x-8 gap-y-12 border-t border-border pt-16 md:grid-cols-4">
          {data.stats.map((stat) => (
            <div key={stat.label} className="pan-stat group cursor-default">
              <div className="flex items-baseline font-serif text-5xl font-light text-stone transition-colors duration-500 group-hover:text-bronze md:text-6xl">
                <span className="pan-stat-num tabular-nums" data-target={stat.value}>
                  0
                </span>
                {stat.suffix ? <span>{stat.suffix}</span> : null}
              </div>
              <div className="mt-3 text-[10px] tracking-luxury text-stone/50 uppercase transition-colors duration-500 group-hover:text-bronze/80">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
