"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import { PENDING, services } from "@/data/home";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";
import type { Service } from "@/types";

import artworkMedia from "@/assets/Images/One Wing Four Studio/1.png";
import artworkTech from "@/assets/Images/One Wing Four Studio/2.png";
import artworkInnovation from "@/assets/Images/One Wing Four Studio/3.png";
import artworkCommunity from "@/assets/Images/One Wing Four Studio/4.png";

/* Final resting tilt per card (degrees) */
const DESKTOP_TILT = [-5, 3, -3, 5];
const MOBILE_TILT = [-4, 3, -3, 4];

/* Desktop timeline, as fractions of the pinned scroll distance */
const CARD_START = 0.04; // first card starts moving
const CARD_STAGGER = 0.11; // each next card starts this much later
const CARD_DURATION = 0.32; // last card settles at 0.04 + 3×0.11 + 0.32 = 0.69, then holds until release

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeOut = (t: number) => 1 - (1 - t) ** 3;

interface WingArtwork {
  src: StaticImageData;
  alt: string;
}

const wingArtworks: WingArtwork[] = [
  {
    src: artworkMedia,
    alt: "3D cinematic camera lens with optical glass and gold accents",
  },
  {
    src: artworkTech,
    alt: "3D laptop displaying programming code in an editor",
  },
  {
    src: artworkInnovation,
    alt: "3D glowing transparent glass incandescent lightbulb with illuminated filament",
  },
  {
    src: artworkCommunity,
    alt: "Group of young creative collaborators in active discussion",
  },
];

const wingThemes = [
  // Solid brand cards, alternating Signal Yellow and White; black type on both.
  {
    card: "bg-wa-yellow",
    scrim: "from-wa-yellow via-wa-yellow/75 to-transparent",
  },
  {
    card: "bg-white",
    scrim: "from-white via-white/75 to-transparent",
  },
  {
    card: "bg-wa-yellow",
    scrim: "from-wa-yellow via-wa-yellow/75 to-transparent",
  },
  {
    card: "bg-white",
    scrim: "from-white via-white/75 to-transparent",
  },
];

function WingCard({ service, index }: { service: Service; index: number }) {
  const theme = wingThemes[index % wingThemes.length];
  const artwork = wingArtworks[index % wingArtworks.length];

  return (
    // Hover transform lives on this inner element; the scroll transform is on its parent, so they never fight.
    <article
      className={cn(
        "group/card relative isolate flex h-full flex-col justify-between overflow-hidden rounded-[15px] p-6 transition-all duration-300 ease-[var(--ease-interactive)] hover:-translate-y-2 hover:rotate-[calc(var(--tilt)*-0.25)] md:p-6 lg:p-6 xl:p-7 text-wa-black",
        theme.card,
      )}
    >
      {/* 3D Artwork fit to card background (edge-to-edge, crops as needed) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <Image
          src={artwork.src}
          alt={artwork.alt}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover object-bottom transition-transform duration-500 ease-[var(--ease-interactive)] group-hover/card:scale-[1.05] motion-reduce:group-hover/card:scale-100"
          loading="lazy"
        />
      </div>

      {/* Subtle top scrim matching card background color for guaranteed text legibility */}
      <div
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b to-transparent z-[5]",
          theme.scrim,
        )}
      />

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
            "mt-3 text-[0.875rem] leading-relaxed text-wa-black/75 line-clamp-3",
            !service.description && "italic opacity-55",
          )}
        >
          {service.description ?? PENDING.description}
        </p>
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
