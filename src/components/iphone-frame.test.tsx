import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Hero } from "@/sections/hero";
import { BentoHero } from "@/variants/bento/bento-hero";
import { EstudioHero } from "@/variants/estudio/estudio-hero";
import { IphoneFrame } from "./iphone-frame";
import { AppHomeMockup } from "./mockups/app-mockups";

describe("iphone frame", () => {
  it("draws the island, status bar, side buttons and home indicator around the screen", () => {
    const { container } = render(<IphoneFrame>tela</IphoneFrame>);

    const part = (name: string) =>
      container.querySelectorAll(`[data-part="${name}"]`);
    expect(part("island")).toHaveLength(1);
    expect(part("status-bar")[0]).toHaveTextContent("9:41");
    expect(part("status-bar")[0].querySelectorAll("svg")).toHaveLength(3);
    expect(part("button")).toHaveLength(4);
    expect(part("home-indicator")).toHaveLength(1);
    expect(part("screen")[0]).toHaveTextContent("tela");
  });
});

describe("app home mockup", () => {
  it("mirrors the student app home from greeting to tab bar", () => {
    render(<AppHomeMockup />);

    const home = screen.getByRole("img", { name: /treino de hoje/ });
    for (const text of [
      "Boa noite, Bruno",
      "Pronto para superar seus limites hoje?",
      "TREINO DE HOJE · A",
      "Peito e Tríceps",
      "5 exercícios · ~38 min",
      "INICIAR TREINO",
      "FREQUÊNCIA SEMANAL",
      "2 de 3 sessões",
      "HIDRATAÇÃO",
      "Meta: 3.5L",
      "SUPLEMENTAÇÃO",
      "Creatina, 5g",
      "PRÓXIMOS TREINOS",
      "Início",
      "Treinos",
      "Progresso",
      "Perfil",
    ]) {
      expect(home).toHaveTextContent(text);
    }
  });
});

describe("heroes", () => {
  it.each([
    ["A", Hero],
    ["B", EstudioHero],
    ["C", BentoHero],
  ])(
    "version %s puts the app home inside the iPhone frame",
    (_, HeroSection) => {
      const { container } = render(<HeroSection />);

      const phone = container.querySelector(".hero-phone");
      expect(phone?.querySelector("[data-part='island']")).not.toBeNull();
      expect(phone).toHaveTextContent("Boa noite, Bruno");
    },
  );
});
