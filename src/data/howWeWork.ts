import type { StaticImageData } from "next/image";
import think from "@/assets/Images/How We Work/Think.png";
import explore from "@/assets/Images/How We Work/Explore.png";
import create from "@/assets/Images/How We Work/Build.png";
import scale from "@/assets/Images/How We Work/Scale.png";

export interface ProcessStage {
  title: string;
  description: string;
  art: {
    src: StaticImageData;
    alt: string;
    /** Optical size correction: the artworks have different bounding boxes inside their canvases */
    scale: number;
  };
  /** Entrance character while the artwork settles: degrees of turn and px of rise */
  enter: { rotate: number; rise: number };
}

export const howWeWorkTitle = "How we work";

export const processStages: ProcessStage[] = [
  {
    title: "Think",
    description:
      "We begin by understanding your vision, challenges and opportunities. Every meaningful solution starts with the right questions and a clear direction.",
    art: { src: think, alt: "Glass lightbulb with a yellow core", scale: 1 },
    enter: { rotate: 0, rise: 40 },
  },
  {
    title: "Explore",
    description:
      "We explore possibilities, challenge conventional thinking and discover the right creative and technological directions to move your vision forward.",
    art: { src: explore, alt: "Magnifying glass with a yellow handle and clear lens", scale: 0.9 },
    enter: { rotate: -8, rise: 40 },
  },
  {
    title: "Create",
    description:
      "We bring ideas to life through thoughtful creativity, compelling media and purposeful technology, turning possibilities into meaningful experiences.",
    art: { src: create, alt: "Yellow and clear glass precision gear", scale: 0.88 },
    enter: { rotate: -30, rise: 30 },
  },
  {
    title: "Scale",
    description:
      "We help your work reach further, grow stronger and create lasting impact through continuous improvement and meaningful expansion.",
    art: { src: scale, alt: "Glass bar chart rising to an upward arrow", scale: 1.15 },
    enter: { rotate: 0, rise: 90 },
  },
];
