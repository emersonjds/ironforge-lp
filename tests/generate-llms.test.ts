import { describe, expect, it } from "vitest";
import { buildLlmsFiles } from "../scripts/generate-llms.mjs";
import { FAQ } from "../src/content/faq";

describe("buildLlmsFiles", () => {
  const { summary, full } = buildLlmsFiles();

  it("follows the llms.txt shape: H1, blockquote, linked sections", () => {
    expect(summary).toMatch(/^# IronForge\n\n> .+/);
    expect(summary).toContain("## ");
    expect(summary).toMatch(/\[.+\]\(https:\/\/.+\)/);
  });

  it("carries every FAQ question and answer, the pricing and the coming soon list", () => {
    for (const item of FAQ) {
      expect(full).toContain(item.question);
      expect(full).toContain(item.answer);
    }
    expect(full).toContain(
      "- Pro: alunos ilimitados, R$ 49,90/mês ou R$ 499/ano",
    );
    expect(full).toContain(
      "- Rede (em breve): a partir de R$ 39,90 por personal/mês, mínimo 3",
    );
    expect(full).not.toMatch(/12,90|19,90|69,90/);
    expect(full).toContain("Em breve");
  });
});
