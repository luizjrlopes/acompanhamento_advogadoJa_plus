from pathlib import Path
import os,sys,json,shutil
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]/'prototipo';sys.path.insert(0,str(root));from exportar import export,assemble
out=Path(sys.argv[1])/'rendered.jsonl'; temp=Path(sys.argv[1])/'fresh.html';export(temp)
html=temp.read_text(encoding='utf-8'); marker='window.VisualizadorEstado=Object.freeze('
helper=r'''
window.captureReview=async(items)=>{const results=[]; const f=document.createElement('iframe'); f.style.cssText='position:fixed;left:-3000px;top:0;border:0;height:844px';document.body.append(f);
function wideBreakpoint(structure){
 const limits=Object.values(structure.styles.rules).flatMap(rule=>(rule.responsive||[]).map(item=>item.minWidth).filter(width=>width>=700));
 return limits.length?Math.min(...limits):700;
}
function capture(p,s,w,ctx,d,l){return new Promise((ok,no)=>{f.style.width=w+'px';let timer=setTimeout(()=>no(Error('Timeout '+p.identity.id+'/'+s.id)),5000);ScreenRenderer.renderScreen(f,C,p,s.id,{width:w,stylesheetURL:css,interactive:true,data:clone(d),local:clone(l),context:ctx,onRendered:fd=>{clearTimeout(timer);for(const e of fd.querySelectorAll('input,select,textarea')){if(e.tagName==='SELECT'){for(const op of e.options)op.toggleAttribute('selected',op.selected)}else if(e.tagName==='TEXTAREA')e.textContent=e.value;else if(e.type==='checkbox'||e.type==='radio')e.toggleAttribute('checked',e.checked);else if(e.type!=='file'&&e.type!=='password')e.setAttribute('value',e.value)}const a=[...fd.body.querySelectorAll('*')];ok({html:fd.body.innerHTML,styles:a.map(n=>n.getAttribute('style')),signature:a.map(n=>n.tagName+'|'+(n.dataset.nodeRef||'')).join(';'),actual:fd.documentElement.clientWidth,menu:!!fd.querySelector('[aria-label="Abrir menu"]')})}})})}
for(const [id,st] of items){const p=pages[id];prepareAssets(p);current=id;state=st;session={...clone(sessionDefaults),notifications:clone(notificationSeed),activeArea:'client'};path=null;stepIndex=-1;entityRef=null;const s=selectCompatible(p,st,true);if(!s||s.id!==st)throw Error('Estado '+id+'/'+st);data=clone(p.data.values||{});if(s.previewValues)data={...data,...clone(s.previewValues)};local=clone(p.data.local||{});local.menuOpen=/menu aberto/i.test(s.name||'');const ctx={...s.sourceContext,...project(p)};const wideFrom=wideBreakpoint(p.structure.find(item=>item.id===s.structureRef));const widths=[320,390,540,Math.max(720,wideFrom)];let views=[];for(const w of widths)views.push(await capture(p,s,w,ctx,data,local));if(views.some((v,i)=>v.actual!==widths[i]))throw Error('Viewport '+id+'/'+st+': '+views.map(x=>x.actual));let menuViews=null;if(views[1].menu){const other={...local,menuOpen:!local.menuOpen};menuViews=[];for(const w of widths)menuViews.push(await capture(p,s,w,ctx,data,other))}results.push({id,st,wideFrom,views,menuViews,menuOpen:local.menuOpen});}f.remove();return results;};
'''
assert marker in html;html=html.replace(marker,helper+'\n'+marker,1)
m=assemble();items=[(id,s['id']) for id,p in m['contract']['pages'].items() for s in p['states']];print('items',len(items),flush=True)
with sync_playwright() as w:
 browser_path=os.environ.get('AJ_REVIEW_CHROMIUM') or shutil.which('chromium')
 b=w.chromium.launch(executable_path=browser_path,headless=True,args=['--no-sandbox']);p=b.new_page(viewport={'width':1440,'height':1000});errs=[];p.on('pageerror',lambda e:errs.append(str(e)));p.set_content(html,wait_until='load');p.wait_for_function('window.captureReview && window.VisualizadorEstado && document.getElementById("loading").hidden');
 with out.open('w',encoding='utf-8') as f:
  for i in range(0,len(items),20):
   rows=p.evaluate('(items)=>captureReview(items)',items[i:i+20]);
   for row in rows:f.write(json.dumps(row,ensure_ascii=False,separators=(',',':'))+'\n')
   f.flush();print('captured',min(i+20,len(items)), 'errors',errs[:2],flush=True)
 b.close()
 if errs: raise RuntimeError('Erros de navegador: '+str(errs))
