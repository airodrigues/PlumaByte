// O comparador arquivado contém o mesmo motor e as fontes da Silver v0.1.0.
import { readFileSync, writeFileSync } from "node:fs";
import { Script } from "node:vm";
const local = path => new URL(path, import.meta.url);
const read = path => readFileSync(local(path), "utf8");
let html = read("../aurora/index.html");
function change(pattern, replacement) {
  const next = html.replace(pattern, () => replacement);
  if (next === html) throw new Error("Trecho ausente na base Aurora " + pattern);
  html = next;
}

change("PlumaByte · Aurora Silver", "PlumaByte · Aurora palettes");
change(/#swatches\{display:flex;[\s\S]*?#hint\{color:/, "#mobile{display:none}\n#hint{color:");
change("</style>", read("controls.css") + "</style>");
change(/<nav id="swatches"[\s\S]*?<\/nav>/, '<nav id="swatches" aria-label="Aurora palettes"></nav>');
change("let scene = 1,", "let scene = 0,");
change(/const buttons = Array.from\(nav[\s\S]*?nav.hidden = clean;/, read("palettes.js"));
change(/  if \(clean\) return;[\s\S]*?document.body.dataset.version = mode;/,
  "  scene = (n + palettes.length) % palettes.length;\n  applyPalette();");
change("/^[1-2]$/.test(e.key)", "/^[1-9]$/.test(e.key) && +e.key <= palettes.length");
change("const dark = true;", "const dark = !c.light;");
// Reservar espaço para os controles em janelas horizontais baixas.
change("0.974 * h", "min(0.974 * h, max(0.72 * h, 1.09 * h - 110))");
change("const c = aurora;", "const c = palettes[scene];");
change(/  if \(scene === 1\) \{\s+paintLight[\s\S]*?  floating\(c\);/,
  "  paintLight(time, dx, dy);\n  floating(c);");
change("  const image = field.data;", "  const image = field.data;\n  const { base, halo, lilac, cyan } = palettes[scene];");
change(/      image\[k\] = 5[\s\S]*?image\[k \+ 3\] = 255;/,
`      for (let channel = 0; channel < 3; channel++) {
        image[k + channel] = base[channel] + glow * halo[channel]
          + l * (lilac[channel] * violet + cyan[channel] * cool);
      }
      image[k + 3] = 255;`);
change('g.fillStyle = "#b2d9fa";', 'g.fillStyle = palettes[scene].speck ?? (palettes[scene].light ? "#526bb0" : "#b2d9fa");');
change('"#110b39"', '(c.shade ?? "#110b39")');
change('"#221540"', '(c.shade ?? "#221540")');
change("\nresize();", "\nselect(0);\nresize();");

new Script(html.match(/<script>([\s\S]*?)<\/script>/)[1]);
if (process.argv.includes("--check")) {
  if (read("index.html") !== html) throw new Error("Reconstrua o comparador de paletas.");
} else writeFileSync(local("index.html"), html);
