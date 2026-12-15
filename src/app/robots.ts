import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/product";

export const dynamic = "force-static";

const NAMED_CRAWLERS = [
  "Googlebot",
  "Bingbot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "ClaudeBot",
  "Google-Extended",
];

const robots = (): MetadataRoute.Robots => ({
  rules: ["*", ...NAMED_CRAWLERS].map((userAgent) => ({
    userAgent,
    allow: "/",
  })),
  sitemap: `${SITE_URL}/sitemap.xml`,
});

export default robots;
