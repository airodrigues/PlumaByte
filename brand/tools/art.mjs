import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { openSync } from 'fontkit';

export const read = path => readFileSync(new URL(path, import.meta.url),'utf8');
const engine = read('../../website/feather.js');
const font = openSync(new URL('../fonts/space-grotesk-latin-wght-normal.woff2',import.meta.url));
const paths = read('../pluma.svg').match(/<path[^>]+>/g);
export const page = read('../../website/page.html');
for (const path of paths) if (!page.includes(path)) throw Error('Símbolo divergente');

export const svg = (w,h,content) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${content}</svg>`;
export const rect = (w,h,fill,x=0,y=0,rx=0) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`;
export const group = (content,x,y,k=1) =>
  `<g transform="translate(${x} ${y}) scale(${k})">${content}</g>`;

// Outline the same variable font, weight, tracking and B correction used on the site.
const cache = new Map();
export function type(str, size, fill, x, y, weight=555, spacing=-.045) {
  if (!cache.has(weight)) cache.set(weight,font.getVariation({wght:weight}));
  const f = cache.get(weight);
  const {glyphs,positions} = f.layout(str);
  let pen=0, data='';
  glyphs.forEach((g,i)=>{
    if (str==='PlumaByte' && i===5) pen+=46;
    if (!g.id) throw Error('Glifo ausente em '+str);
    const pos=positions[i];
    if (g.path.commands.length) data+=`<path transform="translate(${pen+pos.xOffset} ${pos.yOffset})" d="${g.path.toSVG()}"/>`;
    pen+=pos.xAdvance+spacing*1000;
  });
  return `<g fill="${fill}" transform="translate(${x} ${y}) scale(${size/1000} ${-size/1000})">${data}</g>`;
}

export function symbol(color, id='prism') {
  if (!['color','neon'].includes(color)) return `<g fill="${color}">${paths.join('')}</g>`;
  const stops = color==='color' ? ['#eb2682','#6333ec','#135be3','#00bfc9'] : ['#ff429a','#9839ff','#326eff','#28fbff'];
  const gradient=`<defs><linearGradient id="${id}" x1="0" y1="1" x2=".85" y2="0">${stops.map((c,i)=>`<stop offset="${[0,.37,.69,1][i]}" stop-color="${c}"/>`).join('')}</linearGradient></defs>`;
  return gradient+`<g fill="url(#${id})">${paths[0]}</g><g fill="${stops[3]}">${paths[1]}</g>`;
}

function section(start,end){
  const a=engine.indexOf(start),b=engine.indexOf(end,a);
  if(a<0||b<0) throw Error('Atualize a extração de '+start);
  return engine.slice(a,b);
}
// Execute only the drawing and geometry functions, with a vector recording context.
const shapes=section('const { sin','let clock =')+
  section('// Barbs are rooted','function scatter(');
const fmt = n => +n.toFixed(2);
const tuple = xy => xy.map(fmt).join(' ');
export function feather(light) {
  let d='', out='', defs='', count=0;
  const colors = {};
  const g={
    globalAlpha:1,
    beginPath(){d=''},
    moveTo(...xy){d='M'+tuple(xy)},
    lineTo(...xy){d+=(d?'L':'M')+tuple(xy)},
    bezierCurveTo(...xy){d+='C'+tuple(xy)},
    closePath(){d+='Z'},
    fillRect(x,y,w,h){out+=`<g opacity="${fmt(this.globalAlpha)}">${rect(fmt(w),fmt(h),this.fillStyle,fmt(x),fmt(y))}</g>`},
    createLinearGradient(x,y,x2,y2){
      const id=(light?'cream':'silver')+(count++);
      let stops='';
      return {
        addColorStop(offset,c){stops+=`<stop offset="${offset}" stop-color="${c}"/>`},
        toString(){
          if(!colors[id]){
            defs+=`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${fmt(x)}" y1="${fmt(y)}" x2="${fmt(x2)}" y2="${fmt(y2)}">${stops}</linearGradient>`;
            colors[id]='url(#'+id+')';
          }
          return colors[id];
        }
      };
    },
    stroke(){out+=`<path d="${d}" stroke="${this.strokeStyle}" stroke-width="${fmt(this.lineWidth)}" opacity="${fmt(this.globalAlpha)}"/>`},
    fill(){
      const val=this.fillStyle;
      const alpha=val.length===9&&val.startsWith('#') ? parseInt(val.slice(7),16)/255 : 1;
      out+=`<path d="${d}" fill="${alpha===1?val:val.slice(0,7)}" opacity="${fmt(this.globalAlpha*alpha)}"/>`;
    }
  };
  const context={g,light,w:1600,h:1100,L:1040,X:472,Y:545,roll:0,sa:Math.sin(-.83),ca:Math.cos(-.83)};
  const palette=runInNewContext(shapes+`
    time=force=phase=flare=0;
    const palette=light?cream:aurora;
    body(palette);shaft(palette);palette;`,context);
  const core=`<defs>${defs}</defs><g fill="none" stroke-linecap="round">${out}</g>`;
  // A compact spray for print, with deliberate margins on every edge.
  const spark=[[805,135,17],[837,154,9],[832,112,13],[857,91,22],[900,108,12],[919,53,15],[937,88,7],[859,49,7],[786,96,8],[903,143,5],[881,74,6],[802,68,4]];
  const pixels = spark.map(([x,y,r],i)=>rect(r,r,'rgb('+palette.dust[[0,2,1,0,2,3,1,0,3,0,2,1][i]]+')',x,y)).join('');
  return {core,art:core+pixels,palette};
}
