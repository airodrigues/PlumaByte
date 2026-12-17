// Mesma geometria e iluminação animada. Os vetores RGB modulam a cor da luz.
const bright = {
  light: true,
  a: ["#392794", "#6333ec", "#135be3", "#00bfc9", "#00a5ce", "#006dbf"].map(rgb),
  b: ["#682278", "#eb2682", "#a020d3", "#6032e8", "#2552db", "#008cb9"].map(rgb),
  stem: rgb("#68e6ff"),
  dust: ["#009cbd", "#295cdf", "#7828de", "#d8147d"].map(rgb),
};
const pearl = {
  ...bright, name: "Pearl", text: "#182540", secondary: "#435370",
  base: [251, 251, 253], halo: [-22, -14, 1], lilac: [-6, -23, 2], cyan: [-48, -3, 6],
};
const inkBlack = "#181816";
const creamBackground = {
  base: rgb("#f6f3e9"), halo: [-5, -5, -6], lilac: [0, 0, 0], cyan: [0, 0, 0],
  speck: "#514f49",
};
const palettes = [
  {
    ...aurora, name: "Silver", text: "#dce0eb", secondary: "#c5cbd9",
    base: [5, 8, 22], halo: [9, 31, 46], lilac: [48, 5, 18], cyan: [6, 42, 18],
  },
  pearl,
  {
    ...bright, name: "Sky", text: "#102f56", secondary: "#284e71",
    base: [191, 225, 252], halo: [39, 18, 4], lilac: [-46, -41, 2], cyan: [-65, 12, 5],
  },
  {
    ...bright, name: "Mist", text: "#31214f", secondary: "#58436e",
    base: [232, 222, 251], halo: [16, 13, 4], lilac: [21, -36, -14], cyan: [-68, -8, 7],
  },
  {
    ...aurora, name: "Twilight", text: "#fffaff", secondary: "#eef2ff",
    base: [42, 58, 125], halo: [21, 44, 59], lilac: [77, 3, 49], cyan: [-36, 75, 60],
  },
  {
    name: "Ink", light: true, text: inkBlack, secondary: "#514f49",
    ...creamBackground,
    a: ["#181816", "#383732", "#181816", "#514f49", "#89857c", "#181816"].map(rgb),
    b: ["#181816", "#682116", "#b6220c", "#e31300", "#fa4021", "#e31300"].map(rgb),
    stem: rgb("#e9dfc9"),
    dust: ["#e31300", "#181816", "#77736b", "#d5250b"].map(rgb),
    shade: "#181816",
  },
  {
    ...pearl, ...creamBackground, name: "Cream", text: inkBlack, secondary: inkBlack,
  },
];
const buttons = palettes.map((palette, i) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = palette.name;
  button.title = "Aurora " + palette.name + " (" + (i + 1) + ")";
  button.setAttribute("aria-keyshortcuts", String(i + 1));
  button.style.setProperty("--sample", ink(palette.base));
  if (palette.shade) button.style.setProperty("--sample", "linear-gradient(135deg, #f6f3e9 50%, #e31300 50%)");
  button.onclick = () => select(i);
  nav.append(button);
  return button;
});
function applyPalette() {
  const p = palettes[scene];
  document.body.dataset.tone = p.light ? "light" : "dark";
  document.body.dataset.palette = p.name;
  document.body.style.color = p.text;
  document.body.style.backgroundColor = ink(p.base);
  document.body.style.setProperty("--secondary", p.secondary);
  find('meta[name="theme-color"]').content = ink(p.base);
  if (nav.contains(document.activeElement)) buttons[scene].focus({ preventScroll: true });
}
