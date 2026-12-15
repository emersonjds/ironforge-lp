import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const VIEWPORTS = [
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
  { width: 375, height: 667 },
];

for (const viewport of VIEWPORTS) {
  test(`shows the hero phone in the first viewport at ${viewport.width}x${viewport.height}`, async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== "mobile-375", "sets its own sizes");
    await page.setViewportSize(viewport);
    await page.goto("/");

    const phone = page.getByRole("img", { name: /treino de hoje/ }).first();
    const box = await phone.boundingBox();
    expect(box?.y ?? Number.POSITIVE_INFINITY).toBeLessThan(viewport.height);
    if (viewport.width === 1440) {
      expect(box?.y).toBeGreaterThanOrEqual(0);
      expect((box?.y ?? 0) + (box?.height ?? 0)).toBeLessThanOrEqual(
        viewport.height,
      );
    }
  });
}

test("morphs the full-width header into a centered pill on scroll", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-1440", "measures at 1440");
  await page.goto("/");
  const pill = page.locator("header .site-header-pill");
  const measure = () =>
    pill.evaluate((element) => ({
      width: element.getBoundingClientRect().width,
      radius: Number.parseFloat(getComputedStyle(element).borderTopLeftRadius),
    }));

  expect((await measure()).width).toBe(
    await page.evaluate(() => document.documentElement.clientWidth),
  );

  await page.evaluate(() => window.scrollTo(0, 300));
  await expect
    .poll(async () => (await measure()).radius)
    .toBeGreaterThanOrEqual(100);
  expect((await measure()).width).toBeLessThanOrEqual(960);
});

test("keeps the hero free of WCAG 2.2 AA violations", async ({ page }) => {
  await page.goto("/");
  const results = await new AxeBuilder({ page })
    .include("main section:first-of-type")
    .include("header")
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();

  expect(results.violations).toEqual([]);
});
