// Executar com Node.js a partir de qualquer diretório. Sem dependências externas.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const here = (path) => new URL(path, import.meta.url);
const read = (path, encoding = "utf8") => readFileSync(here(path), encoding);
const fonts = "../brand/fonts/";
const sources = {
  "@FONT@": read(fonts + "plus-jakarta-sans-latin-wght-normal.woff2", "base64"),
  "@SPACE@": read(fonts + "space-grotesk-latin-wght-normal.woff2", "base64"),
  "@OFLSPACE@": read(fonts + "OFL-Space-Grotesk.txt"),
  "@OFL@": read(fonts + "OFL-Plus-Jakarta-Sans.txt"),
  "@THEME@": read("theme.js"),
  "@ART@": read("drift.js") + "\n" + read("feather.js"),
};

let html = read("page.html");
for (const [key, value] of Object.entries(sources)) {
  if (html.split(key).length !== 2) throw new Error("Marcador inválido " + key);
  html = html.replace(key, () => value);
}

const output = "dist/index.html";
if (process.argv.includes("--check")) {
  if (html !== read(output)) throw new Error("Atualize o HTML com node website/build.mjs");
  console.log("HTML atualizado.");
} else {
  mkdirSync(here("dist/"), { recursive: true });
  writeFileSync(here(output), html);
  console.log("Gerado website/dist/index.html");
}
