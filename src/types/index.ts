export type BreakpointKey = "sm" | "md" | "lg" | "xl" | "2xl";

export type RoutePath =
  | "/"
  | "/about"
  | "/services"
  | "/work"
  | "/shop"
  | "/contact";

/** Homepage anchors stand in for routes that don't exist yet, so no link 404s. */
export type HomeAnchor = `/#${string}`;

export interface NavItem {
  label: string;
  href: RoutePath | HomeAnchor;
  external?: boolean;
}

export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  locale: string;
}

export type MediaRatio = "16/9" | "16/10" | "4/3" | "1/1" | "4/5" | "3/4" | "3/2" | "21/9";

export interface Project {
  id: string;
  title: string | null;
  category: string | null;
  href: NavItem["href"];
}

export interface Service {
  id: string;
  title: string;
  description: string | null;
  meta: string;
  image?: string;
  href: NavItem["href"];
}

export interface ClientLogo {
  name: string;
  /** Path in /public */
  src: string;
  /** Intrinsic pixel size of the file */
  width: number;
  height: number;
}

