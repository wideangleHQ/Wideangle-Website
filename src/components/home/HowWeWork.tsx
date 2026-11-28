"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { GlassLayer } from "@/components/ui/GlassLayer";
import { howWeWorkTitle, processStages as stages } from "@/data/howWeWork";

const N = stages.length;
const EDGE_HOLD = 0.3;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
/** Hermite ease between a and b: gives each stage a reading plateau and a short crossfade between them */
const smooth = (a: number, b: number, x: number) => {
  const k = clamp01((x - a) / (b - a));
  return k * k * (3 - 2 * k);
};

/**
 * How we work: one sticky glass panel; the four stages crossfade inside it as the page scrolls.
 * Page scroll is the only driver (no timers, no wheel handling). One rAF-throttled listener, attached
 * only while the section is on screen, writes transforms straight to the DOM; React never re-renders per frame.
 */
export function HowWeWork() {
  const outerRef = useRef<HTMLDivElement>(null);
  const artRefs = useRef<(HTMLDivElement | null)[]>([]);
  const textRefs = useRef<(HTMLLIElement | null)[]>([]);
  const fillRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const outer = outerRef.current;
    if (!outer) return;
    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let current = -1;

    const update = () => {
      frame = 0;
      const travel = outer.offsetHeight - window.innerHeight;
      const p = travel > 0 ? clamp01(-outer.getBoundingClientRect().top / travel) : 0;
      // Extra hold before the first and after the last stage, so Think and Scale get the same reading time as the middle stages
      const t = Math.min(N - 1, Math.max(0, p * (N - 1 + 2 * EDGE_HOLD) - EDGE_HOLD));
      const base = Math.min(Math.floor(t), N - 2);
      const pos = base + smooth(0.22, 0.78, t - base); // continuous stage position, 0 … N-1
      const still = reducedMq.matches;

      stages.forEach((stage, i) => {
        const d = pos - i; // <0 incoming from below, >0 leaving upwards
        const art = artRefs.current[i];
        const text = textRefs.current[i];
        const a = clamp01(1 - Math.abs(d));
        if (art) {
          art.style.opacity = String(a);
          art.style.transform = still
            ? `scale(${stage.art.scale})`
            : `translate3d(0, ${d < 0 ? -d * stage.enter.rise : -d * 30}px, 0) rotate(${d < 0 ? -d * stage.enter.rotate : 0}deg) scale(${stage.art.scale * (1 - 0.08 * Math.abs(d))})`;
        }
        if (text) {
          text.style.opacity = String(clamp01(1 - Math.abs(d) * 2.2));
          text.style.transform = still ? "" : `translate3d(0, ${-d * 28}px, 0)`;
        }
        const fill = fillRefs.current[i];
        if (fill) fill.style.transform = `scaleX(${clamp01(pos - i + 1)})`;
      });

      const active = Math.round(pos);
      if (active !== current) {
        current = active;
        stepRefs.current.forEach((el, i) => {
          if (!el) return;
          if (i === active) el.setAttribute("aria-current", "step");
          else el.removeAttribute("aria-current");
        });
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        onScroll();
      } else {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      }
    });
    io.observe(outer);
    update();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="process" aria-labelledby="process-title" className="relative overflow-x-clip">
      <div ref={outerRef} className="relative h-[330vh] lg:h-[430vh]">
        <div className="frame sticky top-0 flex h-viewport items-center justify-center pb-4 pt-20 md:pb-6 md:pt-24">
          {/* Warm light behind the glass so the material has something to refract */}
          <div
            aria-hidden
            className="pointer-events-none absolute right-[8%] top-1/2 aspect-square w-[min(70vw,46rem)] -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(255,183,0,0.2),rgba(255,246,0,0.05)_55%,transparent)] max-lg:right-1/2 max-lg:top-[42%] max-lg:translate-x-1/2"
          />

          <div className="relative isolate grid h-full w-full grid-rows-[auto_minmax(0,1fr)_auto_auto] gap-y-4 overflow-hidden rounded-[15px] p-5 sm:p-8 md:gap-y-6 md:p-10 lg:h-[min(80svh,52rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-[auto_minmax(0,1fr)_auto] lg:gap-x-10 lg:p-14">
            <GlassLayer />
            <h2 id="process-title" className="type-label text-wa-yellow lg:col-start-1 lg:row-start-1">
              {howWeWorkTitle}
            </h2>

            {/* Artwork: all four stay mounted and stacked, so nothing reloads mid-scroll */}
            <div className="relative min-h-0 lg:col-start-2 lg:row-span-3 lg:row-start-1">
              {stages.map((stage, i) => (
                <div
                  key={stage.title}
                  ref={(el) => {
                    artRefs.current[i] = el;
                  }}
                  className="absolute inset-0 will-change-[transform,opacity]"
                  style={{ opacity: i === 0 ? 1 : 0, transform: `scale(${stage.art.scale})` }}
                >
                  <Image
                    src={stage.art.src}
                    alt={stage.art.alt}
                    fill
                    sizes="(min-width: 1024px) 45vw, 85vw"
                    className="object-contain"
                  />
                </div>
              ))}
            </div>

            {/* Stage copy: stacked in one grid cell so the tallest entry sets the height (no layout shift) */}
            <ol className="grid [grid-template-areas:'s'] lg:col-start-1 lg:row-start-2 lg:self-center">
              {stages.map((stage, i) => (
                <li
                  key={stage.title}
                  ref={(el) => {
                    textRefs.current[i] = el;
                  }}
                  className="[grid-area:s] will-change-[transform,opacity]"
                  style={{ opacity: i === 0 ? 1 : 0 }}
                >
                  <h3 className="font-display text-[clamp(2.75rem,1.6rem+4.6vw,7rem)] font-semibold leading-[0.92] tracking-[-0.035em]">
                    {stage.title}
                  </h3>
                  <p className="mt-3 max-w-[38ch] text-white/75 md:mt-5 lg:text-[clamp(1rem,0.9rem+0.3vw,1.1875rem)] lg:leading-relaxed">
                    {stage.description}
                  </p>
                </li>
              ))}
            </ol>

            {/* Progress: four segments that fill with scroll; the current stage name turns white */}
            <ol aria-label="Process stages" className="grid grid-cols-4 gap-2 md:gap-4 lg:col-start-1 lg:row-start-3">
              {stages.map((stage, i) => (
                <li
                  key={stage.title}
                  ref={(el) => {
                    stepRefs.current[i] = el;
                  }}
                  aria-current={i === 0 ? "step" : undefined}
                  className="group/step text-[0.8125rem] text-white/45 transition-colors duration-300 aria-[current=step]:text-white"
                >
                  <span aria-hidden className="block h-[2px] overflow-hidden bg-white/15">
                    <span
                      ref={(el) => {
                        fillRefs.current[i] = el;
                      }}
                      className="block h-full origin-left bg-wa-yellow"
                      style={{ transform: `scaleX(${i === 0 ? 1 : 0})` }}
                    />
                  </span>
                  <span className="mt-2 block font-medium">{stage.title}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
