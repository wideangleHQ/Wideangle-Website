/**
 * All replaceable homepage content lives here.
 * `null` = content not yet supplied; components render a restrained "[… pending]" marker.
 * Do not fill these with invented copy, clients, projects or figures.
 */
import type { NavItem, Project, Service } from "@/types";

export const PENDING = {
  headline: "[Headline pending]",
  description: "[Description pending]",
  projectTitle: "[Project title pending]",
  category: "[Category pending]",
  logo: "[Client logo pending]",
  image: "[Image asset pending]",
} as const;

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export const hero = {
  // Placeholder copy — replace when final wording is approved.
  eyebrow: "Independent Creative & Technology Studio",
  line1: "We Build Beyond",
  line2: "The Expected.",
  description:
    "We bring creativity, technology and bold thinking together to build meaningful digital experiences.",
  primaryCta: { label: "Let’s Talk", href: "/#contact" },
  secondaryCta: { label: "Explore Our Work", href: "/#work" },
} as const;

export const intro = {
  // Approved copy from copywriting.md
  statement:
    "We don't chase trends — we start conversations. WideAngle blends bold media with daring tech to make sure your brand isn't just seen. It's unforgettable.",
} as const;

export const projects: Project[] = [
  { id: "P01", title: null, category: null, href: "/#work" },
  { id: "P02", title: null, category: null, href: "/#work" },
  { id: "P03", title: null, category: null, href: "/#work" },
  { id: "P04", title: null, category: null, href: "/#work" },
];

export const services: Service[] = [
  {
    id: "01",
    title: "Media & Production Wing",
    description:
      "Cinematography, visual direction, and narrative production designed to capture raw brand energy.",
    meta: "Media",
    href: "/#services",
  },
  {
    id: "02",
    title: "Technology Solutions",
    description:
      "Scalable frontend architectures, bespoke web systems, and high-performance creative engineering.",
    meta: "Technology",
    href: "/#services",
  },
  {
    id: "03",
    title: "Innovation Wing",
    description:
      "Spatial 3D computing, interactive WebGL shaders, and emerging creative technology prototyping.",
    meta: "Innovation",
    href: "/#services",
  },
  {
    id: "04",
    title: "Community Buildup",
    description:
      "Audience cultivation, cultural branding, and sticky community engines that turn followers into advocates.",
    meta: "Community",
    href: "/#services",
  },
];




export const shop = {
  eyebrow: "NFC Smart Card",
  headline: null as string | null,
  description: null as string | null,
};

export const contact = {
  headline: "Let’s make something extraordinary.",
  description:
    "Have an idea, a project or something ambitious in mind? Tell us about it. Let’s start a conversation.",
  email: null as string | null,
  phone: "+91 77880 60261",
};

export const footer = {
  statement: null as string | null,
  socials: [] as { label: string; href: string }[],
};
