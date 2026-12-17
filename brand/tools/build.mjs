import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {join,dirname} from 'node:path';
import sharp from 'sharp';
import {Resvg} from '@resvg/resvg-js';
import {createHash} from 'node:crypto';
import {read,page,svg,rect,group,type,symbol,feather} from './art.mjs';
import {mobile} from './mobile.mjs';

sharp.cache(false);
const base=fileURLToPath(new URL('../kit/',import.meta.url));
const entries=[];
function write(path,bytes,meta) {
  const file=join(base,path);
  fs.mkdirSync(dirname(file),{recursive:true});
  const data=Buffer.from(bytes);
  fs.writeFileSync(file,data);
  if(meta) entries.push({path,...meta,size:data.length,sha256:createHash('sha256').update(data).digest('hex')});
}
const json = data=>JSON.stringify(data,null,2)+'\n';
function add(path,data,name,theme='neutral',info={}) {
  write(path,data,{name,theme,...info});
}
function vector(path,w,h,art,name,theme){
  const s=svg(w,h,art);
  add(path+'.svg',s,name,theme,{w,h});
  return s;
}
async function render(path,s,w,name,theme,options={}) {
  const img=new Resvg(s,{fitTo:{mode:'width',value:w}}).render();
  let job=sharp(img.pixels,{raw:{width:img.width,height:img.height,channels:4}});
  if(options.rgb) job=job.flatten({background:options.rgb}).removeAlpha();
  else job=job.ensureAlpha();
  if(path.endsWith('.jpg')) job=job.jpeg({quality:95,chromaSubsampling:'4:4:4'});
  else if(path.endsWith('.webp')) job=job.webp({quality:94,alphaQuality:100});
  else job=job.png({compressionLevel:6});
  const {data,info}=await job.toBuffer({resolveWithObject:true});
  add(path,data,name,theme,{w:info.width,h:info.height});
  return data;
}
function ico(images) {
  const header=Buffer.alloc(6+16*images.length);
  header.writeUInt16LE(1,2);
  header.writeUInt16LE(images.length,4);
  let offset=header.length;
  images.forEach((b,i)=>{
    const k=6+16*i;
    header[k]=header[k+1]=b.readUInt32BE(16)%256;
    header.writeUInt16LE(1,k+4);header.writeUInt16LE(32,k+6);
    header.writeUInt32LE(b.length,k+8);header.writeUInt32LE(offset,k+12);
    offset+=b.length;
  });
  return Buffer.concat([header,...images]);
}

const light=feather(true),dark=feather(false);
const themes=[
  {id:'cream',label:'Cream',bg:'#F6F3E9',text:'#181816',sub:'#181816',accent:'#6333EC',mode:'color',...light},
  {id:'silver',label:'Silver',bg:'#080B1B',text:'#DCE0EB',sub:'#C5CBD9',accent:'#28FBFF',mode:'neon',...dark}
];
const hex = arr=>'#'+arr.map(v=>v.toString(16).padStart(2,'0')).join('').toUpperCase();
const colors=themes.map(t=>({
  name:t.label,
  colors:{
    background:t.bg, title:t.text, tagline:t.sub, hint:t.id==='cream'?t.text:'#BDC5D6',
    shaft:hex(t.palette.stem),
    ...Object.fromEntries(['a','b','dust'].flatMap((k,j)=>t.palette[k].map((v,i)=>[['upper','lower','pixel'][j]+'-'+(i+1),hex(v)])))
  }
}));
add('cores/plumabyte.json',json(colors),'Paleta dos dois temas');
// Adobe Swatch Exchange. Each color block is named and uses normalized sRGB.
function ase(){
  const blocks=[];
  for(const t of colors) for(const [name,hex] of Object.entries(t.colors)){
    const label=Buffer.from(t.name+' '+name+'\0','utf16le').swap16();
    const block=Buffer.alloc(26+label.length);
    block.writeUInt16BE(1);block.writeUInt32BE(block.length-6,2);
    block.writeUInt16BE(label.length/2,6);label.copy(block,8);
    const p=8+label.length;
    block.write('RGB ',p);
    for(let i=0;i<3;i++)block.writeFloatBE(parseInt(hex.slice(i*2+1,i*2+3),16)/255,p+4+i*4);
    block.writeUInt16BE(2,p+16);
    blocks.push(block);
  }
  const header=Buffer.alloc(12);
  header.write('ASEF');header.writeUInt16BE(1,4);header.writeUInt32BE(blocks.length,8);
  return Buffer.concat([header,...blocks]);
}
add('cores/plumabyte.ase',ase(),'Amostras Adobe');
add('cores/plumabyte.css',colors.map(({name,colors})=>
  (name==='Cream'?':root, ':'')+'[data-theme="'+name+'"] {\n'+Object.entries(colors).map(([k,v])=>'  --pb-'+k+': '+v+';').join('\n')+'\n}').join('\n'),'Variáveis CSS');
add('cores/plumabyte.gpl','GIMP Palette\nName: PlumaByte\nColumns: 7\n#\n'+colors.flatMap(t=>Object.entries(t.colors).map(([k,v])=>
  v.slice(1).match(/../g).map(x=>parseInt(x,16).toString().padStart(3)).join(' ')+'  '+t.name+' '+k)).join('\n')+'\n','Paleta GIMP e Inkscape');
add('cores/plumabyte.csv','Tema,Token,HEX,R,G,B\n'+colors.flatMap(t=>Object.entries(t.colors).map(([k,v])=>
  [t.name,k,v,...v.slice(1).match(/../g).map(x=>parseInt(x,16))].join(','))).join('\n')+'\n','Tabela HEX e RGB');

for(const file of fs.readdirSync(new URL('../fonts/',import.meta.url))){
  const title=file.toLowerCase().includes('space')?'Space Grotesk':'Plus Jakarta Sans';
  add('fontes/'+file,fs.readFileSync(new URL('../fonts/'+file,import.meta.url)),(file.endsWith('txt')?'Licença · ':'Fonte web · ')+title);
}

const styles=[
  ['black','Preto puro','#000000','cream'],['ink','Ink','#181816','cream'],
  ['white','Branco','#FFFFFF','silver'],['silver','Prata','#DCE0EB','silver'],
  ['color','Cor em fundo claro','color','cream'],['neon','Cor em fundo escuro','neon','silver']
];
for (const [id,name,fill,theme] of styles){
  const tone=fill.startsWith('#')?fill:(theme==='cream'?'#181816':'#DCE0EB');
  const s=vector('simbolos/pluma-'+id,660,540,group(symbol(fill),0,0,10),'Símbolo · '+name,theme);
  for (const size of [32,64,256,1024]){
    const sq=svg(108,108,group(symbol(fill),21,27));
    await render('simbolos/pluma-'+id+'-'+size+'.png',size<=64?svg(72,72,group(symbol(fill),3,9)):sq,size,'Símbolo quadrado · '+name,theme);
  }
  const word = type('PlumaByte',200,tone,10,165);
  const signatures=[
    ['horizontal',1230,230,group(symbol(fill),10,23,3.4)+group(word,235,0),'Horizontal'],
    ['vertical',1050,672,group(symbol(fill),290,18,7.1)+group(word,34,430),'Vertical'],
  ];
  if(fill.startsWith('#')) signatures.push(['nome',1000,230,word,'Nome']);
  for(const [kind,w,h,art,title] of signatures){
    const file='assinaturas/'+kind+'-'+id,label=title+' · '+name;
    const v=vector(file,w,h,art,label,theme);
    await render(file+'.png',v,w*2,label,theme);
  }
}

function background(t,w,h){
  const isDark=t.id==='silver';
  return rect(w,h,t.bg)+`<defs><radialGradient id="light"><stop stop-color="${isDark?'#136688':'#B9AC83'}" stop-opacity="${isDark?.48:.08}"/><stop offset="1" stop-color="${t.bg}" stop-opacity="0"/></radialGradient><radialGradient id="dusk"><stop stop-color="#622BB3" stop-opacity="${isDark?.36:0}"/><stop offset="1" stop-color="${t.bg}" stop-opacity="0"/></radialGradient></defs>`+
  `<ellipse cx="${w*.8}" cy="${h*.3}" rx="${w*.48}" ry="${h*.8}" fill="url(#light)"/><ellipse cx="${w*.45}" cy="${h*.95}" rx="${w*.5}" ry="${h*.8}" fill="url(#dusk)"/>`;
}
function banner(t,w,h,compact=false){
  const unit=compact?Math.min(w/1280,h/570):Math.min(w/1160,h/580);
  return svg(w,h,background(t,w,h)+group(
    type('PlumaByte',102,t.text,-504,9)+type('Light software. Big impact.',27,t.sub,-498,70,380,-.026)
    +group(t.art,24,-254,.51),w/2,h/2,unit));
}
function appIcon(t,k=.0108){
  return svg(1024,1024,rect(1024,1024,t.bg)+group(symbol(t.mode),512-33*k*1024,512-27*k*1024,k*1024));
}

for(const t of themes){
  const {id,label}=t;
  const signature=group(symbol(t.mode),12,30,3.3)+type('PlumaByte',195,t.text,248,162)+type('Light software. Big impact.',53,t.sub,259,260,380,-.026);
  const signed=vector('assinaturas/slogan-'+id,1220,296,signature,'Com slogan · '+label,id);
  await render('assinaturas/slogan-'+id+'.png',signed,2440,'Com slogan · '+label,id);
  const f='plumas/pluma-'+id;
  const v=vector(f,1000,1000,t.art,'Pluma com pixels · '+label,id);
  const core=vector(f+'-clean',1000,1000,t.core,'Pluma sem pixels · '+label,id);
  await render(f+'-clean.png',core,2048,'Pluma sem pixels · '+label,id);
  for (const n of [512,1024,2048,4096]) await render(f+'-'+n+'.png',v,n,'Pluma com pixels · '+label,id);
  await render(f+'.webp',v,1600,'Pluma para web · '+label,id);
  await render(f+'.jpg',svg(1000,1000,background(t,1000,1000)+t.art),2048,'Pluma com fundo · '+label,id,{rgb:t.bg});
  const icon=appIcon(t);
  add('web/icon-'+id+'.svg',icon,'Ícone quadrado · '+label,id,{w:1024,h:1024});
  const frames=[];
  for (const n of [16,24,32,48,64,128,180,192,256,512,1024]){
    const file='web/'+(n===180?'apple-touch-icon-':'icon-')+id+'-'+n+'.png';
    const png=await render(file,icon,n,(n===180?'Apple Touch':'Ícone')+' · '+label,id,{rgb:t.bg});
    if(n<=256 && n!==180 && n!==192) frames.push(png);
  }
  add('web/plumabyte-'+id+'.ico',ico(frames),'Windows · '+label,id);
  await render('web/maskable-'+id+'-512.png',appIcon(t,.009),512,'PWA com máscara · '+label,id,{rgb:t.bg});
  for(const [name,title,w,h] of [
    ['social','Compartilhamento',1200,630],['cover','Capa panorâmica',1500,500],['desktop','Fundo de tela',3840,2160],
    ['play','Destaque Google Play',1024,500],['developer','Cabeçalho de desenvolvedor',4096,2304]
  ]){
    const store=['play','developer'].includes(name);
    const path=(store?'google-play/':'midia/')+name+'-'+id;
    const art=banner(t,w,h,store);
    if(name==='play'||name==='social') add(path+'.svg',art,title+' · '+label,id,{w,h});
    await render(path+'.jpg',art,w,title+' · '+label,id,{rgb:t.bg});
    if (name==='play'||name==='social') await render(path+'.png',art,w,title+' · '+label,id,{rgb:t.bg});
  }
  await render('midia/avatar-'+id+'.png',appIcon(t,.0098),1080,'Avatar · '+label,id,{rgb:t.bg});
}
const favicon=decodeURIComponent(page.match(/href="data:image\/svg\+xml,([^"]+)"/)[1]).replace('viewBox=',"width='40' height='40' viewBox=").replaceAll("'",'"');
add('web/favicon.svg',favicon,'Favicon oficial', 'silver',{w:40,h:40});
const fav=[];
for(const n of [16,32,48,64,128,256]) fav.push(await render('web/favicon-'+n+'.png',favicon,n,'Favicon oficial','silver'));
add('web/favicon.ico',ico(fav),'Favicon oficial multirresolução','silver');
add('web/site.webmanifest',json({name:'PlumaByte',short_name:'PlumaByte',start_url:'/',display:'standalone',background_color:'#F6F3E9',theme_color:'#F6F3E9',icons:['icon-cream-192','icon-cream-512','maskable-cream-512'].map(n=>({src:n+'.png',sizes:n.endsWith('192')?'192x192':'512x512',type:'image/png',purpose:n.startsWith('maskable')?'maskable':'any'}))}),'Manifesto de exemplo');

const icons=[
  ['moon','Lua',24,page.match(/class="line moon"[^>]*>(.*?)<\/svg>/)[1]],
  ['sun','Sol',24,page.match(/class="line sun"[^>]*>(.*?)<\/svg>/)[1]],
  ['pause','Pausa',20,'<path d="M5 3h3v14H5zm7 0h3v14h-3z"/>',true],
  ['play','Reproduzir',20,'<path d="M5 2l12 8-12 8z"/>',true],
  ['fullscreen','Ampliar',20,'<path d="M3 8V3h5m4 0h5v5m0 4v5h-5m-4 0H3v-5"/>'],
  ['exit','Restaurar',20,'<path d="M8 3v5H3m14 0h-5V3m0 14v-5h5M3 12h5v5"/>'],
  ['mouse','Mouse',26,group(page.match(/id="hint"><svg[^>]*>(.*?)<\/svg>/)[1],4,0)],
];
for (const [id,title,n,shape,solid] of icons){
  const attrs=solid?'fill="currentColor"':'fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"';
  const v=vector('interface/'+id,n,n,'<g '+attrs+'>'+shape+'</g>',title,'cream');
  for(const [style,fill,theme] of [['black','#181816','cream'],['white','#FFFFFF','silver']]){
    await render('interface/'+id+'-'+style+'.png',v.replaceAll('currentColor',fill),96,title,theme);
  }
}
await mobile({themes,add,render,appIcon,json});
const {sheet}=await import('./board.mjs');
const poster=sheet(themes,background);
await render('midia/identidade.png',poster,2400,'Mapa da identidade','neutral',{rgb:'#ffffff'});
write('manifest.json',json(entries));
if(!process.argv.includes('--assets-only')) await import('./package.mjs');
console.log(entries.length,'recursos gráficos e auxiliares');
