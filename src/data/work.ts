/**
 * /work gallery data.
 *
 * TEMPORARY DEMO CONTENT. Titles and descriptions below are placeholders from the Website 2.0 brief,
 * not verified project claims. Some titles reuse real client names (Cravings, MoDiesel, Adivasi Nest) only as
 * slot labels: replace every entry with approved, real case studies before launch, and remove demo entries
 * rather than inventing projects to fill a domain (empty domains show an empty state).
 *
 * To add a real image: set `image.src` (a static import or a /public path), `image.alt`, and keep `ratio`
 * matching the asset so the masonry stays stable while it loads.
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
    /** null until the real asset is supplied — a designed placeholder renders instead */
    src: string | null;
    alt: string;
    /** CSS aspect-ratio of the asset, e.g. "3/4" */
    ratio: `${number}/${number}`;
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
): WorkProject => ({
  id: `demo-${String(id).padStart(2, "0")}`,
  slug: title.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
  title,
  description,
  domain,
  expertise,
  image: { src: null, alt: `${title} — project image pending`, ratio },
  featured,
});

/* Ratios alternate portrait / landscape / square so the masonry reads as composed, not gridded. */
export const workProjects: WorkProject[] = [
  demo(1, "Everyday Essentials", "A consumer brand experience built around memorable product storytelling.", "FMCG", ["Media"], "3/4", true),
  demo(2, "Beyond Care", "A digital-first healthcare experience focused on accessibility and trust.", "Healthcare", ["Technology"], "4/3"),
  demo(3, "Studio Form", "Visual identity and campaign direction for a fashion label.", "Fashion & Beauty", ["Media"], "2/3"),
  demo(4, "TruckMate", "A technology and mobility product experience.", "Technology", ["Technology", "Innovation"], "1/1", true),
  demo(5, "Cravings", "Creative storytelling for a food brand.", "Food & Hospitality", ["Media"], "4/5"),
  demo(6, "Next Chapter", "A digital experience for an educational institution.", "Education", ["Technology"], "16/10"),
  demo(7, "MoDiesel", "Automotive and mobility-related creative work.", "Automotive & Mobility", ["Media"], "3/4"),
  demo(8, "Adivasi Nest", "A community and social-impact-oriented project presentation.", "Social Impact", ["Community"], "4/5"),
  demo(9, "The Good Table", "Creative content and digital experiences for everyday food products.", "FMCG", ["Media", "Technology"], "1/1"),
  demo(10, "The Wellness Edit", "Visual storytelling for health and wellness.", "Healthcare", ["Media"], "2/3"),
  demo(11, "The Beauty Standard", "Premium creative content for a beauty brand.", "Fashion & Beauty", ["Media"], "4/3"),
  demo(12, "Future Interface", "A software product and digital interface concept.", "Technology", ["Technology"], "3/4"),
  demo(13, "The Learning Space", "A creative campaign focused on learning and opportunity.", "Education", ["Media", "Community"], "4/5"),
  demo(14, "The Dining Edit", "Visual campaign content for hospitality.", "Food & Hospitality", ["Media"], "16/10"),
  demo(15, "Purely Yours", "A visual identity and campaign concept for a consumer brand.", "FMCG", ["Media"], "2/3"),
  demo(16, "Care Connect", "A modern digital experience for healthcare services.", "Healthcare", ["Technology"], "1/1"),
  demo(17, "Motion Culture", "A campaign concept exploring automotive experiences.", "Automotive & Mobility", ["Media", "Innovation"], "4/3"),
  demo(18, "Better Together", "A social-impact initiative concept.", "Social Impact", ["Community"], "3/4"),
];
