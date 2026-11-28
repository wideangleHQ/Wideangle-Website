# WideAngle Website 2.0 — Performance Audit Report

Date: 2026-11-29 · Scope: homepage (`/`), production build (`next build` + `next start`)

## 1. Executive summary

The lag was **GPU-bound, not JavaScript- or memory-bound**. Measured on the test laptop (Intel UHD integrated graphics, DPR 1.25):

- JavaScript spent in animation frames was only **1–19 ms per second** (≈0.1–1 ms per frame) in every section.
- The JS heap stayed at **5–6 MB** with no growth across repeated scrolling and interaction.
- Yet frame rates sat at **5–20 fps**.

Toggling suspects one at a time isolated the cause: **SVG refraction `backdrop-filter`s re-filtering every frame**.

- 13 section glass surfaces plus header and hero used refraction: 3 displacement maps plus blending per pixel.
- The animated fibers background changes on every frame, so every visible refraction surface had to be recomputed every frame.
- Removing them roughly doubled the frame rate; nothing else came close.

Fixes, after your decision on the trade-off:
1. **Section glass:** switched to the same `GlassSurface` in its frosted mode. Header and hero keep full refraction.
2. **Fibers:** capped at 30 fps and rendered at a lower internal resolution.
3. **Hero shader:** rendered at 1× pixel density.
4. **Fibers code:** moved out of the initial bundle.
5. **"What is WideAngle" scroll listener:** only active while that section is on screen.

**Result:** every measured scenario now holds a steady 30 fps (p95 frame interval 34 ms), the most this test environment delivers. Before, the scenarios ran at 5–20 fps.

## 2. Original architecture overview

- **Framework:** Next.js 16.4.6 (App Router, Turbopack, Cache Components), React 19.3.
- **Rendering:** the homepage is statically prerendered (`○ /`).
- **Runtime dependencies:** only `next`, `react`, `clsx`, `tailwind-merge`, `class-variance-authority` and `lucide-react`. There is no animation library, no Three.js and no smooth-scroll library.
- **Client components (14):** the interactive sections, nav, glass components and the two WebGL components. Static sections (hero copy, Why intro, Shop, Contact copy, Footer) are Server Components.
- **Scroll animation:** one pattern used everywhere. A section attaches a passive scroll listener only while an IntersectionObserver reports it on screen, throttles to one rAF, and writes transforms and opacity directly to the DOM. There are no React state updates per frame.
- **WebGL:**
  - `MoltenMetal` (hero, full-screen fragment shader).
  - `GhostFibers` (post-hero sticky background, about 100k instanced dots plus bloom).
  - Both pause off-screen, and GhostFibers also pauses when the tab is hidden.
- **Glass:** React Bits `GlassSurface`. Chromium uses an SVG displacement backdrop-filter; Safari and Firefox fall back to frosted blur.
- **Fonts:** `next/font/local`, five weights (Clash 600/700, Satoshi 400/500/700), all used.
- **Images:** `next/image` throughout. How We Work PNGs (1.2–1.7 MB sources) are served as optimised ~648px WebP. Client logos total 244 KB.

## 3. Identified bottlenecks (ranked)

| # | Severity | Where | Root cause | Evidence |
|---|---|---|---|---|
| 1 | Critical | `GlassLayer` (13 surfaces: Four Wings, Clients, Why, How We Work) | SVG refraction backdrop-filter recomputed every frame because the animated fibers sit behind it; cost scales with area | Turning glass filters off: How We Work 5→17 fps, Four Wings 7→24 fps (idle). Scroll test: refraction 7–14 fps vs frosted 16–19 fps |
| 2 | High | `GhostFibers` background | Full-viewport WebGL at device resolution, 60 fps, bloom chain; every fiber frame also forces glass above to re-filter | Footer (fibers + header glass only): 16–17 fps; compositing a quarter of the area: 30 fps |
| 3 | High | `MoltenMetal` hero | Full-screen shader at DPR 1.25 (default cap 2) | Hero idle 18–20 fps; 29 fps with hero glass removed |
| 4 | Medium | `WhatIsWideAngle` | Scroll listener attached for the whole page, not just the section; read layout and rewrote 25 word colours every scroll frame even when unchanged | Code review (only scroll section without IntersectionObserver gating) |
| 5 | Low | Initial bundle | GhostFibers (shaders + renderer) shipped in the initial chunk though it only renders below the fold | 9.5 KB gz in the shared app chunk |
| — | None found | Memory | — | Heap flat at 5–6 MB (see §4) |

## 4. Heap and memory analysis

Measured with `performance.memory.usedJSHeapSize` (production build, Chromium):

| Point | Heap |
|---|---|
| Fresh load (interactive) | 5.9 MB |
| After full scroll pass 1 / 2 / 3 | 5.6 / 5.1 / 5.5 MB |
| After 40 Why-accordion clicks | 5.7 MB |
| After 20 testimonial carousel clicks | 5.3 MB |
| Back at top, 5 s idle | 5.7 MB |
| DOM nodes, start → end | 1,039 → 1,041 |

There is no sustained growth, and the numbers vary within normal GC noise. Code review of every component with a lifecycle (11 files) confirmed:

- Every `addEventListener` has a matching `removeEventListener`.
- Every observer is disconnected and every rAF is cancelled on unmount.
- Both WebGL components delete their programs, textures and framebuffers (MoltenMetal also calls `loseContext`).
- The only timer (SlidingGlassNav) is cleared.

Not run: DevTools heap snapshots and detached-node analysis, which this environment can't reach. Route-navigation retention is not applicable because the other routes are empty.

## 5. CPU and main-thread analysis

- **Animation JS per second:** 1–19 ms before, 5–10 ms after. The hero is highest because of the shader's uniform updates. That is about 0.1–0.6 ms per frame, well under budget.
- **Long tasks:** none at load. During a stress test (programmatic 700 px jumps every 60 ms through the whole page) there were 51–111 ms tasks, which is layout and raster of newly exposed sticky sections. Normal scrolling showed none.
- **React re-renders:** no component updates state per scroll frame. The Navbar sets `scrolled` once per threshold crossing, and React bails out on unchanged values. React Profiler was not run because it isn't available in this environment, but code review found no per-frame state.

## 6. React rendering analysis

The static/interactive split is already correct: large static content is server-rendered, and client components are leaf-level and interactive. There was no need for `memo`, `useMemo` or `useCallback`, because no measured render cost justified them.

## 7. GPU and animation analysis

Attribution came from in-page A/B toggles: the same section, the same 2.5–3 s sample, with one change at a time.

- **Refraction glass:** the dominant cost. SVG displacement filters are per-pixel, multi-pass and re-run whenever the backdrop changes.
- **Frosted glass (CSS blur):** costs roughly half as much.
- **All backdrop filters off:** the frame rate reaches the 30 fps cap.
- **Fibers on their own:** hold 30 fps after the cap.
- **`will-change`:** used on only 9 elements, all of which animate. Fine.

## 8. Bundle and asset analysis

| | Before | After |
|---|---|---|
| Initial JS (gzip) | 227.4 KB | 220.5 KB (−6.9 KB) |
| Initial JS (raw) | 731 KB | 710 KB |
| GhostFibers chunk | in initial bundle | 9.5 KB gz, loaded after hydration |

- **Framework share:** React-DOM and Next account for about 170 KB gz of the initial bundle; the app's own code is about 50 KB gz.
- **Dependencies:** no duplicate or unused dependencies. `lucide-react` is tree-shaken.
- **Fonts:** all five weights are used.
- **Images:** next/image is already optimised. How We Work artwork is lazy (below the fold) and stays mounted, so there are no reloads between stages.

## 9. Changes implemented

| File | Change | Why |
|---|---|---|
| `src/components/ui/GlassLayer.tsx` | `refraction={false}` (GlassSurface frosted mode: same rim, sheen, tint) | #1. Approved trade-off; header and hero keep refraction |
| `src/components/3d/GhostFibers.jsx` | Added optional `maxFps` prop (skips rAF ticks between draws); documented as a local change to the vendored file | #2 |
| `src/components/layout/AmbientFibers.tsx` (new) | Client wrapper: `next/dynamic` lazy import of GhostFibers, same visual props, `dpr={0.75}`, `maxFps={30}` | #2, #5 |
| `src/components/layout/AmbientBackground.tsx` | Uses `AmbientFibers` | #5 |
| `src/components/home/HeroSection.tsx` | MoltenMetal `dpr={1}` | #3 |
| `src/components/home/WhatIsWideAngle.tsx` | IntersectionObserver-gated scroll listener; colour writes only on change | #4 |
| `.claude/launch.json` | Added a `prod` config (`next start -p 3005`) for profiling | Tooling |

No animations, sections or interactions were removed.

## 10. Before and after measurements

Production build, 1024×768 at DPR 1.25, Intel UHD, the same sequence each time.

| Scenario | Before | After |
|---|---|---|
| Idle: Hero | 19 fps | 30 fps |
| Idle: Four Wings | 12 fps | 30 fps |
| Idle: Why WideAngle | 15 fps | 30 fps |
| Idle: How We Work | 8 fps | 30 fps |
| Idle: Footer | 17 fps | 30 fps |
| Scroll: Four Wings | 12 fps | 30 fps, p95 34 ms |
| Scroll: Why WideAngle | 14 fps | 30 fps, p95 34 ms |
| Scroll: How We Work | 7 fps | 30 fps, p95 34 ms |
| Scroll: Clients | 11 fps | 30 fps, p95 34 ms |

**Measurement caveat:** in this embedded browser pane, frame production seemed paced by the WebGL canvases and topped out at 30 fps, so the "after" values hit the environment's ceiling. On a normal Chrome window the real headroom is likely higher, but that was not measured.

The "before" idle rows were taken after the fibers resolution, fibers fps cap and hero density changes had already been applied. Those changes alone did not move the numbers, because the refraction filters were the limit.

**Unavailable:** Lighthouse, Core Web Vitals (LCP, INP, CLS, TTFB), DevTools Performance traces and heap snapshots, React Profiler, and real mobile hardware. This environment doesn't expose those tools, so no values are reported.

## 11. Remaining issues

- **Lighthouse and Web Vitals:** run on a deployed preview to get LCP, INP and CLS.
- **Header and hero refraction:** still re-filter every frame while the fibers animate behind the header, which is a small area.
- **Stress-scroll long tasks:** the 51–111 ms tasks appear only under programmatic jumps, from layout and raster of sticky sections. They were not reproduced with normal scrolling.
- **Mobile:** checked for overflow only (none). The fibers render at `dpr 0.75` on all devices; no on-device profiling was done.

## 12. Recommendations

1. **Web Vitals:** add `useReportWebVitals` (built into Next) and log field data once deployed.
2. **Low-end devices:** if they still struggle, pause the fibers while the How We Work panel is pinned, since the panel covers most of the background then. Alternatively, lower `threads` or `density` on small screens.
3. **New glass surfaces:** use `GlassLayer` (frosted). Keep refraction for small chrome such as the header and buttons.
4. **Images:** when real Selected Work images arrive, keep `next/image` with accurate `sizes` and only mark the first visible row as priority.

---

## Change log

- `GlassLayer.tsx`: section glass uses GlassSurface frosted mode (the GPU bottleneck).
- `GhostFibers.jsx`: optional `maxFps` frame cap (local, documented change to the vendored component).
- `AmbientFibers.tsx` (new): lazy-loaded fibers with `dpr 0.75` and a 30 fps cap.
- `AmbientBackground.tsx`: uses the lazy wrapper.
- `HeroSection.tsx`: hero shader at 1× pixel density.
- `WhatIsWideAngle.tsx`: scroll work only while the section is visible; no redundant style writes.
- `.claude/launch.json`: `prod` profiling server on port 3005.
