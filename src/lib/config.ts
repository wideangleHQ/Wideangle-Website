import type { SiteConfig } from "@/types";

const DEFAULT_SITE_URL = "http://localhost:3000";

export const siteConfig: SiteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "WideAngle",
  description: "WideAngle — Digital Studio & Creative Technology.",
  url: process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL,
  locale: "en_US",
};
