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

// Original monoline signature. Pen lifts are part of the timing, so the
// quill travels between strokes instead of jumping between SVG paths.
const penPaths=[
  // capital P
  [1.06,1.50,'M43 37 Q23 79 12 113'],
  [1.69,2.4,'M3 60 C-9 30 92 -5 85 36 C81 60 32 79 22 67'],
  // l, u, m, a
  [2.65,4.72,'M42 102 C64 90 115 30 102 23 C88 16 48 115 72 109 C81 107 96 87 105 69 C97 88 86 114 101 108 Q114 102 129 69 Q103 138 147 86 L159 67 L143 108 C159 80 192 42 170 94 L164 108 C184 73 209 46 193 90 C185 111 194 115 214 92 C235 56 248 67 242 76 C230 55 196 114 217 108 Q231 104 248 69 C225 121 249 113 267 87'],
  // capital B
  [4.92,5.3,'M306 32 Q288 66 272 112'],
  [5.48,6.39,'M267 52 C256 26 357 -1 345 35 C340 52 304 65 294 63 C376 49 325 125 280 104'],
  // y, t, e
  [6.57,7.86,'M356 67 C332 115 348 125 381 67 C366 104 350 165 326 152 C309 141 373 116 395 83 L426 30 C405 75 379 122 407 106 C432 89 460 69 448 67 C431 64 403 123 447 105 Q461 99 476 82'],
  [8.01,8.28,'M389 62 Q422 54 452 55']
].map(([from,to,d])=>{
  const path=document.createElementNS('http://www.w3.org/2000/svg','path');
  path.setAttribute('d',d);
  const len=path.getTotalLength();
  return {from,to,path,len,stroke:new Path2D(d)};
});
function penFrame(t,c){
  const shade=g.createLinearGradient(0,0,476,0);
  [3,2,1,0].forEach((k,i)=>shade.addColorStop(i/3,ink(c.dust[k])));
  g.strokeStyle=shade;
  g.lineJoin='round';g.lineCap='round';
  g.lineWidth=5.4;
  let tip=null;
  for(const {from,to,path,len,stroke} of penPaths){
    if(t<from){
      const start=path.getPointAtLength(0);
      if(!tip)return start;
      const lift=span(t,tip.at,from);
      return {x:lerp(tip.x,start.x,lift),y:lerp(tip.y,start.y,lift)-sin(PI*lift)*12};
    }
    const phase=clamp((t-from)/(to-from));
    const dist=len*(phase-.55*sin(phase*TAU)/TAU);
    g.setLineDash([dist,len+1]);
    g.stroke(stroke);
    const end=path.getPointAtLength(dist);
    tip={x:end.x,y:end.y,at:to};
    if(t<=to)return tip;
  }
  return tip;
}
function signature(t,c){
  const length=layout()[2];
  const exit=span(t,8.28,10.36);
  const width=min(w*(small ? .74 : .425),h*(small ? .63 : .96));
  const scale=width/476;
  const left=small?(w-width)/2:w*.073;
  const top=h*(small ? .65 : .505)-scale*76;
  g.save();
  g.translate(left,top);
  g.scale(scale,scale);
  g.globalAlpha=1-span(t,8.94,9.53);
  const nib=penFrame(t,c);
  g.restore();

  idlePose(t);
  const enter=span(t,0,1.06);
  const factor=small?min(w*.52,h*.36):min(h*.353,w*.34);
  L=lerp(factor,length,exit);
  const slant=(nib.x-238)/476;
  rot=lerp((small?-1.24:-.98)-slant*(small ? 1.18 : .32)+.06*sin(t*4)-.27*(1-enter),rot,exit);
  roll=lerp(.32*cos(t*2.2)-.14*sin(t*4.7),roll,exit);
  ca=cos(rot);sa=sin(rot);
  const lift=sin(PI*exit);
  const tx=left+nib.x*scale+(1-enter)*w*.13;
  const ty=top+nib.y*scale-(1-enter)*h*(small ? .21 : .055);
  moveNib(tx,ty,1-exit);
  X+=lift*length*(small ? -.075 : .075);
  Y+=lift*length*(small ? -.02 : .106);
  plume(c,t>9.6);
  revealCopy(span(t,9.52,10.23),span(t,9.88,10.76));
}
