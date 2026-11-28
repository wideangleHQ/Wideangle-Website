import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

/** Brand mark (from /Logos) + Clash Display wordmark. Swap for the final SVG lockup when supplied. */
export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" aria-label="WideAngle — home" className={cn("inline-flex items-center gap-2.5", className)}>
      <Image src="/brand/wideangle-mark.png" alt="" width={18} height={27} priority />
      <span className="font-display text-xl font-semibold uppercase tracking-[-0.02em]">WideAngle</span>
    </Link>
  );
}
