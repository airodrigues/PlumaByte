import { readFileSync, writeFileSync } from "node:fs";
import { Script } from "node:vm";
const local = file => new URL(file, import.meta.url);
const read = (file, encoding = "utf8") => readFileSync(local(file), encoding);

// Reuse the frozen v0.1.0 drawing routines, without the full-screen page controls.
const source = read("../aurora/index.html").split("<script>")[1].split("</script>")[0];
function part(start, end) {
  const a = source.indexOf(start), b = source.indexOf(end, a);
  if (a < 0 || b <= a) throw Error("Missing Aurora section " + start);
  return source.slice(a, b);
}
const feather = [
  part("const find =", "const main =").replace(", { alpha: false }", ""),
  'const main = find(".art"), motion = find("#motion");',
  part("const { sin", "const letters =").replace("let scene = 1,", "let"),
  read("../palettes/palettes.js").split("const pearl =")[0],
  part("function label(", "if (!document.fullscreenEnabled)").replace(/letters\.forEach.*;/, ""),
  part("function resize()", "function layout()").replace("prepareLight();", ""),
  "function layout() { return [w * .49, h * .52, min(w * .94, h * 1.04), -.76]; }",
  part("function setPointer", "  sw = { x:").replace("let sw;", "")
    .replaceAll("e.clientX", "e.offsetX").replaceAll("e.clientY", "e.offsetY"),
  part("  pulseX = pt.tx", "  if (!sw) return;"),
  part("};\ncanvas.onpointerleave", "let wheel =").replace("sw = null;", ""),
  part("window.addEventListener(\"resize\"", "  if (scene === 1) {")
    .replace("const c = aurora;", 'const c = document.body.dataset.theme === "Petrol" ? aurora : bright;')
    .replace("const dark = true;", "const dark = !c.light;")
    .replace("ease((A.y - 42) / 64)", "ease(A.y / 32)")
    .replace("if (A.x > w - 165 && A.y < 106) continue;", "")
    .replace("!frame && !document.hidden", "!frame && visible && !document.hidden"),
  "  g.clearRect(0, 0, w, h);",
  part("  floating(c);", "  copy.style.opacity"),
  "  if (!paused) wake();\n}",
  read("home.js"),
].join("\n").replace(/[ \t]+$/gm, "");
new Script(feather);
const logo = read("../../brand/pluma.svg").replaceAll("\r\n", "\n").replace('fill="#dce0eb" role="img" aria-label="PlumaByte"', 'fill="currentColor" aria-hidden="true"');
const values = {
  THEME: read("theme.js"),
  CSS: read("../design-system-v1/system.css").replace(/^@font-face.*$/m, "") + "\n" + read("home.css"), JS: feather, LOGO: logo, ICONS: read("icons.svg"),
  FONT: read("../../brand/fonts/space-grotesk-latin-wght-normal.woff2","base64"),
  LICENSE: read("../../brand/fonts/OFL-Space-Grotesk.txt"),
};
new Script(values.THEME);
const html = read("page.html").replace(/@([A-Z]+)@/g, (_, key) => values[key]);
if (process.argv.includes("--check")) {
  if (html !== read("index.html")) throw Error("Run node experiments/home/build.mjs");
} else writeFileSync(local("index.html"), html);
