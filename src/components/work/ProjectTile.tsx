import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { WorkProject } from "@/data/work";

/* Designed stand-ins until real images arrive: near-black surfaces with restrained tonal variation. */
const PLACEHOLDER_TONES = [
  "radial-gradient(120% 90% at 25% 15%, #1c1c1c, #070707 70%)",
  "radial-gradient(110% 100% at 80% 85%, rgba(255,183,0,0.10), transparent 60%), #0a0a0a",
  "linear-gradient(160deg, #161616, #050505)",
  "radial-gradient(90% 70% at 50% 40%, #191919, #060606 75%)",
  "radial-gradient(100% 90% at 15% 90%, rgba(255,243,167,0.06), transparent 60%), #0b0b0b",
];

/**
 * Image-only tile. Title + description fade in on hover (pointer devices) or focus (keyboard, and tap on touch,
 * since the tile is focusable). The text is always in the DOM, so screen readers get it without hover.
 */
export function ProjectTile({ project, index }: { project: WorkProject; index: number }) {
  const { title, description, image, href } = project;
  const style: CSSProperties = { aspectRatio: image.ratio, ["--i" as string]: index };

  return (
    <article
      tabIndex={href ? undefined : 0}
      aria-label={title}
      className="group relative mb-3 break-inside-avoid overflow-hidden rounded-[15px] bg-[#0b0b0b] outline-none focus-visible:ring-2 focus-visible:ring-wa-yellow md:mb-4 motion-safe:[animation:rise_480ms_var(--ease-brand)_both] motion-safe:[animation-delay:calc(var(--i)*40ms)]"
      style={style}
    >
      <div className="absolute inset-0 transition-transform duration-700 ease-[var(--ease-brand)] group-focus-within:scale-[1.03] group-hover:scale-[1.03] motion-reduce:transition-none">
        {image.src ? (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, 50vw"
            loading={index < 4 ? "eager" : "lazy"}
            className={image.fit === "contain" ? "object-contain" : "object-cover"}
          />
        ) : (
          <div role="img" aria-label={image.alt} className="h-full w-full" style={{ background: PLACEHOLDER_TONES[index % PLACEHOLDER_TONES.length] }} />
        )}
      </div>

      <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/45 to-black/10 p-4 opacity-0 transition-opacity duration-300 group-focus-within:opacity-100 group-hover:opacity-100 motion-reduce:transition-none md:p-5">
        <h2 className="font-display text-[clamp(1.05rem,0.9rem+0.5vw,1.35rem)] font-semibold leading-tight text-white">{title}</h2>
        <p className="mt-1.5 line-clamp-3 text-[0.8125rem] leading-snug text-white/75 md:text-sm">{description}</p>
        {href && (
          <Link
            href={href}
            className="mt-3 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-wa-yellow outline-none after:absolute after:inset-0 focus-visible:underline"
          >
            View project <span aria-hidden>→</span>
          </Link>
        )}
      </div>
    </article>
  );
}
