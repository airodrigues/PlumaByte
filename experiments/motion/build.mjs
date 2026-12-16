// From this directory, run node build.mjs to regenerate the standalone page.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
const local = (path) => fileURLToPath(new URL(path, import.meta.url));
const read = (path, encoding = "utf8") => readFileSync(local(path), encoding);
const html = read("page.html")
  .replace("@FONT@", () =>
    read("plus-jakarta-sans-latin-wght-normal.woff2", "base64"),
  )
  .replace("@ART@", () => read("feather.js"))
  .replace("@OFL@", () => read("OFL.txt"));
mkdirSync(local("dist"), { recursive: true });
writeFileSync(local("dist/index.html"), html);
