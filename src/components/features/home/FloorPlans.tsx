"use client";

import { useEffect, useRef, useState } from "react";
import { TransformComponent, TransformWrapper } from "react-zoom-pan-pinch";

import { canPinScroll, fadeEach, loadGsap, prefersReducedMotion, revealPieces } from "@/lib/gsap";
import type { PlansContent } from "@/types/home";

interface FloorPlansProps {
  data: PlansContent;
}

type PlanKey = "master" | "villa";

export function FloorPlans({ data }: FloorPlansProps) {
  const root = useRef<HTMLElement>(null);
  const [plan, setPlan] = useState<PlanKey>("master");
  const [registrationIdx, setRegistrationIdx] = useState(0);
  const [villaIdx, setVillaIdx] = useState(0);

  useEffect(() => {
    const rootEl = root.current;
    if (!rootEl || prefersReducedMotion()) return;

    let ctx: { revert: () => void } | undefined;
    let active = true;

    void loadGsap().then(({ gsap }) => {
      if (!active) return;
      ctx = gsap.context(() => {
        if (!canPinScroll()) {
          fadeEach(gsap, ".plan-reveal");
          return;
        }
        revealPieces(gsap, rootEl, ".plan-reveal");
      }, rootEl);
    });

    return () => {
      active = false;
      ctx?.revert();
    };
  }, []);

  const selectedRegistration = data.registrations[registrationIdx];
  const visiblePlans = data.villaPlans.filter((villa) => villa.villa === selectedRegistration.villa);
  const currentVilla = visiblePlans[villaIdx] ?? visiblePlans[0];
  const currentSrc = plan === "master" ? data.masterPlan : currentVilla.src;
  const currentKey = plan === "master" ? "master" : currentVilla.id;

  function selectRegistration(index: number) {
    setRegistrationIdx(index);
    setVillaIdx(0);
    setPlan("villa");
  }

  return (
    <section
      ref={root}
      id="plans"
      className="relative min-h-screen w-full overflow-hidden bg-charcoal py-32"
    >
      <div className="mx-auto w-full max-w-[1760px] px-5 md:px-8 xl:px-10">
        <div className="plan-reveal mb-12 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="text-sm tracking-[0.22em] text-bronze uppercase">{data.chapter}</div>
            <h2 className="mt-4 max-w-2xl font-serif text-5xl leading-[0.95] font-light text-stone md:text-7xl">
              {data.title}
              <br />
              <span className="italic">{data.italic}</span>
            </h2>
          </div>

          <div className="flex items-center gap-1 self-start rounded-sm border border-border p-1 md:self-end">
            {(["master", "villa"] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setPlan(key)}
                className={`px-3 py-2.5 text-[11px] tracking-[0.16em] uppercase transition-colors sm:px-6 sm:py-3 sm:text-sm sm:tracking-luxury ${
                  plan === key ? "bg-bronze/15 text-bronze" : "text-stone/50 hover:text-stone"
                }`}
              >
                {key === "master" ? "Master Plan" : "Villa Plans"}
              </button>
            ))}
          </div>
        </div>

        <div className="plan-reveal mb-10 border-t border-border pt-5 text-lg leading-relaxed text-body">
          <p className="mb-3 text-bronze">MAHA-RERA Registration No.</p>
          <div className="flex flex-wrap gap-x-10 gap-y-2">
            {data.registrations.map((item, index) => {
              const isActive = plan === "villa" && index === registrationIdx;
              return (
                <button
                  key={item.number}
                  type="button"
                  onClick={() => selectRegistration(index)}
                  className={`text-left text-lg leading-relaxed transition-colors ${
                    isActive ? "text-bronze" : "text-body hover:text-stone"
                  }`}
                >
                  {item.label} — {item.number}
                </button>
              );
            })}
          </div>
        </div>

        {plan === "villa" ? (
          <div className="mb-8 flex flex-wrap items-center gap-x-8 gap-y-3 border-b border-border pb-4">
            {visiblePlans.map((villa, index) => {
              const isActive = index === villaIdx;
              return (
                <button
                  key={villa.id}
                  type="button"
                  onClick={() => setVillaIdx(index)}
                  className="group flex items-baseline gap-3 text-left"
                >
                  <span
                    className={`font-serif text-base italic transition-colors ${isActive ? "text-bronze" : "text-stone/30"}`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`text-sm tracking-luxury uppercase transition-colors ${
                      isActive ? "text-stone" : "text-stone/40 group-hover:text-stone/70"
                    }`}
                  >
                    {villa.villa} · {villa.floor}
                  </span>
                </button>
              );
            })}
          </div>
        ) : null}

        <div className="plan-reveal plan-canvas relative w-full overflow-hidden border border-border bg-stone">
          <TransformWrapper
            key={currentKey}
            initialScale={1}
            minScale={1}
            maxScale={5}
            wheel={{ disabled: true }}
            doubleClick={{ mode: "zoomIn", step: 0.8 }}
            pinch={{ step: 5 }}
            panning={{ velocityDisabled: true }}
          >
            {({ zoomIn, zoomOut, resetTransform }) => (
              <>
                <TransformComponent wrapperClass="!w-full" contentClass="!w-full">
                  <img
                    src={currentSrc}
                    alt={
                      plan === "master"
                        ? "YOO Villas master plan"
                        : `${currentVilla.villa} ${currentVilla.floor} plan`
                    }
                    width={2400}
                    height={1700}
                    className="h-auto w-full object-contain select-none"
                    draggable={false}
                  />
                </TransformComponent>

                <div className="absolute top-3 right-3 flex flex-col gap-1.5 border border-stone/20 bg-charcoal/85 p-1 backdrop-blur-sm">
                  <button
                    type="button"
                    onClick={() => zoomIn()}
                    aria-label="Zoom in"
                    className="flex h-9 w-9 items-center justify-center text-lg font-light text-stone transition-colors hover:text-bronze"
                  >
                    ＋
                  </button>
                  <button
                    type="button"
                    onClick={() => zoomOut()}
                    aria-label="Zoom out"
                    className="flex h-9 w-9 items-center justify-center text-lg font-light text-stone transition-colors hover:text-bronze"
                  >
                    －
                  </button>
                  <button
                    type="button"
                    onClick={() => resetTransform()}
                    aria-label="Reset zoom"
                    className="flex h-9 w-9 items-center justify-center text-[10px] tracking-luxury text-stone transition-colors hover:text-bronze"
                  >
                    RST
                  </button>
                </div>

                {plan === "villa" ? (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setVillaIdx(
                          (value) => (value - 1 + visiblePlans.length) % visiblePlans.length,
                        )
                      }
                      aria-label="Previous plan"
                      className="absolute top-1/2 left-3 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-stone/20 bg-charcoal/85 text-xl text-stone backdrop-blur-sm transition-colors hover:border-bronze/60 hover:text-bronze"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={() => setVillaIdx((value) => (value + 1) % visiblePlans.length)}
                      aria-label="Next plan"
                      className="absolute right-3 bottom-3 z-10 flex h-12 w-12 items-center justify-center border border-stone/20 bg-charcoal/85 text-xl text-stone backdrop-blur-sm transition-colors hover:border-bronze/60 hover:text-bronze md:top-1/2 md:bottom-auto md:-translate-y-1/2"
                    >
                      →
                    </button>
                  </>
                ) : null}

                <div className="absolute bottom-3 left-3 max-w-[58%] bg-charcoal/70 px-2 py-1 text-[10px] tracking-[0.14em] text-stone/60 uppercase backdrop-blur-sm sm:max-w-none sm:tracking-luxury">
                  Pinch · double-tap to zoom
                </div>
              </>
            )}
          </TransformWrapper>
        </div>

        <div className="plan-reveal mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl text-base leading-relaxed text-stone/70">
            {plan === "master"
              ? data.masterCaption
              : `${currentVilla.villa} Residence — ${currentVilla.floor.toLowerCase()} composition. Dimensions indicated in metres and feet.`}
          </p>
          {plan === "villa" ? (
            <div className="text-[10px] tracking-luxury text-stone/45 uppercase">
              Plan {villaIdx + 1} of {visiblePlans.length}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
