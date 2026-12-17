import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

const ENDPOINT = "https://api-production-2a7c791b.up.railway.app/leads";
const CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-headers": "content-type",
  "access-control-allow-methods": "POST",
};

const mockApi = async (page: Page, status: number, body: unknown = {}) => {
  await page.route(ENDPOINT, (route) =>
    route.request().method() === "OPTIONS"
      ? route.fulfill({ status: 204, headers: CORS })
      : route.fulfill({
          status,
          headers: CORS,
          contentType: "application/json",
          body: JSON.stringify(body),
        }),
  );
};

const fillForm = async (page: Page) => {
  const coachForm = page.locator("#acesso-antecipado");
  await coachForm.getByRole("radio", { name: "16 a 40" }).check();
  await coachForm.getByLabel("E-mail").fill("ana@example.com");
  await coachForm.getByRole("button", { name: "Continuar" }).click();
  await coachForm.getByLabel("Nome").fill("Ana Souza");
  await coachForm.getByRole("checkbox").check();
};

const submit = (page: Page) =>
  page
    .locator("#acesso-antecipado")
    .getByRole("button", { name: "Garantir minha vaga" })
    .click();

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("focuses the success message after a 202", async ({ page }) => {
  await mockApi(page, 202, { status: "received" });
  await fillForm(page);
  await submit(page);

  await expect(
    page.getByText(
      "Pronto! Sua vaga está reservada. Avisamos por e-mail quando abrir.",
    ),
  ).toBeFocused();
});

test("marks the fields named by a 422", async ({ page }) => {
  await mockApi(page, 422, {
    error: {
      code: "VALIDATION",
      message: "server text",
      details: { issues: [{ instancePath: "/email" }] },
    },
  });
  await fillForm(page);
  await submit(page);

  await expect(
    page.getByText("Confira os campos destacados e tente de novo."),
  ).toBeVisible();
  await expect(page.getByLabel("E-mail")).toHaveAttribute(
    "aria-invalid",
    "true",
  );
});

test("asks to wait after a 429", async ({ page }) => {
  await mockApi(page, 429);
  await fillForm(page);
  await submit(page);

  await expect(
    page.getByText("Muitas tentativas. Tente de novo em alguns minutos."),
  ).toBeVisible();
});

test("submits with the keyboard only", async ({ page }) => {
  await mockApi(page, 202, { status: "received" });
  await page.getByRole("radio", { name: "Até 15" }).focus();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Tab");
  await page.keyboard.type("ana@example.com");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  await page.keyboard.type("Ana Souza");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Space");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");

  await expect(
    page.getByText(
      "Pronto! Sua vaga está reservada. Avisamos por e-mail quando abrir.",
    ),
  ).toBeFocused();
});

test("has no axe violation and no console error with the form", async ({
  page,
}) => {
  const problems: string[] = [];
  page.on("console", (message) => {
    if (["error", "warning"].includes(message.type())) {
      problems.push(message.text());
    }
  });
  page.on("pageerror", (error) => problems.push(error.message));
  await mockApi(page, 202, { status: "received" });
  await page.reload();
  await fillForm(page);

  const results = await new AxeBuilder({ page })
    .include("#acesso-antecipado")
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(results.violations).toEqual([]);

  await submit(page);
  await expect(page.getByText(/Pronto!/)).toBeFocused();
  expect(problems).toEqual([]);
});

test("walks modelo-4 with the keyboard and blocks step 1 until it is valid", async ({
  page,
}) => {
  await mockApi(page, 202, { status: "received" });
  await page.goto("/modelo-4/");
  const stepTwo = page.getByText("Passo 2 de 2");
  const next = page.getByRole("button", { name: "Continuar" });

  await next.click();
  await expect(stepTwo).toBeHidden();
  await page.getByLabel("E-mail").fill("ana@example.com");
  await next.click();
  await expect(stepTwo).toBeHidden();
  await page.getByLabel("E-mail").fill("");

  await page.getByRole("radio", { name: "Até 15" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("radio", { name: "16 a 40" })).toBeChecked();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(stepTwo).toBeHidden();
  await page.keyboard.type("ana@example.com");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(stepTwo).toBeFocused();

  await page.keyboard.press("Tab");
  await page.keyboard.type("Ana Souza");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Space");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");

  await expect(
    page.getByText(
      "Pronto! Sua vaga está reservada. Avisamos por e-mail quando abrir.",
    ),
  ).toBeFocused();
});

test("submits version C", async ({ page }) => {
  await mockApi(page, 202, { status: "received" });
  await page.goto("/modelo-6/");
  const coachForm = page.locator("#acesso-antecipado");
  await coachForm.getByLabel("Nome").fill("Ana Souza");
  await coachForm.getByLabel("E-mail").fill("ana@example.com");
  await coachForm
    .getByLabel("Quantos alunos você atende?")
    .selectOption("16-40");
  await coachForm.getByRole("checkbox").check();
  await coachForm
    .getByRole("button", { name: "Quero meu acesso antecipado" })
    .click();

  await expect(
    page.locator("#acesso-antecipado").getByText(/Pronto!/),
  ).toBeFocused();
});

for (const route of ["/", "/modelo-6/", "/modelo-1/", "/modelo-4/"]) {
  test(`has no axe violation and no console error on ${route}`, async ({
    page,
  }) => {
    const problems: string[] = [];
    page.on("console", (message) => {
      if (["error", "warning"].includes(message.type())) {
        problems.push(message.text());
      }
    });
    page.on("pageerror", (error) => problems.push(error.message));
    await page.goto(route);

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(results.violations).toEqual([]);
    expect(problems).toEqual([]);
  });
}
