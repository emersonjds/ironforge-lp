import { describe, expect, it } from "vitest";
import { stripNextRuntime } from "../scripts/strip-next-runtime.mjs";

describe("stripNextRuntime", () => {
  it("removes framework scripts and script preloads", () => {
    const html =
      '<head><link rel="preload" as="script" fetchPriority="low" href="/_next/a.js"/>' +
      '<link rel="stylesheet" href="/_next/a.css"/>' +
      '<script src="/_next/b.js" async=""></script></head>' +
      '<body><h1>Oi</h1><script>self.__next_f.push([1,"x"])</script></body>';

    const stripped = stripNextRuntime(html);

    expect(stripped).not.toContain("<script");
    expect(stripped).not.toContain('as="script"');
    expect(stripped).toContain('<link rel="stylesheet" href="/_next/a.css"/>');
    expect(stripped).toContain("<h1>Oi</h1>");
  });

  it("keeps the scripts the page marks with data-keep", () => {
    const html =
      '<script src="/spotlight.js" defer data-keep=""></script><script src="/_next/b.js"></script>';

    expect(stripNextRuntime(html)).toBe(
      '<script src="/spotlight.js" defer data-keep=""></script>',
    );
  });
});
