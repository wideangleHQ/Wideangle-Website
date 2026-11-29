import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import GlassSurface from "@/components/ui/GlassSurface";
import { cn } from "@/lib/utils";

interface BaseProps {
  children: ReactNode;
  /** Applied to the outer wrapper — use for layout (visibility, width). */
  className?: string;
  size?: "sm" | "md";
  /** "yellow" = solid signal-yellow primary CTA (no glass: an opaque fill would hide the refraction). */
  variant?: "glass" | "yellow";
}

type LinkProps = BaseProps & { href: ComponentProps<typeof Link>["href"] };
type NativeProps = BaseProps &
  Omit<ComponentProps<"button">, "children" | "className">;

/**
 * The site's button: a React Bits GlassSurface pill (or a solid yellow pill for the primary CTA) with a link or
 * native button filling it edge to edge (-m-2 cancels GlassSurface's inner padding).
 */
export function GlassButton(props: LinkProps | NativeProps) {
  const {
    children,
    className,
    size = "md",
    variant = "glass",
    ...rest
  } = props;
  const glass = variant === "glass";
  const inner = cn(
    "group inline-flex items-center justify-center gap-3 rounded-full font-medium transition-[color,background-color,box-shadow] duration-200 disabled:cursor-not-allowed disabled:opacity-50",
    glass
      ? "-m-2 w-[calc(100%+1rem)] text-white hover:bg-white/[0.07] focus-visible:outline-offset-[-3px]"
      : "w-full bg-wa-yellow text-wa-black hover:shadow-[0_0_0_4px_rgba(255,183,0,0.25)]",
    size === "sm"
      ? "min-h-10 px-5 text-sm"
      : "min-h-[3.25rem] px-6 text-[0.9375rem]",
  );
  const label = (
    <>
      {children}
      <span aria-hidden className="arrow">
        →
      </span>
    </>
  );

  // External destinations (e.g. WhatsApp) open in a new tab/app; internal ones use client navigation.
  const external = "href" in rest && typeof rest.href === "string" && /^https?:/.test(rest.href);
  const control =
    "href" in rest ? (
      external ? (
        <a href={rest.href as string} target="_blank" rel="noopener noreferrer" className={inner}>
          {label}
        </a>
      ) : (
      <Link href={rest.href} className={inner}>
        {label}
      </Link>
      )
    ) : (
      <button type="button" {...rest} className={inner}>
        {label}
      </button>
    );

  return (
    <div
      className={cn(
        "transition-transform duration-200 active:scale-[0.98]",
        className,
      )}
    >
      {glass ? (
        <GlassSurface
          width="100%"
          height="auto"
          borderRadius={999}
          distortionScale={-180}
          displace={0.5}
          backgroundOpacity={0.1}
        >
          {control}
        </GlassSurface>
      ) : (
        control
      )}
    </div>
  );
}
