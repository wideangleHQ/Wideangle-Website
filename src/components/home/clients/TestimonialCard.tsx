import { GlassLayer } from "@/components/ui/GlassLayer";
import Image from "next/image";
import type { Testimonial } from "@/data/clients";
import { cn } from "@/lib/utils";

/**
 * Dark optical glass editorial panel.
 * Uses the same unified liquid glass material as the header and buttons:
 * semi-transparent dark surface, 16px backdrop blur, subtle translucent border,
 * delicate inner specular highlight, controlled depth, and standard 15px corner radius.
 * The quote dominates; metadata top, attribution bottom.
 * Even cards flip the attribution (logo right) so the sequence isn't a repeated template.
 * `data-active` (set by the track) strengthens the surface of the card in focus.
 */
export function TestimonialCard({
  t,
  index,
}: {
  t: Testimonial;
  index: number;
}) {
  const flipped = index % 2 === 1;
  return (
    <figure
      data-card
      className={cn(
        "group/t-card relative isolate flex h-full flex-col justify-between overflow-hidden rounded-[15px] p-6 transition-all duration-300 md:p-8 lg:p-10",
      )}
    >
      <GlassLayer />
      <figcaption className="type-label relative z-10 flex items-center justify-between gap-4 text-white/55">
        <span>
          <span aria-hidden className="mr-2 text-wa-yellow">“</span>
          <span className="text-white/85">{t.client}</span>
        </span>
        {t.category && <span>{t.category}</span>}
      </figcaption>

      <blockquote className="relative z-10 my-10 lg:my-0">
        {t.quote ? (
          <p className="text-[clamp(1.25rem,1rem+0.9vw,1.75rem)] font-medium leading-[1.4] tracking-[-0.01em] text-white">
            {t.quote}
          </p>
        ) : (
          <p className="text-[clamp(1.25rem,1rem+0.9vw,1.75rem)] font-medium italic leading-[1.4] tracking-[-0.01em] text-white/45">
            [Client testimonial pending — to be supplied verbatim by {t.client}]
          </p>
        )}
      </blockquote>

      <div
        className={cn(
          "relative z-10 flex items-end justify-between gap-6 border-t border-white/10 pt-5",
          flipped && "flex-row-reverse text-right",
        )}
      >
        <div className="text-[0.9375rem] leading-snug">
          <p
            className={
              t.name ? "font-medium text-white" : "italic text-white/45"
            }
          >
            {t.name ?? "[Name pending]"}
          </p>
          <p
            className={t.designation ? "text-white/60" : "italic text-white/35"}
          >
            {t.designation ?? "[Designation pending]"}
            {t.organisation && `, ${t.organisation}`}
          </p>
        </div>
        {t.logo && (
          <Image
            src={t.logo}
            alt={`${t.client} logo`}
            width={144}
            height={144}
            className="h-9 w-auto max-w-[7rem] object-contain opacity-80 md:h-11"
          />
        )}
      </div>
    </figure>
  );
}
