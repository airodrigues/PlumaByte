let visible = true;
new ResizeObserver(resize).observe(main);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  if (visible) wake();
}).observe(canvas);
resize();

const chooseTheme = connectTheme(find("#theme"), find("#automatic"), wake);
const dialog = find("dialog");
window.addEventListener("keydown", e => {
  if (dialog.open || e.ctrlKey || e.altKey || e.metaKey || e.target.tagName === "SELECT") return;
  if (e.key === "1" || e.key === "2") chooseTheme(e.key === "2" ? "Petrol" : "Cream");
});

const apps = [
  {
    name: "TidyDrop", icon: "tidy", category: "Files",
    description: "Sort a messy Downloads folder into neat folders by file type.",
    platforms: ["Windows", "macOS", "Linux"],
    demo: sortFiles,
  },
  {
    name: "FocusTick", icon: "pulse", category: "Productivity",
    description: "Work in focused sessions with a timer that reminds you to take breaks.",
    platforms: ["Windows", "macOS"],
    demo: focusTimer,
  },
  {
    name: "HueKit", icon: "hue", category: "Design",
    description: "Pick a color and build a palette for your next project.",
    platforms: ["macOS", "Linux"],
    demo: pickColor,
  },
];
const filter = find("select");
const icon = app => `<svg aria-hidden="true" class="icon"><use href="#${app.icon}"/></svg>`;
function renderApps() {
  const grid = find(".grid");
  grid.replaceChildren();
  for (const app of apps) {
    if (filter.selectedIndex && !app.platforms.includes(filter.value)) continue;
    const card = document.createElement("article");
    card.className = "pb-card";
    card.innerHTML = `
      <div class="cardtop">${icon(app)}
        <div><h3>${app.name}</h3><small>${app.category}</small></div>
        <button class="pb-button ghost square" aria-label="Preview ${app.name}" aria-haspopup="dialog"><svg class="line"><use href="#arrow"/></svg></button>
      </div>
      <p>${app.description}</p>
      <div class="meta"><span>${app.platforms.join(" · ")}</span><b>Free</b></div>`;
    card.querySelector("button").onclick = () => openApp(app);
    grid.append(card);
  }
}
filter.onchange = renderApps;
renderApps();

let timer;
function openApp(app) {
  find("#status").textContent = "";
  find("#details").innerHTML = `${icon(app)}<h2 id="product">${app.name}</h2>
    <p>${app.description}</p><div class="demo"></div>`;
  app.demo(find(".demo"));
  find(".demo button")?.classList.add("pb-button", "primary");
  dialog.showModal();
}
find(".close").onclick = () => dialog.close();
dialog.onclose = () => clearInterval(timer);
find("#download").onclick = () => {
  find("#status").textContent = "Preview complete. No file was downloaded.";
};
function sortFiles(box) {
  const files = [["Images","coast.jpg"], ["Documents","notes.pdf"], ["Audio","interview.wav"]];
  box.innerHTML = "<ul></ul><button>Sort sample files</button>";
  const button = box.querySelector("button");
  let sorted = false;
  function draw() {
    box.querySelector("ul").innerHTML = files.map(([folder, file]) =>
      `<li>${sorted ? "<strong>" + folder + " / </strong>" : ""}${file}</li>`).join("");
    button.textContent = sorted ? "Undo sorting" : "Sort sample files";
  }
  button.onclick = () => { sorted = !sorted; draw(); };
  draw();
}
function focusTimer(box) {
  box.innerHTML = '<output>00:10</output><button>Start 10-second demo</button>';
  const button = box.querySelector("button"), output = box.querySelector("output");
  button.onclick = () => {
    let seconds = 10;
    output.textContent = "00:10";
    button.disabled = true;
    timer = setInterval(() => {
      seconds--;
      output.textContent = seconds ? "00:0" + seconds : "Break time!";
      if (!seconds) {
        clearInterval(timer);
        button.disabled = false;
      }
    }, 1000);
  };
}
function pickColor(box) {
  box.innerHTML = '<label>Choose a color <input type="color" value="#394446"></label><div class="shades"></div>';
  const input = box.querySelector("input");
  input.oninput = () => {
    box.querySelector(".shades").innerHTML = [0, .28, .55].map(amount => {
      const hex = "#" + mix(rgb(input.value), [255,255,255], amount)
        .map(n => Math.round(n).toString(16).padStart(2,"0")).join("");
      return `<span><i style="background:${hex}"></i>${hex}</span>`;
    }).join("");
  };
  input.oninput();
}
