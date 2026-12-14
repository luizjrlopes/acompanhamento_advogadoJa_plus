"""Validação somente leitura. Sem autorização implícita nem atualização de referência."""
import argparse, hashlib, json, pathlib, tempfile, zipfile, subprocess, sys, os, shutil, io
from concurrent.futures import ProcessPoolExecutor
C=pathlib.Path(__file__).resolve().parent; ROOT=C.parent
sha=lambda b:hashlib.sha256(b).hexdigest()
def read(p):return json.loads(p.read_text(encoding='utf-8'))
def sources(root):
 p=root/'prototipo'; out={}
 for folder in ('telas','componentes','estilos','motores','dados','assets'):
  for f in (p/folder).rglob('*'):
   if f.is_file() and '__pycache__' not in f.parts:out[f.relative_to(root).as_posix()]=f.read_bytes()
 for n in ('index.html','exportar.py'):
  f=p/n
  if f.is_file():out[f.relative_to(root).as_posix()]=f.read_bytes()
 return out
def differences(a,b,path=''):
 if type(a)!=type(b):yield path,a,b
 elif isinstance(a,dict):
  for k in sorted(a.keys()|b.keys()):
   p=path+'/'+k.replace('~','~0').replace('/','~1')
   if k not in a or k not in b:yield p,a.get(k,'[ausente]'),b.get(k,'[ausente]')
   else:yield from differences(a[k],b[k],p)
 elif isinstance(a,list):
  for i in range(max(len(a),len(b))):
   if i>=len(a) or i>=len(b):yield path+'/'+str(i),a[i] if i<len(a) else '[ausente]',b[i] if i<len(b) else '[ausente]'
   else:yield from differences(a[i],b[i],path+'/'+str(i))
 elif a!=b:yield path,a,b
def page_states(root):
 cat=read(root/'prototipo/dados/catalogo_telas.json');return {p['arquivo']:(p['id'],[s['id'] for s in read(root/'prototipo'/p['arquivo'])['states']]) for p in cat['pages']}
def render_html(root,dest):
 subprocess.run([sys.executable,str(root/'prototipo/exportar.py'),str(dest)],check=True,stdout=subprocess.DEVNULL)
 h=dest.read_text(encoding='utf-8'); marker='window.VisualizadorEstado=Object.freeze('
 if marker not in h:raise RuntimeError('Motor incompatível com captura')
 dest.write_text(h.replace(marker,(C/'captura.js').read_text(encoding='utf-8')+'\n'+marker,1),encoding='utf-8')
def visual_sequencial(old,new,items,widths,output):
 from playwright.sync_api import sync_playwright
 from PIL import Image,ImageChops
 with tempfile.TemporaryDirectory() as t, sync_playwright() as w:
  t=pathlib.Path(t); browser=w.chromium.launch(executable_path=os.environ.get('AJ_REVIEW_CHROMIUM') or shutil.which('chromium'),headless=True,args=['--no-sandbox']); pages=[]; errors=[]
  for i,r in enumerate((old,new)):
   f=t/f'{i}.html';render_html(r,f);p=browser.new_page(viewport={'width':1440,'height':1000},device_scale_factor=1);p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(f.read_text(encoding='utf-8'),wait_until='load');p.wait_for_function('window.pvRender && window.VisualizadorEstado && document.getElementById("loading").hidden');pages.append(p)
  count=0;diff=[]
  for id,st in items:
   for width in widths:
    for alternate in (False,True):
     vals=[p.evaluate('x=>pvRender(...x)',[id,st,width,alternate]) for p in pages]
     if alternate and not any(v['menu'] for v in vals):continue
     if any(v['width']!=width for v in vals):raise RuntimeError('Viewport divergente')
     # Captura também o conteúdo abaixo da dobra, por blocos de viewport.
     for y in range(0,max(v['height'] for v in vals),844):
      imgs=[]
      for p in pages:
       p.frame_locator('#pv-frame').locator('html').evaluate('(e,y)=>{e.ownerDocument.defaultView.scrollTo(0,y);for(const n of e.querySelectorAll("*")){if(["auto","scroll"].includes(e.ownerDocument.defaultView.getComputedStyle(n).overflowY))n.scrollTop=y}}',y)
       imgs.append(Image.open(io.BytesIO(p.locator('#pv-frame').screenshot(animations='disabled'))).convert('RGB'))
      count+=1; delta=ImageChops.difference(*imgs); bbox=delta.getbbox()
      if bbox or vals[0]!=vals[1]:
       entry={'tela':id,'estado':st,'largura':width,'menu_alternativo':alternate,'scroll':y,'bbox':bbox,'texto_ou_geometria':vals[0]!=vals[1]};diff.append(entry)
       if output and bbox:
        output.mkdir(parents=True,exist_ok=True);key=f'{id}-{st}-{width}-{int(alternate)}-{y}';imgs[0].save(output/(key+'-referencia.png'));imgs[1].save(output/(key+'-atual.png'));delta.save(output/(key+'-diff.png'))
  browser.close()
  if errors:raise RuntimeError(str(errors))
  return count,diff
def visual(old,new,items,widths,output,processos=1):
 # Blocos contiguos mantem a ordem original do relatorio; cada processo isola os dois documentos.
 if processos==1 or len(items)<2:
  return visual_sequencial(old,new,items,widths,output)
 size=(len(items)+processos-1)//processos
 blocos=[items[i:i+size] for i in range(0,len(items),size)]
 with ProcessPoolExecutor(max_workers=min(processos,len(blocos))) as pool:
  tarefas=[pool.submit(visual_sequencial,old,new,bloco,widths,output) for bloco in blocos]
  resultados=[t.result() for t in tarefas]
 return sum(n for n,_ in resultados),[entrada for _,diff in resultados for entrada in diff]

def main():
 p=argparse.ArgumentParser();p.add_argument('--visual',action='store_true');p.add_argument('--tela',action='append',default=[]);p.add_argument('--imagens',type=pathlib.Path);p.add_argument('--relatorio',type=pathlib.Path);p.add_argument('--processos',type=int,choices=range(1,5),default=1,help='Processos isolados para comparacao visual (1 a 4)');p.add_argument('--resumo',action='store_true',help='Resume a saida; o relatorio mantem todos os detalhes');a=p.parse_args(); contract=read(C/'contrato.json');report={'contrato_sha256':sha((C/'contrato.json').read_bytes()),'estrutura':'APROVADA','visual':'PENDENTE','divergencias':[],'capturas_comparadas':0}
 with tempfile.TemporaryDirectory() as t:
  old=pathlib.Path(t);z=zipfile.ZipFile(C/'referencia.zip');expected=contract['arquivos'];base={n:z.read(n) for n in z.namelist()}
  if {k:sha(v) for k,v in base.items()}!=expected:raise SystemExit('Referência corrompida ou divergente do contrato')
  z.extractall(old);current=sources(ROOT); report['fontes_atuais']={k:sha(v) for k,v in current.items()}; changed=[k for k in sorted(base.keys()|current.keys()) if base.get(k)!=current.get(k)]
  for k in changed:
   item={'arquivo':k,'referencia':sha(base[k]) if k in base else None,'atual':sha(current[k]) if k in current else None}
   if k.endswith('.json') and k in base and k in current:
    try:item['campos']=[{'caminho':x,'antes':y,'depois':v} for x,y,v in differences(json.loads(base[k]),json.loads(current[k]))]
    except ValueError:pass
   report['divergencias'].append(item)
  if changed:report['estrutura']='REPROVADA'
  if a.visual:
   try:
    before=page_states(old);after=page_states(ROOT);all_ids={v[0] for v in before.values()}|{v[0] for v in after.values()};affected={v[0] for mapping in (before,after) for k,v in mapping.items() if 'prototipo/'+k in changed};shared=any(not k.startswith('prototipo/telas/') for k in changed)
    selected=all_ids if shared else affected|set(a.tela)
    report['escopo_visual']={'criterio':'todas_as_telas_fonte_compartilhada' if shared else 'telas_alteradas_e_solicitadas','fontes_compartilhadas':[k for k in changed if not k.startswith('prototipo/telas/')],'telas_alteradas':sorted(affected),'telas_solicitadas':sorted(set(a.tela))}
    if not selected:raise RuntimeError('Indique --tela ID para teste visual sem alterações')
    report['telas_verificadas']=sorted(selected);report['larguras']=contract['larguras']
    if not selected<=all_ids:raise RuntimeError('Tela desconhecida')
    bs={(i,s) for i,ss in before.values() if i in selected for s in ss};ns={(i,s) for i,ss in after.values() if i in selected for s in ss};report['estados_adicionados_ou_removidos']=sorted(bs^ns,key=str)
    count,diff=visual(old,ROOT,sorted(bs&ns,key=str),contract['larguras'],a.imagens,a.processos);report.update(capturas_comparadas=count,divergencias_visuais=diff,visual='REPROVADA' if diff or bs^ns else 'APROVADA')
   except Exception as e:report.update(visual='PENDENTE',erro_visual=str(e))
 report['resultado']='APROVADO' if report['estrutura']=='APROVADA' and report['visual']=='APROVADA' else 'BLOQUEADO'
 out=json.dumps(report,ensure_ascii=False,indent=2); display={k:v for k,v in report.items() if k!='fontes_atuais'}
 if a.resumo:
  display={k:v for k,v in display.items() if k not in ('divergencias','divergencias_visuais','telas_verificadas')}
  display.update(total_fontes_divergentes=len(report['divergencias']),total_divergencias_visuais=len(report['divergencias_visuais']) if 'divergencias_visuais' in report else None,total_telas=len(report.get('telas_verificadas',[])))
 print(json.dumps(display,ensure_ascii=False,indent=2))
 if a.relatorio:a.relatorio.write_text(out+'\n',encoding='utf-8')
 return 0 if report['resultado']=='APROVADO' else 1
if __name__=='__main__':sys.exit(main())
