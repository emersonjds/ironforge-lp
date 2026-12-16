import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

for (const path of [
  "/",
  "/modelo-2/",
  "/modelo-4/",
  "/modelo-5/",
  "/modelo-6/",
  "/modelo-3/",
  "/modelo-1/",
  "/llms-full.txt",
]) {
  test(`carries no per-student price on ${path}`, async ({ request }) => {
    const body = await (await request.get(path)).text();
    expect(body).not.toMatch(/12,90|19,90|69,90/);
  });
}

for (const path of [
  "/",
  "/modelo-2/",
  "/modelo-4/",
  "/modelo-5/",
  "/modelo-6/",
  "/modelo-3/",
  "/modelo-1/",
]) {
  test(`offers no student path on ${path}`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator("#lista-aluno")).toHaveCount(0);
    await expect(page.getByRole("link", { name: /Sou aluno/ })).toHaveCount(0);
    await expect(page.getByRole("button", { name: /Sou aluno/ })).toHaveCount(
      0,
    );
  });
}

for (const path of ["/", "/modelo-3/", "/privacidade/", "/termos/"]) {
  test(`has no WCAG 2.2 AA violation on ${path}`, async ({ page }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();

    expect(results.violations).toEqual([]);
  });

  test(`logs no console error or warning on ${path}`, async ({ page }) => {
    const problems: string[] = [];
    page.on("console", (message) => {
      if (["error", "warning"].includes(message.type())) {
        problems.push(message.text());
      }
    });
    page.on("pageerror", (error) => problems.push(error.message));

    await page.goto(path);
    await page.waitForLoadState("networkidle");

    expect(problems).toEqual([]);
  });

  test(`has exactly one h1 on ${path}`, async ({ page }) => {
    await page.goto(path);

    await expect(page.locator("h1")).toHaveCount(1);
  });

  for (const width of [320, 375, 1024, 1440]) {
    test(`does not scroll horizontally at ${width}px on ${path}`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
}

test("focuses the skip link on the first Tab", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");

  await expect(page.locator(":focus")).toHaveText("Pular para o conteúdo");
  await expect(page.locator(":focus")).toBeInViewport();
});

test("sizes every image and ships no screenshot in the hero", async ({
  page,
}) => {
  await page.goto("/");

  for (const image of await page.locator("img").all()) {
    await expect(image).toHaveAttribute("width", /\d+/);
    await expect(image).toHaveAttribute("height", /\d+/);
  }
  await expect(page.locator("main section").first().locator("img")).toHaveCount(
    0,
  );
});

test("ships valid JSON-LD in the static HTML", async ({ request }) => {
  const html = await (await request.get("/")).text();
  const match = html.match(
    /<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/,
  );

  expect(match).not.toBeNull();
  expect(JSON.parse(match?.[1] ?? "")["@graph"]).toHaveLength(4);
});

for (const path of [
  "/robots.txt",
  "/sitemap.xml",
  "/llms.txt",
  "/llms-full.txt",
  "/og.png",
]) {
  test(`serves ${path}`, async ({ request }) => {
    expect((await request.get(path)).status()).toBe(200);
  });
}
