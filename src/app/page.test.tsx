import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import RootLayout, { metadata } from "./layout";
import Home from "./page";

vi.mock("next/font/local", () => ({
  default: () => ({ className: "inter", variable: "--font-inter-local" }),
}));

describe("landing page", () => {
  it("has exactly one h1 inside the main landmark", () => {
    render(<Home />);

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("main")).toHaveAttribute("id", "conteudo");
  });

  it("declares pt-BR metadata, document language and the skip link", () => {
    expect(metadata.title).toBe(
      "IronForge | Sistema de treino para personal trainer",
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
