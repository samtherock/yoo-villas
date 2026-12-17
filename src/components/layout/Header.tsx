"use client";

import { useEffect, useState } from "react";

import { images } from "@/constants/images";
import { MAIN_NAV } from "@/constants/navigation";

interface HeaderProps {
  onShowcase: () => void;
}

export function Header({ onShowcase }: HeaderProps) {
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        className={`relative z-50 flex items-center justify-between px-5 py-4 text-stone backdrop-blur-sm transition-colors duration-500 sm:px-8 md:py-5 lg:bg-white/30 lg:px-28 xl:px-36 ${
          open ? "bg-charcoal" : "bg-white/30"
        }`}
      >
        <a
          href="#top"
          aria-label="YOO Villas"
          className="relative z-10 flex shrink-0 items-center"
          onClick={close}
        >
          <img
            src={images.logo}
            alt="YOO Villas"
            width={132}
            height={34}
            className="h-7 w-auto object-contain md:h-8"
          />
        </a>

        <div className="absolute inset-x-60 hidden items-center justify-center gap-4 text-[10px] font-normal tracking-[0.14em] whitespace-nowrap uppercase lg:flex xl:inset-x-72 xl:gap-9 xl:text-[11px] xl:tracking-[0.28em]">
          {MAIN_NAV.map((item) => (
            <a key={item.href} href={item.href} className="transition-opacity hover:opacity-60">
              {item.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={onShowcase}
          className="relative z-10 hidden shrink-0 items-center gap-2 text-[10px] font-normal tracking-[0.14em] whitespace-nowrap uppercase transition-opacity hover:opacity-60 lg:flex xl:text-[11px] xl:tracking-[0.28em]"
        >
          <span>Private Showcase</span>
          <span aria-hidden>→</span>
        </button>

        <button
          type="button"
          className="relative z-10 flex h-10 w-10 items-center justify-center lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="relative block h-3 w-6">
            <span
              className={`absolute left-0 h-px w-full bg-stone transition duration-300 ${
                open ? "top-1.5 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 h-px w-full bg-stone transition duration-300 ${
                open ? "bottom-1.5 -rotate-45" : "bottom-0"
              }`}
            />
          </span>
        </button>
      </nav>

      <div
        id="mobile-nav"
        className={`fixed inset-0 z-40 flex flex-col bg-charcoal px-6 pt-24 pb-10 transition duration-500 ease-out motion-reduce:transition-none sm:px-10 lg:hidden ${
          open ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0"
        }`}
        inert={!open}
        aria-hidden={!open}
      >
        <div className="mx-auto flex w-full max-w-lg flex-1 flex-col">
          <p className="text-[11px] tracking-[0.28em] text-bronze uppercase">The Reserve</p>
          <div className="mt-6 flex flex-col">
            {MAIN_NAV.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                onClick={close}
                className={`group flex items-baseline gap-4 border-b border-stone/10 py-4 transition duration-500 ease-out ${
                  open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
                style={{ transitionDelay: open ? `${80 + index * 55}ms` : "0ms" }}
              >
                <span className="w-6 text-[11px] tracking-[0.18em] text-bronze">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-serif text-3xl font-light text-stone transition-colors group-hover:text-bronze">
                  {item.label}
                </span>
              </a>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              close();
              onShowcase();
            }}
            className={`mt-auto bg-bronze px-5 py-4 text-left text-[11px] tracking-[0.22em] text-warm-light uppercase transition duration-500 ${
              open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
            style={{ transitionDelay: open ? "420ms" : "0ms" }}
          >
            Private Showcase →
          </button>
        </div>
      </div>
    </header>
  );
}
