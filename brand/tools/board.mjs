import {svg,rect,group,type,symbol} from './art.mjs';

export function sheet([light,dark],background){
  const ink=light.text;
  const small=(str,x,y,fill=ink)=>type(str,18,fill,x,y,555,.09);
  let art=rect(1600,1200,'#fffdf7');
  art+=rect(800,616,light.bg);
  art+='<defs><clipPath id="panel">'+rect(800,616,'white',800,0)+'</clipPath></defs>';
  art+='<g clip-path="url(#panel)">'+group(background(dark,800,616),800,0)+'</g>';
  art+=group(symbol(ink),70,56,1.08);
  art+=small('IDENTIDADE VISUAL     /     01',172,92);
  art+=type('PlumaByte',132,ink,58,312);
  art+=type('Light software. Big impact.',35,ink,69,397,380,-.026);
  art+=type('Space Grotesk',25,ink,70,545,555,-.02);
  art+=type('555    /    380    /    450',22,'#514f49',452,545,450,0);
  art+=group(dark.art,877,-3,.62);
  art+=small('SÍMBOLO',70,689);
  art+=small('ASSINATURAS',874,689);
  const variants=[['#000000','#fffdf7'],['#dce0eb','#080b1b'],['color','#f6f3e9'],['neon','#080b1b']];
  variants.forEach(([fg,bg],i)=>{
    const x=70+173*i;
    art+=rect(154,154,bg,x,728,28);
    art+=group(symbol(fg,'mark'+i),x+24,761,1.6);
  });
  art+=group(symbol('color','board'),872,718,1.46)+type('PlumaByte',79,ink,990,786);
  art+=group(symbol(ink),872,827,.92)+type('PlumaByte',50,ink,945,870);
  art+=rect(1460,1,'#d6d2c7',70,931);
  for(const [idx,t] of [light,dark].entries()){
    const x=70+idx*800;
    art+=small(t.label.toUpperCase(),x,993);
    const swatches=[t.bg,t.text,...(idx?['#28FBFF','#326EFF','#9839FF','#F6269E']:['#00BFC9','#135BE3','#6333EC','#EB2682'])];
    swatches.forEach((hex,i)=>{
      art+=rect(104,72,hex,x+112*i,1023,9);
      art+=type(hex,19,ink,x+112*i,1130,500,-.01);
    });
  }
  return svg(1600,1200,art);
}
