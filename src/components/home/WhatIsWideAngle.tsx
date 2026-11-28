"use client";

import { useEffect, useRef } from "react";
import { intro } from "@/data/home";

const WORDS = intro.statement.split(" ");

// Interpolate from muted grey (#555555) to signal yellow (#FFF600)
const BASE_RGB = [85, 85, 85] as const;
const TARGET_RGB = [255, 246, 0] as const;
const HIGHLIGHT_END = 0.92;
const WORD_SPREAD = 2.5;

export function WhatIsWideAngle() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const words = wordRefs.current.filter((el): el is HTMLSpanElement => el !== null);
    if (words.length === 0) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const setAllHighlight = () => {
      for (const word of words) {
        word.style.color = `rgb(${TARGET_RGB[0]}, ${TARGET_RGB[1]}, ${TARGET_RGB[2]})`;
      }
    };

    if (reducedMotion.matches) {
      setAllHighlight();
      return;
    }

    let rafId = 0;
    // Only write colours that actually changed: most words sit at 0 or 1 for most of the scroll.
    const last: string[] = [];

    const update = () => {
      rafId = 0;
      const rect = section.getBoundingClientRect();
      const travel = section.offsetHeight - window.innerHeight;
      const raw = travel > 0 ? -rect.top / travel : 1;
      const progress = Math.min(1, Math.max(0, raw));
      const normalized = Math.min(1, progress / HIGHLIGHT_END);
      const head = normalized * (words.length + WORD_SPREAD);

      for (let i = 0; i < words.length; i++) {
        const t = Math.min(1, Math.max(0, (head - i) / WORD_SPREAD));
        const r = Math.round(BASE_RGB[0] + (TARGET_RGB[0] - BASE_RGB[0]) * t);
        const g = Math.round(BASE_RGB[1] + (TARGET_RGB[1] - BASE_RGB[1]) * t);
        const b = Math.round(BASE_RGB[2] + (TARGET_RGB[2] - BASE_RGB[2]) * t);
        const color = `rgb(${r}, ${g}, ${b})`;
        if (last[i] !== color) {
          last[i] = color;
          words[i].style.color = color;
        }
      }
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        setAllHighlight();
      } else {
        scheduleUpdate();
      }
    };

    // Listen to scroll only while the section is on screen (same pattern as the other scroll sections);
    // one last update on exit settles the words at fully lit / unlit.
    const attach = () => {
      window.addEventListener("scroll", scheduleUpdate, { passive: true });
      window.addEventListener("resize", scheduleUpdate, { passive: true });
    };
    const detach = () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) attach();
      else detach();
      scheduleUpdate();
    });

    update();
    io.observe(section);
    reducedMotion.addEventListener("change", onMotionChange);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      io.disconnect();
      detach();
      reducedMotion.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="what-is-wideangle-title"
      className="relative h-[200svh] sm:h-[240svh] md:h-[260vh]"
    >
      <div className="sticky top-0 flex h-[100svh] w-full items-center justify-center px-5 sm:px-8 md:px-12">
        <h2
          id="what-is-wideangle-title"
          className="mx-auto max-w-[min(92vw,24ch)] text-center font-display text-[clamp(1.75rem,1.1rem+3.2vw,4.5rem)] font-bold leading-[1.15] tracking-[-0.025em] sm:leading-[1.12]"
        >
          {WORDS.map((word, index) => (
            <span key={index}>
              {index > 0 ? " " : null}
              <span
                ref={(el) => {
                  wordRefs.current[index] = el;
                }}
                className="text-[#555555] motion-reduce:text-wa-yellow"
              >
                {word}
              </span>
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
}
