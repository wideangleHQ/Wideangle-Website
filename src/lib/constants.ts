import type { BreakpointKey, RoutePath } from "@/types";

export const BRAND_COLORS = {
  black: "#000000",
  signalYellow: "#FFF600",
  amber: "#FFB700",
  cream: "#FFF3A7",
  white: "#FFFFFF",
} as const;

export const BREAKPOINTS: Record<BreakpointKey, number> = {
  sm: 480,
  md: 768,
  lg: 1024,
  xl: 1440,
  "2xl": 1920,
} as const;

export const ROUTES: Record<
  "home" | "about" | "services" | "work" | "shop" | "contact",
  RoutePath
> = {
  home: "/",
  about: "/about",
  services: "/services",
  work: "/work",
  shop: "/shop",
  contact: "/contact",
} as const;
