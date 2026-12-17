"use client";

import { useEffect, useRef } from "react";

import { canPinScroll, loadGsap, prefersReducedMotion } from "@/lib/gsap";
import type { EcosystemContent } from "@/types/home";

interface EcosystemProps {
  data: EcosystemContent;
}

export function Ecosystem({ data }: EcosystemProps) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const rootEl = root.current;
    if (!rootEl) return;

    let ctx: { revert: () => void } | undefined;
    let active = true;

    void loadGsap().then(({ gsap, ScrollTrigger }) => {
      if (!active) return;
      if (prefersReducedMotion()) {
        gsap.set(rootEl.querySelectorAll(".eco-copy > *, .eco-discovery"), { opacity: 1, y: 0 });
        return;
      }

      const replay = (selector: string, trigger: Element, start: string) => {
        gsap.fromTo(
          selector,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.08,
            duration: 0.85,
            ease: "power2.out",
            scrollTrigger: {
              trigger,
              start,
              toggleActions: "restart none none reverse",
            },
          },
        );
      };

      ctx = gsap.context(() => {
        if (!canPinScroll()) {
          gsap.utils.toArray<Element>(".eco-copy > *, .eco-discovery").forEach((element) => {
            gsap.fromTo(
              element,
              { y: 24, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1.05,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: element,
                  start: "top 88%",
                  toggleActions: "restart none none reverse",
                },
              },
            );
          });
          return;
        }

        gsap
          .timeline({
            scrollTrigger: {
              trigger: rootEl,
              start: "top top",
              end: "+=140%",
              scrub: 0.45,
              pin: true,
              invalidateOnRefresh: true,
            },
          })
          .fromTo(".eco-bg", { scale: 1.12 }, { scale: 1, ease: "none" }, 0);

        replay(".eco-copy > *", rootEl, "top 72%");
        replay(".eco-discovery", rootEl, "top 18%");
      }, rootEl);

      requestAnimationFrame(() => ScrollTrigger.refresh());
    });

    return () => {
      active = false;
      ctx?.revert();
    };
  }, []);

  return (
    <section
      ref={root}
      id="ecosystem"
      className="relative w-full overflow-hidden bg-charcoal lg:h-screen"
    >
      <div className="eco-bg absolute inset-0 will-change-transform lg:-inset-[6%]">
        <img
          src={data.image}
          alt={data.imageAlt}
          width={1920}
          height={1080}
          className="h-full w-full object-cover brightness-[0.78]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/15 to-black/30" />
      </div>

      <div className="relative z-10 flex min-h-[100svh] flex-col justify-between gap-8 px-5 pt-24 pb-14 sm:px-8 sm:pb-16 lg:absolute lg:inset-0 lg:block lg:min-h-0 lg:p-0">
        <div className="eco-copy max-w-xl lg:absolute lg:top-24 lg:right-8 lg:left-10 xl:top-32 xl:left-20">
          <h2 className="max-w-[16rem] font-serif text-[2rem] leading-[1.08] font-light text-white sm:max-w-[22rem] sm:text-[2.6rem] lg:text-[3.15rem] xl:max-w-[26rem] xl:text-[3.65rem]">
            {data.title}
            <br />
            {data.titleLine}
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/90 sm:mt-5 sm:text-base">
            {data.body}
          </p>
        </div>

        <div className="eco-cards mx-auto flex w-full max-w-sm flex-col gap-5 sm:max-w-none sm:flex-row sm:justify-center sm:gap-8 lg:absolute lg:inset-x-[calc(4rem+(100%-53rem)*0.12)] lg:bottom-20 lg:w-auto lg:justify-between xl:inset-x-[calc(6rem+(100%-57rem)*0.12)] xl:bottom-28">
          {data.discoveries.map((item) => (
            <div
              key={item.label}
              className="eco-discovery w-full shrink-0 bg-white px-3.5 pt-3 pb-3.5 text-left shadow-[0_16px_40px_-24px_rgba(0,0,0,0.55)] sm:w-auto sm:max-w-60 sm:flex-1 lg:w-60 lg:flex-none lg:px-4 lg:pt-3.5 lg:pb-4"
            >
              <div className="mb-2 h-[2px] w-6 bg-bronze" />
              <div className="font-serif text-xl leading-none font-light text-stone lg:text-2xl">
                {item.value}
              </div>
              <div className="mt-1.5 text-[10px] leading-[1.4] tracking-[0.14em] text-bronze uppercase lg:text-[11px]">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
