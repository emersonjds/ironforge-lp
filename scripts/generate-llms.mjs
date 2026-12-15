import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { FAQ } from "../src/content/faq.ts";
import {
  NETWORK_PLAN,
  PLANS,
  PRODUCT,
  SITE_URL,
} from "../src/content/product.ts";

const list = (items) => items.map((item) => `- ${item}`).join("\n");

/**
 * Builds /llms.txt and /llms-full.txt (llmstxt.org) from the page content.
 * @returns {{ summary: string, full: string }}
 */
export const buildLlmsFiles = () => {
  const header = `# ${PRODUCT.name}\n\n> ${PRODUCT.summary}\n`;
  const summary = `${header}
## Páginas

- [Página inicial](${SITE_URL}/): o que o IronForge faz, preços e perguntas frequentes
- [Conteúdo completo](${SITE_URL}/llms-full.txt): produto, recursos, preços e perguntas em Markdown

## Opcional

- [Política de Privacidade](${SITE_URL}/privacidade/)
- [Termos de Uso](${SITE_URL}/termos/)
`;
  const full = `${header}
## No ar

${list(PRODUCT.shipped)}

## Em breve

Em desenvolvimento, sem data garantida.

${list(PRODUCT.comingSoon)}

## Preços

Quem paga é o personal; o aluno não paga. Cada plano libera recursos. Plano anual: 2 meses grátis. 30 dias grátis do Pro, sem cartão.

${list([
  ...PLANS.map((plan) =>
    plan.monthly === "R$ 0"
      ? `${plan.name}: ${plan.students.toLowerCase()}`
      : `${plan.name}: ${plan.students.toLowerCase()}, ${plan.monthly}/mês ou ${plan.annual}/ano`,
  ),
  `${NETWORK_PLAN.name} (em breve): a partir de ${NETWORK_PLAN.monthly} por personal/mês, mínimo 3`,
])}

## Perguntas frequentes

${FAQ.map((item) => `### ${item.question}\n\n${item.answer}`).join("\n\n")}
`;
  return { summary, full };
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { summary, full } = buildLlmsFiles();
  writeFileSync(join(process.cwd(), "public/llms.txt"), summary);
  writeFileSync(join(process.cwd(), "public/llms-full.txt"), full);
  console.log("wrote public/llms.txt and public/llms-full.txt");
}
