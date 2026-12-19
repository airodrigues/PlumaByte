import {readFileSync, writeFileSync} from 'node:fs';
import {Script} from 'node:vm';

const file = name => new URL(name,import.meta.url);
const read = name => readFileSync(file(name),'utf8');
const site = name => read('../../website/'+name);
const patch = (source, changes) => changes.reduce((s,[from,to])=>{
  if(s.split(from).length!==2) throw Error('Verifique o marcador '+from);
  return s.replace(from,()=>to);
},source);

// Reuse the official artwork and hand the canvas back after the selected film.
const art = patch(read('base-feather.js'),[
  ['if (!paused && e.isPrimary) brush(e);','if (!inFilm() && !paused && e.isPrimary) brush(e);'],
  ['if (paused) return;', 'if (inFilm() || paused) return;'],
  ['e.target.tagName !== "BUTTON"', '!e.target.matches("button,input,select")'],
  ['canvas.width = layer.width', 'wordMap = null;\n  canvas.width = layer.width'],
  ['    pose(f);\n    path();', '    if (f.u + f.seed * .12 > unfurl) continue;\n    pose(f);\n    path();'],
  ['    let t = i / n;', '    let t = i / n * min(1, unfurl);'],
  ['function wake() {',[read('sequence.js'),read('flights.js'),read('trio.js'),'function wake() {'].join('\n')],
  ['  const dt = previous ?', '  nextFilm();\n  if (inFilm() && project(ms)) return;\n  const dt = previous ?'],
  ['connectTheme(find("#theme")','const chooseTheme = connectTheme(find("#theme")'],
  ['\nresize();','\nstartMotion();\nresize();']
]);
new Script(art);
const html = patch(read('base-page.html'),[
  ['PlumaByte · Light software. Big impact.', 'PlumaByte Motion · Light software. Big impact.'],
  ['</style>',read('motion.css')+'\n</style>'],
  ['<header>',read('stage.html')+'\n<header>'],
  ['<div id="controls">',`<label id="films">
    <select id="film" aria-label="Choose animation">
      <option value="gift">The Gift</option>
      <option value="origami">Origami</option>
      <option value="eclipse">Eclipse</option>
      <option value="bounce">Bounce</option>
      <option value="drift">Drift</option>
      <option value="signature">Signature</option>
      <option value="pixels">Pixels</option>
    </select>
    <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>
  </label>
  <div id="controls">`],
  ['<footer>','<footer><button id="replay" title="Replay intro"><svg viewBox="0 0 24 24"><path d="M3 11a9 9 0 1 1 2.2 7M3 4v7h7"/></svg>Replay</button>'],
  ['<svg class="line moon"','<span id="mode"></span><svg class="line moon"'],
  ['@THEME@',site('theme.js').replace('plumabyte.theme','plumabyte.motion.theme')],
  ['@ART@',art],
  ...['SPACE','FONT','OFLSPACE','OFL'].map((key,i)=>['@'+key+'@',readFileSync(file('../../brand/fonts/'+[
    'space-grotesk-latin-wght-normal.woff2','plus-jakarta-sans-latin-wght-normal.woff2',
    'OFL-Space-Grotesk.txt','OFL-Plus-Jakarta-Sans.txt'][i]), i<2?'base64':'utf8')])
]);
if(process.argv.includes('--check')){
  if(read('index.html')!==html)throw Error('Atualize o HTML do Motion');
}else writeFileSync(file('index.html'),html);
