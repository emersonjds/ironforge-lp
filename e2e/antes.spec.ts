import { expect, test } from "@playwright/test";

const VIEWPORTS = [
  { width: 1024, height: 768 },
  { width: 1280, height: 800 },
  { width: 1440, height: 900 },
];

for (const viewport of VIEWPORTS)
  test(`modelo-5 toggle sits 5px under the header pill and the wordmark fits at ${viewport.width}px`, async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop-1440", "sets its own size");
    await page.setViewportSize(viewport);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/modelo-5/");
    await page.mouse.wheel(0, 1600);
    await page.waitForTimeout(300);

    const gap = await page.evaluate(() => {
      const pill = document.querySelector(".site-header-pill");
      const bar = document.querySelector(".ba-bar");
      return (
        (bar?.getBoundingClientRect().top ?? 0) -
        (pill?.getBoundingClientRect().bottom ?? 0)
      );
    });
    expect(Math.abs(gap - 5)).toBeLessThanOrEqual(1);

    const overflow = await page.evaluate(() => {
      const box = document.querySelector(".ba-bigmark");
      const mark = box?.querySelector("p");
      if (!box || !mark) return 999;
      const range = document.createRange();
      range.selectNodeContents(mark);
      return (
        range.getBoundingClientRect().right - box.getBoundingClientRect().right
      );
    });
    expect(overflow).toBeLessThanOrEqual(0);
  });
