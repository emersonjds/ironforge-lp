import { readFileSync } from "node:fs";
import { chromium } from "@playwright/test";
import sharp from "sharp";

const asBase64 = (path) => readFileSync(path).toString("base64");

const html = `<!doctype html>
<html lang="pt-BR"><head><style>
@font-face { font-family: Anton; src: url(data:font/woff2;base64,${asBase64("assets/fonts/anton-latin.woff2")}) format("woff2"); }
@font-face { font-family: Inter; src: url(data:font/woff2;base64,${asBase64("assets/fonts/inter-latin.woff2")}) format("woff2"); }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; overflow: hidden; background: #01160e; color: #fff; font-family: Inter; position: relative; }
.copy { position: absolute; left: 72px; top: 72px; width: 560px; }
.eyebrow { color: #C6F432; font-weight: 700; font-size: 22px; letter-spacing: 0.12em; text-transform: uppercase; }
h1 { font-family: Anton; font-weight: 400; font-size: 92px; line-height: 1; text-transform: uppercase; margin-top: 24px; }
h1 span { color: transparent; -webkit-text-stroke: 2px #C6F432; }
.brand { position: absolute; left: 72px; bottom: 64px; font-family: Anton; font-size: 40px; letter-spacing: 0.02em; }
.brand b { color: #C6F432; font-weight: 400; }
img { position: absolute; left: 680px; top: 110px; width: 760px; border-radius: 16px; border: 2px solid #C6F432; }
</style></head><body>
<div class="copy"><p class="eyebrow">Para personal trainers</p><h1>Menos planilha. Mais aluno <span>treinando.</span></h1></div>
<p class="brand">IRON<b>FORGE</b></p>
<img src="data:image/webp;base64,${asBase64("public/screens/panel-dashboard-1440.webp")}" alt="">
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
const screenshot = await page.screenshot({ type: "png" });
await browser.close();

await sharp(screenshot)
  .png({ palette: true, quality: 90, compressionLevel: 9 })
  .toFile("public/og.png");
console.log("wrote public/og.png");
