import { mkdir, readdir } from "node:fs/promises";
import sharp from "sharp";

const INPUT_DIR = ".screens-raw";
const OUTPUT_DIR = "public/screens";
const DISPLAY_WIDTH = { panel: 720, app: 260 };

await mkdir(OUTPUT_DIR, { recursive: true });
const files = (await readdir(INPUT_DIR)).filter((file) =>
  file.endsWith(".png"),
);

for (const file of files) {
  const name = file.replace(/\.png$/, "");
  const baseWidth = DISPLAY_WIDTH[name.split("-")[0]];
  for (const width of [baseWidth, baseWidth * 2]) {
    const resized = sharp(`${INPUT_DIR}/${file}`).resize({ width });
    await resized
      .clone()
      .avif({ quality: 55 })
      .toFile(`${OUTPUT_DIR}/${name}-${width}.avif`);
    await resized
      .clone()
      .webp({ quality: 75 })
      .toFile(`${OUTPUT_DIR}/${name}-${width}.webp`);
  }
  console.log(`optimized ${name}`);
}
