const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
const icon = name => $('.grade [title="'+name+'"] svg').outerHTML;
const money = (n, digits=0) => 'R$ '+n.toLocaleString('pt-BR',{minimumFractionDigits:digits,maximumFractionDigits:digits});
const groups = {
  'Papel e tipografia':'papel folha folha-2 tinta tinta-2 tinta-3',
  'Contornos e ações':'pauta pauta-forte caneta caneta-forte caneta-suave sobre-caneta',
  'Saldos e interação':'receber receber-suave pagar pagar-suave foco sobre-via',
  'Selos':'via-amarela via-amarela-suave via-rosa via-rosa-suave',
  'Gráficos':'p0 p1 p2 p3 p4 p5'
};
let timer;
function notify(message){
  clearTimeout(timer);
  $('#toast').textContent=message;
  timer=setTimeout(()=>$('#toast').textContent='',2000);
}
async function copy(value,message){
  try{await navigator.clipboard.writeText(value);notify(message)}
  catch{prompt('Copie o conteúdo',value)}
}
function theme(mode){
  document.documentElement.dataset.tema=mode;
  all('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===mode));
  const css=getComputedStyle(document.documentElement);
  $('#amostras').innerHTML=Object.entries(groups).map(([label,list])=>{
    const samples=list.split(' ').map(name=>{
      const hex=css.getPropertyValue('--'+name).trim().toUpperCase();
      return '<button class="amostra" title="--'+name+'"><i style="background:'+hex+'"></i>'+name+'<code>'+hex+'</code></button>';
    });
    return '<h3>'+label+'</h3><div class="cores">'+samples.join('')+'</div>';
  }).join('');
}
const key='rachai.design.tema';
let saved;
try{saved=localStorage.getItem(key)}catch{}
theme(saved || (matchMedia('(prefers-color-scheme: dark)').matches?'escuro':'claro'));
all('[data-mode]').forEach(b=>b.onclick=()=>{
  theme(b.dataset.mode);
  try{localStorage.setItem(key,b.dataset.mode)}catch{}
});
$('#amostras').onclick=e=>{
  const hex=e.target.closest('button')?.querySelector('code').textContent;
  if(hex)copy(hex,hex+' copiado');
};
all('.grade button').forEach(b=>b.onclick=()=>copy(icon(b.title),'SVG copiado'));
$('#baixar').onclick=()=>{
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob([$('#original').textContent],{type:'text/css'}));
  link.download='rachai-comanda.css';
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
};

const names=['Moringa','Você','Tufão','Joana'];
const payments=[
  [0,0,0,800,0,0,150,0],
  [160,0,0,0,300,450,0,0],
  [0,0,150,0,100,400,0,0],
  [0,50,0,0,0,400,0,100]
];
const sum=row=>row.reduce((a,b)=>a+b,0);
const totals=payments.map(sum);
const days=payments[0].map((_,i)=>sum(payments.map(row=>row[i])));
const render=(selector,items,fn)=>$(selector).innerHTML=items.map(fn).join('');
render('.comanda-barra',totals,(n,i)=>`<span class="comanda-barra__seg" style="flex:${n};background:var(--p${i})"></span>`);
render('.comanda-legenda',totals,(n,i)=>`<div class="comanda-legenda__item"><span class="comanda-legenda__ponto" style="background:var(--p${i})"></span><span class="comanda-legenda__nome">${names[i]}</span><span class="comanda-legenda__valor">${money(n,2)}</span></div>`);
render('.graficos__dias',days,(n,i)=>`<div class="graficos__dia-col"><span class="graficos__dia-valor">${money(n)}</span><div class="graficos__dia-barra ${n===Math.max(...days)?'graficos__dia-barra--pico':n<sum(days)/days.length?'graficos__dia-barra--medio':''}" style="height:${Math.max(10,n*84/Math.max(...days))}px"></div><span class="graficos__dia-rotulo">${i+7} dez</span></div>`);
const percent=n=>100*n/Math.max(...totals)+'%';
render('.graficos__pessoas',totals,(n,i)=>`<div class="graficos__pessoa-linha"><span class="graficos__pessoa-nome">${names[i]}</span><div class="graficos__pessoa-trilho"><div class="graficos__pessoa-barra" style="width:${percent(n)};background:var(--p${i})"></div><div class="graficos__pessoa-media" style="left:${percent(sum(totals)/4)}"></div></div><span class="graficos__pessoa-valor">${money(n)}</span></div>`);
$('.graficos__matriz').innerHTML='<thead><tr><th></th>'+days.map((_,i)=>'<th>'+(7+i)+' dez</th>').join('')+'</tr></thead><tbody>'+payments.map((row,i)=>'<tr><th>'+names[i]+'</th>'+row.map(n=>n?'<td>'+money(n)+'</td>':'<td class="vazio-celula">—</td>').join('')+'</tr>').join('')+'</tbody>';
render('#avatares',Array.from({length:8}),(_,i)=>`<span class="avatar rosto" style="background-position:${i%4*100/3}% ${Math.floor(i/4)*100/3}%"></span>`);
const item=(symbol,title,detail,amount,cls='')=>`<div class="compra"><span class="icone-categoria">${icon(symbol)}</span><span><strong>${title}</strong><small>${detail}</small></span><b class="${cls}">${money(amount,2)}</b></div>`;
const lists=[
  '<h3>14 de dezembro</h3>'+item('ReceiptText','Empréstimo','Joana pagou · 1 pessoa',100)+'<h3>13 de dezembro</h3>'+item('Utensils','Almoço','Moringa pagou · 4 pessoas',150),
  '<h3>Saldo de cada pessoa</h3>'+[150,28.33,-110,-68.33].map((n,i)=>item('Wallet',names[i],n>0?'Recebe':'Paga',Math.abs(n),n>0?'credito':'debito')).join(''),
  '<h3>Seus acertos</h3>'+item('ArrowRight','Tufão','Paga a você',18.33,'credito')+item('ArrowRight','Joana','Paga a você',10,'credito')
];
function tab(index){
  all('.pulso__abas button').forEach((b,i)=>b.setAttribute('aria-pressed',index===i));
  $('#lista').innerHTML=lists[index];
}
tab(0);
all('.pulso__abas button').forEach((b,i)=>b.onclick=()=>tab(i));
$('.comanda-saldo').onclick=()=>tab(2);
all('.barra button').forEach(b=>b.onclick=()=>{
  $('.barra [aria-current]').removeAttribute('aria-current');
  b.setAttribute('aria-current','page');
  $('#selecao').textContent='Aba selecionada · '+b.textContent;
});
$('#valor').oninput=e=>{
  const ok=Number(e.target.value.replace(',','.'))>0;
  $('#erro').hidden=ok;
  e.target.parentElement.classList.toggle('campo--erro',!ok);
  e.target.setAttribute('aria-invalid',!ok);
};
function show(title,content,action='Fechar'){
  $('#titulo').textContent=title;
  $('#conteudo').innerHTML=content;
  $('#ok').textContent=action;
  $('dialog').showModal();
}
const field=(label,value)=>`<label class="campo"><span class="campo__rotulo">${label}</span><input class="campo__entrada" value="${value}"></label>`;
all('.nova').forEach(b=>b.onclick=()=>show('Nova despesa',field('Descrição','Almoço')+field('Valor','R$ 150,00'),'Simular despesa'));
$('#grupo').onclick=()=>show('Novo grupo',field('Nome','Maresias'),'Simular criação');
$('#excluir').onclick=()=>show('Excluir despesa?','Almoço · R$ 150,00','Simular exclusão');
$('#detalhes').onclick=()=>show('Almoço','Moringa pagou R$ 150,00 para 4 pessoas em 13 de dezembro.');
$('.comanda-resumo__pessoas').onclick=()=>show('Participantes',$('.comanda-legenda').outerHTML);
$('dialog').onclose=()=>{
  if($('dialog').returnValue==='ok' && $('#ok').textContent!=='Fechar')notify('Simulação concluída');
};
