"use client";

import { useEffect, useRef } from "react";

import { canPinScroll, fadeEach, loadGsap, prefersReducedMotion } from "@/lib/gsap";
import type { HeroContent } from "@/types/home";

interface HeroProps {
  data: HeroContent;
}

export function Hero({ data }: HeroProps) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const rootEl = root.current;
    if (!rootEl || prefersReducedMotion()) return;

    let ctx: { revert: () => void } | undefined;
    let active = true;

    void loadGsap().then(({ gsap }) => {
      if (!active) return;
      ctx = gsap.context(() => {
        gsap
          .timeline()
          .from(".hero-media", { opacity: 0, scale: 1.06, duration: 2.2, ease: "power2.out" })
          .from(
            ".hero-line",
            { opacity: 0, y: 28, duration: 1.3, stagger: 0.16, ease: "power3.out" },
            "-=1.2",
          )
          .from(".hero-scroll", { opacity: 0, y: 12, duration: 0.9, ease: "power2.out" }, "-=0.5");

        if (!canPinScroll()) {
          fadeEach(gsap, ".hero-home-media, .hero-home-text");
          return;
        }

        gsap
          .timeline({
            scrollTrigger: {
              trigger: rootEl,
              start: "top top",
              end: "+=130%",
              scrub: 1.2,
              pin: true,
            },
          })
          .to(".hero-media", { scale: 1.25, ease: "none" }, 0)
          .to(".hero-copy, .hero-scroll", { y: -80, opacity: 0, ease: "power2.in" }, 0)
          .fromTo(
            ".hero-home",
            { opacity: 0, scale: 1.1 },
            { opacity: 1, scale: 1, ease: "power2.out" },
            0.4,
          )
          .fromTo(
            ".hero-home-text",
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, ease: "power2.out" },
            0.7,
          );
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
      className="relative w-full overflow-hidden bg-stone lg:h-screen motion-reduce:h-auto"
    >
      <div className="relative h-[100svh] w-full lg:absolute lg:inset-0 lg:h-full">
      <div className="hero-media absolute inset-0 will-change-transform">
        <video
          poster={data.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="h-full w-full object-cover"
        >
          <source src={data.videoMobile || data.video} media="(max-width: 1023px)" type="video/mp4" />
          <source src={data.video} type="video/mp4" />
        </video>
      </div>

      <div className="hero-copy absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center text-white">
        <h1
          className="hero-line font-serif text-5xl font-light tracking-wide text-white md:text-7xl lg:text-[137px] lg:leading-none"
          style={{ textShadow: "0 2px 28px rgba(0,0,0,0.35)" }}
        >
          {data.title}
        </h1>
        <p
          className="hero-line mt-10 text-[13px] tracking-[0.3em] text-white uppercase md:text-2xl"
          style={{ textShadow: "0 1px 12px rgba(0,0,0,0.4)" }}
        >
          {data.kicker}
        </p>
        <p
          className="hero-line mt-4 text-base text-white/95 md:text-xl"
          style={{ textShadow: "0 1px 12px rgba(0,0,0,0.4)" }}
        >
          {data.body}
        </p>
      </div>

      <div
        className="hero-scroll absolute inset-x-0 bottom-8 z-10 text-center text-[11px] tracking-[0.32em] text-white uppercase"
        style={{ textShadow: "0 1px 10px rgba(0,0,0,0.45)" }}
      >
        {data.scrollLabel}
      </div>
      </div>

      <div className="hero-home relative h-[100svh] w-full origin-center will-change-transform lg:pointer-events-none lg:absolute lg:inset-0 lg:z-20 lg:h-full lg:opacity-0 motion-reduce:pointer-events-auto motion-reduce:relative motion-reduce:inset-auto motion-reduce:z-0 motion-reduce:opacity-100">
        <img
          src={data.homeImage}
          alt={data.homeImageAlt}
          className="hero-home-media h-full w-full object-cover"
        />
        <div className="hero-home-text absolute inset-0 flex items-end justify-start p-8 pb-16 md:p-16 md:pb-24 lg:p-24">
          <div className="flex items-stretch gap-5 md:gap-6">
            <span className="w-[3px] shrink-0 bg-[#D0B718] -my-5 md:-my-8" />
            <p
              className="text-[2.4rem] leading-[1.15] text-white md:text-[3.5rem] lg:text-[4.75rem]"
              style={{ textShadow: "0 2px 18px rgba(0,0,0,0.45)" }}
            >
              {data.homeTitle}
              <br />
              <span className="italic">{data.homeItalic}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
