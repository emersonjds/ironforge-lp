import { describe, expect, it } from "vitest";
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
