"use strict";
const duration = 9;
const seenKey = "plumabyte.drift.seen.v1";
const caption = document.querySelector("#copy p");
const seek = document.querySelector("#seek");
const span = (t,a,b) => ease((t-a)/(b-a));
let position = duration, scrubbing = false;
const inIntro = () => position < duration;

function finishIntro() {
  const focused = find("#transport").contains(document.activeElement);
  position = clock = duration;
  previous = 0;
  scrubbing = false;
  document.body.removeAttribute("data-drift");
  revealCopy(1,1);
  if (focused) find("#replay").focus();
  try { localStorage.setItem(seenKey, "1"); } catch {}
  wake();
}
function restartIntro() {
  const focused = document.activeElement === find("#replay");
  paused = false;
  position = clock = previous = 0;
  burst = 9;
  pt.x = pt.y = pt.tx = pt.ty = .5;
  pt.active = pt.down = false;
  pt.energy = 0;
  trail.length = 0;
  letters.forEach(el => el.style.transform = "");
  document.body.dataset.drift = "";
  revealCopy(0,0);
  playState();
  if (focused) motion.focus();
  wake();
}
function startIntro() {
  let seen = false;
  try { seen = localStorage.getItem(seenKey) === "1"; } catch {}
  burst = 9;
  if (!seen && !media.matches) restartIntro();
  find("#skip").onclick = finishIntro;
  find("#restart").onclick = find("#replay").onclick = restartIntro;
  seek.onpointerdown = () => { scrubbing = true; };
  seek.oninput = () => {
    position = seek.valueAsNumber;
    previous = 0;
    if (!inIntro()) finishIntro();
    else wake();
  };
  for (const event of ["pointerup","pointercancel","blur","change"]) {
    seek.addEventListener(event, () => { scrubbing = false; previous = 0; wake(); });
  }
  window.addEventListener("keydown", e => {
    if (e.ctrlKey || e.altKey || e.metaKey || e.repeat) return;
    if (e.key === "Escape" && inIntro()) finishIntro();
    if (e.key.toLowerCase() === "r") restartIntro();
  });
  media.addEventListener("change", () => {
    if (media.matches && inIntro()) finishIntro();
  });
}
function renderIntro(ms) {
  if (previous && !paused && !scrubbing)
    position += min(.15, (ms - previous)/1000);
  previous = ms;
  if (!inIntro()) {
    finishIntro();
    return false;
  }
  phase = force = dragx = dragy = flare = 0;
  seek.value = position;
  seek.style.setProperty("--progress", (100*position/duration)+"%");
  const elapsed = "0:0"+floor(position);
  if (find("#elapsed").textContent !== elapsed) find("#elapsed").textContent = elapsed;
  g.clearRect(0,0,w,h);
  drift(position, document.body.dataset.theme === "Cream" ? cream : aurora);
  if (!paused && !scrubbing) wake();
  return true;
}

// The landing pose follows the exact idle trajectory of the original feather.
function idlePose(t) {
  const [x,y,length,angle]=layout();
  X=x+length*.009*sin(.94*t);
  Y=y+length*.024*sin(1.23*t);
  L=length;
  rot=angle+.064*sin(.94*t);
  roll=.32*sin(1.24*t);
  ca=cos(rot); sa=sin(rot);
}
function moveNib(x,y,amount=1){
  point(A,0,0,0);
  X+=(x-A.x)*amount;
  Y+=(y-A.y)*amount;
}
function plume(c,air){
  if(air)floating(c);
  body(c);
  shaft(c);
}
function revealCopy(name,slogan) {
  copy.style.opacity=1;
  title.style.opacity=name;
  title.style.transform='translateY('+(1-name)*.14+'em)';
  caption.style.opacity=slogan;
  caption.style.transform='translateY('+(1-slogan)*.4+'em)';
}
function touch(c,x,y,age,length) {
  // Two shallow ellipses expanded from the quill, on an invisible plane.
  g.save();
  g.translate(x,y);
  g.scale(1,.22);
  const shade=span(age,-1.35,0)*(1-span(age,0,1.35));
  const radius=length*.1;
  const shadow=g.createRadialGradient(0,0,0,0,0,radius);
  shadow.addColorStop(0,c.light?'#48315f55':'#1a23298f');
  shadow.addColorStop(1,'transparent');
  g.globalAlpha=shade;
  g.fillStyle=shadow;
  g.fillRect(-radius,-radius,2*radius,2*radius);
  for(let i=0;i<2;i++){
    const f=clamp((age-i*.23)/1.51);
    if(!f || f===1)continue;
    const r=length*.24*(1-(1-f)**2);
    const stroke=g.createLinearGradient(-r,0,r,0);
    stroke.addColorStop(0,ink(c.b[1]));
    stroke.addColorStop(.5,ink(c.a[2]));
    stroke.addColorStop(1,ink(c.a[4]));
    g.strokeStyle=stroke;
    g.globalAlpha=(1-f)**2*.8;
    g.lineWidth=3;
    g.beginPath();g.arc(0,0,r,0,TAU);g.stroke();
  }
  g.restore();
}
const landing=6.55;
function driftPose(t){
  // Pendulum motion damps as the shaft comes upright. The spine twists at
  // each change in direction and the feather descends faster on the glides.
  const air=1-span(t,3.7,landing);
  const swing=1.42*t-.82;
  const descent=clamp(t/landing);
  const dock=span(t,3.34,landing);
  time=t;
  idlePose(t);
  if(t<landing){
    const ax=small ? .125 : .13;
    const scale=small ? .57 : .67;
    const entryBias=small ? 0 : .11*(1-span(t,1.95,3.6));
    X=lerp(w*(.49-entryBias+ax*sin(swing)),X,dock);
    const height=(small ? .40 : .51)*(descent+.034*sin(2*swing)*sin(PI*descent))
      + (small ? .085 : .139)*sin(PI*descent) - .032;
    Y=lerp(h*height,Y,span(t,4.08,landing));
    L*=lerp(scale,1,span(t,.9,landing));
    rot=lerp(-.21+.36*cos(swing)-.08*sin(2*swing),rot,1-air);
    roll=lerp(.68*sin(swing-.48)+.14*sin(2*swing),roll,1-air);
    ca=cos(rot); sa=sin(rot);
    if(small){
      point(A,0,0,0);
      point(B,1,0,0);
      const safe=.045*w;
      X+=(max(0,safe-A.x)-max(0,B.x+safe-w))*air;
    }
  }
}
function drift(t,c){
  const age=t-landing;
  time=landing;
  idlePose(landing);
  point(E,0,0,0);
  const contactX=E.x,contactY=E.y;
  const length=L;
  driftPose(t);
  if(t<landing){
    moveNib(contactX,contactY-length*.085*(landing-t),span(t,5.63,landing));
  }else{
    rot+=.07*sin(age*4.1)*exp(-age*2.4);
    ca=cos(rot);sa=sin(rot);
    moveNib(contactX,contactY,1-span(age,.42,2.32));
  }
  if(age>-1.35 && age<1.8)touch(c,contactX,contactY,age,length);
  plume(c,age>.42);
  revealCopy(span(age,0,1.2),span(age,.57,1.95));
}
