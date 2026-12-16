import { existsSync, readdirSync, readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { metadata as model1Metadata } from "./modelo-1/page";
import { metadata as model2Metadata } from "./modelo-2/page";
import { metadata as model3Metadata } from "./modelo-3/page";
import { metadata as model4Metadata } from "./modelo-4/page";
import { metadata as model5Metadata } from "./modelo-5/page";
import { metadata as model6Metadata } from "./modelo-6/page";
import robots from "./robots";
import sitemap from "./sitemap";

vi.mock("next/font/local", () => ({
  default: () => ({ variable: "font-local" }),
}));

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
  it.each([
    ["modelo-1", model1Metadata],
    ["modelo-2", model2Metadata],
    ["modelo-4", model4Metadata],
    ["modelo-5", model5Metadata],
    ["modelo-3", model3Metadata],
    ["modelo-6", model6Metadata],
  ])(
    "keeps /%s/ noindex with the canonical on / and out of the sitemap",
    (_route, metadata) => {
      expect(metadata.robots).toEqual({ index: false, follow: false });
      expect(metadata.alternates).toEqual({ canonical: "/" });
      expect(sitemap().some((entry) => entry.url.includes("modelo"))).toBe(
        false,
      );
    },
  );

  it.each(["versao-b", "versao-c"])(
    "drops /%s/ from the app and from every route list",
    (route) => {
      expect(existsSync(`src/app/${route}`)).toBe(false);
      const lists = [
        "lighthouserc.mobile.js",
        "lighthouserc.desktop.js",
        ...readdirSync("e2e", { recursive: true, encoding: "utf8" })
          .filter((file) => file.endsWith(".ts"))
          .map((file) => `e2e/${file}`),
      ];
      for (const file of lists) {
        expect(readFileSync(file, "utf8"), file).not.toContain(`/${route}/`);
      }
    },
  );
});
