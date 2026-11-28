"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { clientsIntro, testimonials } from "@/data/clients";
import { TestimonialCard } from "./TestimonialCard";
import { ClientLogoRail } from "./ClientLogoRail";

const N = testimonials.length;
const HOLD = 0.06; // pinned progress held at each end so the first and last cards get a beat
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smoothstep = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/**
 * Two interaction modes, one source of truth each:
 * - "pinned" (≥1024px, motion allowed): sticky stage, page scroll drives the track; controls scroll the page.
 * - "native" (mobile, tablet, reduced motion): the track is a horizontal scroll-snap row; controls scroll the row.
 */
export function OurClients() {
  const outerRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const goRef = useRef<(dir: -1 | 1) => void>(() => {});

  useEffect(() => {
    const outer = outerRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const prev = prevRef.current;
    const next = nextRef.current;
    const counter = counterRef.current;
    if (!outer || !viewport || !track || !prev || !next || !counter || N < 2)
      return;

    const items = [...track.children] as HTMLElement[];
    const panels = items.map((li) =>
      li.querySelector<HTMLElement>("[data-card]")!,
    );
    const desktopMq = window.matchMedia("(min-width: 1024px)");
    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pinned = () => desktopMq.matches && !reducedMq.matches;

    let xs: number[] = []; // track translateX that puts card i in the active slot
    let step = 1; // native mode: scroll distance between cards
    let current = -1;
    let frame = 0;

    const measure = () => {
      const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
      xs = items.map((li) => -(li.offsetLeft - pad));
      step = items[1].offsetLeft - items[0].offsetLeft || 1;
    };

    // Map pinned progress to a fractional card index, easing each move so cards hold between moves.
    const indexFromProgress = (p: number) => {
      const q = clamp01((p - HOLD) / (1 - 2 * HOLD)) * (N - 1);
      const k = Math.min(N - 2, Math.floor(q));
      return k + smoothstep(0.2, 0.8, q - k);
    };

    const paint = (s: number, isPinned: boolean) => {
      const k = Math.round(s);
      items.forEach((li, i) => {
        // Adjacent cards stay readable (≥ 50%) but recede; native mode keeps everything at full strength.
        li.style.opacity = isPinned
          ? (0.5 + 0.5 * (1 - Math.min(1, Math.abs(s - i)))).toFixed(3)
          : "";
        panels[i].toggleAttribute("data-active", i === k);
      });
      if (k !== current) {
        current = k;
        counter.textContent = `${k + 1} of ${N}`;
        prev.disabled = k === 0;
        next.disabled = k === N - 1;
      }
    };

    const update = () => {
      frame = 0;
      if (pinned()) {
        const total = outer.offsetHeight - window.innerHeight;
        const s = indexFromProgress(
          total > 0 ? clamp01(-outer.getBoundingClientRect().top / total) : 0,
        );
        const k = Math.min(N - 2, Math.floor(s));
        const x = xs[k] + (xs[k + 1] - xs[k]) * (s - k);
        // The clipped viewport must not carry its own scroll offset in pinned mode (transform only).
        if (viewport.scrollLeft) viewport.scrollLeft = 0;
        track.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
        paint(s, true);
      } else {
        track.style.transform = "";
        paint(Math.min(N - 1, viewport.scrollLeft / step), false);
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    goRef.current = (dir) => {
      const k = Math.max(0, Math.min(N - 1, current + dir));
      const behavior: ScrollBehavior = reducedMq.matches ? "auto" : "smooth";
      if (pinned()) {
        // Scroll the page to where card k rests — the page scroll stays the single source of truth.
        const total = outer.offsetHeight - window.innerHeight;
        const p = HOLD + (1 - 2 * HOLD) * (k / (N - 1));
        window.scrollTo({
          top: outer.getBoundingClientRect().top + window.scrollY + p * total,
          behavior,
        });
      } else {
        viewport.scrollTo({ left: k * step, behavior });
      }
    };

    // Only listen to page scroll while the section is on screen.
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        window.addEventListener("scroll", schedule, { passive: true });
        track.style.willChange = pinned() ? "transform" : "";
        schedule();
      } else {
        window.removeEventListener("scroll", schedule);
        track.style.willChange = "";
      }
    });
    io.observe(outer);
    viewport.addEventListener("scroll", schedule, { passive: true });
    const remeasure = () => {
      measure();
      schedule();
    };
    const ro = new ResizeObserver(remeasure);
    ro.observe(viewport);
    desktopMq.addEventListener("change", remeasure);
    reducedMq.addEventListener("change", remeasure);
    remeasure();

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("scroll", schedule);
      viewport.removeEventListener("scroll", schedule);
      desktopMq.removeEventListener("change", remeasure);
      reducedMq.removeEventListener("change", remeasure);
    };
  }, []);

  const control =
    "grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-wa-black text-wa-yellow transition-colors duration-200 hover:border-wa-yellow/60 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-white/15";

  return (
    <section
      id="clients"
      aria-labelledby="clients-title"
      className="overflow-x-clip pb-24 md:pb-32 lg:pb-0"
    >
      {/* Pinned runway only when motion is allowed on desktop: one viewport plus ~65vh per card move. */}
      <div
        ref={outerRef}
        className="relative motion-safe:lg:h-[var(--pin)]"
        style={{ "--pin": `calc(100svh + ${(N - 1) * 65}vh)` } as CSSProperties}
      >
        {/* Desktop: one complete viewport composition. Row 1 = intro + track (shrinks on short screens), row 2 = logo rail; the pair is centred together.
            Top padding clears the floating header; spacing scales with viewport height. */}
        <div className="pt-24 md:pt-32 lg:grid lg:h-viewport lg:grid-rows-[minmax(0,auto)_auto] lg:content-center lg:gap-y-[clamp(1.75rem,5.5svh,4.5rem)] lg:pb-[clamp(1.25rem,3.5svh,2.75rem)] lg:pt-[clamp(5.75rem,13svh,8rem)] motion-safe:lg:sticky motion-safe:lg:top-0">
          <div className="frame grid w-full gap-y-12 lg:min-h-0 lg:grid-cols-12 lg:items-center lg:gap-x-6">
            {/* Stationary editorial introduction (~40%) */}
            <div className="lg:col-span-5 lg:pr-8">
              <p className="type-label text-wa-yellow">{clientsIntro.eyebrow}</p>
              <h2
                id="clients-title"
                className="mt-6 font-display text-[clamp(2.75rem,1.2rem+4.4vw,6rem)] font-semibold leading-[0.95] tracking-[-0.035em] lg:mt-[clamp(0.75rem,2.5svh,1.5rem)] lg:text-[min(clamp(2.75rem,1.2rem+4.4vw,6rem),11svh)]"
              >
                {clientsIntro.headline.lead}
                <span className="text-wa-yellow">
                  {clientsIntro.headline.accent}
                </span>
                {clientsIntro.headline.tail}
              </h2>
              <p className="type-lead mt-8 max-w-[30ch] text-white/65 lg:mt-[clamp(1rem,3svh,2rem)]">
                {clientsIntro.body}
              </p>
            </div>

            {/* Testimonial track */}
            <div className="min-w-0 lg:col-span-7 lg:flex lg:h-full lg:min-h-0 lg:flex-col lg:justify-center">
              <div
                ref={viewportRef}
                role="region"
                aria-label="Client testimonials"
                tabIndex={0}
                className="-mx-[var(--container-gutter)] snap-x snap-mandatory overflow-x-auto scroll-px-[var(--container-gutter)] px-[var(--container-gutter)] [container-type:inline-size] [scrollbar-width:none] focus-visible:outline-offset-[-3px] [&::-webkit-scrollbar]:hidden lg:mx-0 lg:min-h-0 lg:shrink lg:basis-[clamp(22rem,46svh,30rem)] lg:-mr-[var(--container-gutter)] lg:scroll-px-0 lg:px-0 motion-safe:lg:snap-none motion-safe:lg:overflow-hidden"
              >
                <ul
                  ref={trackRef}
                  id="testimonial-track"
                  className="relative flex w-max gap-4 md:gap-6 lg:h-full lg:pl-20"
                >
                  {testimonials.map((t, i) => (
                    <li
                      key={t.id}
                      className="w-[84cqw] shrink-0 snap-start transition-opacity duration-150 sm:w-[66cqw] lg:h-full lg:w-[min(36rem,70cqw)]"
                    >
                      <TestimonialCard t={t} index={i} />
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex shrink-0 items-center gap-3 lg:mt-[clamp(0.75rem,2.5svh,1.5rem)] lg:pl-20">
                <button
                  ref={prevRef}
                  type="button"
                  aria-label="Previous testimonial"
                  aria-controls="testimonial-track"
                  onClick={() => goRef.current(-1)}
                  className={control}
                  disabled
                >
                  <span aria-hidden>←</span>
                </button>
                <button
                  ref={nextRef}
                  type="button"
                  aria-label="Next testimonial"
                  aria-controls="testimonial-track"
                  onClick={() => goRef.current(1)}
                  className={control}
                >
                  <span aria-hidden>→</span>
                </button>
                <span
                  ref={counterRef}
                  aria-live="polite"
                  className="type-label ml-2 text-white/55"
                >
                  1 of {N}
                </span>
              </div>
            </div>
          </div>

          <ClientLogoRail />
        </div>
      </div>
    </section>
  );
}
