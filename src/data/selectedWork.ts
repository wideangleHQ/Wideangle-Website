import type { StaticImageData } from "next/image";

import imgRuchi from "@/assets/Images/Projects/1.png";
import imgGreenChillyz from "@/assets/Images/Projects/2.png";
import imgBobsMomo from "@/assets/Images/Projects/3.png";
import imgAdivasiNest from "@/assets/Images/Projects/4.png";
import imgCareCravings from "@/assets/Images/Projects/5.png";
import imgMoDiesel from "@/assets/Images/Projects/6.png";
import imgFivefold from "@/assets/Images/Projects/7.png";

/**
 * Selected Work gallery — single source of truth.
 * Verified project images from src/assets/Images/Projects are mapped directly;
 * remaining slots stay as restrained placeholders until additional assets are supplied.
 */

export interface WorkImage {
  id: string;
  /** width / height — row height is fixed, so this sets the tile width */
  ratio: number;
  /** Optional mobile aspect ratio for responsive full-screen expansion */
  mobileRatio?: number;
  src?: StaticImageData | string;
  mobileSrc?: StaticImageData | string;
  alt?: string;
  title: string | null;
  category: string | null;
}

const img = (
  id: string,
  ratio: number,
  extra?: {
    mobileRatio?: number;
    src?: StaticImageData | string;
    mobileSrc?: StaticImageData | string;
    alt?: string;
    title?: string;
    category?: string;
  },
): WorkImage => ({
  id,
  ratio,
  mobileRatio: extra?.mobileRatio,
  src: extra?.src,
  mobileSrc: extra?.mobileSrc,
  alt: extra?.alt,
  title: extra?.title ?? null,
  category: extra?.category ?? null,
});

export const workImages: Record<string, WorkImage> = Object.fromEntries(
  [
    img("project-01", 16 / 9, {
      src: imgRuchi,
      alt: "Ruchi — responsive web and mobile e-commerce showcase",
      title: "Ruchi",
      category: "FMCG",
    }),
    img("project-02", 16 / 9, {
      src: imgGreenChillyz,
      alt: "Green Chillyz — restaurant web and mobile experience",
      title: "Green Chillyz",
      category: "Food & Hospitality",
    }),
    img("project-03", 1),
    img("project-04", 16 / 9, {
      src: imgBobsMomo,
      alt: "Bob's Momo — restaurant brand and web showcase",
      title: "Bob’s Momo",
      category: "Food & Hospitality",
    }),
    img("project-05", 4 / 5),
    img("project-06", 16 / 9, {
      src: imgAdivasiNest,
      alt: "Adivasi Nest — natural ingredients e-commerce platform",
      title: "Adivasi Nest",
      category: "Social Impact",
    }),
    img("project-07", 4 / 3),
    img("project-08", 16 / 9, {
      src: imgCareCravings,
      alt: "Care Cravings — healthy millet snacks web storefront",
      title: "Care Cravings",
      category: "Food & Hospitality",
    }),
    img("project-09", 1),
    img("project-10", 16 / 9, {
      src: imgFivefold,
      alt: "Fivefold — solar engineering and sustainable infrastructure web platform",
      title: "Fivefold",
      category: "Technology",
    }),
    img("project-11", 4 / 5),
    img("project-12", 3 / 2),
    // 16:9 landscape artwork — uncropped edge-to-edge expansion on desktop and aspect-safe presentation on mobile.
    img("project-featured", 16 / 9, {
      src: imgMoDiesel,
      alt: "MoDiesel — on-demand commercial diesel delivery web platform",
      title: "MoDiesel",
      category: "Automotive & Mobility",
    }),
  ].map((i) => [i.id, i]),
);

/** The middle-row image that expands to full screen. Must appear in `rows.middle`. */
export const featuredId = "project-featured";

/**
 * Images per row, in order. Rows are repeated at render time so the strips never run out
 * of content, so a handful of images per row is enough.
 */
export const rows: Record<"top" | "middle" | "bottom", string[]> = {
  top: [
    "project-01",
    "project-02",
    "project-03",
    "project-04",
    "project-05",
    "project-06",
  ],
  middle: [
    "project-07",
    "project-08",
    "project-09",
    featuredId,
    "project-10",
    "project-11",
  ],
  bottom: [
    "project-12",
    "project-04",
    "project-01",
    "project-06",
    "project-03",
    "project-08",
  ],
};
