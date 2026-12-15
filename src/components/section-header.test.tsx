import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SectionHeader } from "./section-header";

describe("section header", () => {
  it("puts each sentence of the title on its own line", () => {
    render(
      <SectionHeader id="title" title="Leve de usar. Completo onde importa." />,
    );

    const heading = screen.getByRole("heading", {
      name: "Leve de usar. Completo onde importa.",
    });
    const lines = heading.querySelectorAll(":scope > span.block");
    expect([...lines].map((line) => line.textContent?.trim())).toEqual([
      "Leve de usar.",
      "Completo onde importa.",
    ]);
  });

  it("keeps a single-sentence title as one line", () => {
    render(<SectionHeader id="title" title="Perguntas frequentes" />);

    expect(
      screen.getByRole("heading", { name: "Perguntas frequentes" }).children,
    ).toHaveLength(1);
  });
});
