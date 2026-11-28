import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: ReactNode;
  id?: string;
  className?: string;
}

/** Display heading without index tags. */
export function SectionHeading({ title, id, className }: SectionHeadingProps) {
  return (
    <div className={cn("grid gap-8 md:gap-12", className)} data-reveal>
      <h2 id={id} className="type-section max-w-[16ch]">
        {title}
      </h2>
    </div>
  );
}
