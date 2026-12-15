import { describe, expect, it } from "vitest";
import serveConfig from "../serve.json";

const headersFor = (source: string) =>
  Object.fromEntries(
    (
      serveConfig.headers.find((rule) => rule.source === source)?.headers ?? []
    ).map((header) => [header.key, header.value]),
  );

describe("serve.json", () => {
  it("sends the security headers on every path", () => {
    const headers = headersFor("**");

    expect(headers["Content-Security-Policy"]).toContain(
      "frame-ancestors 'none'",
    );
    expect(headers["Content-Security-Policy"]).toContain("default-src 'self'");
    expect(headers["X-Frame-Options"]).toBe("DENY");
  });

  it("keeps the page out of search engines while personas are live", () => {
    expect(headersFor("**")["X-Robots-Tag"]).toBe("noindex, nofollow");
  });
});
