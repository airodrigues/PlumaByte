const picker = find("#picker"), palette = find("#palette");
const hex = find("#hex"), custom = find("#custom"), brightness = find("#brightness");
const key = "plumabyte.coal.palette.v1";
const validHex = value => typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value);
const colors = {...originals};
let initialBackdrop = "Dark Gray", baseRGB, ratios;
try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (saved && Object.hasOwn(originals, saved.active)) {
    const samePreset = saved.grayPreset === originals["Dark Gray"];
    if (samePreset) initialBackdrop = saved.active;
    for (const name of Object.keys(colors)) {
      if (name === "Dark Gray" && !samePreset) continue;
      if (validHex(saved[name])) colors[name] = saved[name];
    }
  }
} catch { /* Offline files may have no storage. */ }
function savePalette(active) {
  try { localStorage.setItem(key, JSON.stringify({...colors, active, grayPreset: originals["Dark Gray"]})); } catch {}
}
const swatches = [
  "#101010", "#181818", "#202020", "#252525", "#303030", "#393939",
  "#141311", "#1f1d1a", "#292521", "#322824", "#372721", "#3e3025",
  "#050816", "#131a24", "#1d252e", "#182827", "#202a23", "#2c2431"
].map(color => {
  const b = document.createElement("button");
  b.title = color.toUpperCase();
  b.setAttribute("aria-label", b.title);
  b.style.setProperty("--tone", color);
  b.onclick = () => changeColor(color);
  find("#tones").append(b);
  return b;
});
function setPanel(open) {
  picker.hidden = !open;
  palette.setAttribute("aria-expanded", open);
  if (!open && picker.contains(document.activeElement)) palette.focus();
}
palette.onclick = () => setPanel(picker.hidden);
find("#closePicker").onclick = () => setPanel(false);
function paintBase(value, sliding = false) {
  baseRGB = value.slice(1).match(/../g).map(channel => parseInt(channel,16));
  const peak = Math.max(...baseRGB);
  if (!sliding) {
    ratios = baseRGB.map(channel => peak ? channel / peak : 1);
    brightness.value = peak;
  }
  find("#level").textContent = Math.round(100 * peak / 255) + "%";
  brightness.setAttribute("aria-valuetext", find("#level").textContent);
  custom.value = value;
  if (document.activeElement !== hex) hex.value = value.toUpperCase();
  hex.removeAttribute("aria-invalid");
  for (const b of swatches) b.setAttribute("aria-pressed", b.title === value.toUpperCase());
  const ink = baseRGB[0] * .21 + baseRGB[1] * .72 + baseRGB[2] * .07 > 95 ? "#181816" : "";
  document.body.style.color = ink;
  find("#copy p").style.color = ink;
  find("#hint").style.color = ink;
  document.body.style.background = value;
  find('meta[name="theme-color"]').content = value;
}
function syncPicker(name, light) {
  if (light) {
    setPanel(false);
    document.body.style.background = document.body.style.color = "";
    find("#copy p").style.color = find("#hint").style.color = "";
    find('meta[name="theme-color"]').content = "#f6f3e9";
  } else {
    paintBase(colors[name]);
    savePalette(name);
  }
  palette.hidden = light;
}
function changeColor(value, sliding = false) {
  const active = document.body.dataset.backdrop;
  colors[active] = value;
  paintBase(value, sliding);
  savePalette(active);
  wake();
}
custom.oninput = () => changeColor(custom.value);
brightness.oninput = () => {
  const peak = Number(brightness.value);
  changeColor("#" + ratios.map(r => Math.round(r * peak).toString(16).padStart(2,"0")).join(""), true);
};
hex.onfocus = () => hex.select();
hex.oninput = () => {
  const value = "#" + hex.value.replace(/^#/,"");
  if (validHex(value)) changeColor(value.toLowerCase());
  else hex.setAttribute("aria-invalid","true");
};
hex.onblur = () => {
  hex.value = custom.value.toUpperCase();
  hex.removeAttribute("aria-invalid");
};
hex.onkeydown = e => {
  e.stopPropagation();
  if (e.key === "Enter" || e.key === "Escape") hex.blur();
};
find("#restore").onclick = () => changeColor(originals[document.body.dataset.backdrop]);
