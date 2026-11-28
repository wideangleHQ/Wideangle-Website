import GlassSurface from "@/components/ui/GlassSurface";

/**
 * The header's glass material as a background layer: same GlassSurface and settings as the header,
 * in its frosted mode (refraction off) — the same rim, sheen and tint the header shows in Safari/Firefox.
 * Performance: SVG refraction is re-filtered every frame the content behind it moves (the animated fibers),
 * which measured 1.5–2.3x slower scrolling on an integrated GPU with 13 section surfaces. The header and
 * hero keep full refraction. Like the header, only the tint changes: pass a deeper `tint` where text
 * needs more contrast or a card is active.
 * Parent needs `relative isolate` (and a matching radius); content sits above it in normal flow.
 */
export function GlassLayer({ radius = 15, tint = 0.35 }: { radius?: number; tint?: number }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <GlassSurface
        width="100%"
        height="100%"
        borderRadius={radius}
        distortionScale={-180}
        displace={0.5}
        backgroundOpacity={tint}
        refraction={false}
      />
    </div>
  );
}
