'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const body=document.body, popup=$('#popup'), search=$('#search'), cards=all('article');
let pt=false, timer, progressTimer, page=0, order=0, onConfirm;
const t=(en,br)=>pt?br:en;
const icon=name=>document.querySelector('[data-icon="'+name+'"] svg').outerHTML;
function toast(text){
  clearTimeout(timer);
  $('#toast').textContent=text;
  timer=setTimeout(()=>$('#toast').textContent='',2800);
}
function download(name,text,type){
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
function css(){return $('#system').textContent}
$('#cssDownload').onclick=()=>download('plumabyte-v2.css',css(),'text/css');
async function copy(text){
  try{await navigator.clipboard.writeText(text);toast(t('Copied to clipboard','Copiado para a área de transferência'))}
  catch{window.prompt(t('Copy this text','Copie o texto'),text)}
}
function palette(){
  const vars=getComputedStyle(body);
  const accent=['accent','Action','Ação'];
  const items=[['bg','Canvas','Fundo'],['surface','Surface','Superfície'],['ink','Ink','Texto'],['text','Muted','Secundário'],accent,['tint','Tint','Realce'],['soft','Track','Trilho'],['line','Divider','Divisória'],['good','Success','Sucesso'],['warn','Warning','Atenção'],['bad','Error','Erro'],['info','Info','Info']];
  const samples=list=>list.map(([key,en,br])=>{
    const color=vars.getPropertyValue('--'+key).trim().toUpperCase();
    return '<button title="'+t('Copy','Copiar')+' '+color+'"><i style="--color:'+color+'"></i>'+t(en,br)+'<small>'+color+'</small></button>';
  }).join('');
  $('.swatches').innerHTML=samples(items);
  $('.chart-colors').innerHTML=samples(Array.from({length:6},(_,i)=>['p'+i,'Series '+(i+1),'Série '+(i+1)]));
}
$('#foundations').onclick=e=>{const b=e.target.closest('.swatches button');if(b)copy(b.querySelector('small').textContent)};
$('.iconGrid').onclick=e=>{
  const b=e.target.closest('button');
  if(b)copy(b.querySelector('svg').outerHTML.replace('class="pb-icon"','xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round"'));
};
const store={get(key){try{return localStorage.getItem('pb.ui.v2.'+key)}catch{return null}},
  set(key,v){try{localStorage.setItem('pb.ui.v2.'+key,v)}catch{}}};
const scheme=matchMedia('(prefers-color-scheme: dark)');
function theme(name){
  body.dataset.theme=name;
  all('[data-palette]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.palette===name));
  palette();
}
all('[data-palette]').forEach(b=>b.onclick=()=>{theme(b.dataset.palette);store.set('theme',b.dataset.palette)});
scheme.addEventListener('change',()=>{if(!store.get('theme'))theme(scheme.matches?'Dark':'Light')});
function language(lang){
  pt=lang==='pt-BR';document.documentElement.lang=lang;$('#language').value=lang;
  for(const b of all('[data-en]'))b.textContent=pt?b.dataset.pt:b.dataset.en;
  $('#lang span').textContent=t('EN','PT');
  $('#lang').title=t('Português','English');$('#lang').setAttribute('aria-label',$('#lang').title);
  search.placeholder=t('Search...','Buscar...');
  for(const [key,en,br] of [['search','Search components','Buscar componentes'],['prev','Previous page','Página anterior'],['next','Next page','Próxima página'],['close','Close','Fechar']]){
    $('#'+key).setAttribute('aria-label',t(en,br));
  }
  for(const [selector,en,br] of [['.bar .pb-tabs','Theme','Tema'],['nav','Sections','Seções'],['[data-action=favorite]','Favorite','Favoritar'],['progress','Export','Exportar'],['#views','Files','Arquivos'],['#quality','Quality','Qualidade']]){
    $(selector).setAttribute('aria-label',t(en,br));
  }
  all('.code').forEach(b=>{
    b.title=t('View HTML','Ver HTML');b.setAttribute('aria-label',b.title+' · '+b.previousElementSibling.textContent);
  });
  all('[data-icon]').forEach(b=>b.title=t('Copy SVG','Copiar SVG'));
  palette();table();filter();
}
$('#language').onchange=e=>{store.set('lang',e.target.value);language(e.target.value)};
$('#lang').onclick=()=>{const target=t('pt-BR','en');store.set('lang',target);language(target)};
const clean=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function filter(){
  const q=clean(search.value.trim());
  cards.forEach(c=>c.hidden=!clean(c.dataset.tags+' '+c.textContent).includes(q));
  $('#empty').hidden=cards.some(c=>!c.hidden);
}
search.oninput=()=>{filter();window.scrollTo(0,0)};
search.onkeydown=e=>{
  if(e.key==='Enter'){
    menu(false);
    const first=cards.find(card=>!card.hidden);
    (first||$('#empty')).scrollIntoView();
    first?.querySelector('.code').focus({preventScroll:true});
  }
};
function menu(open){
  $('#side').classList.toggle('open',open);$('#openNav').setAttribute('aria-expanded',open);
}
$('#openNav').onclick=()=>menu(!$('#side').classList.contains('open'));
all('nav a,.brand,footer a').forEach(a=>a.addEventListener('click',()=>{
  search.value='';filter();menu(false);
  all('nav a').forEach(l=>l.classList.toggle('current',l.hash===a.hash));
}));
document.addEventListener('click',e=>{
  if(!e.target.closest('#side,#openNav'))menu(false);
  if(!e.target.closest('.pb-menu'))$('.pb-menu').open=false;
});
document.addEventListener('keydown',e=>{
  if(popup.open)return;
  if(e.key==='Escape'){menu(false);$('.pb-menu').open=false;search.value='';filter()}
  if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)){
    e.preventDefault();if(matchMedia('(max-width:1050px)').matches)menu(true);search.focus();
  }
});
function show(title,contents,confirm,callback,danger=false){
  $('#dialogTitle').textContent=title;$('#content').replaceChildren(contents);
  $('#confirm').textContent=confirm;$('#confirm').classList.toggle('danger',danger);
  $('#dismiss').hidden=!callback;onConfirm=callback;
  if(danger)$('#confirm').classList.remove('primary');else $('#confirm').classList.add('primary');
  popup.showModal();
  const input=popup.querySelector('input');if(input)input.focus();
}
$('#close').onclick=$('#dismiss').onclick=()=>popup.close();
$('#confirm').onclick=()=>{
  const input=popup.querySelector('input');if(input&&!input.reportValidity())return;
  popup.close();onConfirm?.();
};
function htmlPreview(card){
  const sample=card.cloneNode(true);
  sample.querySelector('.card-head').remove();
  sample.querySelectorAll('[data-en]').forEach(span=>span.replaceWith(span.textContent));
  sample.querySelectorAll('input').forEach(i=>{i.toggleAttribute('checked',i.checked);if(i.type==='range')i.setAttribute('value',i.value)});
  const code='<div class="pb" data-theme="'+body.dataset.theme+'">\n'+sample.outerHTML.trim()+'\n</div>';
  const info=document.createElement('div'),note=document.createElement('p'),block=document.createElement('pre');
  note.textContent=t('Use with plumabyte.css. Demo behavior is separate.','Use com plumabyte.css. As interações da demo ficam no JavaScript.');
  block.textContent=code;info.append(note,block);
  show(card.querySelector('h3').innerText,info,t('Copy HTML','Copiar HTML'),()=>copy(code));
}
all('.code').forEach(b=>b.onclick=()=>htmlPreview(b.closest('article')));
const viewFile=()=>$('#viewName').textContent;
function action(b){
  const fromMenu=b.closest('.pb-menu');
  if(fromMenu)fromMenu.open=false;
  switch(b.dataset.action){
    case 'add':{
      const label=document.createElement('label'),input=document.createElement('input');
      label.className='pb-field';label.textContent=t('Folder name','Nome da pasta');input.className='pb-input';
      input.required=true;input.maxLength=40;input.pattern='.*\\S.*';input.value=t('New folder','Nova pasta');label.append(input);
      show(t('Create folder','Criar pasta'),label,t('Create','Criar'),()=>toast(t('Demo folder created','Pasta criada na demo')+' · '+input.value));break;
    }
    case 'remove':
      show(t('Delete sample file?','Excluir arquivo de exemplo?'),t('This simulation leaves your real files untouched.','Esta simulação preserva seus arquivos reais.'),t('Delete','Excluir'),()=>toast(t('Demo completed','Simulação concluída')),true);break;
    case 'details':
      show(t('File details','Detalhes do arquivo'),fromMenu?viewFile():t('Sample actions are local. Download exports the PlumaByte symbol.','As ações são locais. Baixar exporta o símbolo da PlumaByte.'),'OK');break;
    case 'download':
      download('PlumaByte.svg',$('.brand svg').outerHTML.replace('currentColor',getComputedStyle(body).getPropertyValue('--ink').trim()),'image/svg+xml');break;
    case 'favorite':b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');break;
    case 'copyName':copy(viewFile());break;
    case 'save':toast(t('Changes saved in this demo','Alterações salvas na demo'));break;
    case 'cancel':toast(t('Action canceled','Ação cancelada'));break;
  }
}
all('[data-action]').forEach(b=>b.onclick=()=>action(b));
$('#email').oninput=e=>{
  const bad=!e.target.validity.valid;$('#error').hidden=!bad;e.target.setAttribute('aria-invalid',bad);
};
$('#quality').oninput=e=>$('#qualityValue').textContent=e.target.value+'%';
function progress(n){
  $('progress').value=n;$('#percent').textContent=n+'%';
}
$('#run').onclick=()=>{
  clearInterval(progressTimer);progress(0);
  if(reduce()){progress(100);toast(t('Export complete','Exportação concluída'));return}
  progressTimer=setInterval(()=>{
    const value=Math.min(100,$('progress').value+2);progress(value);
    if(value===100){clearInterval(progressTimer);toast(t('Export complete','Exportação concluída'))}
  },50);
};
all('#views button').forEach((b,i)=>b.onclick=()=>{
  all('#views button').forEach(item=>item.setAttribute('aria-pressed',item===b));
  $('#viewName').textContent=['PlumaByte.svg','Palette.json','Cream.png'][i];
});
const files=[['PlumaByte.svg','3 KB',0],['Aurora.png','2.3 MB',1],['Brand kit.zip','35 MB',2],['Cream.jpg','107 KB',0],['DM-Sans.woff2','36 KB',0],['Palette.json','1 KB',1]];
function table(){
  const rows=files.slice(),states=[t('Ready','Pronto'),t('Syncing','Sincronizando'),t('Pending','Pendente')];
  if(order)rows.sort((a,b)=>a[0].localeCompare(b[0])*order);
  $('th').setAttribute('aria-sort',order===1?'ascending':order===-1?'descending':'none');
  $('tbody').innerHTML=rows.slice(page*3,page*3+3).map(([name,size,state])=>'<tr><td>'+icon(/png|jpg/.test(name)?'image':'file')+name+'</td><td><span class="pb-badge '+['good','info','warn'][state]+'">'+states[state]+'</span></td><td>'+size+'</td><td>'+name.split('.').pop().toUpperCase()+'</td></tr>').join('');
  $('#range').textContent=(page*3+1)+'–'+(page*3+3)+t(' of ',' de ')+rows.length;
  $('#prev').disabled=!page;$('#next').disabled=page===1;
}
$('#sort').onclick=()=>{order=order===1?-1:1;page=0;table()};
$('#next').onclick=()=>{page=1;table()};$('#prev').onclick=()=>{page=0;table()};
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const reduce=()=>motion.matches||$('#motion').checked;
function applyMotion(){
  body.dataset.motion=reduce()?'reduce':'normal';
  if(reduce()&&progressTimer){clearInterval(progressTimer);progress(100)}
}
$('#motion').onchange=applyMotion;
function syncMotion(){
  $('#motion').disabled=motion.matches;$('#motion').checked=motion.matches;applyMotion();
}
motion.addEventListener('change',syncMotion);syncMotion();
$('#big').onchange=e=>body.classList.toggle('big',e.target.checked);
$('#reset').onclick=()=>{
  clearInterval(progressTimer);progressTimer=null;progress(64);syncMotion();
  all('article input').forEach(i=>{
    if(i.id==='motion')return;
    if(['checkbox','radio'].includes(i.type))i.checked=i.defaultChecked;
    else i.value=i.defaultValue;
  });
  $('#format').selectedIndex=0;$('#qualityValue').textContent='75%';$('#email').oninput({target:$('#email')});
  body.classList.remove('big');$('[data-action=favorite]').setAttribute('aria-pressed',false);
  all('details').forEach(d=>d.open=false);$('#views button').click();
  page=order=0;table();search.value='';filter();toast(t('Demos reset','Exemplos restaurados'));
};
const savedTheme=store.get('theme');
theme(['Light','Dark'].includes(savedTheme)?savedTheme:(scheme.matches?'Dark':'Light'));
language(store.get('lang')==='en'?'en':'pt-BR');
