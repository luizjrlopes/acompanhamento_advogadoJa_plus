window.pvRender=async(id,st,w,alternate=false)=>{
 let f=document.getElementById('pv-frame');if(!f){f=document.createElement('iframe');f.id='pv-frame';document.body.append(f)}
 f.style.cssText=`position:fixed;left:0;top:0;border:0;width:${w}px;height:844px;z-index:2147483647;background:white`;
 const p=pages[id];if(!p)throw Error('Tela inexistente '+id);prepareAssets(p);current=id;state=st;
 session={...clone(sessionDefaults),notifications:clone(notificationSeed),activeArea:'client'};path=null;stepIndex=-1;entityRef=null;
 const s=selectCompatible(p,st,true);if(!s||s.id!==st)throw Error('Estado inexistente '+id+'/'+st);
 data=clone(p.data.values||{});if(s.previewValues)data={...data,...clone(s.previewValues)};local=clone(p.data.local||{});local.menuOpen=/menu aberto/i.test(s.name||'');if(alternate)local.menuOpen=!local.menuOpen;
 const ctx={...s.sourceContext,...project(p)};
 return new Promise((ok,no)=>{const timer=setTimeout(()=>no(Error('Timeout')),10000);ScreenRenderer.renderScreen(f,C,p,s.id,{width:w,stylesheetURL:css,interactive:true,data:clone(data),local:clone(local),context:ctx,onRendered:async fd=>{try{await fd.fonts.ready;await Promise.all([...fd.images].map(i=>i.decode().catch(()=>{})));clearTimeout(timer);ok({width:fd.documentElement.clientWidth,menu:!!fd.querySelector('[aria-label="Abrir menu"]'),height:Math.max(fd.documentElement.scrollHeight,844+Math.max(0,...[...fd.querySelectorAll("*")].filter(e=>["auto","scroll"].includes(fd.defaultView.getComputedStyle(e).overflowY)).map(e=>e.scrollHeight-e.clientHeight))),text:fd.body.innerText})}catch(e){clearTimeout(timer);no(e)}}})});
};
