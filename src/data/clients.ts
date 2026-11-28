/**
 * Our Clients — single source of truth.
 *
 * Testimonials: quotes must be pasted VERBATIM from the client. Never rewrite, shorten or invent.
 * Until a quote is supplied, leave `quote: null` and the card shows a labelled placeholder.
 *
 * Logos: white monochrome artwork from C:\WideAngle\Clients\Webview, trimmed to the visible mark
 * and saved as WebP in /public/clients. `width`/`height` are the file's intrinsic pixels.
 */
import type { ClientLogo } from "@/types";

export const clientsIntro = {
  eyebrow: "Our clients",
  headline: { lead: "Don’t take ", accent: "our word", tail: " for it." },
  // Proposed section copy (not a client testimonial).
  body: "Good work gets noticed. Great relationships make it last.",
};

export interface Testimonial {
  id: string;
  client: string;
  /** Optional project category / relationship label, once approved */
  category?: string;
  /** Verbatim client quote; null until supplied */
  quote: string | null;
  name?: string;
  designation?: string;
  organisation?: string;
  /** Path in /public to the client's logo, if available */
  logo?: string;
}

export const testimonials: Testimonial[] = [
  { id: "01", client: "Cravings", quote: null, logo: "/clients/cravings.webp" },
  {
    id: "02",
    client: "The Earthly Life",
    quote: null,
    logo: "/clients/the-earthly-life.webp",
  },
  // No MoDiesel logo file exists yet; add one to /public/clients and set `logo` when supplied.
  { id: "03", client: "MoDiesel", quote: null },
  {
    id: "04",
    client: "Adivasi Nest",
    quote: null,
    logo: "/clients/adivasi-nest.webp",
  },
];

const logo = (name: string, slug: string, width: number): ClientLogo => ({
  name,
  src: `/clients/${slug}.webp`,
  width,
  height: 144,
});

export const clientLogos: ClientLogo[] = [
  logo("Cravings", "cravings", 383),
  logo("The Earthly Life", "the-earthly-life", 148),
  logo("Adivasi Nest", "adivasi-nest", 144),
  logo("Three Kings", "three-kings", 227),
  logo("Biggies Burger", "biggies-burger", 291),
  logo("cult.fit", "cult-fit", 375),
  logo("DE", "de", 138),
  logo("Dr. Sandeep Muzumder", "dr-sandeep-muzumder", 162),
  logo("Driev", "driev", 180),
  logo("Dybesity", "dybesity", 145),
  logo("Embassy", "embassy", 214),
  logo("Fuzom", "fuzom", 623),
  logo("The Average Guy", "the-average-guy", 1649),
  logo("Toni&Guy", "toni-and-guy", 708),
];
