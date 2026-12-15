import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import RootLayout, { metadata } from "./layout";
import Home from "./page";

vi.mock("next/font/local", () => ({
  default: () => ({ className: "inter", variable: "--font-inter-local" }),
}));

describe("landing placeholder", () => {
  it("shows the brand, the positioning and the launch notice", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", { level: 1, name: "IronForge" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/IronForge é o sistema do personal/),
    ).toBeInTheDocument();
    expect(screen.getByText("Em breve")).toBeInTheDocument();
  });

  it("declares pt-BR metadata and document language", () => {
    expect(metadata.title).toBe(
      "IronForge | Sistema de treino para personal trainer",
    );
    expect(metadata.description).toMatch(/alunos/);
    expect(RootLayout({ children: null }).props.lang).toBe("pt-BR");
  });
});
