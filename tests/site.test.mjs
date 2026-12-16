import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Script } from "node:vm";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const url = (path) => new URL("../" + path, import.meta.url);
const read = (path) => readFileSync(url(path), "utf8");
const site = read("website/dist/index.html");

test("HTML versionado corresponde ao código e aos arquivos da marca", () => {
  execFileSync(process.execPath, [fileURLToPath(url("website/build.mjs")), "--check"]);
});

test("Entrada principal abre Silver sem o seletor de versões", () => {
  assert.match(site, /<body data-clean data-version="silver">/);
  assert.match(site, />PlumaByte<\/h1>/);
  assert.ok(site.includes("Light software. Big impact."));
  assert.ok(site.includes("prefers-reduced-motion"));
  assert.ok(site.includes("nav.hidden = clean"));
});

test("HTML autônomo tem código válido, fontes incorporadas e licenças", () => {
  assert.doesNotMatch(site, /@[A-Z]+@|(?:src|href)=["']https?:|url\(["']?https?:/i);
  assert.equal(site.match(/data:font\/woff2;base64,/g)?.length, 2);
  for (const family of ["Space-Grotesk", "Plus-Jakarta-Sans"]) {
    assert.ok(site.includes(read("brand/fonts/OFL-" + family + ".txt")));
  }
  const js = site.match(/<script>([\s\S]*?)<\/script>/);
  assert.ok(js);
  new Script(js[1]);
});

test("As três galerias históricas estão disponíveis localmente", () => {
  assert.match(read("experiments/aurora/index.html"), /<body data-version="silver">/);
  const motion = read("experiments/motion/dist/index.html");
  for (const name of ["Cobalt", "Aurora", "Scarlet", "Mosaic", "Gold"]) {
    assert.ok(motion.includes(name));
  }
  const paths = new Set([...read("experiments/mockups/index.html").matchAll(/src="([^"]+\.png)"/g)].map(m => m[1]));
  assert.equal(paths.size, 5);
  for (const path of paths) assert.ok(readFileSync(url("experiments/mockups/" + path)).length);
});
