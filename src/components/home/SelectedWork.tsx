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
        aspectRatio: featured ? "var(--featured-aspect, 16 / 9)" : image.ratio,
        opacity: featured ? undefined : "var(--dim)",
      }}
    >
      <div className="relative h-full w-full overflow-hidden">
        {image.src ? (
          <Image
            src={image.src}
            alt={image.alt || ""}
            fill
            // The featured image ends at full-screen size, so load it at full width and early.
            sizes={featured ? "100vw" : "(min-width: 768px) 40vw, 78vw"}
            loading={featured ? "eager" : "lazy"}
            className={cn(
              featured ? "object-contain" : "object-cover",
            )}
          />
        ) : (
          <div className="relative h-full w-full flex items-center justify-center bg-[#0d0d0d]">
            <span className="absolute inset-0 ring-1 ring-inset ring-white/[0.06]" />
            <span className="type-label absolute bottom-3 left-3 text-white/30">
              {featured && (
                <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-wa-yellow align-middle" />
              )}
              {image.id}
            </span>
          </div>
        )}
      </div>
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
  const overlayRef = useRef<HTMLDivElement>(null);
  const expandedCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const stage = stageRef.current;
    const top = topRef.current;
    const mid = midRef.current;
    const bottom = bottomRef.current;
    const feat = featRef.current;
    const overlay = overlayRef.current;
    const expandedCard = expandedCardRef.current;
    if (
      !outer ||
      !stage ||
      !top ||
      !mid ||
      !bottom ||
      !feat ||
      !overlay ||
      !expandedCard
    )
      return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // Cached measurements
    const m = {
      vw: 0,
      vh: 0,
      w0: 0,
      h0: 0,
      top: 0,
      bottom: 0,
      midEnd: 0,
      midTravel: 0,
    };

    const measure = () => {
      m.vw = stage.clientWidth;
      m.vh = stage.clientHeight;

      // Dynamically select responsive aspect ratio for the featured project
      const isMobile = m.vw < 768;
      const featImg = workImages[featuredId];
      const targetAspect =
        isMobile && featImg.mobileRatio ? featImg.mobileRatio : featImg.ratio;
      stage.style.setProperty("--featured-aspect", String(targetAspect));

      const room = (track: HTMLElement) => Math.max(0, track.scrollWidth - m.vw);
      m.top = Math.min(room(top), m.vw * 1.1);
      m.bottom = Math.min(room(bottom), m.vw * 1.3);

      // Middle strip ends with the featured tile centred horizontally and vertically
      m.midEnd = m.vw / 2 - (feat.offsetLeft + feat.offsetWidth / 2);
      m.midTravel = Math.max(
        0,
        Math.min(m.vw * 0.9, m.midEnd + mid.scrollWidth - m.vw),
      );

      // Measure unconstrained resting dimensions of the featured card
      m.w0 = feat.offsetWidth || 1;
      m.h0 = feat.offsetHeight || 1;
    };

    const render = (p: number) => {
      const a = clamp01(p / STRIPS_END);
      const b = easeInOut(
        clamp01((p - STRIPS_END) / (EXPAND_END - STRIPS_END)),
      );

      // Phase 1: Translate gallery strips
      top.style.transform = `translate3d(${-m.top * a}px,0,0)`;
      mid.style.transform = `translate3d(${m.midEnd - m.midTravel * (1 - a)}px,0,0)`;
      bottom.style.transform = `translate3d(${-m.bottom * a}px,0,0)`;

      const vw = m.vw;
      const vh = m.vh;
      const w0 = m.w0 || feat.offsetWidth;
      const h0 = m.h0 || feat.offsetHeight;

      // Center resting coordinates of the card at the end of strip travel
      const startLeft = (vw - w0) / 2;
      const startTop = (vh - h0) / 2;

      // Phase 2: Viewport-relative expansion
      // Starts exactly aligned with the card in the strip (startLeft, startTop, w0, h0)
      // and smoothly expands to the full viewport: left 0, top 0, width 100vw, height 100svh
      const curLeft = startLeft * (1 - b);
      const curTop = startTop * (1 - b);
      const curWidth = w0 + (vw - w0) * b;
      const curHeight = h0 + (vh - h0) * b;

      expandedCard.style.setProperty("--expand-left", `${curLeft.toFixed(1)}px`);
      expandedCard.style.setProperty("--expand-top", `${curTop.toFixed(1)}px`);
      expandedCard.style.setProperty("--expand-width", `${curWidth.toFixed(1)}px`);
      expandedCard.style.setProperty(
        "--expand-height",
        `${curHeight.toFixed(1)}px`,
      );

      // Corner radius smoothly transitions: 15px -> 0px (absolutely zero rounded corners at b = 1)
      const radius = (15 * (1 - b)).toFixed(1) + "px";
      expandedCard.style.setProperty("--expand-radius", radius);

      // Border ring fades out: 1 -> 0
      expandedCard.style.setProperty("--expand-border", (1 - b).toFixed(3));

      // Label fades out early in the expansion: 1 -> 0
      expandedCard.style.setProperty(
        "--expand-label",
        (1 - clamp01(b * 3)).toFixed(3),
      );

      // Expansion overlay activation & seamless handoff from the strip card
      if (b > 0) {
        overlay.style.setProperty("--overlay-opacity", "1");
        overlay.style.setProperty("--overlay-visibility", "visible");
        feat.style.opacity = (1 - clamp01(b * 10)).toFixed(3);
      } else {
        overlay.style.setProperty("--overlay-opacity", "0");
        overlay.style.setProperty("--overlay-visibility", "hidden");
        feat.style.opacity = "1";
      }

      // Surrounding strips dim to 0 as the card expands
      const dim = reduced ? 1 : 1 - 0.3 * clamp01((p - 0.35) / 0.2) - 0.7 * b;
      stage.style.setProperty("--dim", dim.toFixed(3));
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
    const animated = [top, mid, bottom, feat, expandedCard];
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        animated.forEach((el) => (el.style.willChange = "transform, opacity"));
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
          className="sticky top-0 h-[100svh] w-full overflow-hidden motion-reduce:relative"
          style={
            {
              "--dim": 1,
              "--label": 1,
              "--featured-radius": "15px",
              "--featured-border": 1,
            } as CSSProperties
          }
        >
          {/* Gallery strips */}
          <div className="grid h-full grid-rows-3 gap-1.5 md:gap-2">
            <Strip ids={lanes.top} trackRef={topRef} />
            {/* Middle lane sits above the others */}
            <Strip
              ids={lanes.middle}
              trackRef={midRef}
              featuredRef={featRef}
              className="relative z-20"
            />
            <Strip ids={lanes.bottom} trackRef={bottomRef} />
          </div>

          {/* Viewport-relative expansion overlay layer: escapes all strip and row boundaries */}
          <div
            ref={overlayRef}
            className="pointer-events-none absolute inset-0 z-40 overflow-hidden"
            style={
              {
                opacity: "var(--overlay-opacity, 0)",
                visibility: "var(--overlay-visibility, hidden)" as unknown as CSSProperties["visibility"],
              }
            }
          >
            <div
              ref={expandedCardRef}
              className="absolute overflow-hidden bg-wa-black text-white"
              style={{
                left: "var(--expand-left, 50%)",
                top: "var(--expand-top, 50%)",
                width: "var(--expand-width, 100%)",
                height: "var(--expand-height, 100%)",
                borderRadius: "var(--expand-radius, 15px)",
              }}
            >
              {/* Card border ring fades out to 0 */}
              <span
                className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/[0.06]"
                style={{ opacity: "var(--expand-border, 1)" }}
              />

              {/* Main image / content container */}
              <div className="relative h-full w-full flex items-center justify-center">
                {workImages[featuredId]?.src ? (
                  <Image
                    src={workImages[featuredId].src}
                    alt={workImages[featuredId].alt || ""}
                    fill
                    sizes="100vw"
                    loading="eager"
                    className="object-contain"
                  />
                ) : (
                  <div className="relative h-full w-full flex items-center justify-center bg-[#0d0d0d]">
                    <span
                      className="type-label absolute bottom-3 left-3 text-white/30"
                      style={{ opacity: "var(--expand-label, 1)" }}
                    >
                      <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-wa-yellow align-middle" />
                      {featuredId}
                    </span>
                  </div>
                )}
              </div>
            </div>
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
