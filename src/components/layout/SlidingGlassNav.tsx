"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { NavItem } from "@/types";
import { cn } from "@/lib/utils";

export interface IndicatorRect {
  left: number;
  top: number;
  width: number;
  height: number;
  opacity: number;
}

interface SlidingGlassIndicatorProps {
  rect: IndicatorRect | null;
  immediate: boolean;
}

/**
 * The single, shared liquid glass capsule indicator.
 * Slides horizontally and morphs width to fit the active or hovered navigation item.
 */
export function SlidingGlassIndicator({
  rect,
  immediate,
}: SlidingGlassIndicatorProps) {
  if (!rect || rect.width === 0) return null;

  return (
    <div
      aria-hidden
      className="sliding-glass-capsule"
      style={{
        transform: `translate3d(${rect.left}px, ${rect.top}px, 0)`,
        width: `${rect.width}px`,
        height: `${rect.height}px`,
        opacity: rect.opacity,
        transition: immediate ? "none" : undefined,
      }}
    >
      <span className="sliding-glass-sheen" />
    </div>
  );
}

interface SlidingGlassNavProps {
  items: NavItem[];
  activeHref: string;
  onNavigate?: (href: string) => void;
  className?: string;
}

/**
 * Desktop Navigation with a Single Sliding Liquid Glass Capsule Indicator.
 * Inactive items are clean plain text; only ONE shared glass capsule glides smoothly between items.
 */
export function SlidingGlassNav({
  items,
  activeHref,
  onNavigate,
  className,
}: SlidingGlassNavProps) {
  const navRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  const [indicatorRect, setIndicatorRect] = useState<IndicatorRect | null>(null);
  const [immediate, setImmediate] = useState(true);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Active index matching the current route/hash
  const activeIndex = items.findIndex((item) => item.href === activeHref);
  const resolvedActiveIndex = activeIndex >= 0 ? activeIndex : 0;

  // Measures any target item relative to the parent <ul ref={navRef}>
  const measureItem = useCallback(
    (index: number): IndicatorRect | null => {
      const nav = navRef.current;
      const el = itemRefs.current[index];
      if (!nav || !el) return null;

      const navBox = nav.getBoundingClientRect();
      const elBox = el.getBoundingClientRect();

      return {
        left: Math.round(elBox.left - navBox.left),
        top: Math.round(elBox.top - navBox.top),
        width: Math.round(elBox.width),
        height: Math.round(elBox.height),
        opacity: 1,
      };
    },
    []
  );

  // Initial alignment without jarring animation on first paint
  useEffect(() => {
    let timer = 0;
    const rafId = window.requestAnimationFrame(() => {
      const rect = measureItem(resolvedActiveIndex);
      if (rect) {
        setImmediate(true);
        setIndicatorRect(rect);

        // Enable smooth spring transitions after initial placement
        timer = window.setTimeout(() => {
          setImmediate(false);
        }, 60);
      }
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      if (timer) window.clearTimeout(timer);
    };
  }, [measureItem, resolvedActiveIndex]);

  // Handle window resizing to keep the indicator perfectly aligned
  useEffect(() => {
    const handleResize = () => {
      const targetIdx = hoveredIndex !== null ? hoveredIndex : resolvedActiveIndex;
      const rect = measureItem(targetIdx);
      if (rect) {
        setImmediate(true);
        setIndicatorRect(rect);
        window.requestAnimationFrame(() => setImmediate(false));
      }
    };

    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, [hoveredIndex, measureItem, resolvedActiveIndex]);

  // Pointer enters a navigation item
  const handleItemHover = (index: number) => {
    setHoveredIndex(index);
    const rect = measureItem(index);
    if (rect) {
      setImmediate(false);
      setIndicatorRect(rect);
    }
  };

  // Pointer leaves the entire navigation container -> glides back to active item
  const handleNavLeave = () => {
    setHoveredIndex(null);
    const rect = measureItem(resolvedActiveIndex);
    if (rect) {
      setImmediate(false);
      setIndicatorRect(rect);
    }
  };

  const handleItemClick = (href: string, index: number) => {
    onNavigate?.(href);
    setHoveredIndex(null);
    const rect = measureItem(index);
    if (rect) {
      setImmediate(false);
      setIndicatorRect(rect);
    }
  };

  return (
    <ul
      ref={navRef}
      onMouseLeave={handleNavLeave}
      className={cn("relative hidden items-center gap-1 lg:flex", className)}
    >
      {/* Exactly ONE persistent Sliding Liquid Glass Indicator */}
      <SlidingGlassIndicator
        rect={indicatorRect}
        immediate={immediate}
      />

      {/* Navigation Text Items — Clean text labels with no individual glass effects */}
      {items.map((item, index) => {
        const isActive = activeHref === item.href;
        const isHovered = hoveredIndex === index;

        return (
          <li key={item.label} className="relative">
            <Link
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              onMouseEnter={() => handleItemHover(index)}
              onFocus={() => handleItemHover(index)}
              onClick={() => handleItemClick(item.href, index)}
              className={cn(
                "relative z-10 flex items-center rounded-full px-4 py-2 text-[0.9375rem] font-medium transition-colors duration-200",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wa-yellow/80 focus-visible:ring-offset-2 focus-visible:ring-offset-wa-black",
                isActive
                  ? "text-white font-semibold"
                  : isHovered
                    ? "text-white"
                    : "text-white/65 hover:text-white"
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
