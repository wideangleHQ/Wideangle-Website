"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { PENDING, services } from "@/data/home";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";
import type { Service } from "@/types";

/* Final resting tilt per card (degrees) */
const DESKTOP_TILT = [-5, 3, -3, 5];
const MOBILE_TILT = [-4, 3, -3, 4];

/* Desktop timeline, as fractions of the pinned scroll distance */
const CARD_START = 0.04; // first card starts moving
const CARD_STAGGER = 0.11; // each next card starts this much later
const CARD_DURATION = 0.32; // last card settles at 0.04 + 3×0.11 + 0.32 = 0.69, then holds until release

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeOut = (t: number) => 1 - (1 - t) ** 3;

/**
 * Per-card visual identities: pure graphics, no text. Each wing keeps a distinct motif
 * (viewfinder, code window, wireframe solid, network) without interface read-outs, invented
 * metrics or index tags — see design.md, "Global Rule — No Decorative Technical Labels".
 */

const visualFrame =
  "relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-[10px] border border-black/10 bg-wa-black p-3 select-none text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_4px_12px_rgba(0,0,0,0.4)]";

function MediaCardVisual() {
  return (
    <div aria-hidden className={visualFrame}>
      {/* Viewfinder crosshair */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-20">
        <div className="h-full w-px bg-white/40" />
        <div className="absolute h-px w-full bg-white/40" />
      </div>

      {/* Viewfinder corner brackets */}
      <div className="pointer-events-none absolute inset-3">
        <span className="absolute left-0 top-0 h-3 w-3 border-l border-t border-white/40" />
        <span className="absolute right-0 top-0 h-3 w-3 border-r border-t border-white/40" />
        <span className="absolute bottom-0 left-0 h-3 w-3 border-b border-l border-white/40" />
        <span className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-white/40" />
      </div>

      {/* Focus target */}
      <div className="relative flex h-8 w-8 items-center justify-center rounded-sm border border-wa-yellow/40 bg-wa-yellow/[0.04]">
        <span className="h-1 w-1 rounded-full bg-wa-yellow" />
      </div>
    </div>
  );
}

function TechCardVisual() {
  // Code window drawn as abstract lines (no fake code or numbers)
  const lines = [
    { indent: 0, width: "w-[55%]", tone: "bg-white/25" },
    { indent: 1, width: "w-[40%]", tone: "bg-wa-cream/60" },
    { indent: 1, width: "w-[62%]", tone: "bg-white/20" },
    { indent: 2, width: "w-[30%]", tone: "bg-wa-yellow/70" },
    { indent: 0, width: "w-[18%]", tone: "bg-white/25" },
  ];
  return (
    <div
      aria-hidden
      className={cn(visualFrame, "flex-col items-stretch justify-start")}
    >
      <div className="flex items-center gap-1 border-b border-white/[0.08] pb-2">
        <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
      </div>
      <div className="my-auto space-y-2">
        {lines.map((l, i) => (
          <span
            key={i}
            className={cn("block h-1 rounded-full", l.width, l.tone)}
            style={{ marginLeft: `${l.indent * 0.75}rem` }}
          />
        ))}
      </div>
    </div>
  );
}

function InnovationCardVisual() {
  return (
    <div aria-hidden className={visualFrame}>
      {/* Isometric wireframe polyhedron */}
      <div className="relative flex items-center justify-center">
        <svg
          viewBox="0 0 100 50"
          className="h-14 w-auto overflow-visible"
          fill="none"
          stroke="currentColor"
        >
          {/* Outer isometric hexagon */}
          <polygon
            points="50,4 82,16 82,34 50,46 18,34 18,16"
            stroke="rgba(255,255,255,0.25)"
            strokeWidth="0.75"
          />
          {/* Inner isometric ribs connecting to center */}
          <line
            x1="50"
            y1="4"
            x2="50"
            y2="25"
            stroke="rgba(255,183,0,0.5)"
            strokeWidth="0.75"
          />
          <line
            x1="82"
            y1="16"
            x2="50"
            y2="25"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="0.75"
          />
          <line
            x1="82"
            y1="34"
            x2="50"
            y2="25"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="0.75"
          />
          <line
            x1="50"
            y1="46"
            x2="50"
            y2="25"
            stroke="rgba(255,183,0,0.5)"
            strokeWidth="0.75"
          />
          <line
            x1="18"
            y1="34"
            x2="50"
            y2="25"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="0.75"
          />
          <line
            x1="18"
            y1="16"
            x2="50"
            y2="25"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="0.75"
          />
          {/* Vertex Nodes */}
          <circle cx="50" cy="4" r="1.5" fill="#FFB700" />
          <circle cx="82" cy="16" r="1.2" fill="white" />
          <circle cx="82" cy="34" r="1.2" fill="white" />
          <circle cx="50" cy="46" r="1.5" fill="#FFB700" />
          <circle cx="18" cy="34" r="1.2" fill="white" />
          <circle cx="18" cy="16" r="1.2" fill="white" />
          <circle cx="50" cy="25" r="2" fill="#FFB700" />
        </svg>
      </div>
    </div>
  );
}

function CommunityCardVisual() {
  // A small network: one yellow hub connected to people around it
  const nodes = [
    [20, 14],
    [44, 6],
    [72, 10],
    [86, 30],
    [64, 44],
    [34, 42],
    [10, 32],
  ];
  return (
    <div aria-hidden className={visualFrame}>
      <svg
        viewBox="0 0 96 50"
        className="h-14 w-auto overflow-visible"
        fill="none"
      >
        {nodes.map(([x, y], i) => (
          <line
            key={`l${i}`}
            x1="48"
            y1="25"
            x2={x}
            y2={y}
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="0.75"
          />
        ))}
        {nodes.map(([x, y], i) => {
          const [nx, ny] = nodes[(i + 1) % nodes.length];
          return (
            <line
              key={`r${i}`}
              x1={x}
              y1={y}
              x2={nx}
              y2={ny}
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="0.6"
            />
          );
        })}
        {nodes.map(([x, y], i) => (
          <circle
            key={`n${i}`}
            cx={x}
            cy={y}
            r="1.6"
            fill="white"
            fillOpacity="0.75"
          />
        ))}
        <circle cx="48" cy="25" r="3" fill="#FFF600" />
      </svg>
    </div>
  );
}

const wingVisuals = [
  MediaCardVisual,
  TechCardVisual,
  InnovationCardVisual,
  CommunityCardVisual,
];

const wingThemes = [
  // Solid brand cards, alternating Signal Yellow and White; black type on both.
  { card: "bg-wa-yellow" },
  { card: "bg-white" },
  { card: "bg-wa-yellow" },
  { card: "bg-white" },
];

function WingCard({ service, index }: { service: Service; index: number }) {
  const theme = wingThemes[index % wingThemes.length];
  const VisualComponent = wingVisuals[index % wingVisuals.length];

  return (
    // Hover transform lives on this inner element; the scroll transform is on its parent, so they never fight.
    <article
      className={cn(
        "group/card relative isolate flex h-full flex-col justify-between overflow-hidden rounded-[15px] p-6 transition-all duration-300 ease-[var(--ease-interactive)] hover:-translate-y-2 hover:rotate-[calc(var(--tilt)*-0.25)] md:p-6 lg:p-6 xl:p-7 text-wa-black",
        theme.card,
      )}
    >
      {/* Upper editorial text: black type on the solid card */}
      <div className="relative z-10">
        {/* Exploration indicator only (no service pages yet) */}
        <span
          aria-hidden
          className={cn(
            "absolute right-0 top-0 text-base font-semibold transition-transform duration-300 group-hover/card:-translate-y-0.5 group-hover/card:translate-x-0.5",
          )}
        >
          ↗
        </span>

        {/* Wing Title */}
        <h3 className="pr-7 font-display text-[clamp(1.3rem,0.95rem+1.2vw,1.75rem)] font-bold leading-[1.08] tracking-[-0.02em]">
          {service.title}
        </h3>

        {/* Wing Description */}
        <p
          className={cn(
            "mt-3 text-[0.875rem] leading-relaxed text-wa-black/70 line-clamp-3",
            !service.description && "italic opacity-55",
          )}
        >
          {service.description ?? PENDING.description}
        </p>
      </div>

      {/* Lower Visual Area: sophisticated dark visual preview pane */}
      <div className="relative z-10 mt-auto pt-6">
        <VisualComponent />
      </div>
    </article>
  );
}

export function FourWings() {
  const outerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const list = listRef.current;
    if (!outer || !list) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; // static composition

    const desktopMq = window.matchMedia("(min-width: 1024px)");
    const items = [...list.children] as HTMLElement[];
    const movers = items.map((li) => li.firstElementChild as HTMLElement);

    const pose = (
      el: HTMLElement,
      e: number,
      tilt: number,
      dir: number,
      lift: string,
      overTilt: number,
    ) => {
      // e: 0 = off position (lower, over-tilted, transparent) → 1 = final tilted resting pose
      el.style.transform = `translate3d(0, calc(${lift} * ${(1 - e).toFixed(4)}), 0) rotate(${(tilt + dir * overTilt * (1 - e)).toFixed(3)}deg)`;
      el.style.opacity = clamp01(e * 2.2).toFixed(3);
    };

    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      if (desktopMq.matches) {
        // Desktop: one progress value for the pinned stage, cards enter in sequence.
        const total = outer.offsetHeight - vh;
        const p =
          total > 0 ? clamp01(-outer.getBoundingClientRect().top / total) : 1;
        movers.forEach((el, i) =>
          pose(
            el,
            easeOut(
              clamp01((p - CARD_START - i * CARD_STAGGER) / CARD_DURATION),
            ),
            DESKTOP_TILT[i],
            i % 2 ? 1 : -1,
            "45svh",
            9,
          ),
        );
      } else {
        // Mobile/tablet: no pinning; each card joins the stack as its own slot scrolls into view.
        items.forEach((li, i) => {
          const top = li.getBoundingClientRect().top;
          pose(
            movers[i],
            easeOut(clamp01((vh * 0.95 - top) / (vh * 0.45))),
            MOBILE_TILT[i],
            i % 2 ? 1 : -1,
            "7rem",
            4, // smaller over-tilt so corners stay on narrow screens
          );
        });
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        movers.forEach((el) => (el.style.willChange = "transform, opacity"));
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        update();
      } else {
        movers.forEach((el) => (el.style.willChange = ""));
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      }
    });
    io.observe(outer);
    update();

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      // clip (not hidden) keeps sticky working while stopping tilted corners widening the page
      className="overflow-x-clip"
    >
      {/* Desktop: pinned stage with a short scroll runway. Mobile and reduced motion: normal flow. */}
      <div
        ref={outerRef}
        className="relative lg:h-[250vh] motion-reduce:lg:h-auto"
      >
        <div className="py-24 md:py-32 lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:py-0 motion-reduce:lg:static motion-reduce:lg:h-auto motion-reduce:lg:py-40">
          <div className="frame">
            <SectionHeading
              id="services-title"
              title={
                <>
                  Four Wings. <span className="text-white/45">One Studio.</span>
                </>
              }
            />

            <ol
              ref={listRef}
              className="mt-14 flex flex-col items-center lg:mt-16 lg:flex-row lg:items-start lg:justify-center lg:gap-[2.25vw]"
            >
              {services.map((service, i) => (
                <li
                  key={service.id}
                  // Mobile stack: each card overlaps the previous card's lower visual by 4.5rem.
                  className="relative w-[calc(100%-1.5rem)] max-w-[26rem] [&:not(:first-child)]:-mt-[4.5rem] lg:w-[min(20.5vw,calc((100svh-15rem)*0.643),20rem)] lg:max-w-none lg:[&:not(:first-child)]:mt-0"
                  style={
                    {
                      zIndex: i + 1,
                      "--tilt-m": `${MOBILE_TILT[i]}deg`,
                      "--tilt-d": `${DESKTOP_TILT[i]}deg`,
                    } as CSSProperties
                  }
                >
                  {/* Scroll-driven pose. Static default = final tilted composition (no-JS / reduced motion). */}
                  <div className="aspect-[7/10] [--tilt:var(--tilt-m)] [transform:rotate(var(--tilt))] lg:aspect-[9/14] lg:[--tilt:var(--tilt-d)]">
                    <WingCard service={service} index={i} />
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
