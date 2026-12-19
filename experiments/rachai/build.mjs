import { readFileSync, writeFileSync } from 'node:fs';
import { Script } from 'node:vm';
const url = file => new URL(file, import.meta.url);
const read = (file, format='utf8') => readFileSync(url(file), format);
const icons = JSON.parse(read('icons.json'));
const css = read('comanda.css').replace('./dm-sans.woff2','data:font/woff2;base64,'+read('dm-sans.woff2','base64'));
const data = {
  CSS: css+'\n/* '+read('dm-sans-LICENSE.txt')+' */',
  Gallery: read('gallery.css').replace('turma-1.webp','data:image/webp;base64,'+read('turma-1.webp','base64')),
  Script: read('gallery.js'),
  Icons: Object.entries(icons).map(([name,svg])=>'<button title="'+name+'" aria-label="Copiar SVG '+name+'">'+svg+'</button>').join(''),
  License: read('lucide-LICENSE.txt'), ...icons
};
new Script(data.Script);
const html = read('page.html').replace(/@(\w+)@/g,(_,key)=>{
  if(!data[key]) throw Error(key);
  return data[key];
});
if(process.argv.includes('--check')){
  if(html!==read('index.html'))throw Error('Atualize o HTML do Rachaí');
} else writeFileSync(url('index.html'),html);
