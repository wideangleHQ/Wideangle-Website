import type { StaticImageData } from "next/image";

import imgRuchi from "@/assets/Images/Projects/1.png";
import imgGreenChillyz from "@/assets/Images/Projects/2.png";
import imgBobsMomo from "@/assets/Images/Projects/3.png";
import imgAdivasiNest from "@/assets/Images/Projects/4.png";
import imgCareCravings from "@/assets/Images/Projects/5.png";
import imgMoDiesel from "@/assets/Images/Projects/6.png";
import imgFivefold from "@/assets/Images/Projects/7.png";

/**
 * /work gallery data.
 *
 * Verified project imagery from src/assets/Images/Projects is mapped to its corresponding
 * client and domain. Remaining slots retain their designed placeholders until real assets are supplied.
 */

export const domains = [
  "All Work",
  "FMCG",
  "Healthcare",
  "Education",
  "Fashion & Beauty",
  "Technology",
  "Food & Hospitality",
  "Automotive & Mobility",
  "Social Impact",
] as const;

export type Domain = (typeof domains)[number];
export type ProjectDomain = Exclude<Domain, "All Work">;
export type Expertise = "Media" | "Technology" | "Innovation" | "Community";

export interface WorkProject {
  id: string;
  slug: string;
  title: string;
  description: string;
  domain: ProjectDomain;
  expertise: Expertise[];
  image: {
    /** StaticImageData or /public path; null renders a designed placeholder */
    src: StaticImageData | string | null;
    alt: string;
    /** CSS aspect-ratio of the asset, e.g. "16/9" */
    ratio: `${number}/${number}`;
    /** Optional fit override; defaults to cover (use contain for uncropped artwork) */
    fit?: "cover" | "contain";
  };
  featured?: boolean;
  /** Case-study or external URL, once one exists */
  href?: string;
}

const demo = (
  id: number,
  title: string,
  description: string,
  domain: ProjectDomain,
  expertise: Expertise[],
  ratio: WorkProject["image"]["ratio"],
  featured = false,
  image?: {
    src: StaticImageData | string;
    alt: string;
    fit?: "cover" | "contain";
  },
): WorkProject => ({
  id: `demo-${String(id).padStart(2, "0")}`,
  slug: title
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, ""),
  title,
  description,
  domain,
  expertise,
  image: image
    ? { src: image.src, alt: image.alt, ratio, fit: image.fit }
    : { src: null, alt: `${title} — project image pending`, ratio },
  featured,
});

/* Ratios alternate portrait / landscape / square so the masonry reads as composed, not gridded. */
export const workProjects: WorkProject[] = [
  demo(
    1,
    "Ruchi",
    "Digital storefront and product storytelling for Ruchi spices and everyday Indian pantry staples.",
    "FMCG",
    ["Media", "Technology"],
    "16/9",
    true,
    {
      src: imgRuchi,
      alt: "Ruchi — responsive web and mobile e-commerce showcase for spices and food products",
    },
  ),
  demo(
    2,
    "Beyond Care",
    "A digital-first healthcare experience focused on accessibility and trust.",
    "Healthcare",
    ["Technology"],
    "4/3",
  ),
  demo(
    3,
    "Studio Form",
    "Visual identity and campaign direction for a fashion label.",
    "Fashion & Beauty",
    ["Media"],
    "2/3",
  ),
  demo(
    4,
    "TruckMate",
    "A technology and mobility product experience.",
    "Technology",
    ["Technology", "Innovation"],
    "1/1",
    true,
  ),
  demo(
    5,
    "Care Cravings",
    "Digital brand and storefront experience for Care Cravings healthy millet snacks.",
    "Food & Hospitality",
    ["Media", "Technology"],
    "16/9",
    false,
    {
      src: imgCareCravings,
      alt: "Care Cravings — desktop and mobile website showcase for healthy millet cookies and snacks",
    },
  ),
  demo(
    6,
    "Next Chapter",
    "A digital experience for an educational institution.",
    "Education",
    ["Technology"],
    "16/10",
  ),
  demo(
    7,
    "MoDiesel",
    "Web platform and digital presence for MoDiesel on-demand commercial fuel delivery.",
    "Automotive & Mobility",
    ["Media", "Technology"],
    "16/9",
    false,
    {
      src: imgMoDiesel,
      alt: "MoDiesel — desktop and mobile website showcase for on-demand diesel delivery",
    },
  ),
  demo(
    8,
    "Adivasi Nest",
    "E-commerce experience showcasing natural forest honey, cold-pressed oils, and tribal produce.",
    "Social Impact",
    ["Community", "Technology"],
    "16/9",
    false,
    {
      src: imgAdivasiNest,
      alt: "Adivasi Nest — responsive web and mobile storefront for natural ingredients",
    },
  ),
  demo(
    9,
    "Bob’s Momo",
    "Brand and web experience for Bob’s Momo, highlighting menu discovery and outlet locations.",
    "Food & Hospitality",
    ["Media", "Technology"],
    "16/9",
    false,
    {
      src: imgBobsMomo,
      alt: "Bob's Momo — responsive desktop and mobile restaurant website showcase",
    },
  ),
  demo(
    10,
    "The Wellness Edit",
    "Visual storytelling for health and wellness.",
    "Healthcare",
    ["Media"],
    "2/3",
  ),
  demo(
    11,
    "The Beauty Standard",
    "Premium creative content for a beauty brand.",
    "Fashion & Beauty",
    ["Media"],
    "4/3",
  ),
  demo(
    12,
    "Fivefold",
    "Digital platform and engineering showcase for Fivefold solar energy and sustainable infrastructure.",
    "Technology",
    ["Technology", "Innovation"],
    "16/9",
    false,
    {
      src: imgFivefold,
      alt: "Fivefold — desktop and mobile website showcase for solar engineering and sustainable infrastructure",
    },
  ),
  demo(
    13,
    "The Learning Space",
    "A creative campaign focused on learning and opportunity.",
    "Education",
    ["Media", "Community"],
    "4/5",
  ),
  demo(
    14,
    "Green Chillyz",
    "Interactive web experience, menu showcase, and rewards portal for Green Chillyz.",
    "Food & Hospitality",
    ["Media", "Technology"],
    "16/9",
    false,
    {
      src: imgGreenChillyz,
      alt: "Green Chillyz — desktop and mobile restaurant website showcase",
    },
  ),
  demo(
    15,
    "Purely Yours",
    "A visual identity and campaign concept for a consumer brand.",
    "FMCG",
    ["Media"],
    "2/3",
  ),
  demo(
    16,
    "Care Connect",
    "A modern digital experience for healthcare services.",
    "Healthcare",
    ["Technology"],
    "1/1",
  ),
  demo(
    17,
    "Motion Culture",
    "A campaign concept exploring automotive experiences.",
    "Automotive & Mobility",
    ["Media", "Innovation"],
    "4/3",
  ),
  demo(
    18,
    "Better Together",
    "A social-impact initiative concept.",
    "Social Impact",
    ["Community"],
    "3/4",
  ),
];
