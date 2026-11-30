"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Dark isometric cube field on one 2D canvas (no per-cube DOM, no filters, no dependency).
 * Pointer movement over the parent element (the footer) raises and warms nearby cubes; a click sends a short amber
 * ring (max 3 alive). The frame loop only runs while something is settling, so a resting pointer, an off-screen
 * footer or a hidden tab costs nothing. Touch-only devices and reduced motion get the static field.
 * The layer itself is pointer-events-none; listeners live on the parent so footer links stay clickable.
 */

type Cube = { x: number; y: number; shade: number; warm: number; accent: boolean; v: number };
type Ripple = { x: number; y: number; t0: number };
type RGB = readonly [number, number, number];

const A = 28; // half-width of a cube's top face, px
const H = 30; // side height, px
const ROW = H + A / 2; // row pitch that tessellates the hexagon outlines
const LIFT = 16; // max rise under the pointer, px
const RADIUS = 200; // pointer influence, px
const MAX_RIPPLES = 3;
const RIPPLE_LIFE = 1100; // ms
const RIPPLE_SPEED = 0.7; // px per ms
const DPR_CAP = 1.5;

// Graphite / gunmetal faces lit from above-left; amber is the only light colour.
const TOP: RGB = [40, 40, 40];
const LEFT: RGB = [24, 24, 24];
const RIGHT: RGB = [14, 14, 14];
const AMBER: RGB = [255, 183, 0];

const tint = (c: RGB, shade: number, amber: number) =>
  `rgb(${c.map((ch, i) => Math.round(ch * shade + (AMBER[i] - ch * shade) * amber)).join(",")})`;

// Stable per-cell noise, so the shading pattern survives resizes.
const noise = (r: number, c: number) => {
  const s = Math.sin(r * 127.1 + c * 311.7) * 43758.5453;
  return s - Math.floor(s);
};

export function BackgroundCubesGrid({ className }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const host = wrap?.parentElement;
    if (!wrap || !canvas || !ctx || !host) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let cubes: Cube[] = [];
    const ripples: Ripple[] = [];
    let px = 0;
    let py = 0;
    let energy = 0; // pointer influence; refreshed on move, fades once the pointer rests or leaves
    let raf = 0;
    let last = 0;
    let visible = true;

    const build = () => {
      cubes = [];
      const x0 = ((w % (2 * A)) - 2 * A) / 2;
      for (let r = 0; r * ROW - A < h; r++) {
        for (let c = -1; c * 2 * A + x0 - A < w + 2 * A; c++) {
          const n = noise(r, c);
          const y = r * ROW;
          cubes.push({
            x: c * 2 * A + x0 + (r % 2 ? A : 0),
            y,
            shade: 0.78 + n * 0.4,
            warm: 0.07 * (y / Math.max(h, 1)) ** 2, // faint amber build-up toward the bottom edge
            accent: noise(c, r) > 0.95,
            v: 0,
          });
        }
      }
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, w, h);
      ctx.lineWidth = 1;
      for (const c of cubes) {
        const { x, shade, warm, v } = c;
        const y = c.y - v * LIFT;
        const base = c.y + H; // sides extend down to the resting base, so a raised cube reads as an extruded column
        // left face
        ctx.beginPath();
        ctx.moveTo(x - A, y);
        ctx.lineTo(x, y + A / 2);
        ctx.lineTo(x, base + A / 2);
        ctx.lineTo(x - A, base);
        ctx.fillStyle = tint(LEFT, shade, warm * 0.6 + v * 0.22);
        ctx.fill();
        // right face
        ctx.beginPath();
        ctx.moveTo(x, y + A / 2);
        ctx.lineTo(x + A, y);
        ctx.lineTo(x + A, base);
        ctx.lineTo(x, base + A / 2);
        ctx.fillStyle = tint(RIGHT, shade, warm * 0.4 + v * 0.14);
        ctx.fill();
        // top face
        ctx.beginPath();
        ctx.moveTo(x, y - A / 2);
        ctx.lineTo(x + A, y);
        ctx.lineTo(x, y + A / 2);
        ctx.lineTo(x - A, y);
        ctx.closePath();
        ctx.fillStyle = tint(TOP, shade, warm + v * 0.42);
        ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,0.05)";
        ctx.stroke();
        // machined front edges: faint metal at rest, amber when lit or on the few accent cubes
        const edge = v > 0.02 ? 0.2 + v * 0.7 : c.accent ? 0.22 : 0;
        ctx.beginPath();
        ctx.moveTo(x - A, y);
        ctx.lineTo(x, y + A / 2);
        ctx.lineTo(x + A, y);
        ctx.strokeStyle = edge ? `rgba(255,183,0,${edge})` : "rgba(255,255,255,0.09)";
        ctx.stroke();
        // signal yellow only on the most raised cubes
        if (v > 0.55) {
          ctx.beginPath();
          ctx.moveTo(x, y + A / 2);
          ctx.lineTo(x, base + A / 2);
          ctx.strokeStyle = `rgba(255,246,0,${(v - 0.55) * 1.6})`;
          ctx.stroke();
        }
      }
    };

    const frame = (now: number) => {
      raf = 0;
      // Real elapsed time (all easing is exponential, so long gaps settle instead of overshooting or dragging on)
      const dt = last ? now - last : 16;
      last = now;
      energy *= Math.exp(-dt / 600);
      while (ripples.length && now - ripples[0].t0 > RIPPLE_LIFE) ripples.shift();
      let busy = energy > 0.01 || ripples.length > 0;
      const rise = 1 - Math.exp(-dt / 60);
      const fall = 1 - Math.exp(-dt / 380);
      for (const c of cubes) {
        let t = 0;
        if (energy > 0.01) {
          const d = Math.hypot(c.x - px, c.y - py);
          if (d < RADIUS) t = (1 - d / RADIUS) ** 2 * energy;
        }
        for (const r of ripples) {
          const age = now - r.t0;
          const off = (Math.hypot(c.x - r.x, c.y - r.y) - age * RIPPLE_SPEED) / 50;
          t = Math.max(t, Math.exp(-off * off) * 0.6 * (1 - age / RIPPLE_LIFE));
        }
        c.v += (t - c.v) * (t > c.v ? rise : fall);
        if (c.v < 0.002 && t === 0) c.v = 0;
        else busy = true;
      }
      draw();
      if (busy && visible) raf = requestAnimationFrame(frame);
      else last = 0;
    };
    const kick = () => {
      if (!raf && visible) raf = requestAnimationFrame(frame);
    };

    const resize = () => {
      const r = wrap.getBoundingClientRect();
      w = r.width;
      h = r.height;
      dpr = Math.min(window.devicePixelRatio || 1, DPR_CAP);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      build();
      draw();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
        last = 0;
      } else if (visible) kick();
    });
    io.observe(wrap);

    // Static field for reduced motion and touch-only devices (no hover to respond to).
    const interactive =
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches && window.matchMedia("(hover: hover)").matches;
    const local = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top] as const;
    };
    const onMove = (e: PointerEvent) => {
      [px, py] = local(e);
      energy = 1;
      kick();
    };
    const onLeave = () => kick(); // energy then fades to rest on its own
    const onDown = (e: PointerEvent) => {
      const [x, y] = local(e);
      if (ripples.length >= MAX_RIPPLES) ripples.shift();
      ripples.push({ x, y, t0: performance.now() });
      kick();
    };
    if (interactive) {
      host.addEventListener("pointermove", onMove, { passive: true });
      host.addEventListener("pointerleave", onLeave);
      host.addEventListener("pointerdown", onDown, { passive: true });
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return (
    <div ref={wrapRef} aria-hidden className={cn("pointer-events-none absolute inset-0", className)}>
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
