import {readFileSync,writeFileSync} from 'node:fs';
import {Script} from 'node:vm';
const url=file=>new URL(file,import.meta.url);
const read=(file,enc='utf8')=>readFileSync(url(file),enc);
const data=(path,mime)=>'data:'+mime+';base64,'+read('../../brand/'+path,'base64');
const icons=JSON.parse(read('icons.json'));
const icon=key=>`<svg class="pb-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[key]}"/></svg>`;
const license=read('../../brand/fonts/OFL-Space-Grotesk.txt');
const tokens={
  logo:read('../../brand/pluma.svg').replace('#dce0eb','currentColor').trim(),
  light:data('kit/plumas/pluma-cream-512.png','image/png'),
  dark:data('kit/plumas/pluma-silver-512.png','image/png'),
  favicon:data('kit/web/favicon.svg','image/svg+xml'),
  system:read('system.css').replace('../../brand/fonts/space-grotesk-latin-wght-normal.woff2',data('fonts/space-grotesk-latin-wght-normal.woff2','font/woff2'))+'\n/* '+license+' */',
  gallery:read('gallery.css'),
  iconGrid:Object.keys(icons).map(key=>'<button data-icon="'+key+'">'+icon(key)+key+'</button>').join(''),
  js:read('showcase.js'),
};
new Script(tokens.js);
const cardIcons={buttons:'cursor',fields:'mail',selection:'sliders',badges:'checkring',navigation:'nav',feedback:'bell',data:'table',settings:'settings',typography:'layers',foundations:'palette',icons:'grid'};
const html=read('page.html').replace('<!-- @license@ -->','')
  .replace(/<article id="(\w+)"([^>]*)>\s*<h3>(.*?)<\/h3>/g,(_,id,attrs,name)=>
    `<article id="${id}" class="pb-card${attrs.includes('wide')?' wide':''}" ${attrs.trim().replace('class="wide" ','')}>
     <div class="card-head"><h3>${icon(cardIcons[id])}${name}</h3><button class="code" aria-label="HTML">${icon('code')}</button></div>`)
  .replace(/\[([^\[\]|]+)\|([^\[\]|]+)\]/g,(_,en,pt)=>`<span data-en="${en}" data-pt="${pt}">${en}</span>`)
  .replace(/@(\w+)@/g,(_,name)=>{
    if(name in tokens)return tokens[name];
    if(name in icons)return icon(name);
    throw Error(name);
  });
if(process.argv.includes('--check')){
  if(read('index.html')!==html)throw Error('Regenere o design system');
  console.log('Design System atualizado.');
}else writeFileSync(url('index.html'),html);
