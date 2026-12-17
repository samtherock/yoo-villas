"use client";

import { useEffect, useRef, useState } from "react";
import { GraduationCap, Heart, Landmark, Plane, ShoppingBag, type LucideIcon } from "lucide-react";

import { canPinScroll, fadeEach, loadGsap, prefersReducedMotion, revealPieces } from "@/lib/gsap";
import type { ConnectivityContent, PlaceCategory } from "@/types/home";

interface ConnectivityProps {
  data: ConnectivityContent;
}

const categories: Record<PlaceCategory, { label: string; icon: LucideIcon }> = {
  connectivity: { label: "Connectivity", icon: Plane },
  schools: { label: "Schools", icon: GraduationCap },
  colleges: { label: "Colleges", icon: Landmark },
  hospitals: { label: "Hospitals", icon: Heart },
  malls: { label: "Malls", icon: ShoppingBag },
};

const contours = [
  "M -4 16 C 18 8, 36 24, 58 14 S 92 20, 108 10",
  "M -4 28 C 16 20, 40 36, 64 26 S 96 34, 108 22",
  "M -4 42 C 22 34, 44 52, 70 40 S 98 48, 108 36",
  "M -4 56 C 20 48, 46 66, 72 54 S 100 62, 108 50",
  "M -4 70 C 24 62, 48 80, 74 68 S 102 76, 108 64",
  "M -4 84 C 18 76, 42 92, 68 82 S 96 90, 108 78",
];

function splitDistance(value: string) {
  const match = value.match(/^(.*?)\s*\((.*)\)\s*$/);
  if (!match) return { measure: value, time: "" };
  return { measure: match[1].trim(), time: match[2].trim() };
}

function route(fromX: number, fromY: number, toX: number, toY: number) {
  const midX = (fromX + toX) / 2;
  const midY = (fromY + toY) / 2;
  const dx = toX - fromX;
  const dy = toY - fromY;
  const length = Math.hypot(dx, dy) || 1;
  const bend = 7;
  return `M ${fromX} ${fromY} Q ${midX + (-dy / length) * bend} ${midY + (dx / length) * bend} ${toX} ${toY}`;
}

export function Connectivity({ data }: ConnectivityProps) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState<PlaceCategory | "all">("all");
  const [hovered, setHovered] = useState<number | null>(null);

  useEffect(() => {
    const rootEl = root.current;
    if (!rootEl || prefersReducedMotion()) return;

    let ctx: { revert: () => void } | undefined;
    let mounted = true;

    void loadGsap().then(({ gsap }) => {
      if (!mounted) return;
      ctx = gsap.context(() => {
        if (!canPinScroll()) {
          fadeEach(gsap, ".loc-reveal");
          return;
        }
        revealPieces(gsap, rootEl, ".loc-reveal");
      }, rootEl);
    });

    return () => {
      mounted = false;
      ctx?.revert();
    };
  }, []);

  const visible = (index: number) => active === "all" || data.places[index].category === active;

  return (
    <section
      ref={root}
      id="connectivity"
      className="relative w-full overflow-hidden bg-charcoal py-32"
    >
      <div className="mx-auto w-full max-w-[1760px] px-5 md:px-8 xl:px-10">
        <div className="loc-reveal text-sm tracking-[0.22em] text-bronze uppercase">
          {data.chapter}
        </div>
        <h2 className="loc-reveal mt-4 max-w-xl font-serif text-5xl leading-[0.95] font-light text-stone md:text-6xl">
          {data.title}
          <br />
          {data.italic}
        </h2>

        <div className="mt-8 grid items-start gap-10 lg:landscape:grid-cols-[minmax(0,1.05fr)_minmax(22rem,0.9fr)] lg:landscape:gap-x-12 xl:landscape:gap-x-16">
          <div>
            <div className="loc-reveal flex flex-wrap gap-2.5">
              <FilterPill active={active === "all"} onClick={() => setActive("all")}>
                All
              </FilterPill>
              {(Object.keys(categories) as PlaceCategory[]).map((key) => (
                <FilterPill key={key} active={active === key} onClick={() => setActive(key)}>
                  {categories[key].label}
                </FilterPill>
              ))}
            </div>

            <div className="loc-reveal relative mt-8 aspect-[16/10] w-full overflow-hidden bg-[#0c1611]">
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse at 46% 50%, #1c3426 0%, #102018 42%, #0a120e 100%)",
                }}
              />
              <svg
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
              >
                {contours.map((path) => (
                  <path
                    key={path}
                    d={path}
                    fill="none"
                    stroke="#d4b483"
                    strokeOpacity="0.16"
                    strokeWidth="0.9"
                    vectorEffect="non-scaling-stroke"
                  />
                ))}
                {data.places.map((place, index) => {
                  const show = visible(index);
                  return (
                    <path
                      key={place.name}
                      className="map-path"
                      d={route(data.origin.x, data.origin.y, place.x, place.y)}
                      fill="none"
                      stroke="#d4b483"
                      strokeOpacity={show ? (hovered === index ? 0.95 : 0.4) : 0.1}
                      strokeWidth={hovered === index ? 1.6 : 0.9}
                      vectorEffect="non-scaling-stroke"
                      style={{ transition: "stroke-opacity .35s, stroke-width .35s" }}
                    />
                  );
                })}
              </svg>

              <div
                className="absolute z-20"
                style={{
                  left: `${data.origin.x}%`,
                  top: `${data.origin.y}%`,
                  transform: "translate(-50%, -50%)",
                }}
              >
                <span className="absolute top-1/2 left-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-[#e6c98a]/30" />
                <span className="absolute top-1/2 left-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-[#e6c98a]/50" />
                <span className="relative block h-4 w-4 rounded-full bg-[#e6c98a] shadow-[0_0_24px_#e6c98a] ring-4 ring-[#e6c98a]/40" />
                <div className="absolute top-1/2 left-5 -translate-y-1/2 whitespace-nowrap">
                  <div className="text-[9px] tracking-[0.28em] text-[#e6c98a] uppercase">
                    {data.originLabel}
                  </div>
                  <div className="font-serif text-sm text-[#f6efe4]">{data.originName}</div>
                </div>
              </div>

              {data.places.map((place, index) => {
                const show = visible(index);
                const Icon = categories[place.category].icon;
                return (
                  <button
                    key={place.name}
                    type="button"
                    className={`absolute p-1.5 transition-opacity ${show ? "opacity-100" : "opacity-[0.12]!"}`}
                    style={{
                      left: `${place.x}%`,
                      top: `${place.y}%`,
                      zIndex: hovered === index ? 30 : 10,
                      transform: "translate(-50%, -50%)",
                    }}
                    aria-label={`${place.name}, ${place.distance}`}
                    onPointerEnter={(event) => {
                      if (event.pointerType === "mouse") setHovered(index);
                    }}
                    onPointerLeave={(event) => {
                      if (event.pointerType === "mouse") setHovered(null);
                    }}
                    onFocus={() => setHovered(index)}
                    onBlur={() => setHovered(null)}
                    onClick={() => setHovered(hovered === index ? null : index)}
                  >
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full bg-[#c6a15a] text-[#102018] shadow-[0_0_10px_rgba(198,161,90,0.55)] transition-transform ${
                        hovered === index ? "scale-125" : ""
                      }`}
                    >
                      <Icon className="h-3 w-3" strokeWidth={2.2} />
                    </span>
                    <PlaceCard
                      place={place}
                      category={categories[place.category].label}
                      open={hovered === index}
                    />
                  </button>
                );
              })}
            </div>
            {hovered !== null ? (
              <div className="mt-3 border border-[#e6c98a]/25 bg-[#0c1611] px-4 py-3 lg:hidden">
                <div className="text-[10px] tracking-[0.2em] text-[#e6c98a] uppercase">
                  {categories[data.places[hovered].category].label}
                </div>
                <div className="mt-1 font-serif text-base leading-snug text-[#f6efe4]">
                  {data.places[hovered].name}
                </div>
                <div className="mt-1 text-sm text-[#f6efe4]/80">{data.places[hovered].distance}</div>
              </div>
            ) : null}
          </div>

          <div className="loc-reveal space-y-8 lg:pt-1">
            {(Object.keys(categories) as PlaceCategory[]).map((key) => {
              const dimmed = active !== "all" && active !== key;
              const items = data.places
                .map((place, index) => ({ ...place, index }))
                .filter((place) => place.category === key);

              return (
                <div
                  key={key}
                  className="transition-opacity"
                  style={{ opacity: dimmed ? 0.45 : 1 }}
                  onMouseEnter={() => setActive(key)}
                >
                  <div className="flex gap-3">
                    <span className="w-px shrink-0 self-stretch bg-bronze" />
                    <div className="min-w-0 flex-1">
                  <div className="text-sm tracking-[0.22em] text-bronze uppercase">
                    {categories[key].label}
                  </div>
                  <ul className="mt-3 space-y-2">
                    {items.map((place) => {
                      const isHovered = hovered === place.index;
                      return (
                        <li key={place.name}>
                          <button
                            type="button"
                            className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 text-left sm:gap-x-8"
                            onPointerEnter={(event) => {
                              if (event.pointerType === "mouse") setHovered(place.index);
                            }}
                            onPointerLeave={(event) => {
                              if (event.pointerType === "mouse") setHovered(null);
                            }}
                            onFocus={() => setHovered(place.index)}
                            onBlur={() => setHovered(null)}
                            onClick={() =>
                              setHovered(hovered === place.index ? null : place.index)
                            }
                          >
                            <span
                              className={`text-sm leading-snug transition-colors ${
                                isHovered ? "text-bronze" : "text-stone"
                              }`}
                            >
                              {place.name}
                            </span>
                            <span className="text-sm whitespace-nowrap text-stone">{place.distance}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function PlaceCard({
  place,
  category,
  open,
}: {
  place: ConnectivityContent["places"][number];
  category: string;
  open: boolean;
}) {
  const { measure, time } = splitDistance(place.distance);
  const above = place.y > 58;
  const align = place.x < 34 ? "start" : place.x > 66 ? "end" : "center";

  return (
    <div
      className={`pointer-events-none absolute z-40 hidden w-max max-w-[11rem] rounded-sm border border-[#e6c98a]/25 bg-[#0c1611]/95 px-3 py-2.5 text-left shadow-[0_12px_30px_rgba(0,0,0,0.35)] backdrop-blur lg:block xl:max-w-[15rem] ${
        above ? "bottom-full mb-2" : "top-full mt-2"
      } ${
        align === "start" ? "left-0" : align === "end" ? "right-0" : "left-1/2 -translate-x-1/2"
      }`}
      style={{ opacity: open ? 1 : 0, transition: "opacity .2s" }}
    >
      <div className="text-[9px] tracking-[0.2em] text-[#e6c98a] uppercase">{category}</div>
      <div className="mt-1 font-serif text-sm leading-snug text-[#f6efe4]">{place.name}</div>
      <div className="mt-1.5 text-xs whitespace-nowrap text-[#f6efe4]/75">
        {measure}
        {time ? <span className="text-[#e6c98a]"> · {time}</span> : null}
      </div>
    </div>
  );
}

function FilterPill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border border-bronze px-4 py-1.5 text-[11px] tracking-[0.16em] uppercase transition-colors ${
        active ? "bg-bronze text-warm-light" : "bg-transparent text-bronze hover:bg-bronze/10"
      }`}
    >
      {children}
    </button>
  );
}
