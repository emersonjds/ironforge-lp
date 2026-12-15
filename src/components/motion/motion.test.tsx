import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Reveal } from "./reveal";
import { ScrollProgress } from "./scroll-progress";
import { WordsReveal } from "./words-reveal";

describe("motion primitives", () => {
  it("reveal keeps its children visible and carries the delay", () => {
    render(<Reveal delay={0.08}>conteúdo</Reveal>);

    const wrapper = screen.getByText("conteúdo");
    expect(wrapper).toHaveClass("reveal");
    expect(wrapper.style.getPropertyValue("--reveal-delay")).toBe("0.08");
  });

  it("words reveal keeps the sentence readable and outlines the last word", () => {
    render(
      <h1>
        <WordsReveal text="Mais aluno treinando." outlineLast />
      </h1>,
    );

    expect(
      screen.getByRole("heading", { name: "Mais aluno treinando." }),
    ).toBeInTheDocument();
    expect(screen.getByText("treinando.")).toHaveClass("text-outline");
    expect(screen.getByText("Mais")).not.toHaveClass("text-outline");
  });

  it("scroll progress is decorative", () => {
    const { container } = render(<ScrollProgress />);

    expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
  });
});
