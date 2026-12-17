// Comparação local sobre a cópia do HTML oficial com Aurora. A pluma e a composição vêm da mesma base.
import { readFileSync, writeFileSync } from "node:fs";
import { Script } from "node:vm";
const path = name => new URL(name, import.meta.url);
const read = name => readFileSync(path(name), "utf8");
const darkGray = "#394446";
const coalAurora = "#141311";
let html = read("cream-silver.html");
function edit(start, end, replacement) {
  const a = html.indexOf(start), b = html.indexOf(end, a + start.length);
  if (a < 0 || b < 0) throw Error("Rever base oficial em " + start);
  html = html.slice(0, a) + replacement + html.slice(b);
}
edit("<title>", "</title>", "<title>PlumaByte · Dark backgrounds");
edit('<meta name="theme-color"', ">", `<meta name="theme-color" content="${darkGray}"`);
edit("// Apply the preference", "</script>", `
document.body.dataset.theme = "Silver";
document.body.dataset.backdrop = "Dark Gray";
`);
edit('<div id="controls">','<button class="ctrl" id="theme"', `<div id="controls">
<button class="ctrl" id="auroraToggle" aria-label="Aurora" aria-pressed="true" aria-keyshortcuts="A" title="Turn off Aurora (A)">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true">
<path d="M2 10C10 10 12 4 22 4M2 15C10 15 12 9 22 9M2 20C10 20 12 14 22 14"/>
<path class="slash" d="M4 3L20 21"/></svg><span>Aurora</span></button>
<button class="ctrl" id="palette" aria-label="Background palette" title="Background palette" aria-expanded="true" aria-controls="picker">
<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 2a10 10 0 0 0 0 20c3 0 3-2 2-4s0-3 2-3h2c6 0 5-13-6-13Z"/><path stroke-linecap="round" stroke-width="2.8" d="M6 12h0M9 7.5h0M14 6.5h0M18 10h0"/></svg></button>`);
edit('</footer>', '</main>', '</footer>' + read('picker.html'));
edit('<button id="automatic"', "</footer>", `
<div id="compare" role="group" aria-label="Compare dark backgrounds">
  <button aria-pressed="true" aria-keyshortcuts="1">Dark Gray</button>
  <button aria-pressed="false" aria-keyshortcuts="2">Silver</button>
  <button aria-pressed="false" aria-keyshortcuts="3">Coal Aurora</button>
</div>`);
edit("#automatic{font:", "[data-theme=Cream]{", read('picker.css') + `
#auroraToggle{grid-auto-flow:column;gap:8px;border-radius:24px;width:auto;padding:0 15px;font:500 14px Space,system-ui}
#auroraToggle[aria-pressed=true]{background:#dee2e3;color:#202829}
#auroraToggle[aria-pressed=true] .slash{display:none}
@media(max-width:440px){
 #auroraToggle span{display:none}
 #auroraToggle{width:40px;padding:0}
 #controls{gap:clamp(4px,calc(10vw - 27px),10px)}
}
[data-theme=Silver][data-backdrop="Dark Gray"]{background:${darkGray};color:#dee2e3}
[data-theme=Silver][data-backdrop="Dark Gray"] :is(#copy p,#hint){color:inherit}
[data-theme=Silver][data-backdrop="Coal Aurora"]{background:${coalAurora}}
#compare{display:flex;border:1px solid color-mix(in srgb,currentColor 25%,transparent);padding:3px;border-radius:30px}
#compare button{font:500 14px Space,system-ui;height:34px;min-width:74px;border-radius:24px}
#compare button:not(:nth-child(2)){padding-inline:clamp(8px,3vw,15px)}
@media(max-width:365px){#compare button{min-width:62px;font-size:13px}}
@media(max-width:490px){footer #hint{display:none}footer{justify-content:center}}
#compare button[aria-pressed=true]{background:#dce0eb;color:#181816}
#compare button[aria-pressed=false]:hover{background:color-mix(in srgb,currentColor 12%,transparent)}
@media(max-height:400px){#compare button{height:28px}}
`);
// Compartilhar as curvas da Silver entre a aurora neutra e a quente.
edit('  const light = document.body.dataset.theme === "Cream";', '\n', `  const light = document.body.dataset.theme === "Cream";
  if (!light && !auroraEnabled) {
    g.fillStyle = colors[document.body.dataset.backdrop];
    g.fillRect(0, 0, w, h);
    return;
  }
  const warm = !light && document.body.dataset.backdrop === "Coal Aurora";
  const gray = !light && document.body.dataset.backdrop === "Dark Gray";`);
edit("      } else {\n        image[k] = 5 + glow", "        image[k + 1] = 8 + glow", `      } else if (gray) {
        const silver = glow * 23 + l * (34 + cool * 12);
        image[k] = baseRGB[0] + silver;
        image[k + 1] = baseRGB[1] + silver;
        image[k + 2] = baseRGB[2] + silver;
      } else if (warm) {
        image[k]     = baseRGB[0] + glow * 31 + l * (58 + cool * 6);
        image[k + 1] = baseRGB[1] + glow * 21 + l * (19 + cool * 24);
        image[k + 2] = baseRGB[2] + glow * 13 + l * (6 + cool * 8);
      } else {
        image[k] = baseRGB[0] + glow * 9 + l * (6 + violet * 42);
`);
edit("        image[k + 1] = 8 + glow", "      }\n      image[k + 3]", `        image[k + 1] = baseRGB[1] + glow * 31 + l * (5 + cool * 37);
        image[k + 2] = baseRGB[2] + glow * 46 + l * (42 + violet * 18);
`);
edit('  g.fillStyle = light ? "#514f49"', ';', '  g.fillStyle = light ? "#514f49" : gray ? "#dedede" : warm ? "#ffd28b" : "#b2d9fa"');
edit('connectTheme(find("#theme")', '\nresize();', `
const options = [...document.querySelectorAll("#compare button")];
const originals = { Silver: "#050816", "Dark Gray": "${darkGray}", "Coal Aurora": "${coalAurora}" };
${read('picker.js')}
const auroraButton = find("#auroraToggle");
let auroraEnabled = true;
auroraButton.onclick = () => {
  auroraEnabled = !auroraEnabled;
  auroraButton.setAttribute("aria-pressed", auroraEnabled);
  auroraButton.title = auroraEnabled ? "Turn off Aurora (A)" : "Turn on Aurora (A)";
  wake();
};
function preview(backdrop, light = false) {
  document.body.dataset.backdrop = backdrop;
  document.body.dataset.theme = light ? "Cream" : "Silver";
  syncPicker(backdrop, light);
  auroraButton.hidden = light;
  const theme = find("#theme");
  theme.title = light ? "Switch to dark mode" : "Switch to light mode";
  theme.setAttribute("aria-label", theme.title);
  options.forEach(b => b.setAttribute("aria-pressed", !light && b.textContent === backdrop));
  wake();
}
find("#theme").onclick = () => preview(document.body.dataset.backdrop, document.body.dataset.theme !== "Cream");
options.forEach(b => b.onclick = () => preview(b.textContent));
window.addEventListener("keydown", e => {
  if (e.key === "Escape") setPanel(false);
  if (!auroraButton.hidden && e.target.tagName !== "INPUT" && !e.ctrlKey && !e.altKey && !e.metaKey && !e.repeat && e.key.toLowerCase() === "a") auroraButton.click();
  if (e.target.tagName !== "INPUT" && !e.ctrlKey && !e.altKey && !e.metaKey && /^[123]$/.test(e.key)) options[Number(e.key)-1].click();
});
preview(initialBackdrop);`);
for (const [, js] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) new Script(js);
if (process.argv.includes("--check")) {
  if (html !== read("index.html")) throw Error("Regenere a prévia Coal");
} else writeFileSync(path("index.html"), html);
