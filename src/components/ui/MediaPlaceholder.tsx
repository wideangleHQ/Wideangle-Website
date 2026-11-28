import { cn } from "@/lib/utils";
import { PENDING } from "@/data/home";
import type { MediaRatio } from "@/types";

interface MediaPlaceholderProps {
  ratio?: MediaRatio;
  label?: string;
  tone?: "black" | "charcoal" | "cream";
  bordered?: boolean;
  className?: string;
}

const tones = {
  black: "bg-wa-black text-white/40",
  charcoal: "bg-surface-1 text-white/40",
  cream: "bg-wa-cream text-wa-black/55",
};

/**
 * Neutral, deliberate blank media frame. Swap for <Image> once real assets exist.
 */
export function MediaPlaceholder({
  ratio = "4/3",
  label = PENDING.image,
  tone = "charcoal",
  bordered = true,
  className,
}: MediaPlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={label}
      style={{ aspectRatio: ratio }}
      className={cn(
        "relative w-full overflow-hidden rounded-[15px]",
        tones[tone],
        bordered && (tone === "cream" ? "border border-wa-black/15" : "border border-line"),
        className,
      )}
    >
      {/* corner ticks: frame the media boundary like a viewfinder */}
      <span aria-hidden className="absolute left-3 top-3 h-3 w-3 border-l border-t border-current opacity-60" />
      <span aria-hidden className="absolute bottom-3 right-3 h-3 w-3 border-b border-r border-current opacity-60" />
      <span className="type-label absolute bottom-3 left-4">{label}</span>
    </div>
  );
}
