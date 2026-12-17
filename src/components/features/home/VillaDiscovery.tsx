"use client";

import { useEffect, useRef, useState } from "react";

import { canPinScroll, fadeEach, loadGsap, prefersReducedMotion } from "@/lib/gsap";
import type { VillaContent } from "@/types/home";

interface VillaDiscoveryProps {
  data: VillaContent;
}

export function VillaDiscovery({ data }: VillaDiscoveryProps) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const rootEl = root.current;
    if (!rootEl || prefersReducedMotion()) return;

    let ctx: { revert: () => void } | undefined;
    let mounted = true;
    void loadGsap().then(({ gsap }) => {
      if (!mounted) return;
      ctx = gsap.context(() => {
        if (!canPinScroll()) {
          fadeEach(gsap, ".villa-img, .villa-text > *");
          return;
        }
        gsap
          .timeline({
            scrollTrigger: {
              trigger: rootEl,
              start: "top top",
              end: "+=180%",
              scrub: 1,
              pin: true,
            },
          })
          .fromTo(
            ".villa-img",
            { scale: 1.15, opacity: 0.6 },
            { scale: 1, opacity: 1, ease: "none" },
            0,
          )
          .fromTo(
            ".villa-spot",
            { scale: 0, opacity: 0 },
            { scale: 1, opacity: 1, stagger: 0.2, ease: "back.out(2)" },
            0.4,
          )
          .fromTo(
            ".villa-text > *",
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.2, ease: "power2.out" },
            0.3,
          );
      }, rootEl);
    });

    return () => {
      mounted = false;
      ctx?.revert();
    };
  }, []);

  return (
    <section
      ref={root}
      id="villa"
      className="relative w-full overflow-hidden bg-charcoal md:landscape:h-screen"
    >
      <div className="grid w-full grid-cols-1 md:landscape:h-full md:landscape:grid-cols-12">
        <div className="relative col-span-1 aspect-[4/3] w-full overflow-hidden md:landscape:col-span-7 md:landscape:aspect-auto md:landscape:h-full">
          <img
            src={data.image}
            alt={data.imageAlt}
            width={1600}
            height={1200}
            className="villa-img h-full w-full object-cover object-[28%_center] will-change-transform"
          />

          {data.hotspots.map((hotspot, index) => {
            const open = active === index;
            const above = hotspot.y > 58;
            const align = hotspot.x < 14 ? "start" : hotspot.x > 86 ? "end" : "center";

            return (
              <button
                key={hotspot.label}
                type="button"
                aria-label={hotspot.label}
                aria-expanded={open}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setActive(index);
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType === "mouse") setActive(null);
                }}
                onFocus={() => setActive(index)}
                onBlur={() => setActive(null)}
                onClick={() => setActive(open ? null : index)}
                className="villa-spot absolute -translate-x-1/2 -translate-y-1/2 p-2"
                style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
              >
                <span className="relative block h-3 w-3 rounded-full bg-white shadow-[0_0_0_4px_rgba(255,255,255,0.35)]" />
                <span
                  className={`absolute z-10 w-max max-w-[9.5rem] sm:max-w-[11rem] lg:max-w-[11rem] xl:max-w-[13rem] 2xl:max-w-none ${
                    open ? "flex" : "hidden lg:flex"
                  } ${
                    above
                      ? "bottom-full mb-1 flex-col-reverse lg:top-3 lg:bottom-auto lg:mb-0 lg:flex-col"
                      : "top-3 flex-col"
                  } ${
                    align === "start"
                      ? "left-0 items-start"
                      : align === "end"
                        ? "right-0 items-end"
                        : "left-1/2 -translate-x-1/2 items-center"
                  }`}
                >
                  <span className="h-3 w-px bg-white/90" />
                  <span className="rounded-lg bg-white px-3.5 pt-3.5 pb-3 text-left shadow-[0_10px_24px_rgba(0,0,0,0.16)] lg:px-7 lg:pt-6 lg:pb-5">
                    <span className="mb-1.5 block h-[1.5px] w-8 bg-bronze lg:w-12" />
                    <span className="block text-[11px] leading-snug tracking-[0.12em] text-bronze uppercase lg:text-sm 2xl:whitespace-nowrap">
                      {hotspot.label}
                    </span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative col-span-1 flex w-full items-center bg-charcoal px-8 py-16 md:px-12 md:landscape:col-span-5 lg:px-16">
          <div className="villa-text w-full max-w-3xl md:landscape:max-w-md">
            <div className="text-sm tracking-[0.22em] text-bronze uppercase">{data.chapter}</div>
            <h2 className="mt-5 font-serif text-4xl leading-[1.05] font-light whitespace-pre-line text-stone md:text-5xl lg:text-[3.35rem]">
              {data.title}
              {"\n"}
              <span className="text-body italic">{data.italic}</span>
            </h2>
            <p className="mt-6 max-w-sm text-base leading-relaxed text-body">
              {data.body}
            </p>
            <dl className="mt-8">
              {data.specs.map((spec) => (
                <div key={spec.label} className="border-b border-stone/15 py-4">
                  <dt className="text-[13px] tracking-[0.18em] text-bronze uppercase">
                    {spec.label}
                  </dt>
                  <dd className="mt-2 font-serif text-2xl leading-none font-light text-stone md:text-[1.85rem]">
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
