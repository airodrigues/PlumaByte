"use strict";
const find = (s) => document.querySelector(s),
  canvas = find("canvas"),
  ctx = canvas.getContext("2d", { alpha: false });
const layer = document.createElement("canvas"),
  over = layer.getContext("2d");
let g = ctx;
const main = find("main"),
  copy = find("#copy"),
  title = find("h1"),
  nav = find("#swatches"),
  motion = find("#motion");
const { sin, cos, pow, PI, abs, max, min, sqrt, exp, floor } = Math,
  TAU = PI * 2;
const clamp = (x) => max(0, min(1, x)),
  lerp = (a, b, t) => a + (b - a) * t,
  ease = (x) => ((x = clamp(x)), x * x * (3 - 2 * x));
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => a.map((x, k) => lerp(x, b[k], t));
const ink = (c, s = 1) =>
  "rgb(" +
  min(255, max(0, (c[0] * s) | 0)) +
  "," +
  min(255, max(0, (c[1] * s) | 0)) +
  "," +
  min(255, max(0, (c[2] * s) | 0)) +
  ")";
const palettes = [
  {
    name: "Cobalt",
    bg: ["#354dff", "#1117ed", "#090bc7"],
    text: "#fffdeb",
    chip: ["#fff9df", "#222ce9"],
    angle: -0.755,
    a: ["#bacfff", "#fdfcf6", "#ffffff", "#fffae5", "#ffb32d", "#ff6426"],
    b: ["#8195ef", "#dfebff", "#fffcf2", "#faf5ed", "#ffa321", "#ff4d19"],
    stem: "#fffdf0",
    dust: ["#ff6422", "#ffcf42", "#fffbe2", "#81e8ff"],
  },
  {
    name: "Aurora",
    bg: ["#133252", "#080f29", "#030619"],
    text: "#e8faff",
    chip: ["#12ffc7", "#5310d8"],
    angle: -0.865,
    a: ["#4434b7", "#8c33ff", "#006aff", "#29ffea", "#4cfaff", "#b6ffea"],
    b: ["#7c237d", "#ff429a", "#b42bf0", "#623cff", "#3673f5", "#27fada"],
    stem: "#8ffbff",
    dust: ["#28fbff", "#326eff", "#9839ff", "#f6269e"],
  },
  {
    name: "Scarlet",
    bg: ["#ffffff", "#fffdf9", "#eee8e5"],
    text: "#171622",
    chip: ["#fb3a32", "#ffd7a1"],
    angle: -0.26,
    a: ["#edc79d", "#ee5841", "#ff3518", "#e51136", "#9a1256", "#1628da"],
    b: ["#d7a486", "#ff4e20", "#ff120a", "#fa282e", "#6a1c8f", "#1415ae"],
    stem: "#ffb483",
    dust: ["#e02140", "#243bff", "#fa3d08", "#ff9c37"],
  },
  {
    name: "Mosaic",
    bg: ["#ffd8b4", "#ffc6ae", "#ff9d95"],
    text: "#441430",
    chip: ["#ffc408", "#de1168"],
    angle: -0.81,
    a: ["#fe1f39", "#fc3a36", "#ff6936", "#ffbd14", "#fff23e", "#fff6cc"],
    b: ["#560861", "#870464", "#c80564", "#fb0958", "#ff5a0a", "#ffda45"],
    stem: "#ffeed2",
    dust: ["#c70057", "#ff4a25", "#ffbb22", "#711155"],
  },
  {
    name: "Gold",
    bg: ["#372316", "#120f0d", "#070606"],
    text: "#fff3dc",
    chip: ["#ffe0a1", "#8e4904"],
    angle: -0.98,
    a: ["#c27537", "#7c3e20", "#ffb753", "#fff0ac", "#fcb648", "#fff4c4"],
    b: ["#6e331d", "#a25719", "#825426", "#cb7b32", "#f79d23", "#fabc53"],
    stem: "#ffe6af",
    dust: ["#e3a247", "#ffde92", "#fff8da", "#a25a1c"],
  },
];
for (const p of palettes) {
  for (const k of ["bg", "a", "b", "dust"]) p[k] = p[k].map(rgb);
  p.stem = rgb(p.stem);
}
let seed = 32741;
function rnd() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
function sample(p, u) {
  const f = clamp(u) * (p.length - 1),
    i = min(p.length - 2, floor(f));
  return mix(p[i], p[i + 1], f - i);
}
let scene = 0,
  view = 0,
  old = 0,
  change = 1,
  clock = 0,
  previous = 0,
  frame = 0,
  w,
  h,
  small,
  px,
  L,
  X,
  Y,
  rot,
  roll,
  depth,
  ca,
  sa,
  breath;
const media = matchMedia("(prefers-reduced-motion: reduce)");
let paused = media.matches,
  burst = paused ? 9 : 0.85,
  pulseX = 0.7,
  pulseY = 0.36;
const pt = {
  x: 0.5,
  y: 0.5,
  tx: 0.5,
  ty: 0.5,
  down: false,
  active: false,
  dx: 0,
  dy: 0,
  energy: 0,
};
const letters = Array.from(title.textContent, (c) => {
  let el = document.createElement("span");
  el.textContent = c;
  el.setAttribute("aria-hidden", "true");
  return el;
});
title.replaceChildren(...letters);
const buttons = palettes.map((p, i) => {
  const b = document.createElement("button");
  b.title = p.name;
  b.setAttribute("aria-label", p.name);
  b.setAttribute("aria-pressed", String(i === 0));
  b.style.setProperty(
    "--fill",
    "linear-gradient(140deg," + p.chip[0] + " 8%," + p.chip[1] + " 85%)",
  );
  b.onclick = () => select(i);
  nav.appendChild(b);
  return b;
});
function label(el, s) {
  el.title = s;
  el.setAttribute("aria-label", s);
}
function playState() {
  label(motion, paused ? "Play motion" : "Pause motion");
  find("#playicon").setAttribute(
    "d",
    paused ? "M5 2l12 8-12 8z" : "M5 3h3v14H5zm7 0h3v14h-3z",
  );
}
function toggle() {
  paused = !paused;
  playState();
  if (paused) {
    trail.length = 0;
    pt.down = false;
    pt.active = false;
    pt.energy = 0;
    burst = 5;
    change = 1;
    letters.forEach((e) => (e.style.transform = ""));
  }
  wake();
}
motion.onclick = toggle;
playState();
media.addEventListener("change", () => {
  if (media.matches && !paused) toggle();
});
if (!document.fullscreenEnabled) find("#full").hidden = true;
find("#full").onclick = async () => {
  try {
    document.fullscreenElement
      ? await document.exitFullscreen()
      : await document.documentElement.requestFullscreen();
  } catch {}
};
document.addEventListener("fullscreenchange", () => {
  const on = !!document.fullscreenElement;
  label(find("#full"), on ? "Exit fullscreen" : "Fullscreen");
  find("#expand").setAttribute(
    "d",
    on
      ? "M8 3v5H3m14 0h-5V3m0 14v-5h5M3 12h5v5"
      : "M3 8V3h5m4 0h5v5m0 4v5h-5m-4 0H3v-5",
  );
});
function place() {
  view = scene;
  document.body.dataset.scene = view;
  document.body.style.color = palettes[view].text;
  find("meta[name=theme-color]").content = ink(palettes[view].bg[1]);
}
function select(n) {
  n = (n + 5) % 5;
  if (n === scene) return;
  old = scene;
  scene = n;
  change = paused ? 1 : 0;
  burst = 5;
  buttons.forEach((b, i) =>
    b.setAttribute("aria-pressed", String(i === scene)),
  );
  trail.length = 0;
  if (paused) place();
  wake();
}
function resize() {
  w = main.clientWidth;
  h = main.clientHeight;
  small = w <= h;
  px = min(devicePixelRatio || 1, 2, 2300 / max(w, h));
  canvas.width = layer.width = w * px;
  canvas.height = layer.height = h * px;
  for (let b of [ctx, over]) b.setTransform(px, 0, 0, px, 0, 0);
  wake();
}
function layout(i) {
  const p = palettes[i];
  if (small)
    return [
      w * 0.5,
      h * (i === 2 ? 0.369 : 0.393),
      min(w * (i === 2 ? 0.87 : 1.035), h * 0.642),
      i === 2 ? -0.435 : -0.81,
    ];
  if (i === 2) return [w * 0.5, h * 0.331, min(w * 0.68, h * 1.025), p.angle];
  return [
    w * (i === 3 ? 0.265 : 0.718),
    h * 0.5,
    min(0.565 * w, h * (i === 4 ? 0.922 : 0.974)),
    p.angle,
  ];
}
function setPointer(e) {
  pt.tx = e.clientX / w;
  pt.ty = e.clientY / h;
  pt.active = true;
}
let sw;
const trail = [];
let lastMove = -1;
function brush(e) {
  const oldX = pt.tx,
    oldY = pt.ty;
  setPointer(e);
  const vx = (pt.tx - oldX) * w,
    vy = (pt.ty - oldY) * h;
  if (!L || !lastMove || clock - lastMove > 0.4 || paused) {
    lastMove = clock;
    return;
  }
  lastMove = clock;
  const speed = min(1, Math.hypot(vx, vy) / 20);
  if (speed < 0.04) return;
  const x = (e.clientX - X) / L,
    y = (e.clientY - Y) / L;
  const t = x * ca + y * sa + 0.5,
    q = y * ca - x * sa - 0.107 * sin(PI * t) + 0.052;
  if (t < 0.09 || t > 1.1 || abs(q) > 0.08 + 0.18 * sin(PI * t)) return;
  for (let i = 0; i < 2 + speed * 7; i++) {
    const a = rnd() * TAU,
      mag = 0.13 + rnd() * 0.18;
    if (trail.length >= 145) trail.shift();
    trail.push({
      x: e.clientX / w,
      y: e.clientY / h,
      vx: (vx / L) * 5 + mag * cos(a),
      vy: (vy / L) * 5 + mag * sin(a),
      a,
      life: 0.4 + rnd() * 0.56,
      born: clock,
      size: 0.002 + rnd() * 0.009,
      k: floor(rnd() * 4),
    });
  }
}
canvas.onpointermove = (e) => {
  if (!paused && e.isPrimary) brush(e);
};
canvas.onpointerdown = (e) => {
  if (!e.isPrimary || e.button !== 0) return;
  if (paused) return;
  canvas.setPointerCapture(e.pointerId);
  setPointer(e);
  pt.down = true;
  sw = { x: e.clientX, y: e.clientY, t: performance.now() };
  pulseX = pt.tx;
  pulseY = pt.ty;
  burst = 0;
};
canvas.onpointerup = (e) => {
  if (!e.isPrimary) return;
  pt.down = false;
  if (e.pointerType !== "mouse") pt.active = false;
  if (!sw) return;
  const dx = e.clientX - sw.x,
    dy = e.clientY - sw.y;
  if (
    e.pointerType !== "mouse" &&
    abs(dx) > w * 0.24 &&
    abs(dx) > abs(dy) * 1.6 &&
    performance.now() - sw.t < 530
  )
    select(scene - (dx > 0 ? 1 : -1));
  sw = null;
};
canvas.onpointerleave = () => {
  if (!pt.down) pt.active = false;
};
canvas.onpointercancel = () => {
  sw = null;
  pt.down = pt.active = false;
};
let wheel = 0,
  lastWheel = -1000;
window.addEventListener(
  "wheel",
  (e) => {
    if (e.ctrlKey || performance.now() - lastWheel < 850) return;
    wheel += e.deltaY * (e.deltaMode === 1 ? 16 : 1);
    if (abs(wheel) >= 46) {
      select(scene + (wheel > 0 ? 1 : -1));
      wheel = 0;
      lastWheel = performance.now();
    }
  },
  { passive: true },
);
window.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === "ArrowRight" || e.key === "ArrowDown") select(scene + 1);
  if (e.key === "ArrowLeft" || e.key === "ArrowUp") select(scene - 1);
  if (/^[1-5]$/.test(e.key)) select(+e.key - 1);
  if (e.code === "Space" && e.target.tagName !== "BUTTON") {
    e.preventDefault();
    toggle();
  }
});
window.addEventListener("resize", resize);
document.addEventListener("visibilitychange", () => {
  previous = 0;
  wake();
});

// Barbs are rooted at the shaft, get narrower at the tip and bend in the wind.
const strands = [],
  sparks = [],
  motes = [];
function notch(t, c, d) {
  return max(0, 1 - abs(t - c) / d);
}
function makeBarb(u, s, loose) {
  const base = clamp((u - 0.116) / 0.884);
  const fuzz = loose ? 1 : 0;
  const down = 1 - ease((base - 0.04) / 0.18);
  let end =
    u +
    0.209 * pow(max(0, sin(PI * pow(base, 0.78))), 1.05) * (s < 0 ? 0.88 : 1);
  const split =
    s < 0
      ? 0.52 * notch(base, 0.322, 0.012) +
        0.3 * notch(base, 0.566, 0.005) +
        0.19 * notch(base, 0.742, 0.013) +
        0.25 * notch(base, 0.22, 0.004)
      : 0.51 * notch(base, 0.482, 0.011) +
        0.4 * notch(base, 0.186, 0.01) +
        0.27 * notch(base, 0.192, 0.004) +
        0.3 * notch(base, 0.678, 0.008) +
        0.1 * notch(base, 0.345, 0.008);
  let cut =
    1 -
    split -
    0.045 * pow(abs(sin(71 * u + 2 * s)), 24) -
    0.035 * pow(abs(sin(153 * u + 4 * s)), 16);
  const amplitude =
    pow(max(0, sin(PI * pow(base, 0.83))), 0.75) * (1 - 0.31 * base);
  // The two vanes have different spans, like the flight feather of a macaw.
  let wide = (s < 0 ? 0.191 : 0.159) * amplitude;
  let plume = sin(PI * clamp(base / 0.22)) * down;
  if (loose) {
    wide *= 0.55 + rnd() * 0.58;
    end += (-0.09 + rnd() * 0.1) * plume;
    wide += plume * (0.036 + rnd() * 0.053);
    cut *= 0.94 + rnd() * 0.14;
  } else {
    wide *= 0.97 + rnd() * 0.04;
  }
  const wav = (rnd() - 0.5) * plume * (loose ? 0.086 : 0.019);
  end = u + (end - u) * (0.68 + 0.32 * cut) + (rnd() - 0.5) * 0.01 * amplitude;
  wide = wide * cut * s;
  const f = {
    u,
    s,
    end,
    wide,
    wav,
    down,
    loose,
    seed: rnd(),
    phase: TAU * rnd(),
    tone: 0.68 + rnd() * 0.45,
    alpha: loose ? 0.2 + rnd() * 0.59 : 1,
  };
  f.first = wide * 0.65 + wav;
  f.last = wide * 0.95 - 0.33 * wav;
  return f;
}
for (const s of [-1, 1]) {
  for (let i = 0; i < 660; i++)
    strands.push(makeBarb(0.116 + (0.883 * i) / 660, s, false));
  for (let i = 0; i < 315; i++)
    strands.push(makeBarb(0.116 + 0.238 * rnd(), s, true));
}
for (let i = 0; i < 2350; i++) {
  const f = strands[floor(rnd() * strands.length)];
  sparks.push({
    f,
    r: rnd(),
    ang: TAU * rnd(),
    speed: 0.12 + rnd() * 0.38,
    spin: rnd() * 7 - 3.5,
    size: 0.002 + pow(rnd(), 3) * 0.012,
    delay: rnd() * 0.18,
    tint: rnd(),
  });
}
for (let i = 0; i < 157; i++)
  motes.push({
    side: rnd() < 0.5 ? -1 : 1,
    t: rnd(),
    speed: 0.055 + 0.18 * rnd(),
    size: 0.0015 + 0.021 * pow(rnd(), 3),
    p: rnd() * TAU,
    n: rnd(),
    j: rnd(),
  });
const vec = () => ({ x: 0, y: 0, z: 0 });
let mx, my, force, time, dragx, dragy, phase, flight, flare;
const A = vec(),
  B = vec(),
  C = vec(),
  D = vec(),
  E = vec(),
  F = vec();
function point(out, t, v, z) {
  const curve =
    0.107 * sin(PI * t) +
    0.023 * sin(TAU * t + 0.3) +
    (0.016 + 0.009 * t) * sin(6 * t - 1.4 * time);
  const twist =
    roll +
    0.6 * sin(t * 4.85 + time * 0.65 - 0.55) +
    0.09 * cos(8 * t - 2 * time);
  const xo = t - 0.5 - 0.36 * v * cos(PI * t),
    yo = curve + v * cos(twist) - 0.052 + z * sin(twist);
  const zo = v * sin(twist) + z + 0.095 * sin(PI * t + 0.66 * time);
  const scale = 1 + zo * 0.34;
  let x = X + (ca * xo - sa * yo) * scale * L,
    y = Y + (sa * xo + ca * yo) * scale * L;
  if (force > 0.002) {
    const dx = (x - mx) / L,
      dy = (y - my) / L;
    const r = (dx * dx + dy * dy) * 44,
      influence = force / (1 + r * r);
    const shift = influence * (0.22 + abs(v) * 3.5);
    x += L * (dx * shift + dragx * influence);
    y += L * (dy * shift + dragy * influence);
  }
  out.x = x;
  out.y = y;
  out.z = zo;
}
function pose(f) {
  const twitch = sin(f.phase + time * 2.4 + f.u * 30),
    wave = sin(f.u * 33 - time * 3.9);
  const wind =
    f.wide * (0.05 * wave + 0.029 * sin(65 * f.u + time * 2)) +
    0.009 * f.down * twitch * (f.loose ? 1 : 0.18);
  const open = (f.s * 0.048 * phase + flare * 0.028 * f.s) * (f.seed + 0.35);
  const dx = f.end - f.u;
  const tip = f.end + wind + open * 1.2;
  const v = f.wide + wind + open;
  const za = wind + f.seed * 0.006;
  point(A, f.u, 0, 0);
  point(B, f.u + dx * 0.205, f.first + wind * 0.32 + open * 0.18, za * 0.45);
  point(C, f.u + dx * 0.677, f.last + wind + open * 0.72, za + 0.014 * f.s);
  point(D, tip, v, za * 2);
  if (force > 0.01) {
    const du = (D.x - mx) / L,
      dv = (D.y - my) / L;
    const near = force * exp(-32 * (du * du + dv * dv));
    const shift =
      near *
      L *
      (0.013 * twitch + 0.036 * sin(f.u * 45 - time * 3.4) + 0.02 * f.s);
    D.x += shift * ca;
    D.y += shift * sa;
    C.x += shift * ca * 0.74;
    C.y += shift * sa * 0.74;
  }
}
function path() {
  g.beginPath();
  g.moveTo(A.x, A.y);
  g.bezierCurveTo(B.x, B.y, C.x, C.y, D.x, D.y);
}
function grad(c, side) {
  point(E, 0.145, 0, 0);
  point(F, 1, 0, 0);
  const u = F.x - E.x,
    v = F.y - E.y;
  const grad = g.createLinearGradient(E.x, E.y, F.x + v * 0.11, F.y - u * 0.11);
  const base = c[side];
  const marks =
    side === "a"
      ? [0, 0.18, 0.42, 0.73, 0.89, 1]
      : [0, 0.14, 0.41, 0.74, 0.91, 1];
  base.forEach((e, i) => grad.addColorStop(marks[i], ink(e)));
  return grad;
}
function body(c) {
  const top = grad(c, "a"),
    bot = grad(c, "b");
  g.lineCap = "round";
  for (let i = 0; i < strands.length; i++) {
    const f = strands[i];
    if (f.loose && L < 550 && i % 2) continue;
    pose(f);
    path();
    g.globalAlpha = f.alpha;
    g.lineWidth = f.loose ? max(0.36, 0.00092 * L) : max(0.95, 0.0031 * L);
    g.strokeStyle = f.s < 0 ? top : bot;
    g.stroke();
    const split = sin(f.u * 12 - time * 0.86 + f.s * 0.9 + roll * 2.8);
    const gleam = pow(max(0, split), 4);
    let tint =
      f.tone -
      0.936 +
      0.048 * sin(f.u * 94 + f.s) +
      0.045 * sin(f.u * 39) +
      gleam * 0.16;
    if (view === 4 || view === 1) tint = 1.45 * tint - 0.12 + 0.2 * gleam;
    g.globalAlpha = abs(tint) * f.alpha * 0.92;
    g.strokeStyle = tint < 0 ? "#110b39" : "#fff";
    g.stroke();
    if (!f.loose) {
      g.lineWidth = max(0.34, 0.00066 * L);
      g.globalAlpha = 0.15 + f.seed * 0.29;
      g.strokeStyle = f.seed > 0.29 ? "#fff" : "#221540";
      g.stroke();
    }
  }
  g.globalAlpha = 1;
}
function shaft(c) {
  const n = 82,
    spine = [];
  for (let i = 0; i <= n; i++) {
    let t = i / n;
    point(A, t, 0, 0);
    let width = L * 0.0046 * pow(1 - t, 0.92) * (0.22 + 0.78 * ease(t * 18));
    spine.push([A.x, A.y, width]);
  }
  for (const [a, b, style] of [
    [-1.3, 1.3, "#280e372b"],
    [-1, 1, ink(c.stem, 0.88)],
    [-1, 0.32, ink(c.stem)],
    [-0.8, -0.21, "#fffef1ce"],
  ]) {
    g.beginPath();
    for (const [x, y, k] of spine) g.lineTo(x - sa * k * a, y + ca * k * a);
    for (let i = n; i >= 0; i--) {
      let [x, y, k] = spine[i];
      g.lineTo(x - sa * k * b, y + ca * k * b);
    }
    g.closePath();
    g.fillStyle = style;
    g.fill();
  }
}
function pixel(x, y, size, color, angle, cube) {
  const r = size * 0.5;
  if (cube) {
    const q = size * 0.35;
    g.fillStyle = ink(color, 0.67);
    g.beginPath();
    g.moveTo(x + r, y - r);
    g.lineTo(x + r + q, y - r - q);
    g.lineTo(x + r + q, y + r - q);
    g.lineTo(x + r, y + r);
    g.fill();
    g.fillStyle = ink(color, 1.22);
    g.beginPath();
    g.moveTo(x - r, y - r);
    g.lineTo(x - r + q, y - r - q);
    g.lineTo(x + r + q, y - r - q);
    g.lineTo(x + r, y - r);
    g.fill();
  }
  g.fillStyle = ink(color);
  if (!angle) {
    g.fillRect(x - r, y - r, size, size);
    return;
  }
  const a = cos(angle) * r,
    b = sin(angle) * r;
  g.beginPath();
  g.moveTo(x - a + b, y - b - a);
  g.lineTo(x + a + b, y + b - a);
  g.lineTo(x + a - b, y + b + a);
  g.lineTo(x - a - b, y + a - b);
  g.fill();
}
function floating(c) {
  const dark = view === 1 || view === 4;
  for (let i = 0; i < motes.length; i++) {
    const m = motes[i],
      age = (m.t + time * m.speed) % 1;
    const loose = i >= 86;
    const t = loose
      ? 0.15 + m.n * 0.82
      : 0.892 + age * 0.28 + 0.042 * sin(m.p + age * 3);
    const v = loose
      ? m.side * (0.14 + age * 0.22) * sin(t * PI)
      : m.side * ((0.15 + age * 0.55) * m.j * 0.39 + 0.016 * sin(m.p + time));
    point(A, t, v, 0.14 * sin(m.p + time * 0.5));
    const radius = L * m.size * (loose ? 0.28 : 0.84);
    g.globalAlpha = sin(age * PI) * (loose ? 0.35 : 1) * ease((A.y - 42) / 64);
    if (A.x > w - 165 && A.y < 106) continue;
    const color = c.dust[i % 4];
    if (dark && radius > 5) {
      g.shadowColor = ink(color);
      g.shadowBlur = radius * 1.8;
    }
    pixel(A.x, A.y, radius, color, loose ? time * 0.38 + m.p : 0, view === 3);
    g.shadowBlur = 0;
  }
  g.globalAlpha = 1;
}
function scatter(c, amt, cubes) {
  for (let i = 0; i < sparks.length; i++) {
    const p = sparks[i],
      f = p.f;
    if (cubes && f.loose && i % 5) continue;
    const k = p.r,
      s = 1 - k;
    const u =
      f.u + (f.end - f.u) * (k * k * k + 2.031 * k * k * s + 0.615 * k * s * s);
    const v =
      3 * s * s * k * f.first + 3 * s * k * k * f.last + k * k * k * f.wide;
    point(E, u, v, 0);
    const strength = amt * amt * (3 - amt * 2);
    const angle = p.ang + strength * p.spin * 0.38;
    const dist = L * strength * p.speed;
    const x = E.x + cos(angle) * dist + strength * 0.23 * (E.x - pulseX * w);
    const y = E.y + sin(angle) * dist + strength * 0.23 * (E.y - pulseY * h);
    const color = sample(f.s > 0 ? c.b : c.a, (u - 0.12) / 0.88);
    const size =
      L *
      (cubes ? 0.008 + 0.013 * p.tint : p.size * (1.6 - p.delay * 2)) *
      (1 - 0.46 * strength);
    g.globalAlpha = cubes ? 1 : min(1, amt * 4) * (1 - 0.34 * strength);
    pixel(x, y, size, color, cubes ? 0 : strength * p.spin, cubes);
  }
  g.globalAlpha = 1;
}

function wake() {
  if (!frame && !document.hidden) frame = requestAnimationFrame(render);
}
function render(ms) {
  frame = 0;
  if (!paused && previous && ms - previous < 13) {
    wake();
    return;
  }
  const dt = previous ? min(0.07, (ms - previous) / 1000) : 0.016;
  previous = ms;
  if (!paused) {
    clock += dt;
    burst += dt;
    change = min(1, change + dt * 0.99);
  }
  time = clock;
  const active = pt.active && !paused;
  pt.x = lerp(pt.x, active ? pt.tx : 0.5, 1 - exp(-dt * 6));
  pt.y = lerp(pt.y, active ? pt.ty : 0.5, 1 - exp(-dt * 6));
  mx = pt.x * w;
  my = pt.y * h;
  dragx = active ? (pt.tx - pt.x) * 0.15 : 0;
  dragy = active ? (pt.ty - pt.y) * 0.15 : 0;
  force = pt.energy = lerp(
    pt.energy,
    active ? (pt.down ? 1.4 : 0.94) : 0,
    1 - exp(-dt * 10),
  );
  if (paused) {
    mx = w / 2;
    my = h / 2;
    force = 0;
  }
  const m = ease(change);
  if (change >= 0.45 && scene !== view) place();
  const c = palettes[view],
    co = palettes[old],
    cn = palettes[scene];
  const before = layout(old),
    after = layout(scene);
  phase = sin(m * PI);
  flare = ease(burst / 0.42) * (1 - ease((burst - 0.45) / 1.06));
  const amt = max(phase, flare);
  X = lerp(before[0], after[0], m);
  Y = lerp(before[1], after[1], m);
  L = lerp(before[2], after[2], m);
  const dx = mx / w - 0.5,
    dy = my / h - 0.5;
  X += L * (0.045 * dx + 0.009 * sin(time * 0.94));
  Y += L * (0.067 * dy + 0.024 * sin(time * 1.23));
  rot =
    lerp(before[3], after[3], m) +
    (view === 2 ? 0.48 : 1) * (0.17 * dy + 0.12 * dx) +
    0.064 * sin(time * 0.94) +
    phase * 0.82 +
    0.15 * flare;
  roll =
    0.32 * sin(time * 1.24) +
    0.93 * dx -
    0.47 * dy +
    phase * 2.85 +
    0.72 * flare;
  ca = cos(rot);
  sa = sin(rot);
  const colors = co.bg.map((v, i) => mix(v, cn.bg[i], m));
  const grad = g.createRadialGradient(
    X + 0.08 * dx * w,
    Y + 0.13 * dy * h,
    0,
    X,
    Y,
    max(w, h) * 0.91,
  );
  grad.addColorStop(0, ink(colors[0]));
  grad.addColorStop(0.58, ink(colors[1]));
  grad.addColorStop(1, ink(colors[2]));
  g.fillStyle = grad;
  g.fillRect(0, 0, w, h);
  if (view === 2 || view === 3) {
    g.save();
    g.translate(X, Y + L * (view === 2 ? 0.245 : 0.374));
    g.scale(1, 0.077);
    const shade = g.createRadialGradient(0, 0, 0, 0, 0, L * 0.38);
    shade.addColorStop(0, "#58203138");
    shade.addColorStop(1, "#753a2500");
    g.fillStyle = shade;
    g.globalAlpha = 1 - amt;
    g.fillRect(-L, -L, 2 * L, 2 * L);
    g.restore();
  }
  floating(c);
  const fade = ease((amt - 0.045) / 0.58);
  if (fade < 1 && view !== 3) {
    if (fade > 0) {
      g = over;
      g.clearRect(0, 0, w, h);
    }
    body(c);
    shaft(c);
    if (fade > 0) {
      g = ctx;
      g.globalAlpha = 1 - fade;
      g.drawImage(layer, 0, 0, layer.width / px, layer.height / px);
      g.globalAlpha = 1;
    }
  }
  if (amt > 0.01 || view === 3) scatter(c, amt, view === 3);
  if (view === 3 && amt < 0.62) shaft(c);
  for (let i = trail.length - 1; i >= 0; i--) {
    const b = trail[i],
      age = (time - b.born) / b.life;
    if (age >= 1) {
      trail.splice(i, 1);
      continue;
    }
    const travel = (1 - exp(-3 * age)) * 0.32 * L;
    const x = b.x * w + travel * b.vx,
      y = b.y * h + travel * b.vy + L * age * age * 0.065;
    g.globalAlpha = 0.96 * (1 - age * age);
    pixel(
      x,
      y,
      L * b.size * (1 - age * 0.61),
      c.dust[b.k],
      b.a + 2.3 * age,
      false,
    );
  }
  g.globalAlpha = 1;
  if (force > 0.08) {
    for (let i = 0; i < 12; i++) {
      let k = (time * 0.56 + i * 0.137) % 1,
        t = i * 2.4 + time * 0.78;
      g.globalAlpha = force * 0.85 * sin(k * PI);
      pixel(
        lerp(pt.tx * w, mx, k) + cos(t) * k * 40,
        lerp(pt.ty * h, my, k) + sin(t) * k * 40,
        ((i % 5) + 1) * 1.31,
        c.dust[i % 4],
        0.17 * t,
        false,
      );
    }
    g.globalAlpha = 1;
  }
  copy.style.opacity = 1 - ease(phase * 1.66 - 0.24);
  if (!paused) {
    const box = title.getBoundingClientRect();
    letters.forEach((letter, i) => {
      let x = box.left + (box.width * (i + 0.5)) / letters.length;
      let d =
        ((mx - x) ** 2 + (my - box.top - box.height * 0.55) ** 2) /
        box.height ** 2;
      let a = exp(-d * 2.25) * force;
      let b = sin(burst * 9 - i * 0.55) * exp(-burst * 2.5) * 0.16;
      letter.style.transform =
        "translateY(" +
        (b - a * 0.126) * box.height +
        "px) rotate(" +
        3.7 * a * sin(i * 2 + time) +
        "deg)";
    });
  }
  if (!paused) wake();
}
resize();
