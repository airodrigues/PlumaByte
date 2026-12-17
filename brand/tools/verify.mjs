import {strict as assert} from 'node:assert';
import {readFileSync, readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {Script} from 'node:vm';
import sharp from 'sharp';
import {unzipSync} from 'fflate';
const base=new URL('../kit/',import.meta.url);
const get=file=>readFileSync(new URL(file,base));
const manifest=JSON.parse(get('manifest.json'));
const names=new Set(manifest.map(x=>x.path));
assert.equal(names.size,manifest.length);
const files=unzipSync(get('../PlumaByte-Brand-Kit.zip'));
assert.equal(Object.keys(files).length,names.size+2);
const onDisk=readdirSync(base,{recursive:true,withFileTypes:true}).filter(e=>e.isFile());
assert.equal(onDisk.length,names.size+2);
for(const [path,bytes] of Object.entries(files)){
  assert.match(path,/^PlumaByte\//);
  assert(get(path.slice(10)).equals(bytes),path);
}
for(const name of ['index.html','studio.html']){
  const html=get(name).toString();
  assert.doesNotMatch(html,/@(MARK|FONT|DATA|GUIDE)@/);
  new Script(html.match(/<script>([\s\S]*?)<\/script>/)[1]);
  for(const [,file] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
    if(!file.match(/^(?:https:|#|data:|')/))get(file);
  }
}
for(const {path,w,h,size,sha256} of manifest) {
  const data=get(path);
  assert.equal(data.length,size,path);
  assert.equal(createHash('sha256').update(data).digest('hex'),sha256,path);
  if(/\.(svg|png|webp|jpg)$/.test(path)){
    const img=sharp(data);
    const meta=await img.metadata();
    assert.equal(meta.width,w,path);assert.equal(meta.height,h,path);
    if(path.endsWith('.svg'))assert.doesNotMatch(data.toString(),/NaN|undefined|<image|<script/);
    if(path.includes('.appiconset/')||path.startsWith('google-play/play-')&&!path.endsWith('.svg'))assert.equal(meta.channels,3,path);
    if(path.startsWith('google-play/icon-')){
      assert.equal(meta.channels,4);assert.equal(w,512);assert.equal(h,512);assert(size<=1048576);
    }
    if(path.startsWith('google-play/developer-'))assert.deepEqual([w,h],[4096,2304]);
    if(path.startsWith('google-play/play-'))assert.deepEqual([w,h],[1024,500]);
    if(path.includes('.appiconset/'))assert.deepEqual([w,h],[1024,1024]);
    if(path.endsWith('.png')&&/^(plumas|assinaturas|simbolos|interface)\//.test(path)){
      assert(meta.hasAlpha,path);
      const alpha=await img.extractChannel('alpha').raw().toBuffer();
      assert(alpha.some(x=>x>0)&&alpha.includes(0),path);
      if(path.startsWith('plumas/')||path.startsWith('assinaturas/')){
        for(let x=0;x<w;x++)assert(!alpha[x]&&!alpha[(h-1)*w+x],path+' vertical');
        for(let y=0;y<h;y++)assert(!alpha[y*w]&&!alpha[y*w+w-1],path+' horizontal');
      }
    }
  }
  if(path.endsWith('.ico')){
    assert.equal(data.readUInt16LE(2),1);
    const n=data.readUInt16LE(4);
    assert(n>=6);
    for(let i=0;i<n;i++){
      const p=6+16*i,off=data.readUInt32LE(p+12),len=data.readUInt32LE(p+8);
      const frame=await sharp(data.subarray(off,off+len)).metadata();
      assert.equal(frame.width,data[p]||256);assert.equal(frame.height,frame.width);
    }
  }
  if(path.endsWith('Contents.json'))get(path.replace('Contents.json',JSON.parse(data).images[0].filename));
  if(path.endsWith('.webmanifest'))JSON.parse(data).icons.forEach(e=>get('web/'+e.src));
  if(path.endsWith('.ase')){
    assert.equal(data.toString('ascii',0,4),'ASEF');
    let end=12;
    for(let i=0;i<data.readUInt32BE(8);i++)end+=6+data.readUInt32BE(end+2);
    assert.equal(end,data.length);
  }
}
console.log('Acervo verificado · '+names.size+' itens, '+Object.keys(files).length+' arquivos no ZIP');
