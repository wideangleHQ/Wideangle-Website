"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties, type Ref } from "react";
import { featuredId, rows, workImages } from "@/data/selectedWork";
import { PENDING } from "@/data/home";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

/* Scroll timeline (fraction of the pinned scroll distance) */
const STRIPS_END = 0.55; // strips travel 0 → 0.55, featured image is centred at the end
const EXPAND_END = 0.9; // featured image grows to full screen 0.55 → 0.9, then holds until release

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
const repeat = (ids: string[], n: number) =>
  Array.from({ length: n }, () => ids).flat();

// Strips are repeated so they never run out of content across the full travel range.
const others = rows.middle.filter((id) => id !== featuredId);
const lanes = {
  top: repeat(rows.top, 3),
  middle: [...repeat(others, 2), ...rows.middle, ...repeat(others, 2)],
  bottom: repeat(rows.bottom, 3),
};
const uniqueProjects = [
  ...new Set([...rows.top, ...rows.middle, ...rows.bottom]),
].map((id) => workImages[id]);

function Tile({
  id,
  featuredRef,
}: {
  id: string;
  featuredRef?: Ref<HTMLDivElement>;
}) {
  const image = workImages[id];
  const featured = id === featuredId;
  return (
    <div
      ref={featuredRef}
      className={cn(
        "relative h-full flex-none overflow-hidden rounded-[15px] bg-surface-1",
        featured
          ? "z-10 bg-[#0d0d0d] max-w-none origin-center"
          : "max-w-[78vw] md:max-w-none",
      )}
      style={{
        aspectRatio: image.ratio,
        opacity: featured ? undefined : "var(--dim)",
      }}
    >
      {image.src ? (
        <Image
          src={image.src}
          alt=""
          fill
          // The featured image ends at full-screen size, so load it at full width and early.
          sizes={featured ? "100vw" : "(min-width: 768px) 40vw, 78vw"}
          loading={featured ? "eager" : "lazy"}
          className={cn(
            featured ? "object-contain" : "object-cover"
          )}
        />
      ) : (
        <>
          <span className="absolute inset-0 ring-1 ring-inset ring-white/[0.06]" />
          <span
            className="type-label absolute bottom-3 left-3 text-white/30"
            style={featured ? { opacity: "var(--label)" } : undefined}
          >
            {featured && (
              <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-wa-yellow align-middle" />
            )}
            {image.id}
          </span>
        </>
      )}
    </div>
  );
}

function Strip({
  ids,
  trackRef,
  featuredRef,
  className,
}: {
  ids: string[];
  trackRef: Ref<HTMLDivElement>;
  featuredRef?: Ref<HTMLDivElement>;
  className?: string;
}) {
  return (
    <div className={className}>
      <div
        ref={trackRef}
        className="relative flex h-full w-max gap-1.5 md:gap-2"
      >
        {ids.map((id, i) => (
          <Tile
            key={`${id}-${i}`}
            id={id}
            featuredRef={id === featuredId ? featuredRef : undefined}
          />
        ))}
      </div>
    </div>
  );
}

export function SelectedWork() {
  const outerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const midRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const featRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const stage = stageRef.current;
    const top = topRef.current;
    const mid = midRef.current;
    const bottom = bottomRef.current;
    const feat = featRef.current;
    if (!outer || !stage || !top || !mid || !bottom || !feat) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    // Travel distances in px, derived from real content widths so strips never show empty ends.
    const m = { vh: 0, top: 0, bottom: 0, midEnd: 0, midTravel: 0, scale: 1 };

    const measure = () => {
      const vw = stage.clientWidth;
      const room = (track: HTMLElement) => Math.max(0, track.scrollWidth - vw);
      m.vh = stage.clientHeight;
      m.top = Math.min(room(top), vw * 1.1);
      m.bottom = Math.min(room(bottom), vw * 1.3);
      // Middle strip ends with the featured tile centred (rows are equal, so it is vertically centred too).
      m.midEnd = vw / 2 - (feat.offsetLeft + feat.offsetWidth / 2);
      m.midTravel = Math.max(
        0,
        Math.min(vw * 0.9, m.midEnd + mid.scrollWidth - vw),
      );
      
      // Calculate scale to fit the featured image into viewport while preserving its aspect ratio.
      // The image uses object-fit: contain, so we scale the container to match viewport dimensions.
      // This ensures the entire image remains visible without cropping.
      if (feat.offsetWidth > 0 && feat.offsetHeight > 0) {
        const originalAspect = feat.offsetWidth / feat.offsetHeight;
        const viewportAspect = vw / m.vh;
        
        // Determine scale based on the limiting dimension
        if (originalAspect > viewportAspect) {
          // Image is wider than viewport ratio - width is the constraint
          m.scale = vw / feat.offsetWidth;
        } else {
          // Image is taller than viewport ratio - height is the constraint
          m.scale = m.vh / feat.offsetHeight;
        }
      } else {
        m.scale = 1;
      }
    };

    const render = (p: number) => {
      const a = clamp01(p / STRIPS_END);
      const b = easeInOut(
        clamp01((p - STRIPS_END) / (EXPAND_END - STRIPS_END)),
      );
      top.style.transform = `translate3d(${-m.top * a}px,0,0)`;
      mid.style.transform = `translate3d(${m.midEnd - m.midTravel * (1 - a)}px,0,0)`;
      bottom.style.transform = `translate3d(${-m.bottom * a}px,0,0)`;
      feat.style.transform = `scale(${1 + (m.scale - 1) * b})`;
      const dim = reduced ? 1 : 1 - 0.3 * clamp01((p - 0.35) / 0.2) - 0.7 * b;
      stage.style.setProperty("--dim", dim.toFixed(3));
      stage.style.setProperty("--label", (1 - clamp01(b * 3)).toFixed(3));
    };

    let frame = 0;
    const update = () => {
      frame = 0;
      const total = outer.offsetHeight - m.vh;
      render(
        total > 0 ? clamp01(-outer.getBoundingClientRect().top / total) : 0,
      );
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const ro = new ResizeObserver(() => {
      measure();
      if (reduced) render(STRIPS_END);
      else update();
    });
    ro.observe(stage);

    // Reduced motion: static composition (strips at rest, featured tile centred, no expansion).
    if (reduced) return () => ro.disconnect();

    // Only listen / hint the compositor while the section is on screen.
    const animated = [top, mid, bottom, feat];
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        animated.forEach((el) => (el.style.willChange = "transform"));
        window.addEventListener("scroll", onScroll, { passive: true });
        update();
      } else {
        animated.forEach((el) => (el.style.willChange = ""));
        window.removeEventListener("scroll", onScroll);
      }
    });
    io.observe(outer);

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section id="work" aria-labelledby="work-title">
      <div className="frame pb-10 pt-24 md:pb-16 md:pt-40">
        <SectionHeading
          id="work-title"
          title="Selected work."
        />
      </div>

      {/* Pinned scroll distance: shorter on mobile; static under reduced motion */}
      <div
        ref={outerRef}
        className="relative h-[300vh] md:h-[420vh] motion-reduce:h-auto"
      >
        <div
          ref={stageRef}
          aria-hidden
          className="sticky top-0 h-[100svh] overflow-hidden motion-reduce:relative"
          style={{ "--dim": 1, "--label": 1 } as CSSProperties}
        >
          <div className="grid h-full grid-rows-3 gap-1.5 md:gap-2">
            <Strip ids={lanes.top} trackRef={topRef} />
            {/* Middle lane sits above the others so the featured tile can grow over them */}
            <Strip
              ids={lanes.middle}
              trackRef={midRef}
              featuredRef={featRef}
              className="relative z-10"
            />
            <Strip ids={lanes.bottom} trackRef={bottomRef} />
          </div>
        </div>

        {/* The gallery is visual only; this list carries the content for assistive tech */}
        <ul className="sr-only">
          {uniqueProjects.map((p) => (
            <li key={p.id}>
              {p.title ?? PENDING.projectTitle} —{" "}
              {p.category ?? PENDING.category}
              {p.id === featuredId && " (featured)"}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
