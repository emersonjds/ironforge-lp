import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import RootLayout, { metadata } from "./layout";
import Home from "./page";

vi.mock("next/font/local", () => ({
  default: () => ({ className: "inter", variable: "--font-inter-local" }),
}));

describe("landing page", () => {
  it("roots version A in the placar theme", () => {
    const { container } = render(<Home />);

    expect(container.firstElementChild).toHaveAttribute("data-theme", "placar");
  });

  it("has exactly one h1 inside the main landmark", () => {
    render(<Home />);

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("main")).toHaveAttribute("id", "conteudo");
  });

  it("keeps only the structured data and the lead form script in the static build", () => {
    const { container } = render(<Home />);

    const scripts = container.querySelectorAll("script");
    expect(scripts).toHaveLength(2);
    expect(scripts[0]).toHaveAttribute("type", "application/ld+json");
    expect(scripts[0]).toHaveAttribute("data-keep");
    expect(JSON.parse(scripts[0].innerHTML)["@graph"]).toHaveLength(4);
    expect(scripts[1]).toHaveAttribute("src", "/lead-form.js");
    expect(scripts[1]).toHaveAttribute("data-keep");
  });

  it("shares a canonical, hreflang and a 1200x630 social image", () => {
    expect(metadata.alternates).toEqual({
      canonical: "/",
      languages: { "pt-BR": "/" },
    });
    expect(metadata.openGraph).toMatchObject({
      type: "website",
      locale: "pt_BR",
      siteName: "IronForge",
      images: [{ url: "/og.png", width: 1200, height: 630 }],
    });
    expect(metadata.twitter).toMatchObject({
      card: "summary_large_image",
      images: ["/og.png"],
    });
    expect(metadata.robots).toEqual({ index: false, follow: false });
  });

  it("declares pt-BR metadata, document language and the skip link", () => {
    expect(metadata.title).toBe(
      "IronForge: app e painel para personal trainer escalar alunos",
    );
    expect(metadata.description).toMatch(/alunos/);
    const html = RootLayout({ children: null });
    expect(html.props.lang).toBe("pt-BR");

    render(html.props.children.props.children);
    expect(
      screen.getByRole("link", { name: "Pular para o conteúdo" }),
    ).toHaveAttribute("href", "#conteudo");
  });
});
