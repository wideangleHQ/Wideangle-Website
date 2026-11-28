/**
 * Why WideAngle — value proposition + proof points in one section.
 * Copy: titles and themes come from the Website 2.0 brief; the intro paragraph is the brief's proposed copy
 * (no copywriting.md exists to check it against). Descriptions, figures and images are pending.
 */

export interface ValueCardData {
  title: string;
  /** Short phrase shown while the card is closed */
  preview: string;
  description: string | null;
  /** value stays null until the figure is verified (architecture proposed 10+ / 30+ / 400k+ / 2000+) */
  metric: { value: string | null; label: string };
  image: {
    src: string | null;
    alt: string;
    /** CSS object-position for the crop */
    position: string;
    /** What the image should show; rendered on the placeholder until `src` is supplied */
    brief: string;
  };
}

export const whyIntro = {
  headline: "Why choose",
  emphasis: "WideAngle?",
  body: "We bring creative thinking, media expertise and technology together to turn ambitious ideas into meaningful outcomes. From the first conversation to the final execution, we build experiences that help brands move forward.",
};

export const valueCards: ValueCardData[] = [
  {
    title: "Experience & execution",
    preview: "From concept to delivery, end to end.",
    description: null,
    metric: { value: null, label: "Clients" },
    image: { src: null, alt: "", position: "50% 40%", brief: "Creative professional planning or executing a project" },
  },
  {
    title: "Creative & media",
    preview: "Visual storytelling, content and creative direction.",
    description: null,
    metric: { value: null, label: "Reach" },
    image: { src: null, alt: "", position: "50% 50%", brief: "Production environment or camera work" },
  },
  {
    title: "Technology & innovation",
    preview: "Digital experiences and product thinking.",
    description: null,
    metric: { value: null, label: "Projects" },
    image: { src: null, alt: "", position: "50% 50%", brief: "Digital interface or product development" },
  },
  {
    title: "Relationships & community",
    preview: "Long-term collaboration and shared growth.",
    description: null,
    metric: { value: null, label: "Connections" },
    image: { src: null, alt: "", position: "50% 50%", brief: "Team collaboration or community environment" },
  },
];
