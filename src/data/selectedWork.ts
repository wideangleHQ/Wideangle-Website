/**
 * Selected Work gallery — single source of truth.
 * Images are placeholders until real project assets are supplied: add `src` (path in /public)
 * and `alt`, and fill `title` / `category` once approved. Never invent project details.
 */

export interface WorkImage {
  id: string;
  /** width / height — row height is fixed, so this sets the tile width */
  ratio: number;
  /** Optional mobile aspect ratio for responsive full-screen expansion */
  mobileRatio?: number;
  src?: string;
  mobileSrc?: string;
  alt?: string;
  title: string | null;
  category: string | null;
}

const img = (
  id: string,
  ratio: number,
  extra?: {
    mobileRatio?: number;
    src?: string;
    mobileSrc?: string;
    title?: string;
    category?: string;
  },
): WorkImage => ({
  id,
  ratio,
  mobileRatio: extra?.mobileRatio,
  src: extra?.src,
  mobileSrc: extra?.mobileSrc,
  title: extra?.title ?? null,
  category: extra?.category ?? null,
});

export const workImages: Record<string, WorkImage> = Object.fromEntries(
  [
    img("project-01", 4 / 3),
    img("project-02", 16 / 10),
    img("project-03", 1),
    img("project-04", 3 / 2),
    img("project-05", 4 / 5),
    img("project-06", 16 / 9),
    img("project-07", 4 / 3),
    img("project-08", 3 / 2),
    img("project-09", 1),
    img("project-10", 16 / 10),
    img("project-11", 4 / 5),
    img("project-12", 3 / 2),
    // Landscape 16:9 on desktop; responsive 9:16 on mobile for uncropped edge-to-edge coverage.
    img("project-featured", 16 / 9, {
      mobileRatio: 9 / 16,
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
