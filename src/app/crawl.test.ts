import { describe, expect, it } from "vitest";
import { metadata as model3Metadata } from "./modelo-3/page";
import robots from "./robots";
import sitemap from "./sitemap";

const SITE = "https://web-production-fe757aee.up.railway.app";

describe("robots", () => {
  it("allows every crawler, names search and answer-engine bots, points to the sitemap", () => {
    const result = robots();
    const rules = Array.isArray(result.rules) ? result.rules : [result.rules];
    expect(rules.map((rule) => rule.userAgent)).toEqual([
      "*",
      "Googlebot",
      "Bingbot",
      "GPTBot",
      "OAI-SearchBot",
      "ChatGPT-User",
      "PerplexityBot",
      "ClaudeBot",
      "Google-Extended",
    ]);
    for (const rule of rules) expect(rule.allow).toBe("/");
    expect(result.sitemap).toBe(`${SITE}/sitemap.xml`);
  });
});

describe("sitemap", () => {
  it("lists the three pages with a last modified date", () => {
    const entries = sitemap();
    expect(entries.map((entry) => entry.url)).toEqual([
      `${SITE}/`,
      `${SITE}/privacidade/`,
      `${SITE}/termos/`,
    ]);
    for (const entry of entries) expect(entry.lastModified).toBeTruthy();
  });
});

describe("template routes", () => {
  it("keeps /modelo-3/ noindex with the canonical on / and out of the sitemap", () => {
    expect(model3Metadata.robots).toEqual({ index: false, follow: false });
    expect(model3Metadata.alternates).toEqual({ canonical: "/" });
    expect(sitemap().some((entry) => entry.url.includes("modelo"))).toBe(false);
  });
});
