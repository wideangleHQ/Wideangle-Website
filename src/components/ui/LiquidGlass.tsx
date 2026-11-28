"use client";

import Link from "next/link";
import {
  forwardRef,
  type ButtonHTMLAttributes,
  type ComponentProps,
  type ElementType,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

export interface LiquidGlassBaseProps {
  children: ReactNode;
  variant?: "nav" | "button" | "icon" | "pill";
  size?: "sm" | "md" | "lg";
  active?: boolean;
  intensity?: "subtle" | "medium" | "vivid";
  className?: string;
  showIndicator?: boolean;
}

export type LiquidGlassProps = LiquidGlassBaseProps &
  HTMLAttributes<HTMLDivElement> & {
    as?: ElementType;
  };

/**
 * Reusable Liquid Glass / Bubble Glass surface container.
 * Renders convex curvature optics, specular highlights, and sheen sweep.
 */
export const LiquidGlass = forwardRef<HTMLDivElement, LiquidGlassProps>(
  function LiquidGlass(
    {
      children,
      as: Component = "div",
      variant = "pill",
      size = "md",
      active = false,
      intensity = "medium",
      className,
      showIndicator = false,
      ...rest
    },
    ref
  ) {
    return (
      <Component
        ref={ref}
        aria-current={active ? "page" : undefined}
        className={cn(
          "liquid-bubble group",
          variant === "icon" && "liquid-bubble-icon",
          variant === "nav" && "liquid-nav-item",
          size === "sm" && "text-xs px-3.5 py-1",
          size === "md" && "text-sm px-4.5 py-1.5",
          size === "lg" && "text-base px-6 py-2.5",
          intensity === "vivid" && "backdrop-saturate-[210%]",
          active && "is-active",
          className
        )}
        {...rest}
      >
        <span aria-hidden className="liquid-bubble-sheen" />
        <span className="relative z-10 flex items-center justify-center gap-2">
          {children}
        </span>
        {(active || showIndicator) && (
          <span aria-hidden className="liquid-bubble-dot" />
        )}
      </Component>
    );
  }
);

export interface LiquidNavLinkProps
  extends Omit<ComponentProps<typeof Link>, "children"> {
  children: ReactNode;
  active?: boolean;
  className?: string;
}

/**
 * Tactile Liquid Glass Navigation item for the header.
 */
export function LiquidNavLink({
  children,
  href,
  active = false,
  className,
  ...rest
}: LiquidNavLinkProps) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn("liquid-bubble liquid-nav-item group", active && "is-active", className)}
      {...rest}
    >
      <span aria-hidden className="liquid-bubble-sheen" />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {active && <span aria-hidden className="liquid-bubble-dot" />}
    </Link>
  );
}

export interface LiquidButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  size?: "sm" | "md" | "lg";
  variant?: "button" | "icon";
  active?: boolean;
  className?: string;
}

/**
 * Interactive button with Liquid Bubble Glass aesthetics.
 */
export const LiquidButton = forwardRef<HTMLButtonElement, LiquidButtonProps>(
  function LiquidButton(
    { children, size = "md", variant = "button", active = false, className, ...rest },
    ref
  ) {
    return (
      <button
        ref={ref}
        type={rest.type || "button"}
        aria-current={active ? "page" : undefined}
        className={cn(
          "liquid-bubble group",
          variant === "icon" && "liquid-bubble-icon",
          size === "sm" && "min-h-9 px-4 text-xs font-medium",
          size === "md" && "min-h-10 px-5 text-sm font-medium",
          size === "lg" && "min-h-12 px-6 text-base font-medium",
          active && "is-active",
          className
        )}
        {...rest}
      >
        <span aria-hidden className="liquid-bubble-sheen" />
        <span className="relative z-10 flex items-center justify-center gap-2">
          {children}
        </span>
      </button>
    );
  }
);
