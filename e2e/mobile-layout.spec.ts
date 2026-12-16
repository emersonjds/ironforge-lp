import { expect, test } from "@playwright/test";
import { findLayoutProblems } from "./helpers/layout";

const WIDTHS = [320, 360, 375, 390, 414, 430, 1024, 1440];

test("display headings leave room for accented capitals", async ({ page }) => {
  await page.goto("/");
  const tightHeadings = await page.evaluate(() =>
    [...document.querySelectorAll("main h1, main h2")]
      .map((heading) => {
        const style = getComputedStyle(heading);
        const words = heading.querySelector(".words-reveal .word");
        const lineBox = words?.parentElement ?? heading;
        const lineHeight =
          Number.parseFloat(getComputedStyle(lineBox).lineHeight) /
          Number.parseFloat(style.fontSize);
        const maskTop = words
          ? Number.parseFloat(getComputedStyle(lineBox).paddingTop) /
            Number.parseFloat(style.fontSize)
          : 1;
        return { text: heading.textContent?.slice(0, 30), lineHeight, maskTop };
      })
      .filter(
        ({ lineHeight, maskTop }) => lineHeight < 1.099 || maskTop < 0.249,
      ),
  );
  expect(tightHeadings).toEqual([]);
});

for (const route of [
  "/",
  "/modelo-2/",
  "/modelo-6/",
  "/modelo-1/",
  "/modelo-4/",
  "/modelo-5/",
])
  for (const width of WIDTHS) {
    test(`lays out every section of ${route} without overlap or overflow at ${width}px`, async ({
      page,
    }, testInfo) => {
      test.skip(testInfo.project.name !== "mobile-375", "sets its own widths");
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);
      await page.emulateMedia({ reducedMotion: "no-preference" });

      expect(await page.evaluate(findLayoutProblems)).toEqual([]);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth,
        ),
      ).toBeLessThanOrEqual(0);
    });
  }

test("keeps the modelo-5 sticky track inside the page at 280px", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "mobile-375", "sets its own width");
  await page.setViewportSize({ width: 280, height: 800 });
  await page.goto("/modelo-5/");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(page.locator("#como-funciona .revista-track li")).toHaveCount(3);
  await page.locator("#como-funciona").scrollIntoViewIfNeeded();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    ),
  ).toBeLessThanOrEqual(0);
});
