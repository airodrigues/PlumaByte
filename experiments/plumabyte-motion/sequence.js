// The clock is shared by the camera, the filament growth and the typography.
// Every intro frame can be evaluated independently, including when scrubbing.
const line = find('#line'), seek = find('#seek'), caption = find('#copy p');
const picker = find('#film');
const lengths = {drift:9, signature:11, pixels:12, origami:10, eclipse:11, bounce:9, gift:12};
let cut = 'drift', duration = lengths.drift;
const seenKey = () => 'plumabyte.motion.seen.v1.'+cut;
const stamp = seconds => '0:'+String(floor(seconds)).padStart(2,'0');
const span = (t,a,b) => ease((t-a)/(b-a));
let position = 12, unfurl = 2, wordMap, scrub = false, ready = false;
const inFilm = () => position < duration;
const premiere=['origami','eclipse','bounce'];
let continuous=false;
function nextFilm(){
  // Wait on the interactive lockup. The same clock stops when paused or hidden.
  if(!continuous || inFilm() || paused || clock<duration+1.7)return;
  const next=premiere[premiere.indexOf(cut)+1];
  if(next)selectFilm(next);
  else continuous=false;
}

function selectFilm(name) {
  cut = picker.value = document.body.dataset.cut = name;
  duration = lengths[name];
  seek.max = duration;
  find('#rail + span').textContent=stamp(duration);
  line.style.opacity=0;
  unfurl=2;
  if(media.matches) {
    if(!paused)toggle();
    jump(duration);
  } else restart();
}

function home() {
  // The Gift joins Drift's clock three seconds into its flight.
  if(cut==='gift')clock=lengths.drift;
  resetType();
  position = duration;
  unfurl = 2;
  previous = 0;
  scrub = false;
  document.body.removeAttribute('data-film');
  copy.style.opacity = caption.style.opacity = title.style.opacity = '';
  caption.style.transform = '';
  title.style.transform = '';
  if (find('#transport').contains(document.activeElement)) find('#replay').focus();
  try {localStorage.setItem(seenKey(),'1')} catch {}
  wake();
}
function jump(t) {
  resetType();
  position = max(0,min(duration,t));
  clock = position;
  previous = 0;
  burst = 9;
  if (!inFilm()) {continuous=false;return home()}
  document.body.dataset.film = '';
  title.style.transform = '';
  pt.x = pt.y = pt.tx = pt.ty = .5;
  pt.active = pt.down = false;
  pt.energy = 0;
  trail.length = 0;
  letters.forEach(el => el.style.transform = '');
  wake();
}
function restart() {
  paused = false;
  playState();
  jump(0);
  if (document.activeElement === find('#replay')) motion.focus();
}
function startMotion() {
  function openPreview() {
    const parts=location.hash.slice(1).split('-');
    if(parts.includes('cream'))chooseTheme('Cream');
    if(parts.includes('petrol'))chooseTheme('Petrol');
    continuous=parts.includes('trio') && !media.matches;
    const name=parts.includes('trio') ? premiere[0] :
      parts.find(k=>Object.hasOwn(lengths,k)) || (location.hash?'pixels':'drift');
    selectFilm(name);
  }
  picker.addEventListener('change',()=>{
    const hash='#'+picker.value;
    if(location.hash===hash)openPreview();
    else location.hash=hash;
    picker.blur();
  });
  window.addEventListener('hashchange',openPreview);
  canvas.addEventListener('pointerdown',()=>{if(!inFilm())continuous=false});
  let seen = false;
  try {seen = !!localStorage.getItem(seenKey())} catch {}
  openPreview();
  if (seen && !location.hash) jump(duration);
  find('#skip').onclick = () => jump(duration);
  find('#restart').onclick = find('#replay').onclick = restart;
  seek.onpointerdown = () => {scrub = true};
  seek.oninput = () => jump(+seek.value);
  for (const event of ['pointerup','pointercancel','blur','change']) {
    seek.addEventListener(event,()=>{scrub = false; previous = 0; wake()});
  }
  window.addEventListener('keydown',e=>{
    if (e.ctrlKey || e.altKey || e.metaKey || e.repeat) return;
    if (e.key === 'Escape') {continuous=false;if(inFilm())jump(duration)}
    if (e.key.toLowerCase() === 'r') restart();
    if (e.key === '1' || e.key === '2') chooseTheme(e.key==='1'?'Cream':'Petrol');
  });
  media.addEventListener('change',()=>{if(media.matches){continuous=false;if(inFilm())jump(duration)}});
  document.fonts.ready.then(()=>{ready=true; wordMap=null; previous=0; wake()});
}

// A twisted ribbon of pixels. Depth moves each pixel at a different speed.
// Corresponding filaments supply the destination and the pigment of each pixel.
const river = sparks.map((p,i)=>{
  const f=p.f, q=p.r, j=1-q;
  const u=f.u+(f.end-f.u)*(q*q*q+2.031*q*q*j+.615*q*j*j);
  const v=3*j*j*q*f.first+3*j*q*q*f.last+q*q*q*f.wide;
  return {u,v, lane:rnd()*2-1, offset:rnd(), z:rnd(), phase:rnd()*TAU,
    near:i%41===0, radius:rnd()**3, side:f.s, noise:rnd(),
    tint:[cream,aurora].map(c=>sample(f.s<0?c.a:c.b,(u-.12)/.88))};
});
const softPixels=new Map();
function lens(x,y,r,color) {
  const key=ink(color);
  if(!softPixels.has(key)){
    const tile=document.createElement('canvas');
    tile.width=tile.height=80;
    const b=tile.getContext('2d');
    b.filter='blur(6px)';
    b.fillStyle=key;
    b.fillRect(18,18,44,44);
    softPixels.set(key,tile);
  }
  g.drawImage(softPixels.get(key),x-r,y-r,r*2,r*2);
}
function current(t,c){
  const size=min(w,h), drift=span(t,0,2.8);
  const dark=!c.light;
  const stride=small || (navigator.hardwareConcurrency||6)<5 ? 2 : 1;
  const tilt=small?-.66:-.33;
  const axis=Math.hypot(w,h);
  const amplitude=size*(.165+.08*drift)*(small?1.36:1);
  // A bundle of fine threads carries the colours through the opening shot.
  const strength=span(t,.08,1.56)*(1-span(t,1.64,3.46));
  g.save();
  g.translate(w*.5,h*.5);
  g.rotate(tilt);
  const band=g.createLinearGradient(-axis*.5,0,axis*.5,0);
  [3,2,1,0].forEach((k,i)=>band.addColorStop(i/3,ink(c.dust[k])));
  g.strokeStyle=band;
  for(let i=0;i<92;i++){
    const f=river[i], offset=(i/91-.5);
    g.beginPath();
    const head=lerp(-.15,.92,span(t,.1+f.noise*.45,1.73+f.z*.38));
    const tail=-.68+span(t,1.38,3.3)*.68;
    for(let j=0;j<=88;j++){
      const a=lerp(tail,head,j/88);
      const wave=a*9.3-t*1.36;
      const spread=.83*offset*cos(.85*wave+f.side)+.07*sin(wave*2+f.phase);
      g.lineTo(a*axis,amplitude*(.61*sin(wave)+spread));
    }
    g.globalAlpha=(.09+.58*f.radius)*strength;
    g.lineWidth=.48+f.radius*1.1;
    g.stroke();
  }
  g.restore();
  // The camera follows the current along a sinuous spine.
  for(let i=0;i<river.length;i+=stride){
    const p=river[i];
    const arrival=span(t,1.24+p.u*.98+p.z*.52,2.75+p.u*1.33+p.z*.5);
    if(arrival>=1)continue;
    const a=p.offset*1.55-.93+.14*t*(.7+p.z*.62);
    const wave=a*9.3-t*1.36;
    const width=(.16+.84*p.z)*p.lane;
    const z=sin(wave*.9+p.side)*width;
    const d=1/(1-z*.35);
    const depth=sin(p.phase+t*.63);
    const spread=(p.near?2.5:.35*p.radius)*depth;
    const along=axis*a*d;
    const cross=amplitude*(.61*sin(wave)+width*cos(.88*wave+p.side)*1.45+spread+.1*sin(p.phase));
    let x=w*.5+along*cos(tilt)-cross*sin(tilt);
    let y=h*.5+along*sin(tilt)+cross*cos(tilt);
    point(E,p.u,p.v,0);
    const turn=sin(arrival*PI)*size*(.23*p.lane+.1*sin(wave+p.phase));
    x=lerp(x,E.x,arrival)+turn*.55;
    y=lerp(y,E.y,arrival)+turn;
    const radius=max(1,size*(p.near ? .012+.03*p.radius : .0013+.010*p.radius)*d*(1-.6*arrival))*(small?1.7:1);
    if(x < -radius*2 || x>w+radius*2 || y < -radius*2 || y>h+radius*2)continue;
    g.globalAlpha=(.43+.57*p.noise)*(1-span(arrival,.84,1))*span(y,40,116)*span(h-y,42,115);
    if(p.near && arrival<.7 && radius>7){
      g.globalAlpha*=.56;
      lens(x,y,radius,c.dust[i%4]);
    }else{
      const color=p.tint[+dark];
      pixel(x,y,radius,color,radius>5?0:.24*sin(p.phase+t),radius>5);
    }
  }
  g.globalAlpha=1;
}

// Rasterize the brand in its real font once, and keep only points inside the ink.
function mapWord(){
  const bounds=title.getBoundingClientRect(), css=getComputedStyle(title);
  const surface=document.createElement('canvas');
  const scale=900/bounds.width;
  surface.width=900;
  surface.height=Math.ceil(bounds.height*scale);
  const b=surface.getContext('2d',{willReadFrequently:true});
  b.font=css.fontWeight+' '+parseFloat(css.fontSize)*scale+'px Space';
  const baseline=(surface.height+b.measureText('H').actualBoundingBoxAscent)/2;
  letters.forEach(el=>b.fillText(el.textContent,(el.getBoundingClientRect().left-bounds.left)*scale,baseline));
  const mask=b.getImageData(0,0,900,surface.height).data;
  const dots=[];
  for(let y=1;y<surface.height;y+=4)for(let x=1;x<900;x+=4){
    if(mask[4*(y*900+x)+3]>128)dots.push([x/scale+bounds.left,y/scale+bounds.top,x/900]);
  }
  return {dots,unit:4/scale};
}
// Sample the moving nib in world coordinates. A backwards seek reproduces
// exactly the same strokes, even across a camera change.
function nibTrail(t,c){
  const nib=[];
  const step=.012;
  for(let j=0;j<=180;j++){
    const at=6.45+j*step;
    time=at;
    camera(at);
    point(A,.035,0,0);
    nib.push([A.x,A.y]);
  }
  time=t;
  camera(t);
  const end=min(180,floor((t-6.45)/step));
  const size=min(w,h);
  for(let i=0;i<640;i++){
    const p=river[i], j=floor(p.offset*end);
    const age=(end-j)*step;
    if(age>.72)continue;
    const [x,y]=nib[j];
    const speed=size*(.01+age*.19);
    g.globalAlpha=(1-span(age,.02,.72))*(.38+.62*p.z)*span(t,6.5,6.94)*(1-span(t,8.21,8.61));
    pixel(x+speed*sin(p.phase),y+speed*cos(p.phase),size*(.0017+.009*p.radius),c.dust[i%4],age,false);
  }
  g.globalAlpha=1;
  return u=>nib[min(180,floor((u-6.45)/step))];
}
function lettering(t,c,origin){
  if(!wordMap)wordMap=mapWord();
  const {dots,unit}=wordMap;
  const size=min(w,h);
  const shine=span(t,8.83,9.62);
  for(let i=0;i<dots.length;i++){
    const [tx,ty,q]=dots[i],p=river[i%river.length];
    const born=7.58+.76*q+p.z*.11;
    if(t<born)continue;
    const k=span(t,born,born+.48+.45*p.z);
    const arc=sin(k*PI);
    const [x0,y0]=origin(born);
    const x=lerp(x0,tx,k)+arc*size*(.10*p.lane+.032);
    const y=lerp(y0,ty,k)+arc*size*.115*p.lane;
    const r=max(1.25,unit*(1.13+(1-k)*p.radius));
    g.globalAlpha=(1-shine)*span(t,born,born+.12);
    g.fillStyle=k>.88 && p.noise<shine ? (c.light?'#121212':'#dee2e3') : ink(c.dust[(i+floor(7*q))%4]);
    g.fillRect(x-r/2,y-r/2,r,r);
  }
  g.globalAlpha=1;
}

function camera(t) {
  const [hx,hy,length,angle]=layout();
  const reveal=span(t,1.5,5.36);
  const glide=span(t,3.84,5.55);
  const turn=span(t,6.52,7.47);
  const launch=span(t,7.47,8.63);
  const sweep=turn-launch;
  const zoom=span(t,8.62,9.9)-span(t,9.9,12);
  const arc=sin(PI*launch);
  const wind=span(t,8.65,12);
  X=lerp(.50*w,hx,glide)-sweep*w*(small?.235:.585)+length*.009*sin(t*.94);
  Y=lerp(.48*h,hy,glide)+length*(.024*sin(t*1.23)+sweep*(small?.31:.105)-arc*.105);
  L=length*(1+.95*(1-reveal)-.56*sweep-.092*zoom);
  if(small){
    X+=arc*w*.22;
    Y+=arc*h*.14;
  }
  rot=lerp(small?-.99:-.32,angle,reveal)+.064*sin(t*.94)+.46*sin(PI*turn)+.55*sweep-.38*arc;
  roll=.32*sin(t*1.24)+(1-wind)*(.72*sin(1.83*t)+1.05*(1-reveal)+.43*sin(PI*turn));
  ca=cos(rot); sa=sin(rot);
}
function project(ms){
  if(previous && !paused && !scrub && ready) position+=min(.15,(ms-previous)/1000);
  previous=ms;
  if(!inFilm()){
    clock=duration;
    home();
    return false;
  }
  const t=position;
  time=clock=t;
  phase=force=dragx=dragy=flare=0;
  seek.value=t;
  seek.style.setProperty('--progress',(100*t/duration)+'%');
  const elapsed=stamp(t);
  if(find('#elapsed').textContent!==elapsed)find('#elapsed').textContent=elapsed;
  g.clearRect(0,0,w,h);
  const c=document.body.dataset.theme==='Cream'?cream:aurora;
  if(cut!=='pixels'){
    if(cut==='drift') drift(t,c);
    else if(cut==='gift') gift(t,c);
    else if(cut==='signature') signature(t,c);
    else if(cut==='origami') origami(t,c);
    else if(cut==='eclipse') eclipse(t,c);
    else bounce(t,c);
    if(!paused && !scrub)wake();
    return true;
  }
  camera(t);
  if(t<4.65) current(t,c);
  unfurl=1.14*span(t,1.97,4.82);
  const origin=t>6.45 && t<9.63 ? nibTrail(t,c) : null;
  if(t>3.9)floating(c);
  if(t>1.97){
    body(c);
    shaft(c);
  }
  if(t>7.58 && origin)lettering(t,c,origin);
  const light=span(t,4.92,5.56)-span(t,6.43,6.97);
  const impact=span(t,9.17,9.65)-span(t,10.18,10.77);
  const phrase=t<8?'Light software.':'Big impact.';
  if(line.textContent!==phrase)line.textContent=phrase;
  line.style.opacity=light+impact;
  const lift=light ? 14*(1-light)*(t<6?1:-1) : 0;
  const shift=small?'-50%':'0%';
  line.style.transform='translate('+shift+', '+(-50+lift+(small?11:0))+'%) scale('+
    (light?1-.055*(1-light):1+.18*(1-impact))+')';
  // Move "Big impact." below the name, then resolve both as the final tagline.
  line.style.top=t<8?(small?'73%':'49.6%'):(small?'85%':'61%');
  line.style.fontSize=t<8?'':(small?'min(9vw,6vh)':'min(4.4vw,9vh)');
  copy.style.opacity=1;
  title.style.opacity=span(t,8.86,9.56);
  caption.style.opacity=span(t,10.63,11.44);
  caption.style.transform='translateY('+(14*(1-span(t,10.63,11.44)))+'px)';
  if(!paused && !scrub)wake();
  return true;
}
