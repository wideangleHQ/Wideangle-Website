"use client";

import Image from "next/image";
import { useState } from "react";
import { GlassLayer } from "@/components/ui/GlassLayer";
import { cn } from "@/lib/utils";
import { PENDING } from "@/data/home";
import type { ValueCardData } from "@/data/whyWideAngle";

const EASE = "ease-[cubic-bezier(0.65,0,0.35,1)]";

/** Distinct stand-in compositions until real photography arrives (brand palette only). */
const PLACEHOLDER_TONES = [
  "radial-gradient(120% 90% at 78% 22%, rgba(255,183,0,0.32), transparent 60%), linear-gradient(160deg, #1a1a1a, #050505)",
  "radial-gradient(90% 120% at 20% 80%, rgba(255,246,0,0.22), transparent 55%), linear-gradient(200deg, #141414, #000)",
  "radial-gradient(70% 70% at 50% 50%, rgba(255,243,167,0.16), transparent 70%), repeating-linear-gradient(90deg, rgba(255,255,255,0.04) 0 1px, transparent 1px 48px), #070707",
  "radial-gradient(60% 80% at 15% 30%, rgba(255,183,0,0.2), transparent 60%), radial-gradient(60% 80% at 85% 70%, rgba(255,246,0,0.14), transparent 60%), #080808",
];

/**
 * Four stacked image cards; one is open at a time. The column height is fixed, so opening a card
 * redistributes rows (grid-template-rows) instead of shifting the page.
 * Mouse: hover previews, leaving returns to the selected card. Touch/keyboard: tap or focus selects.
 */
export function ValueAccordion({ cards }: { cards: ValueCardData[] }) {
  const [selected, setSelected] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const active = hovered ?? selected;

  return (
    <div
      className={cn(
        "grid h-[40rem] gap-2 [--open-fr:3.4fr] sm:h-[42rem] md:h-[40rem] lg:h-[clamp(32rem,calc(100svh-14rem),46rem)] lg:[--open-fr:2.4fr]",
        "transition-[grid-template-rows] duration-[650ms] motion-reduce:transition-none",
        EASE,
      )}
      style={{ gridTemplateRows: cards.map((_, i) => (i === active ? "minmax(0,var(--open-fr))" : "minmax(0,1fr)")).join(" ") }}
      onPointerLeave={(e) => e.pointerType !== "touch" && setHovered(null)}
    >
      {cards.map((card, i) => {
        const open = i === active;
        const id = `why-card-${i}`;
        return (
          <article
            key={card.title}
            className="relative min-h-0 cursor-pointer overflow-hidden rounded-[15px] border border-white/10 bg-wa-black"
            onPointerEnter={(e) => e.pointerType !== "touch" && setHovered(i)}
            onClick={() => setSelected(i)}
          >
            {/* Image layer */}
            <div
              className={cn(
                "absolute inset-0 transition-transform duration-700 motion-reduce:transition-none",
                EASE,
                open ? "scale-100" : "scale-[1.06]",
              )}
              style={card.image.src ? undefined : { background: PLACEHOLDER_TONES[i % PLACEHOLDER_TONES.length] }}
            >
              {card.image.src && (
                <Image
                  src={card.image.src}
                  alt={card.image.alt}
                  fill
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: card.image.position }}
                />
              )}
            </div>
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/10" />

            {!card.image.src && (
              <p
                className={cn(
                  "type-label absolute left-4 top-3 text-white/40 transition-opacity duration-500 md:left-5 md:top-4",
                  open ? "opacity-100" : "opacity-0",
                )}
              >
                [Image pending — {card.image.brief}]
              </p>
            )}

            {/* Glass information layer: fills the closed card, settles to the lower part when open */}
            <div
              className={cn(
                "absolute inset-x-1.5 bottom-1.5 isolate flex flex-col rounded-[10px] px-4 py-3 md:px-5 md:py-4 lg:px-6 lg:py-[clamp(0.625rem,1.6svh,1.25rem)]",
                "transition-[top] duration-[650ms] motion-reduce:transition-none",
                EASE,
                open ? "top-[30%] lg:top-[38%]" : "top-1.5",
              )}
            >
              {/* Header glass; tint deepens while closed, like the header over content */}
              <GlassLayer radius={10} tint={open ? 0.35 : 0.55} />
              <h3 className="shrink-0 font-display text-[clamp(1.375rem,1.1rem+0.8vw,2rem)] font-semibold leading-[1.08] tracking-[-0.015em]">
                <button
                  type="button"
                  id={`${id}-trigger`}
                  aria-expanded={open}
                  aria-controls={id}
                  onFocus={() => setSelected(i)}
                  className="text-left outline-none focus-visible:underline focus-visible:decoration-wa-yellow focus-visible:underline-offset-4"
                >
                  {card.title}
                </button>
              </h3>
              <p className={cn("mt-1 shrink-0 truncate text-sm transition-colors duration-500", open ? "text-white/75" : "text-white/55")}>
                {card.preview}
              </p>

              <div
                id={id}
                role="region"
                aria-labelledby={`${id}-trigger`}
                className={cn(
                  "mt-auto flex flex-col gap-4 pt-4 transition-[opacity,translate] duration-500 motion-reduce:transition-none sm:flex-row sm:items-end sm:justify-between sm:gap-8",
                  EASE,
                  open ? "translate-y-0 opacity-100 delay-150" : "pointer-events-none translate-y-3 opacity-0",
                )}
              >
                <p className={card.description ? "max-w-[40ch] text-white/80" : "pending max-w-[40ch]"}>
                  {card.description ?? PENDING.description}
                </p>
                <div className="shrink-0 sm:text-right">
                  {card.metric.value ? (
                    <p className="font-display text-[clamp(2.5rem,1.8rem+2.4vw,4.25rem)] font-semibold leading-none tracking-[-0.03em] text-wa-yellow">
                      {card.metric.value}
                    </p>
                  ) : (
                    <p className="pending">[Figure pending]</p>
                  )}
                  <p className="type-label mt-1 text-white/55">{card.metric.label}</p>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
