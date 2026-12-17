import {svg,rect,group,symbol,read} from './art.mjs';
export async function mobile({themes,add,render,appIcon,json}) {
  for (const t of themes) {
    const {id,bg,label,mode}=t;
    const icon=appIcon(t);
    const play=await render('google-play/icon-'+id+'-512.png',icon,512,'Ícone Google Play · '+label,id);
    if(play.length>1024*1024) throw Error('Google Play 1 MB');
    const folder='apple/'+label+'.appiconset/';
    await render(folder+'PlumaByte.png',icon,1024,'Ícone iOS · '+label,id,{rgb:bg});
    add(folder+'Contents.json',json({
      images:[{filename:'PlumaByte.png',idiom:'universal',platform:'ios',size:'1024x1024'}],
      info:{author:'xcode',version:1}
    }),'Catálogo Xcode · '+label,id);
    const art=group(symbol(mode),512-33*.0108*1024,512-27*.0108*1024,.0108*1024);
    for(const [layer,title,content] of [['foreground','Símbolo',art],['background','Fundo',rect(1024,1024,bg)]]){
      const v=svg(1024,1024,content);
      const file='apple/layers/'+id+'-'+layer;
      add(file+'.svg',v,title+' · Icon Composer · '+label,id,{w:1024,h:1024});
      await render(file+'.png',v,1024,title+' · Icon Composer · '+label,id);
    }
    // 108 dp per layer. All corners fit within the central 66 dp circle.
    const k=.74;
    const content=group(symbol(mode),54-33*k,54-27*k,k);
    add('android/'+id+'/foreground.svg',svg(108,108,content),'Camada adaptativa · '+label,id,{w:108,h:108});
    const root='android/'+id+'/res/';
    for(const [density,factor] of [['mdpi',1],['hdpi',1.5],['xhdpi',2],['xxhdpi',3],['xxxhdpi',4]]){
      await render(root+'mipmap-'+density+'/pb_foreground.png',svg(108,108,content),108*factor,'Adaptativo · '+label+' · '+density,id);
      const legacy=svg(108,108,rect(102,102,bg,3,3,22)+group(symbol(mode),15.06,22.14,1.18));
      await render(root+'mipmap-'+density+'/pb_launcher.png',legacy,48*factor,'Clássico · '+label+' · '+density,id);
    }
    const paths=[...read('../pluma.svg').matchAll(/<path d="([^"]+)"/g)].map(m=>m[1]);
    const vector=`<vector xmlns:android="http://schemas.android.com/apk/res/android" android:width="108dp" android:height="108dp" android:viewportWidth="108" android:viewportHeight="108">
  <group android:translateX="29.58" android:translateY="34.02" android:scaleX="0.74" android:scaleY="0.74">
    ${paths.map(path=>'<path android:fillColor="#FFFFFFFF" android:pathData="'+path+'"/>').join('\n    ')}
  </group>
</vector>`;
    add(root+'drawable/pb_mono.xml',vector,'Ícone temático · '+label,id);
    add(root+'values/pb_colors.xml','<resources><color name="pb_background">'+bg+'</color></resources>','Fundo Android · '+label,id);
    for(const version of [26,33]){
      const xml=`<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
  <background android:drawable="@color/pb_background"/>
  <foreground android:drawable="@mipmap/pb_foreground"/>${version===33?'\n  <monochrome android:drawable="@drawable/pb_mono"/>':''}
</adaptive-icon>`;
      add(root+'mipmap-anydpi-v'+version+'/pb_launcher.xml',xml,'Android API '+version+' · '+label,id);
    }
    for(const [device,w,h] of [['android',1080,1920],['iphone',1206,2622],['iphone-large',1320,2868],['ipad',2064,2752]]){
      const panel=svg(w,h,rect(w,h,bg)+group(symbol(mode),w*.065,h*.05,w*.00155)+
        `<text x="19%" y="8%" fill="${t.text}" font-family="Space Grotesk, sans-serif" font-size="${w*.046}">PlumaByte</text>
<text x="6.5%" y="16%" fill="${t.text}" font-family="Space Grotesk, sans-serif" font-weight="bold" font-size="${w*.066}">Your feature title</text>
<g id="replace-with-screenshot">
<rect x="6.5%" y="21%" width="87%" height="76%" fill="${t.text}" opacity=".06" rx="35"/>
<text x="50%" y="60%" text-anchor="middle" fill="${t.text}" font-family="sans-serif" font-size="${w*.037}">Place real app screenshot here</text>
</g>`);
      add('modelos/'+device+'-'+id+'.svg',panel,'Modelo editável · '+device+' · '+label,id,{w,h});
    }
  }
}
