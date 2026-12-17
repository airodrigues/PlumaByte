import { readFileSync,writeFileSync } from 'node:fs';
import { zipSync } from 'fflate';
import { createHash } from 'node:crypto';
import { read } from './art.mjs';
import { marked } from 'marked';

const kit=file=>new URL('../kit/'+file,import.meta.url);
const font=readFileSync(kit('fontes/space-grotesk-latin-wght-normal.woff2')).toString('base64');
const mark=[...read('../pluma.svg').matchAll(/<path d="([^"]+)"/g)].map(m=>m[1]).join(' ');
const entries=JSON.parse(read('../kit/manifest.json')).filter(e=>e.path.includes('/'));
const colors=JSON.parse(read('../kit/cores/plumabyte.json'));
function tool(file,name,content){
  writeFileSync(kit(file),content);
  entries.push({path:file,name,theme:'neutral',size:Buffer.byteLength(content),sha256:createHash('sha256').update(content).digest('hex')});
}
tool('guia.md','Guia de uso',read('guia.md'));
tool('studio.html','Estúdio de capturas',read('studio.html').replace('@FONT@',font).replace('@MARK@',mark));
writeFileSync(kit('manifest.json'),JSON.stringify(entries,null,2)+'\n');
const guide='<div class="memo">'+marked.parse(read('guia.md'))+'</div>';
writeFileSync(kit('index.html'),read('gallery.html').replace('@FONT@',font).replace('@DATA@',JSON.stringify({entries,colors})).replace('@GUIDE@',()=>guide));
const archive={};
for(const name of [...entries.map(e=>e.path),'index.html','manifest.json']){
  archive['PlumaByte/'+name]=[readFileSync(kit(name)),{level:/\.(png|ico|webp|jpg|woff2)$/.test(name)?0:6,mtime:new Date(2026,11,16)}];
}
writeFileSync(new URL('../PlumaByte-Brand-Kit.zip',import.meta.url),zipSync(archive));
console.log(entries.length,'arquivos catalogados e ZIP atualizado');
