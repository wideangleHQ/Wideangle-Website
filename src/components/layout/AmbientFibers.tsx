"use client";

import dynamic from "next/dynamic";

// The fibers only ever appear below the Hero, so their WebGL code (shaders + renderer) is split out of the
// initial bundle and loaded after hydration instead of blocking first paint.
const GhostFibers = dynamic(() => import("@/components/3d/GhostFibers"), { ssr: false });

export function AmbientFibers() {
  return (
    <GhostFibers
      glowColor="#f97316"
      layers={3}
      twist={1.2}
      threads={72}
      fiberStyle="dots"
      depthOfField={0.85}
      hoverEffect="focus"
      intro={true}
      mouseInteraction={true}
      lineColor="#ffd85d"
      secondaryColor="#eab308"
      waves={1.95}
      volume={0.45}
      spread={2}
      density={1.75}
      foldGlow={2}
      flow={0.85}
      rollSpeed={0.88}
      particles={0.8}
      sparkle={1}
      glow={1.2}
      brightness={0.65}
      // Soft, out-of-focus fibers at 50% opacity: rendering below device resolution is not visible,
      // and 30fps is plenty for this slow drift. Both cut GPU fill and how often glass above re-filters.
      dpr={0.75}
      maxFps={30}
    />
  );
}
