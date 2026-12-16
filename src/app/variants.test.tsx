import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Model3, { metadata as model3Metadata } from "./modelo-3/page";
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
    ["modelo-3", model3Metadata],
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

  it("renders modelo-3 with both audience CTAs and the student waitlist", () => {
    render(<Model3 />);
    for (const [name, href] of [
      [/^Sou personal/, "#acesso-antecipado"],
      [/^Sou aluno/, "#lista-aluno"],
    ] as const) {
      for (const link of screen.getAllByRole("link", { name })) {
        expect(link).toHaveAttribute("href", href);
      }
      expect(screen.getAllByRole("link", { name }).length).toBeGreaterThan(1);
    }
    expect(
      screen.getByText("Personal monta e acompanha. Aluno treina e evolui."),
    ).toBeVisible();
    expect(document.querySelector("#acesso-antecipado")).not.toBeNull();
    expect(
      document.querySelector('#lista-aluno form[data-audience="athlete"]'),
    ).not.toBeNull();
    expect(
      document.querySelector('#acesso-antecipado form[data-audience="coach"]'),
    ).not.toBeNull();
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(document.body.textContent).not.toMatch(/200\+?\s*alunos/);
  });

  it("keeps / without the student form or the audience field", () => {
    render(<Home />);
    expect(document.querySelector("#lista-aluno")).toBeNull();
    expect(document.querySelector("[data-audience]")).toBeNull();
    expect(screen.queryByRole("link", { name: /^Sou aluno/ })).toBeNull();
  });

  it("leaves the variants out of the sitemap", () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls.some((url) => /versao|modelo/.test(url))).toBe(false);
  });
});
