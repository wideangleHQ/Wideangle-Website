# WideAngle Website 2.0 — Design Direction

> **Purpose:** The visual and interaction specification for the WideAngle website redevelopment.  
> **Status:** The single authoritative design reference for Website 2.0. Where any older brand guide, project rule or setup note disagrees with this document, this document wins.  
> **Brand personality:** Bold creative studio.  
> **Design principle:** Make a strong impression through typography, composition, imagery and purposeful interaction — not through unnecessary effects.

---

## Global Rule — No Decorative Technical Labels

**This rule applies to every page, section, card, shared component and future implementation.**

Do not use decorative technical-looking tags, numbered section identifiers, slash-separated metadata or index-style labels anywhere on the website. They make WideAngle read like a dashboard or software interface, which is not the intended identity.

Prohibited patterns (examples, not an exhaustive list):

- `03 / CLIENTS`, `CLIENTS / 04`, `01 / CRAVINGS`
- `W—01 / MEDIA`, `EXP—03 // SPATIAL`, `// CINEMA & VISUALS`
- `SECTION 04`, `01 — SERVICES`, `Step 01`
- Decorative item indexes (`01`, `02`, `03`) beside list items, menu items or cards
- Ghosted watermark numerals used as decoration
- Fake interface read-outs used as decoration (`REC`, `24.00 FPS // 4K RAW`, `PROD_OK`, `SYNC 100%`, coordinates, timecodes, telemetry)
- Any similar mix of numbers, slashes, codes and category markers

What to do instead:

- Use direct, human, editorial language: “Our clients”, “Don’t take our word for it.”, “Four wings. One studio.”, “Work that speaks for itself.”
- If a label carries no useful information, remove it entirely. Do not replace one decorative tag with another.
- When a label is removed, rebalance the spacing so no awkward gap remains.

**Allowed (meaningful) information:** real dates, prices, measurements, product names, statuses (e.g. “Coming soon”), form field labels, and functional UI state written plainly, such as a carousel position (“2 of 4”). Development placeholders that name a missing asset (e.g. `[Image asset pending]`) are allowed until the real asset is supplied.

---

## 1. Creative Direction

WideAngle is a creative media and technology studio. The website should communicate both sides of that identity:

- **Creative confidence:** expressive typography, editorial layouts, distinctive imagery and asymmetric compositions.
- **Technical clarity:** structured information, precise spacing, readable content and restrained interface details.
- **Brand character:** bold, warm, unconventional and quality-first — never generic corporate technology.

The overall experience should feel like a contemporary independent creative studio with the confidence and clarity of a capable technology partner.

### Brand identity

WideAngle should feel like a bold, premium creative and technology studio. The design language is:

- **Editorial** — typography-led, with considered hierarchy and measure.
- **Minimal but expressive** — few elements, each with presence.
- **Confident** — large statements, decisive contrast, no hedging decoration.
- **Asymmetrical where appropriate** — used for storytelling, not everywhere.
- **Visually immersive** — real imagery and scroll-driven moments.
- **Human-centred** — plain, warm language; never interface jargon.
- **Purposeful in motion** — animation explains, reveals or responds; it never decorates.

Avoid generic AI-generated website aesthetics: purple/blue gradients, glass on everything, floating 3D objects, repeated identical cards, fake metrics and technical decoration.

### Experience goals

1. Communicate what WideAngle does within the first screen.
2. Make selected work and capabilities easy to discover.
3. Use short, confident copy instead of long corporate paragraphs.
4. Keep navigation and calls to action obvious.
5. Make the site feel polished on mobile as well as desktop.
6. Keep motion lightweight, purposeful and subordinate to the content.

### Visual balance

Use an editorial, grid-based foundation with moments of visual disruption:

- Strong left-aligned headline blocks.
- Asymmetric project compositions where they improve storytelling.
- Generous negative space around important content.
- Full-bleed imagery or colour transitions only where they have a clear purpose.
- Angular forms and the WideAngle chevron/boomerang motif used selectively.

Do not imitate reference websites directly. Translate useful interaction and layout ideas into WideAngle's own visual language.

---

## 2. Brand Colour System

Use only the established WideAngle brand palette. Do not introduce unrelated blues, purples, greys or arbitrary accent colours.

| Token | Hex | Intended use |
|---|---|---|
| `--color-black` | `#000000` | Primary canvas, navigation, dark sections |
| `--color-signal-yellow` | `#FFF600` | Primary accent, CTA fills, key highlights |
| `--color-amber` | `#FFB700` | Secondary accent, warm glow, hover lighting |
| `--color-cream` | `#FFF3A7` | Occasional soft panel, editorial contrast, quote treatment |
| `--color-white` | `#FFFFFF` | Main text and high-contrast surfaces |

### Colour application

- Keep black as the dominant visual foundation.
- Use signal yellow sparingly for high-value emphasis: important words, buttons, active states and selected graphic details.
- Use amber for ambient warmth, subtle gradients and hover illumination.
- Use cream for occasional contrast, not as a new default page background.
- White is the primary reading colour on black.
- Avoid large, uninterrupted yellow backgrounds. Yellow is a signal, not wallpaper.
- Avoid low-contrast combinations such as small yellow text on cream or amber text on yellow.

A rough composition guide is approximately 70% black, 20% yellow/amber accents and 10% cream/white. This is guidance, not a rigid ratio.

### Approved ambient gradient

Use only as a subtle, blurred background light treatment:

```css
background: linear-gradient(
  135deg,
  #000000 0%,
  #FFB700 60%,
  #FFF600 100%
);
```

The gradient must not reduce text contrast or become a substitute for considered composition.

---

## 3. Typography System

### Approved pairing

**Display / headings: Clash Display**  
**Body / interface text: Satoshi**  
**Functional technical data only: a system monospace stack (rarely used)**

This pairing is the chosen direction for the new website: expressive display typography with a clean, contemporary reading face.

> This intentionally supersedes the older brand documents, which specify Codec Cold Trial and Poppins. Website 2.0 uses Clash Display + Satoshi only. Codec Cold Trial and Poppins must not be used on the website. (The repository contains no separate `PROJECT_RULES.md`; this document is the rule.)

### Font roles

| Role | Family | Preferred weights | Use |
|---|---|---|---|
| Display / hero | Clash Display | Semibold 600, Bold 700 | Hero statements, major page titles |
| Section headings | Clash Display | Semibold 600, Bold 700 | Section titles and prominent statements |
| Card headings | Clash Display | Semibold 600 | Project and service titles |
| Body | Satoshi | Regular 400 | Paragraphs and descriptions |
| Emphasis | Satoshi | Medium 500, Bold 700 | Inline emphasis and selected UI text |
| Navigation / buttons | Satoshi | Medium 500 or Bold 700 | Navigation, CTA labels, controls |
| Small labels | Satoshi | Medium 500 | Form labels, footer column headings, statuses, eyebrow lines — CSS class `.type-label` (small, uppercase, lightly tracked) |
| Functional technical data | System monospace | Regular 400 | Only genuinely functional data: code samples, file names, technical specifications on product pages |

Monospace is **not** a decorative accent. Never use it for section markers, category tags, indexes or interface-style decoration (see the Global Rule above). If in doubt, use Satoshi.

### Typography behaviour

The typography should be bold but controlled:

- Headlines should use a strong weight and compact line-height.
- Use slightly negative letter spacing on large display text.
- Keep paragraph tracking neutral or very slightly tight.
- Avoid exaggerated letter spacing across the entire interface.
- Keep paragraph line length comfortable; do not stretch body copy across the full desktop viewport.
- Use sentence case for most headings. Reserve all caps for selected short statements, labels and CTA treatments.
- Do not make every text element bold. Hierarchy comes from size, weight, width and spacing together.

### Starting type scale

Use fluid sizing with `clamp()` where practical. These values are starting ranges, not inflexible breakpoints.

| Style | Desktop | Tablet | Mobile | Line height |
|---|---:|---:|---:|---:|
| Hero display | 88–136px | 64–88px | 42–64px | 0.92–1.02 |
| Page title | 72–104px | 56–72px | 40–56px | 0.95–1.05 |
| Section heading | 48–72px | 40–56px | 32–44px | 1.0–1.08 |
| Card heading | 28–40px | 26–34px | 24–30px | 1.05–1.15 |
| Lead paragraph | 18–21px | 17–19px | 16–18px | 1.45–1.55 |
| Body paragraph | 16–18px | 16–17px | 15–16px | 1.5–1.65 |
| Small metadata | 12–14px | 12–14px | 11–13px | 1.35–1.5 |

### Letter-spacing guidance

| Text type | Starting tracking |
|---|---:|
| Very large display | `-0.045em` to `-0.02em` |
| Section headings | `-0.03em` to `-0.015em` |
| Card headings | `-0.02em` to `-0.01em` |
| Body paragraphs | `-0.01em` to `0` |
| Small uppercase labels | `0.02em` to `0.06em` |

Do not force negative tracking if a particular font size or word shape becomes cramped. Check the actual rendered font at each breakpoint.

### Paragraph and copy rules

- Prefer concise paragraphs of 2–4 sentences.
- Keep most paragraph measure around 55–75 characters per line on desktop.
- Use a narrower measure for introductory copy and case-study descriptions.
- Break long content into meaningful subheadings, lists or short paragraphs.
- Avoid excessive manual line breaks that create awkward wrapping on mobile.
- Maintain readable line height. Compact typography is for display headings, not dense body copy.

### Font loading

- Confirm the correct Clash Display and Satoshi font files and their web-use licences before implementation.
- Prefer self-hosted, optimized font files using Next.js font loading.
- Load only the weights actually used.
- Use `font-display: swap` / the Next.js equivalent to avoid invisible text.
- Provide sensible fallback stacks.
- Avoid loading duplicate weights or multiple unnecessary font formats.
- Do not use a remote font dependency at runtime if local licensed files are available.

Suggested CSS roles:

```css
:root {
  --font-display: "Clash Display", sans-serif;
  --font-body: "Satoshi", sans-serif;
  --font-mono: ui-monospace, "SF Mono", "Cascadia Mono", Consolas, monospace;
}
```

Implementation: Clash Display (600, 700) and Satoshi (400, 500, 700) are self-hosted from `src/assets/Fonts` via `next/font/local`. No monospace file is loaded; the system stack is enough for the rare functional use.

---

## 4. Layout, Grid and Spacing

### Content frame

- Maximum content width: approximately `1440px`.
- Use a 12-column grid on large desktop layouts.
- Desktop grid gutter: approximately `24px`.
- Mobile grid gutter: approximately `16px`.
- Keep content aligned to a consistent page frame.
- Full-bleed sections are allowed when they create a deliberate visual moment.

### Spacing scale

Use a 4px base spacing system:

`4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128 · 192`

Avoid arbitrary one-off spacing values unless a specific composition requires them.

### Section spacing

| Viewport | Typical vertical section padding |
|---|---:|
| Desktop | 96–160px |
| Tablet | 72–96px |
| Mobile | 48–64px |

Use content density to determine the actual value. Do not add large empty gaps simply to imitate a reference.

### Global layout principles

- Consistent content alignment to the shared page frame.
- Intentional negative space — space is a design element, not filler.
- Strong editorial hierarchy: one dominant element per section.
- Responsive spacing with `clamp()` rather than fixed breakpoint jumps.
- Asymmetric composition where it serves the story.
- Each section has its own distinct visual identity; avoid repeating one layout pattern down the page.
- No unnecessary containers, wrapper cards or repetitive card grids.
- No excessive decoration.
- No unnecessary vertical spacing that pushes important content below the fold.
- Mobile layouts are designed intentionally (stacking, swipe rows, reordered content), never a scaled-down desktop.

### Viewport-composed sections

Some desktop sections are designed as one complete viewport composition (pinned scroll stages, Our Clients). For these:

- Target `100svh` with a `100vh` fallback for browsers without small-viewport units.
- Account for the floating header: keep primary content clear of the top ~5rem.
- Every key element of the composition must be visible together — nothing essential below the fold.
- Use CSS Grid/Flexbox with a flexible main row and fixed-size secondary rows; use `min-height: 0` where flex/grid children must shrink.
- On short screens (≤ 800px tall) reduce spacing and type with `clamp()`/height-based units before anything is hidden.
- Never solve fit problems by hiding content or with arbitrary negative margins.
- On mobile, use natural stacked flow; do not force a desktop 100vh arrangement.

### Composition

- Prefer clear alignment and strong visual hierarchy.
- Use asymmetry for featured work and editorial storytelling, not for every component.
- Keep text and image relationships intentional.
- Avoid layouts that require users to hunt for headings, descriptions or actions.
- Do not let decorative elements interfere with reading or navigation.

---

## 5. Shape, Borders and Surface Treatment

### Shape language

The WideAngle chevron / boomerang motif is a recognisable brand asset. Use it as a meaningful visual signature:

- Hero 3D object or simplified graphic.
- Small directional details.
- Selected transitions or loading states.
- Occasional image masks or framing devices, only where practical.

Do not repeat the motif in every card, button and section. It should remain distinctive.

### Global Corner Radius System

Website 2.0 uses a consistent, subtle curved-corner treatment throughout all rectangular surfaces:

- **Primary standard radius:** `15px` (`--radius-card: 15px`).
- **Applied to:**
  - Cards (service cards, testimonial cards, value cards).
  - Image containers and portfolio media frames (`Tile`, `MediaPlaceholder`).
  - Content surfaces and teaser panels (`ShopTeaser`).
  - Video and interactive media containers.
- **Centralised design tokens:**
  - `--radius-card: 15px`
  - `--radius-panel: 15px`
  - `--radius-media: 15px`
  - `--radius-control: 15px`
  - `--radius-surface: 15px`
- **Concentric nested radius:** Inner elements (such as HUD viewports or inner glass info layers) within a 15px parent use concentric nested radii (`10px`–`11px`) so corner margins remain optically even: $R_{\text{inner}} = R_{\text{outer}} - \text{padding}$.
- **Intentional exceptions (preserve existing geometry):**
  - Circular icon buttons and controls (`rounded-full`, e.g. carousel prev/next buttons, mobile menu toggle).
  - Pill-shaped CTAs and links (`GlassButton`, `rounded-full`).
  - The single shared glass navigation capsule (`sliding-glass-capsule`, `rounded-full`).
  - Circular status dots, timeline nodes, and indicators.
- **Image clipping & overlay geometry:** All rounded card and image containers enforce `overflow-hidden` so media and glass overlays clip cleanly without border overflow or subpixel bleed.

### Borders and elevation

- Prefer thin, deliberate borders over heavy card shadows.
- Use subtle yellow/amber border or glow accents selectively.
- Avoid generic soft grey shadows.
- Keep surfaces simple so photography, typography and content remain the focus.

---

## 6. Animation and Interaction Direction

**Animation intensity: light and purposeful.**

The site should feel alive, but it must not feel like an animation showcase. Motion is used to establish hierarchy, provide feedback and reveal content at the right moment.

### Core rules

1. Prefer CSS transitions and transforms for simple interactions.
2. Use the existing animation libraries only when the interaction genuinely requires them.
3. Animate opacity and transform wherever possible.
4. Avoid animating layout properties such as width, height, top and left when a transform can achieve the same effect.
5. Avoid continuous animation when the user is reading.
6. Do not make content dependent on animation to become visible.
7. Avoid scroll hijacking and excessive pinned sections.
8. Respect `prefers-reduced-motion`.
9. Pause or simplify off-screen decorative animation.
10. Keep the page usable when JavaScript, WebGL or animation libraries are unavailable.

### Approved interactions (preserve)

These are approved and must not be rebuilt without a specific reason:

- Header sliding liquid-glass navigation indicator.
- Hero: molten-light WebGL background with static CSS fallback; restrained content entrance.
- What Is WideAngle: scroll-driven word-by-word highlight of the brand statement.
- Selected Work: three scroll-driven image lanes in opposing directions; the featured middle image expands to full screen before the pin releases.
- Four Wings: scroll-driven entrance into a tilted four-card row (desktop) and an overlapping tilted stack (mobile).
- Our Clients: pinned horizontal testimonial track on desktop; native swipe row on mobile; static client logo rail.

All scroll-driven work uses native scrolling (no hijacking), transforms/opacity only, one rAF-throttled listener active only while on screen, and a static fallback under `prefers-reduced-motion`.

### Motion vocabulary

- Smooth fade-in.
- Small upward reveal.
- Gentle image crop reveal.
- Subtle image scale on hover.
- Short underline or arrow movement.
- Soft ambient light shift.
- Very slow hero object drift, only if performance permits.

### Motion timings

| Interaction | Starting duration |
|---|---:|
| Button / link hover | 180–250ms |
| Small UI transition | 200–300ms |
| Card hover | 250–350ms |
| Section reveal | 450–650ms |
| Image reveal | 500–750ms |
| Page transition | 350–550ms |
| Ambient background drift | 4–8 seconds per cycle |

Use smooth ease-out curves for entrances and restrained ease-in-out for ambient motion. No spring overshoot, elastic bounce or abrupt mechanical looping.

Suggested easing:

```css
--ease-brand: cubic-bezier(0.16, 1, 0.3, 1);
--ease-interactive: cubic-bezier(0.4, 0, 0.2, 1);
```

### Scroll reveals

- Reveal content as it approaches the viewport.
- Use a small vertical offset, approximately 12–24px.
- Use short stagger intervals, approximately 60–100ms, only for related groups.
- Trigger once by default; do not repeatedly hide and reveal content as users scroll back and forth.
- Keep headings readable and avoid elaborate multi-stage text choreography.

### Hover behaviour

- Buttons: slight scale or arrow movement with a restrained glow.
- Links: short underline or highlight transition.
- Project cards: subtle image scale or crop shift.
- Optional card tilt must be minimal and disabled on touch devices.
- Every hover interaction must have an equivalent focus-visible or touch state.

### Hero motion and 3D

- The hero may use one primary 3D chevron / boomerang element.
- Motion should be slow and low-amplitude, not a continuously rotating spectacle.
- Lazy-load the 3D scene; it must not delay the initial text and CTA render.
- Provide a static image or CSS fallback.
- Simplify or disable the scene on low-powered devices and when reduced motion is requested.
- Avoid expensive post-processing, multiple high-resolution textures and unnecessary geometry.
- Stop or reduce rendering when the scene is outside the viewport where feasible.

### Avoid

- Bouncy or elastic transitions.
- Cursor-following effects that interfere with normal pointer behaviour.
- Constantly moving backgrounds behind paragraphs.
- Large scroll-linked transformations on every section.
- Long intro sequences that delay access to content.
- Automatic video/audio playback with sound.
- Excessive blur, particles or glow layers.
- Animation that causes layout shift or reduces text legibility.

---

## 7. Navigation and Calls to Action

### Navigation (approved — preserve)

- A floating, horizontally centred glass pill header (React Bits `GlassSurface`), deepening its tint once the page scrolls so links stay legible.
- **One shared liquid-glass capsule** is the only navigation indicator:
  - It sits behind the active navigation item.
  - On hover (or keyboard focus) the same capsule slides smoothly to that item.
  - On pointer leave it returns to the active item.
  - Inactive items remain plain text.
- Never give individual navigation items their own glass backgrounds, and never add a second indicator.
- Keep the WideAngle mark visible and correctly proportioned.
- The mobile menu is a full-screen overlay: keyboard accessible, Escape to close, focus kept inside while open and returned to the toggle on close. Menu items are plain words — no item numbers.

### Unified Glass Material System

The website features a cohesive dark optical glass material language, defined by the floating header and liquid navigation buttons as the primary source of truth:

- **Reference implementation:** Header (`GlassSurface` and `SlidingGlassNav`) and `GlassButton` / `.liquid-bubble`.
- **Testimonial cards:** Adopt the exact same underlying dark optical glass material (`.liquid-glass-card`).
- **Core material characteristics:**
  1. *Semi-transparent dark surface:* Multi-stop linear gradient (`rgba(255, 255, 255, 0.12)` down to `rgba(255, 255, 255, 0.015)`).
  2. *Backdrop blur:* 16px blur with `saturate(180%) brightness(108%)` for crisp, realistic optical transmission.
  3. *Subtle translucent rim border:* `1px solid rgba(255, 255, 255, 0.15)` resting; `rgba(255, 255, 255, 0.28)` active/hover.
  4. *Layered specular highlights & internal shadow:*
     - Crisp upper edge specular highlight: `inset 0 1px 1px 0 rgba(255, 255, 255, 0.55)`.
     - Lower internal shadow: `inset 0 -1.5px 2px 0 rgba(0, 0, 0, 0.38)`.
     - Volumetric inner reflection: `inset 0 0 10px 0 rgba(255, 255, 255, 0.04)`.
     - Ambient floating drop shadow: `0 4px 16px -2px rgba(0, 0, 0, 0.4)`.
  5. *Curvature light reflections:* Upper convex gradient reflection (`::before`) and lower caustic bounce reflection (`::after`).
  6. *Natural visibility:* Allows underlying background art or textures to remain subtly visible through the dark glass body.
- **Centralised tokens:** `--glass-bg-dark`, `--glass-bg-dark-active`, `--glass-blur`, `--glass-border`, `--glass-shadow`, `--glass-shadow-active`.
- **Application scope:** Header, buttons, hero eyebrow badge, and testimonial cards in Our Clients. Avoid scattering arbitrary, conflicting glass treatments across unrelated sections.

### Buttons

- Shared component: `GlassButton` — a `GlassSurface` pill whose link/button fills the whole pill (full hit area).
- Primary (`variant="yellow"`): solid signal-yellow fill with black text — reserved for the main call to action in a view.
- Secondary (default): clear glass with white text.
- Use Satoshi Medium or Bold.
- Keep labels concise and action-oriented.
- Provide visible hover, focus, active and disabled states.
- Avoid excessive magnetic movement or large scaling.

---

## 8. Imagery and Visual Assets

Use a considered mix of:

- Real production photography and video.
- Project-specific product and interface mockups.
- Carefully art-directed 3D visuals.
- Brand-led graphic compositions.

### Asset rules

- Prioritise genuine WideAngle work over generic stock imagery.
- Do not invent client logos, project results, testimonials or production credits.
- Use consistent image crops within each component type.
- Use optimized responsive images and appropriate modern formats.
- Provide meaningful alt text for informative images.
- Decorative images should not create redundant screen-reader output.
- Use poster images and explicit controls for video where appropriate.
- Avoid heavy media loading above the fold.

### 3D art direction

- Matte, angular forms.
- Warm amber key light and signal-yellow rim light.
- Dark environment with controlled contrast.
- No glossy plastic appearance.
- Use 3D only when it strengthens the story or brand recognition.

---

## 9. Responsive Behaviour

Design mobile-first and validate the experience at all supported widths.

| Breakpoint | Width |
|---|---:|
| Small mobile | 360–479px |
| Large mobile | 480–767px |
| Tablet | 768–1023px |
| Small desktop | 1024–1439px |
| Desktop | 1440–1919px |
| Large desktop | 1920px+ |

### Responsive Behaviour & Sizing Rules

Design mobile-first and validate the experience across all standard viewports:

- **Desktop resolutions tested:**
  - `1920 × 1080` (Full HD large screens): Content remains constrained to the `--container-xl` (1440px) page frame; text never over-stretches; cards maintain balanced aspect ratios.
  - `1680 × 1050` & `1440 × 900` (Standard laptops): Fluid typography and gutters scale smoothly; pinned viewports retain full vertical visibility.
  - `1366 × 768` & `1280 × 720` (Compact & short height displays): Viewport-pinned stages (Four Wings, Our Clients) use height-aware clamping (e.g. `clamp(22rem, 46svh, 30rem)`) to prevent content being pushed off-screen or cropped by the floating header.
- **Tablet (768px – 1023px):**
  - Grids collapse gracefully (e.g. 12-col to 2-col or stacked).
  - Four Wings transitions into a touch-friendly overlapping tilted stack.
  - Testimonial track transitions to native horizontal scroll-snap.
  - No horizontal page overflow.
- **Mobile (375px, 390px, 430px):**
  - Cards utilize available width with fluid container queries (`84cqw`, `w-[calc(100%-1.5rem)]`).
  - Text wraps naturally without awkward breaks; buttons meet minimum 44px touch targets.
  - Desktop-only hover states gracefully degrade to touch/active states.
- **Aspect-ratio and focal-point handling:**
  - Deliberate aspect ratios applied per content role (`16/9` for featured cinematic work, `16/10` for service cards, `4/3` for shop media, `1/1` for avatars/logos).
  - Media containers use `object-fit: cover` with intentional `object-position` coordinates to preserve subject focal points.
  - Expanding full-screen media uses `object-contain` within constrained stages to avoid distortion or accidental subject cropping.
- **General responsive rules:**
  - Use fluid typography and spacing (`clamp()`) rather than jarring breakpoint jumps.
  - Reduce hero headline size and line count without making it timid.
  - Stack asymmetric project layouts on mobile.
  - Keep text and CTA controls comfortably tappable.
  - Replace hover-only interactions with tap or focus behaviour.
  - Avoid horizontal overflow.
  - Avoid pinned scroll experiences on small screens.
  - Reduce or disable heavy 3D and ambient motion on constrained devices.
  - Preserve the same content hierarchy across screen sizes.

---

## 10. Accessibility and Usability

- Maintain semantic heading order.
- Use semantic buttons and links.
- Ensure keyboard navigation works throughout.
- Provide clear focus-visible indicators using the brand palette.
- Maintain sufficient text contrast.
- Do not use yellow as small body text on cream or amber surfaces.
- Do not communicate status through colour alone.
- Respect reduced-motion preferences.
- Provide useful alt text for informative imagery.
- Ensure menus, dialogs and forms have accessible labels and states.
- Keep all essential content available without animation or WebGL.

---

## 11. Performance Principles

Performance is part of the design direction, not a final optimisation task.

- Keep the initial viewport fast and content-first.
- Avoid shipping large animation or 3D bundles to routes that do not need them.
- Lazy-load below-the-fold media and heavy visual components.
- Use Next.js image optimisation.
- Use responsive image sizes and modern formats.
- Load only the font weights needed.
- Avoid unnecessary client components.
- Avoid redundant animation libraries or overlapping implementations.
- Keep animations transform/opacity-based where possible.
- Respect device capability and reduced-motion preferences.
- Prevent layout shifts by reserving image and media dimensions.
- Test on real mobile devices and slower network conditions.

---

## 12. Implementation Guardrails

The project implementation must follow the existing technical architecture unless a deliberate change is approved.

- Next.js App Router.
- TypeScript only, strict mode.
- Server Components by default; Client Components only for actual interactivity.
- Tailwind CSS and CSS variables for design tokens.
- No 3D library is installed. The hero background is a small dependency-free WebGL shader; add React Three Fiber/Drei only if a future scene genuinely needs it.
- Use the animation libraries already approved in the project stack only when needed.
- Keep 3D scene logic isolated in `components/3d/`.
- Keep shared UI reusable and typed.
- Do not add dependencies without checking the existing stack and explaining the need.
- Do not introduce new brand colours or font families without approval.
- Do not create unnecessary abstractions or duplicate components.
- Keep the folder structure clean and production-oriented.

### Typography migration note (resolved)

The older brand reference documents specify Codec Cold Trial + Poppins. Website 2.0 uses Clash Display + Satoshi; the design tokens (`src/styles/tokens.css`) and font loading (`src/app/layout.tsx`) already reflect this. Do not reintroduce the old fonts.

### Content data

Replaceable content lives in `src/data/` (`home.ts`, `selectedWork.ts`, `clients.ts`). Never invent copy, client quotes, names, metrics or assets; leave fields `null` and render a clearly marked `[… pending]` placeholder instead.

---

## 13. Definition of Done

A page or component is ready for review when:

- [ ] It follows the approved WideAngle colour palette.
- [ ] It uses Clash Display for display typography and Satoshi for body/interface text.
- [ ] Monospace is limited to genuinely functional technical data (usually not used at all).
- [ ] No decorative technical labels, numbered section identifiers, slash metadata or index-style tags (see the Global Rule).
- [ ] Headings are bold and compact without becoming cramped.
- [ ] Paragraphs remain clean, readable and comfortably spaced.
- [ ] Layout aligns to the shared grid and spacing scale.
- [ ] Animation is lightweight, purposeful and non-blocking.
- [ ] Reduced-motion and no-WebGL fallbacks are provided where relevant.
- [ ] Responsive layouts work without horizontal overflow.
- [ ] Keyboard focus and contrast are accessible.
- [ ] Images, fonts and 3D assets are optimised.
- [ ] No unverified claims, testimonials, client results or assets have been invented.

---

## 14. Final Design Summary

**WideAngle Website 2.0 should look bold, feel precise and behave lightly.**

- Black-first visual canvas.
- Signal-yellow and amber accents.
- Clash Display headlines.
- Satoshi paragraphs and interface text.
- No decorative technical labels; monospace only for functional technical data.
- Strong typography, controlled tracking and compact headline leading.
- Clean paragraphs with readable line height and measure.
- Editorial layouts and asymmetric selected-work compositions.
- Distinctive brand geometry used with restraint.
- Lightweight, purposeful motion.
- Fast, accessible and responsive implementation.

The website should earn attention through its creative direction and the quality of its work — not through visual noise.
