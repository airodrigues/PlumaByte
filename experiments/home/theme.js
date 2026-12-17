// Apply the preference before the first visible element is parsed.
const themeKey = "plumabyte.home.theme";
const deviceTheme = matchMedia("(prefers-color-scheme: dark)");
let manualTheme = null;
try {
  const saved = localStorage.getItem(themeKey);
  if (saved === "Silver") manualTheme = "Petrol";
  else if (saved === "Cream" || saved === "Petrol") manualTheme = saved;
} catch {
  // Storage may be unavailable for local files or restricted browsers.
}
function applyTheme() {
  document.body.dataset.theme = manualTheme ?? (deviceTheme.matches ? "Petrol" : "Cream");
}
applyTheme();

function connectTheme(button, reset, redraw) {
  function refresh() {
    applyTheme();
    const dark = document.body.dataset.theme === "Petrol";
    button.title = dark ? "Switch to light mode" : "Switch to dark mode";
    button.setAttribute("aria-label", button.title);
    reset.hidden = !manualTheme;
    redraw();
  }
  function choose(theme) {
    manualTheme = theme;
    try {
      if (theme) localStorage.setItem(themeKey, theme);
      else localStorage.removeItem(themeKey);
    } catch {
      // Keep manual selection for the current page even without storage.
    }
    refresh();
  }
  button.onclick = () => choose(document.body.dataset.theme === "Petrol" ? "Cream" : "Petrol");
  reset.onclick = () => choose(null);
  deviceTheme.addEventListener("change", () => {
    if (!manualTheme) refresh();
  });
  refresh();
  return choose;
}
