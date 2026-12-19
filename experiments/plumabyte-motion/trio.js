// These films share only the last pose and the same real-time feather.
function resetType(){
  for(const el of letters) el.removeAttribute('style');
}
function takePosition(x,y,size,angle,bank,settle){
  X=lerp(x,X,settle); Y=lerp(y,Y,settle); L=lerp(size,L,settle);
  rot=lerp(angle,rot,settle); roll=lerp(bank,roll,settle);
  ca=cos(rot);sa=sin(rot);
}
function softLight(x,y,r,color,alpha){
  const fog=g.createRadialGradient(x,y,0,x,y,r);
  fog.addColorStop(0,color);fog.addColorStop(1,color+'00');
  g.save();g.globalAlpha*=alpha;g.fillStyle=fog;
  g.fillRect(x-r,y-r,2*r,2*r);g.restore();
}
function disk(x,y,r,color){
  g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=color;g.fill();
}
function onPaper(amount,paint){
  if(amount<=0)return;
  if(amount>=1){paint();return}
  g=over;
  g.clearRect(0,0,w,h);
  paint();
  g=ctx;
  g.save();
  g.globalAlpha=amount;
  g.drawImage(layer,0,0,layer.width/px,layer.height/px);
  g.restore();
}

// ORIGAMI. Hinged triangles share their vertices. At both ends the hinges
// close along the central crease and the entire bird packs into a dart.
function paperBird(t,fold,scale,angle){
  g.save();
  g.translate(X,Y);g.rotate(angle);g.scale(scale,scale);
  const beat=sin(t*9.6+1.3*sin(2*t));
  const flap=.36+.58*beat;
  const tail=sin(t*3.6)*9;
  const hinge=(x,y,u,v,level=0)=>{
    const k=span(fold,level,1);
    return [lerp(x,u,k),lerp(y,v,k)];
  };
  function facet(a,b,d,from,to,shine=0){
    const f=g.createLinearGradient(a[0],a[1],d[0],d[1]);
    f.addColorStop(0,from);f.addColorStop(1,to);
    g.beginPath();g.moveTo(...a);g.lineTo(...b);g.lineTo(...d);g.closePath();
    g.fillStyle=f;g.strokeStyle=f;g.lineWidth=.55;g.stroke();g.fill();
    if(shine){g.fillStyle='rgba(255,255,255,'+shine+')';g.fill()}
  }
  const back=hinge(-72,14,-130,1);
  const breast=hinge(38,54,3,25);
  const shoulder=hinge(34,-15,50,-4);
  const rump=hinge(-30,50,-96,17);
  const tip=hinge(-179,128+tail,-216,0);
  const fork=hinge(-100,117+tail,-150,9);
  const root=hinge(-16,12,-8,4);
  const crown=hinge(82,-83,113,-12);
  const neck=hinge(51,-71,75,-16);
  const jaw=hinge(99,-28,126,1);
  const nose=hinge(112,-58,146,-7);
  const beak=hinge(224,-88,218,-4);
  const chin=hinge(65,11,73,14);
  const keel=hinge(49,-7,61,1);
  const wing=(far)=>{
    const f=far ? .57+.42*sin(t*9.6+1.3*sin(2*t)-.64) : flap;
    const pivot=far?shoulder:root;
    const stretch=far?125:189;
    const end=hinge(-stretch+29*f+(far?58:0),-28-f*174,-118,-36,far ? .1 : 0);
    const joint=hinge(far?8:-63,-36-f*81,12,-26);
    const edge=hinge(far?-45:-159,-22-f*80,-92,-15);
    const lower=hinge(far?-42:-115,4-f*39,-100,0);
    const elbow=hinge(far?-3:-74,-7-f*41,-24,-12);
    const glint=(f+.25)*.25;
    facet(pivot,joint,elbow,far?'#1445a5':'#282ab3','#227af8',glint);
    facet(joint,end,elbow,'#07d0ee',far?'#185baa':'#1a88ee',glint);
    facet(elbow,end,edge,far?'#2047b8':'#246efa','#32dfe2',glint*.55);
    facet(pivot,elbow,lower,'#3c1f94','#7343f4');
    facet(lower,elbow,edge,'#ce46ee','#3539d8');
    facet(pivot,lower,back,'#3b1598','#9b41f3');
  };
  wing(true);
  facet(back,tip,rump,'#4924c8','#f333a1');
  facet(tip,fork,rump,'#fb3995','#6e1fc0');
  facet(back,root,rump,'#5d23a8','#d11fd5');
  facet(root,breast,rump,'#ac27cd','#ff4688');
  facet(root,chin,breast,'#912397','#fb3b77');
  facet(root,shoulder,chin,'#5131af','#fc59bb');
  facet(back,shoulder,root,'#00d1ef','#4523d7');
  facet(shoulder,neck,keel,'#2cdede','#1066c9');
  facet(keel,neck,jaw,'#1441a2','#1c71da');
  facet(keel,jaw,chin,'#fff0d5','#ff6387');
  facet(neck,crown,jaw,'#1affcf','#01aaca');
  facet(crown,nose,jaw,'#009aa3','#2440af');
  facet(nose,beak,hinge(105,-48,132,-3),'#1f2850','#1490ba');
  wing(false);
  if(fold<.75){
    const [x,y]=hinge(88,-56,113,-7);
    const radius=5*(1-span(fold,.12,.75));
    disk(x,y,radius,'#131c39');disk(x+radius*.25,y-radius*.28,radius*.33,'white');
  }
  g.restore();
}
function origami(t,c){
  const size=min(w*.82,h*.84);
  const entry=span(t,0,1.72), open=span(t,.78,2.36);
  const close=span(t,4.45,5.97);
  const fold=1-open+close;
  const hover=open*(1-close);
  const blossom=span(t,5.8,7.62);
  const settle=span(t,6.8,9.7);
  const x=w*(.49*entry+hover*.044*sin(2.05*t)+.04*sin(PI*close))-.14*size*(1-entry);
  const y=h*.51+size*(.24*(1-entry)+hover*.067*sin(3.21*t)-.095*sin(PI*close));
  const angle=-.32*(1-open)+hover*(.092*sin(3*t)-.07)-close*.78;
  const sizeNow=size*(.56+.34*open-.17*close+.13*blossom);
  idlePose(t);
  takePosition(x,y,sizeNow,angle,.55*(1-blossom),settle);
  if(t<7.22)onPaper(1-span(t,6.02,7.2),()=>paperBird(t,fold,sizeNow/440,angle));
  if(blossom>0){
    unfurl=.02+blossom*1.16;
    onPaper(span(t,5.8,6.83),()=>plume(c,t>7.8));
  }
  revealCopy(span(t,7.92,8.99),span(t,8.54,9.59));
}

// THE GIFT. Keep the bird and quill in the same coordinate system until
// lift-off. Sampling the release pose also works when seeking backwards.
function hummingbird(t){
  const scale=min(w*.82,h*.84);
  const entry=span(t,0,1.65), open=span(t,.75,2.25);
  const rise=span(t,1.68,3.68), exit=span(t,3.68,5.57);
  const tall=clamp((h/w-1)*1.4);
  const size=scale*(.56+.34*open-(.43-.13*tall)*rise-.18*exit);
  const angle=-.32*(1-open)+open*(.075*sin(3*t)-.07)+(.23-.35*tall)*sin(PI*exit);
  const x=w*(.5*entry+.042*open*sin(2.05*t)-.025*rise+.84*exit)-.14*scale*(1-entry);
  const y=h*(.50-(.228+.048*tall)*rise+(.085-.12*tall)*sin(PI*exit))+
    scale*(.24*(1-entry)+.034*open*sin(t*3.21));
  return {x,y,size,angle,fold:1-open};
}
function gift(t,c){
  const release=3.68, elapsed=t-release;
  const fall=t-3;
  // Use Drift's own settling, ripple, typography and interactive handoff.
  if(fall>=5.55){drift(fall,c);return}
  revealCopy(0,0);
  time=fall;
  if(t>1.85){
    const bird=hummingbird(min(t,release));
    const {x,y,angle,size}=bird;
    const scale=size/440;
    const anchorX=x+scale*(-47*cos(angle)-38*sin(angle));
    const anchorY=y+scale*(-47*sin(angle)+38*cos(angle));
    const initial=scale*173;
    const open=span(t,1.85,2.7);
    const free=span(elapsed,0,1.28);
    const travel=span(elapsed,.08,4.52);
    driftPose(fall);
    const high=anchorY+initial*.37;
    const glide=span(fall,3.8,5.55);
    const height=high+(h*(small ? .378 : .46)-high)*span(elapsed,0,4.65);
    const wave=sin(elapsed*2.34)*L*.028*sin(PI*travel);
    Y=lerp(height+wave,Y,glide);
    X=lerp(anchorX-initial*.35,X,span(elapsed,.3,2.5));
    X-=sin(free*PI)*w*.048;
    L=lerp(initial,L,travel);
    const tipAngle=2.32+angle+.085*sin(4*t)+.77*span(elapsed,0,1.12);
    rot=lerp(tipAngle,rot,span(elapsed,.98,3.93));
    roll=lerp(.42*sin(elapsed*3.12),roll,travel);
    ca=cos(rot);sa=sin(rot);
    moveNib(anchorX,anchorY,1-free);
    onPaper(open,()=>plume(c,false));
  }
  if(t<5.57){
    const bird=hummingbird(t);
    X=bird.x;Y=bird.y;
    paperBird(t,bird.fold,bird.size/440,bird.angle);
  }
}


// ECLIPSE. Front and rear halves of each inclined orbit are drawn separately.
// The annulus turns edge-on and its long axis becomes the feather's spine.
function eclipse(t,c){
  const dark=!c.light;
  const size=min(w,h);
  const pass=span(t,.25,4.1);
  const tilt=span(t,4.55,6.83);
  const turn=span(t,5.91,8.22);
  const settle=span(t,7.15,10.76);
  const orbit=1-span(t,4.8,6.97);
  const r=size*(.186+.045*pass+.13*tilt);
  const angle=-.32-.47*tilt;
  const baseX=w*.5, baseY=h*.5;
  idlePose(t);
  takePosition(baseX,baseY,2*r,angle,1.18*(1-turn),settle);
  if(t<7.5){
    g.save();
    g.translate(baseX,baseY);
    for(let i=0;i<330;i++){
      const p=river[i];
      const a=p.phase+t*(p.z+.08)*.058;
      const d=(.21+p.offset*.62)*Math.hypot(w,h)*(1+.5*tilt);
      const x=d*cos(a),y=d*sin(a);
      g.globalAlpha=orbit*(.16+.57*p.noise)*(.65+.35*sin(3*a+t+p.phase))*span(h/2-abs(y),64,110);
      const star=dark?'#f8fffe':'#444981';
      const s=.48+p.radius*1.15;
      if(i%13===0){
        g.fillStyle=star;g.fillRect(x-3*s,y-.45,6*s,.9);g.fillRect(x-.45,y-3*s,.9,6*s);
      }else disk(x,y,s,star);
    }
    g.globalAlpha=1;
    g.rotate(angle);
    function ring(front,i) {
      const radius=r*(1.66+i*.4);
      const depth=.27+i*.035;
      const a=t*(i?-.74:.97)+i*2.36;
      g.save();
      g.rotate(.32*i+.13*sin(t*.44));
      g.globalAlpha=orbit*(i ? .26 : .53);
      g.beginPath();g.ellipse(0,0,radius,radius*depth,0,front?0:PI,front?PI:TAU);
      g.lineWidth=.85;
      g.strokeStyle=dark?'#c1efff':'#494478';g.stroke();
      if(front===(sin(a)>0)){
        g.globalAlpha=orbit;
        const x=radius*cos(a),y=radius*depth*sin(a),s=r*(.028+.013*(1+sin(a)));
        const moon=g.createRadialGradient(x-s*.45,y-s*.45,0,x,y,s);
        moon.addColorStop(0,'white');moon.addColorStop(.42,ink(c.dust[i*3]));moon.addColorStop(1,'#241348');
        disk(x,y,s,moon);
      }
      g.restore();
    }
    ring(false,0);ring(false,1);
    const edge=1-span(t,6.3,7.1);
    g.save();
    g.scale(1,max(.005,cos(tilt*PI*.5)));
    const hues=['#2cfeee','#4996ff','#7a35ff','#ff409b','#ffa672','#48eeff','#2cfeee'];
    const rim=g.createConicGradient(.46*t,0,0);
    hues.forEach((color,i)=>rim.addColorStop(i/6,color));
    for(let i=0;i<48;i++){
      g.globalAlpha=edge*(.072+.12*pass)*exp(-i*.09);
      g.beginPath();g.arc(0,0,r*(1+i*.009),0,TAU);
      g.lineWidth=r*.048;g.strokeStyle=rim;g.stroke();
    }
    g.strokeStyle=rim;
    for(let i=0;i<780;i++){
      const p=river[i],a=i*2.39996+t*.095;
      const h=r*(1.005+(.02+p.radius*.24)*(.57+.34*cos(7*a+t)));
      g.globalAlpha=edge*(.07+.44*p.z)*pass;
      g.lineWidth=.77;
      g.beginPath();g.moveTo(r*cos(a),r*sin(a));g.lineTo(h*cos(a),h*sin(a));g.stroke();
    }
    g.globalAlpha=edge;
    disk(0,0,r,rim);
    const dx=(1-pass)*r*.63;
    const dy=(1-pass)*r*.21;
    const moon=g.createRadialGradient(dx-.2*r,dy+.26*r,0,dx,dy,r);
    const shades=dark?['#14182c','#101628','#182341','#3a5583']:['#fffdf4','#f3f0ec','#deddea','#a9abc9'];
    [0,.67,.94,1].forEach((v,i)=>moon.addColorStop(v,shades[i]));
    disk(dx,dy,r*.974,moon);
    g.restore();
    ring(true,0);ring(true,1);
    const flare=span(t,2.6,4.12)*(1-span(t,4.12,5.4));
    if(flare){
      g.translate(r*cos(.93),-r*sin(.93));
      g.rotate(-angle);
      softLight(0,0,r*.62,'#65cfff',.85*flare);
      softLight(0,0,r*.28,'#ffffff',flare);
      g.globalAlpha=flare;
      for(const len of [r*.7,r*.24]){
        const ray=g.createLinearGradient(-len,0,len,0);
        ray.addColorStop(0,'#ffffff00');ray.addColorStop(.5,'white');ray.addColorStop(1,'#ffffff00');
        g.fillStyle=ray;
        g.beginPath();g.moveTo(-len,0);g.lineTo(0,-3);g.lineTo(len,0);g.lineTo(0,3);g.fill();
        g.rotate(PI/2);
      }
    }
    g.restore();
  }
  if(turn){
    // Project the opening edge of the ring along the same diagonal as the quill.
    onPaper(span(t,6.22,6.93),()=>{
      g.save();
      g.translate(X,Y);g.rotate(rot);g.scale(1,.014+.986*turn);g.rotate(-rot);g.translate(-X,-Y);
      plume(c,t>8.2);g.restore();
    });
  }
  revealCopy(span(t,8.11,9.25),span(t,8.97,10.18));
}


// BOUNCE. The actual glyph widths determine where the marble lands.
// Each jump is a parabola between the ink tops of two consecutive letters.
function marble(x,y,r,color,compression,angle){
  g.save();
  g.translate(x,y+r*compression);g.scale(1/(1-compression),1-compression);
  const glass=g.createRadialGradient(-r*.39,-r*.48,0,0,0,r);
  glass.addColorStop(0,'white');
  glass.addColorStop(.26,ink(mix(color,[255,255,255],.45)));
  glass.addColorStop(.52,ink(color));
  glass.addColorStop(.88,ink(mix(color,[27,7,86],.57)));
  glass.addColorStop(1,ink(color));
  disk(0,0,r,glass);
  g.save();g.rotate(angle);
  g.clip();
  g.beginPath();g.ellipse(0,0,r*1.12,r*.34,-.2,0,TAU);
  g.lineWidth=r*.094;g.strokeStyle='#fff9';g.stroke();g.restore();
  g.fillStyle='#ffffffb8';
  g.beginPath();g.ellipse(-r*.32,-r*.52,r*.35,r*.127,-.49,0,TAU);g.fill();
  g.restore();
}
function bounce(t,c){
  idlePose(t);
  const width=title.offsetWidth, height=title.offsetHeight;
  const centerX=w/2,centerY=h*.59;
  const scale=min(w*.82/width,h*.35/height);
  const place=span(t,5.38,7.43);
  const grow=span(t,5.87,7.88);
  const first=1.05, step=.49, last=first+(letters.length-1)*step;
  const base=copy.getBoundingClientRect();
  const x0=base.left+title.offsetLeft+width/2;
  const y0=base.top+title.offsetTop+height/2;
  const dx=(centerX-x0)*(1-place),dy=(centerY-y0)*(1-place);
  const radius=height*scale*.111;
  const run=(t-first)/step;
  const heights=[.30,.30,.128,.14,.14,.30,.128,.25,.14];
  const contacts=letters.map((el,i)=>[
    centerX+(el.offsetLeft+el.offsetWidth/2-width/2)*scale,
    centerY-height*scale*heights[i]-radius
  ]);
  // Once the last glyph has been struck, the letters settle into the wordmark.
  revealCopy(1,span(t,6.95,8.28));
  title.style.transform='translate('+dx+'px,'+dy+'px) scale('+lerp(scale,1,place)+')';
  const strength=span(t,0,.56);
  for(let i=0;i<letters.length;i++){
    const el=letters[i];
    const age=max(0,(run-i)*step);
    const hit=sin(age*20)*exp(-age*7.6);
    const pigment=c.dust[(11-i)%4];
    el.style.transformOrigin='50% 75%';
    el.style.transform='translateY('+(.068*height*hit)+'px) scale('+(1+.095*hit)+','+(1-.21*hit)+')';
    el.style.opacity=strength*(.18+.82*span(run,i-.10,i+.17));
    el.style.color=ink(mix(c.light?[18,18,18]:[222,226,227],pigment,
      span(run,i-.06,i+.08)*(1-span(age,.12,.85))));
    if(age>0 && age<.37){
      const [x,y]=contacts[i];
      for(let j=0;j<7;j++){
        const a=PI*(1.05+j*.15);
        const speed=radius*(1.6+5*age)*(1+.2*cos(7*j));
        g.globalAlpha=1-span(age,.03,.37);
        pixel(x+cos(a)*speed,y+radius+sin(a)*speed,radius*.27,pigment,j+age*9,false);
      }
      g.globalAlpha=1;
    }
  }
  let x,y,press;
  const k=clamp(run-floor(run)), idx=max(0,min(7,floor(run)));
  const [sx,sy]=contacts[idx], [ex,ey]=contacts[idx+1];
  const jumpHeight=min(h*.28,width*scale*.24);
  const palette=[...c.dust].reverse();
  if(t<first){
    const f=t/first;
    x=lerp(-radius,contacts[0][0],f);
    y=contacts[0][1]-(1-f*f)*jumpHeight*1.28;
  }else if(t<last){
    x=lerp(sx,ex,k);
    y=lerp(sy,ey,k)-4*k*(1-k)*jumpHeight*(.75+.18*cos(idx*2.1));
    for(let n=12;n>0;n--){
      const p=k-n*.018;
      if(p<=0)continue;
      const ty=lerp(sy,ey,p)-4*p*(1-p)*jumpHeight*(.75+.18*cos(idx*2.1));
      g.globalAlpha=.14*(1-n/13)*span(k,0,.14);
      disk(lerp(sx,ex,p),ty,radius*(1-n/14),ink(sample(palette,run/8)));
    }
    g.globalAlpha=1;
  }else{
    const u=clamp((t-last)/1.7);
    x=lerp(ex,small?w*.5:w*.718,span(u,0,1));
    y=lerp(ey,h*(small ? .393 : .515),u)-4*u*(1-u)*min(.20*h,.35*w);
  }
  press=.23*max(0,1-abs(run-Math.round(run))*7)**2;
  if(t>last+.14 || t<first-.14)press=0;
  if(t<6.57){
    const r=radius*(1-span(t,6.07,6.57));
    marble(x,y,r,sample(palette,clamp(run/8)),press,t*5.8);
  }
  if(grow){
    takePosition(x,y,L*(.024+.976*grow),-2.7,1.9,grow);
    // Keep the opening continuous as the marble narrows into a spinning vane.
    onPaper(span(t,5.87,6.47),()=>plume(c,t>7.44));
  }
}
