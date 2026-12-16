import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Model1, { metadata as model1Metadata } from "./modelo-1/page";
import Model2, { metadata as model2Metadata } from "./modelo-2/page";
import Model3, { metadata as model3Metadata } from "./modelo-3/page";
import Model4, { metadata as model4Metadata } from "./modelo-4/page";
import Model5, { metadata as model5Metadata } from "./modelo-5/page";
import Model6, { metadata as model6Metadata } from "./modelo-6/page";
import Home from "./page";
import sitemap from "./sitemap";

vi.mock("next/font/local", () => ({
  default: () => ({ variable: "font-local" }),
}));

describe("final CTA variant pages", () => {
  it.each([
    ["modelo-2", model2Metadata],
    ["modelo-1", model1Metadata],
    ["modelo-4", model4Metadata],
    ["modelo-5", model5Metadata],
    ["modelo-3", model3Metadata],
    ["modelo-6", model6Metadata],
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

    render(<Model2 />);
    expect(sectionIds()).toEqual(homeIds);
    expect(document.querySelector("form[data-steps]")).not.toBeNull();
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  });

  it.each([
    ["/", Home],
    ["modelo-2", Model2],
    ["modelo-1", Model1],
    ["modelo-4", Model4],
    ["modelo-5", Model5],
    ["modelo-3", Model3],
    ["modelo-6", Model6],
  ])("sells %s to trainers only with one lead form", (_name, Page) => {
    render(<Page />);
    expect(document.querySelector("#lista-aluno")).toBeNull();
    expect(document.querySelector("[data-audience]")).toBeNull();
    expect(
      screen.queryByRole("link", { name: /Sou aluno|Sou personal/ }),
    ).toBeNull();
    expect(document.querySelectorAll("form[data-lead-form]")).toHaveLength(1);
    expect(document.querySelector("#acesso-antecipado form")).not.toBeNull();
    const primaries = screen.getAllByRole("link", {
      name: /^Quero meu acesso antecipado/,
    });
    for (const link of primaries) {
      expect(link).toHaveAttribute("href", "#acesso-antecipado");
    }
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  });

  it("renders modelo-6 with the offer band and the trainer pill", () => {
    const { container } = render(<Model6 />);
    expect(container.firstElementChild).toHaveAttribute(
      "data-theme",
      "modelo-6",
    );
    expect(
      screen.getAllByRole("link", { name: /^Quero meu acesso antecipado/ })
        .length,
    ).toBeGreaterThan(1);
    expect(
      screen.getByRole("heading", { name: "Preço fundador" }),
    ).toBeVisible();
    expect(document.querySelectorAll("script")).toHaveLength(2);
  });

  it("renders modelo-3 with the same sections and CTAs as /", () => {
    const home = render(<Home />);
    const homeHtml = home.container.innerHTML;
    home.unmount();
    expect(render(<Model3 />).container.innerHTML).toBe(homeHtml);
    expect(document.body.textContent).not.toMatch(/200\+?\s*alunos/);
  });

  it("renders modelo-2 in the Cloud Dancer theme", () => {
    const { container } = render(<Model2 />);
    expect(container.firstElementChild).toHaveAttribute(
      "data-theme",
      "modelo-2",
    );
  });

  it("renders modelo-1 in the monochrome theme", () => {
    const { container } = render(<Model1 />);
    expect(container.firstElementChild).toHaveAttribute(
      "data-theme",
      "modelo-1",
    );
  });

  it("renders modelo-4 in the cobalt vitrine theme", () => {
    const { container } = render(<Model4 />);
    expect(container.firstElementChild).toHaveAttribute(
      "data-theme",
      "modelo-4",
    );
  });

  it("renders modelo-5 in the gold revista theme", () => {
    const { container } = render(<Model5 />);
    expect(container.firstElementChild).toHaveAttribute(
      "data-theme",
      "modelo-5",
    );
  });

  it("leaves the variants out of the sitemap", () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls.some((url) => /versao|modelo/.test(url))).toBe(false);
  });
});
