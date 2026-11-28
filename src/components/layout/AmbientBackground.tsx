import { AmbientFibers } from "@/components/layout/AmbientFibers";

/*
 * One continuous background behind everything after the Hero (sections + footer).
 * GhostFibers (React Bits) sits on a viewport-sized sticky layer inside a layer that spans the whole
 * post-Hero page, so it stays put while the content scrolls over it and never restarts per section.
 * It starts at the Hero's bottom edge (top: 100svh), pauses itself while off-screen, and its WebGL code
 * loads lazily (AmbientFibers) because nothing above the fold needs it.
 */
export function AmbientBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 top-[100svh] -z-10 overflow-clip">
      <div className="sticky top-0 h-[100svh] opacity-50">
        <AmbientFibers />
      </div>
    </div>
  );
}
