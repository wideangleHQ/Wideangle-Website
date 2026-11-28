import { cn } from "@/lib/utils";

/** Simplified WideAngle chevron / boomerang motif. Decorative only. */
export function Chevron({ className, strokeWidth = 18 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 100 150" fill="none" aria-hidden className={cn("overflow-visible", className)}>
      <path
        d="M86 12 L16 75 L86 138"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
