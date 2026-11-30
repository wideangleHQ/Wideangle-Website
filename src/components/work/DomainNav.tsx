"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import GlassSurface from "@/components/ui/GlassSurface";
import { SlidingGlassIndicator, type IndicatorRect } from "@/components/layout/SlidingGlassNav";
import { domains, type Domain } from "@/data/work";
import { cn } from "@/lib/utils";

/**
 * Floating domain filter: the header's glass pill (same GlassSurface settings) holding the header's single sliding
 * glass capsule. Hover/focus previews an item, leaving restores the selected one, clicking selects. The row scrolls
 * horizontally on small screens and the capsule scrolls with it. Always visible, including while filtering.
 */
export function DomainNav({ selected, onSelect }: { selected: Domain; onSelect: (domain: Domain) => void }) {
  const listRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [rect, setRect] = useState<IndicatorRect | null>(null);
  const [immediate, setImmediate] = useState(true);
  const [preview, setPreview] = useState<number | null>(null);
  const placedRef = useRef(false);
  const selectedIndex = domains.indexOf(selected);

  const measure = useCallback((index: number): IndicatorRect | null => {
    const list = listRef.current;
    const el = itemRefs.current[index];
    if (!list || !el) return null;
    // Position inside the scrolling row (+ scrollLeft), so the capsule stays aligned while the row scrolls
    const l = list.getBoundingClientRect();
    const b = el.getBoundingClientRect();
    return {
      left: Math.round(b.left - l.left + list.scrollLeft),
      top: Math.round(b.top - l.top),
      width: Math.round(b.width),
      height: Math.round(b.height),
      opacity: 1,
    };
  }, []);

  // Glide the capsule to an item (event handlers), or snap it there without animation (first paint, resize).
  const moveTo = useCallback(
    (index: number, snap = false) => {
      const next = measure(index);
      if (!next) return;
      setImmediate(snap);
      setRect(next);
    },
    [measure],
  );

  // Follow the selected item; measured in a frame callback, like the header, so layout has settled.
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const snap = !placedRef.current;
      placedRef.current = true;
      moveTo(selectedIndex, snap);
      if (snap) requestAnimationFrame(() => setImmediate(false));
    });
    return () => cancelAnimationFrame(id);
  }, [moveTo, selectedIndex]);

  useEffect(() => {
    const onResize = () => {
      moveTo(preview ?? selectedIndex, true);
      requestAnimationFrame(() => setImmediate(false));
    };
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, [moveTo, preview, selectedIndex]);

  const showPreview = (i: number) => {
    setPreview(i);
    moveTo(i);
  };
  const restore = () => {
    setPreview(null);
    moveTo(selectedIndex);
  };

  // Keep the selected item in view on narrow screens.
  useEffect(() => {
    itemRefs.current[selectedIndex]?.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
  }, [selectedIndex]);

  return (
    <nav
      aria-label="Filter work by domain"
      className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-3 sm:bottom-6"
    >
      <GlassSurface
        width="auto"
        height="auto"
        borderRadius={999}
        distortionScale={-180}
        displace={0.5}
        backgroundOpacity={0.65}
        className="pointer-events-auto max-w-full"
      >
        <ul
          ref={listRef}
          onMouseLeave={restore}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) restore();
          }}
          className="relative flex min-w-0 max-w-[calc(100vw-2.5rem)] items-center gap-1 overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <SlidingGlassIndicator rect={rect} immediate={immediate} />
          {domains.map((domain, i) => {
            const isSelected = i === selectedIndex;
            return (
              <li key={domain} className="relative shrink-0">
                <button
                  ref={(el) => {
                    itemRefs.current[i] = el;
                  }}
                  type="button"
                  aria-pressed={isSelected}
                  onMouseEnter={() => showPreview(i)}
                  onFocus={() => showPreview(i)}
                  onClick={() => {
                    setPreview(null);
                    moveTo(i);
                    onSelect(domain);
                  }}
                  className={cn(
                    "relative z-10 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 md:text-[0.9375rem]",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wa-yellow/80",
                    isSelected ? "font-semibold text-wa-yellow" : "text-white/65 hover:text-white",
                  )}
                >
                  {domain}
                </button>
              </li>
            );
          })}
        </ul>
      </GlassSurface>
    </nav>
  );
}
