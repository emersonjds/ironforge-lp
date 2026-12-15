import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

/**
 * Removes the framework runtime from a static page without client components.
 * Scripts marked with data-keep stay.
 * @param {string} html
 * @returns {string}
 */
export const stripNextRuntime = (html) =>
  html
    .replace(/<script\b(?![^>]*\bdata-keep\b)[^>]*>[\s\S]*?<\/script>/g, "")
    .replace(/<link\b[^>]*\bas="script"[^>]*\/?>/g, "")
    .replace(/<link\b[^>]*\brel="modulepreload"[^>]*\/?>/g, "");

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const outDirectory = join(process.cwd(), "out");
  const htmlFiles = readdirSync(outDirectory, { recursive: true }).filter(
    (file) => String(file).endsWith(".html"),
  );
  for (const file of htmlFiles) {
    const path = join(outDirectory, String(file));
    writeFileSync(path, stripNextRuntime(readFileSync(path, "utf8")));
  }
  console.log(
    `stripped the framework runtime from ${htmlFiles.length} html files`,
  );
}
