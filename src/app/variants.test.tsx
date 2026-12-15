import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Home from "./page";
import sitemap from "./sitemap";
import VersionB, { metadata as versionBMetadata } from "./versao-b/page";
import VersionC, { metadata as versionCMetadata } from "./versao-c/page";

vi.mock("next/font/local", () => ({
  default: () => ({ variable: "font-fraunces" }),
}));

describe("final CTA variant pages", () => {
  it.each([
    ["B", versionBMetadata],
    ["C", versionCMetadata],
  ])(
    "keeps version %s out of the index with the canonical on /",
    (_name, metadata) => {
      expect(metadata.robots).toEqual({ index: false, follow: false });
      expect(metadata.alternates).toEqual({ canonical: "/" });
    },
  );

  it("renders every section of the home page with the two-step form", () => {
    const sectionIds = () =>
      [...document.querySelectorAll("section[id]")].map(
        (section) => section.id,
      );
    const { unmount } = render(<Home />);
    const homeIds = sectionIds();
    expect(document.querySelector("form[data-steps]")).toBeNull();
    unmount();

    render(<VersionB />);
    expect(sectionIds()).toEqual(homeIds);
    expect(document.querySelector("form[data-steps]")).not.toBeNull();
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  });

  it("renders version C with the offer band", () => {
    render(<VersionC />);
    expect(
      screen.getByRole("heading", { name: "Preço fundador" }),
    ).toBeVisible();
    expect(document.querySelectorAll("script")).toHaveLength(2);
  });

  it("leaves the variants out of the sitemap", () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls.some((url) => url.includes("versao"))).toBe(false);
  });
});
