"use client";

import { useEffect, useRef } from "react";

import { loadGsap, prefersReducedMotion } from "@/lib/gsap";
import type { FooterContent } from "@/types/home";

interface FooterProps {
  data: FooterContent;
}

export function Footer({ data }: FooterProps) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const rootEl = root.current;
    if (!rootEl || prefersReducedMotion()) return;

    let ctx: { revert: () => void } | undefined;
    let active = true;

    void loadGsap().then(({ gsap }) => {
      if (!active) return;
      ctx = gsap.context(() => {
        gsap.fromTo(
          rootEl,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.05,
            ease: "power3.out",
            scrollTrigger: { trigger: rootEl, start: "top 90%", once: true },
          },
        );
      }, rootEl);
    });

    return () => {
      active = false;
      ctx?.revert();
    };
  }, []);

  return (
    <footer ref={root} className="relative w-full bg-charcoal text-stone">
      <div className="mx-auto w-full max-w-[1760px] px-5 md:px-8 xl:px-10">
        <div className="h-px bg-bronze" />
        <div className="grid gap-12 border-b border-stone/15 py-16 lg:grid-cols-[1.15fr_1.6fr] lg:items-start">
          <div>
            <img
              src={data.logo}
              alt="YOO Villas"
              width={150}
              height={40}
              className="h-9 w-auto object-contain"
            />
            <div className="mt-8 font-serif text-3xl font-normal text-stone">{data.tagline}</div>
            <p className="mt-3 max-w-xs text-base leading-relaxed text-stone/60">{data.summary}</p>
          </div>

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
            <div>
              <div className="text-[10px] tracking-[0.28em] text-bronze uppercase">
                Contact
                <span className="mt-2 block h-px w-8 bg-bronze" />
              </div>
              <a
                href={data.phoneHref}
                className="mt-5 block text-sm text-stone/75 transition-colors hover:text-stone"
              >
                {data.phone}
              </a>
              <a
                href={`mailto:${data.email}`}
                className="mt-2 block text-sm text-stone/75 transition-colors hover:text-stone"
              >
                {data.email}
              </a>
            </div>

            <div>
              <div className="text-[10px] tracking-[0.28em] text-bronze uppercase">
                Address
                <span className="mt-2 block h-px w-8 bg-bronze" />
              </div>
              <p className="mt-5 text-base leading-relaxed text-stone/75">
                {data.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
            </div>

            <div>
              <div className="text-[10px] tracking-[0.28em] text-bronze uppercase">
                Connect
                <span className="mt-2 block h-px w-8 bg-bronze" />
              </div>
              <div className="mt-5 space-y-2 text-sm text-stone/75">
                {data.socials.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="block transition-colors hover:text-stone"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-10 border-b border-stone/15 py-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-center">
            <div className="flex gap-4">
              {data.qrs.map((src, index) => (
                <img
                  key={`${src}-${index}`}
                  src={src}
                  alt={`MahaRERA QR code ${index + 1}`}
                  width={96}
                  height={96}
                  className="h-24 w-24 bg-white object-contain"
                />
              ))}
            </div>
            <div className="text-base leading-relaxed text-stone/75">
              <div className="text-[10px] tracking-[0.28em] text-bronze uppercase">
                MahaRERA
                <span className="mt-2 block h-px w-8 bg-bronze" />
              </div>
              <div className="mt-3 space-y-1">
                {data.registrations.map((item) => (
                  <div key={item.number}>
                    {item.label} - {item.number}
                  </div>
                ))}
              </div>
              <a
                href={data.reraUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-bronze transition-colors hover:text-stone"
              >
                maharera.mahaonline.gov.in
              </a>
            </div>
          </div>
          <p className="max-w-xs text-base leading-relaxed text-stone/60 lg:text-right">
            {data.reraNote}
          </p>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 py-6 text-[10px] tracking-[0.22em] text-stone/50 uppercase md:flex-row md:items-center">
          <div>© {new Date().getFullYear()} Panchshil · YOO Villas</div>
          <div className="flex flex-wrap gap-x-10 gap-y-2">
            {data.legal.map((item) => (
              <a key={item.href} href={item.href} className="transition-colors hover:text-stone">
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
