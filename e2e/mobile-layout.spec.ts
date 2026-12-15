import { expect, test } from "@playwright/test";

const WIDTHS = [320, 360, 375, 390, 414, 430, 1024, 1440];

const findLayoutProblems = () => {
  const problems: string[] = [];
  const containers = document.querySelectorAll("main > section, body > footer");
  const isClippedInside = (element: Element, container: Element) => {
    for (
      let parent = element.parentElement;
      parent && parent !== container;
      parent = parent.parentElement
    ) {
      if (getComputedStyle(parent).overflowX !== "visible") return true;
    }
    return false;
  };
  for (const container of containers) {
    const containerBox = container.getBoundingClientRect();
    const blocks = [
      ...container.querySelectorAll("h1, h2, h3, p, a, button"),
    ].filter((element) => {
      const box = element.getBoundingClientRect();
      return (
        !element.closest('[role="img"]') &&
        element.checkVisibility({ visibilityProperty: true }) &&
        box.width > 1 &&
        box.height > 1
      );
    });
    const name = (element: Element) =>
      `${container.id || container.tagName} <${element.tagName}> "${element.textContent?.trim().slice(0, 30)}"`;
    for (const block of blocks) {
      const box = block.getBoundingClientRect();
      const overflows =
        box.left < containerBox.left - 1 || box.right > containerBox.right + 1;
      if (overflows && !isClippedInside(block, container)) {
        problems.push(`overflow ${name(block)}`);
      }
    }
    blocks.forEach((first, index) => {
      for (const second of blocks.slice(index + 1)) {
        if (first.contains(second) || second.contains(first)) continue;
        const a = first.getBoundingClientRect();
        const b = second.getBoundingClientRect();
        const width = Math.min(a.right, b.right) - Math.max(a.left, b.left);
        const height = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
        if (width > 1 && height > 1) {
          problems.push(`overlap ${name(first)} x ${name(second)}`);
        }
      }
    });
  }
  return problems;
};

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

for (const route of ["/", "/versao-b/", "/versao-c/"])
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
