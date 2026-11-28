import Image from "next/image";
import type { CSSProperties } from "react";
import { clientLogos } from "@/data/clients";

/**
 * Static client identity strip (no marquee — the testimonial track carries the motion).
 * Optical sizing: each logo's width is unit × √(aspect ratio), so every mark covers roughly
 * the same area. A 1:1 badge and an 11:1 wordmark then read as equally weighted.
 * Desktop: one row spanning the content width. Mobile: wrapped, centred.
 */
export function ClientLogoRail() {
  return (
    <div className="frame mt-16 md:mt-20 lg:mt-0">
      <div className="border-t border-line pt-10 md:pt-14 lg:pt-[clamp(0.875rem,2.5svh,1.75rem)]">
        <p className="type-label mb-8 text-white/45 md:mb-10 lg:mb-[clamp(0.75rem,2.2svh,1.5rem)]">
          Selected clients
        </p>
        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-7 [--logo-u:clamp(1.75rem,8vw,2.4rem)] lg:flex-nowrap lg:justify-between lg:gap-x-[1.6vw] lg:[--logo-u:min(2.7vw,2.9rem,5.2svh)]">
          {clientLogos.map((logo) => (
            <li
              key={logo.src}
              className="shrink-0"
              style={
                {
                  width: `calc(${Math.sqrt(logo.width / logo.height).toFixed(3)} * var(--logo-u))`,
                } as CSSProperties
              }
            >
              <Image
                src={logo.src}
                alt={logo.name}
                width={logo.width}
                height={logo.height}
                loading="lazy"
                sizes="160px"
                className="h-auto w-full opacity-45 grayscale transition-opacity duration-300 hover:opacity-100"
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
