"""Ferramentas locais de governança; sem rede e sem dependências obrigatórias."""
from pathlib import Path
import json, hashlib, subprocess, sys, importlib.util, re, os
ROOT=Path(__file__).resolve().parents[1]; P=ROOT/'prototipo'; C=ROOT/'controle'; G=ROOT/'governanca'
H=C/'06_Central_de_Evolucao/data.json'; MAN=G/'manifesto.json'
MOD={'components':('01_Componentes','component-data'),'blocks':('02_Definicoes','embedded-study'),'decisions':('03_Central_de_Decisoes','embedded-data'),'questions':('04_Questionario','embedded-data'),'review':('05_Revisao_Visual','index-data')}
def read(p): return json.loads(Path(p).read_text(encoding='utf-8'))
def write(p,d):
 p=Path(p); tmp=p.with_suffix(p.suffix+'.tmp'); tmp.write_text(json.dumps(d,ensure_ascii=False,indent=2 if p.parent==G or p==H else None,separators=None if p.parent==G or p==H else (',',':'))+'\n',encoding='utf-8'); tmp.replace(p)
def mod(k):
 f,key=MOD[k]; return read(C/f/'data.json')[key]
def save(k,value):
 f,key=MOD[k]; p=C/f/'data.json'; d=read(p); d[key]=value; write(p,d)
def sha(p): return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def digest(v): return hashlib.sha256(json.dumps(v,sort_keys=True,ensure_ascii=False,separators=(',',':')).encode()).hexdigest()
def load_export():
 sys.path.insert(0,str(P)); from exportar import assemble; from docs.gerar_contrato import resolve
 m=assemble(); m['contract']=resolve(m['contract'],m['assets']); return m

def pairs(pages): return {(i,s['id']) for i,p in pages.items() for s in p['states']}
def visual_signature(m):
 return digest({'contract':m['contract'],'groups':m['groups'],'journeys':m['journeys'],'meta':m['meta'],'blocks':m['blocks'],'lab':m['lab'],'assets':[digest(a) for a in m['assets']], 'files':{x:sha(P/x) for x in ('estilos/tela.css','motores/motor_tela.js','motores/motor_visualizador.js')}})
def tracked():
 excluded={H.relative_to(ROOT).as_posix(),MAN.relative_to(ROOT).as_posix(),'controle/shared/offline.js'}
 out={}
 for p in ROOT.rglob('*'):
  if not p.is_file() or p.is_symlink(): continue
  rel=p.relative_to(ROOT); k=rel.as_posix()
  if k in excluded or any(x in ('.git','__pycache__','node_modules','.venv','venv','.dart_tool','build','.next','.pytest_cache') for x in rel.parts) or p.suffix in ('.tmp','.pyc') or k.startswith('prototipo/dist/'): continue
  out[k]=sha(p)
 return dict(sorted(out.items()))
def changes(before,after): return [{'arquivo':k,'operacao':'adicionado' if k not in before else 'excluido' if k not in after else 'alterado'} for k in sorted(set(before)|set(after)) if before.get(k)!=after.get(k)]
def run(*args): subprocess.run([sys.executable,*map(str,args)],cwd=ROOT,check=True)
def offline_expected():
 paths=['data.json','shared/module.css','shared/tree-adapter.js','shared/embedded.css']
 for m in read(C/'data.json'): paths += [m['folder']+'/'+f for f in ('index.html','style.css','app.js','data.json')]
 return '/* GERADO - não editar. */\nwindow.AJ_OFFLINE='+json.dumps({p:(C/p).read_text(encoding='utf-8') for p in paths},ensure_ascii=True,separators=(',',':'))+';\n'
def journey_refs(js):
 for j in js:
  for r in j['paths']:
   for s in r['steps']: yield j['id'],r['id'],s['pageRef'],s.get('stateRef',0)
def question_pages(pages, meta, questions, blocks, journeys):
 result={}
 for id,page in pages.items():
  info=meta[id]
  observed=[item['text'] for item in info.get('observedScenarios', [])
            if isinstance(item.get('text'),str) and item['text'].strip()]
  result[id]={**info,'states':len(page['states']),'occ':[],
              'blocks':[],'questions':[],'observed':observed[:3]}
 for journey,route,id,state in journey_refs(journeys):
  if id in result:result[id]['occ'].append({'j':journey,'p':route,'s':state})
 for block in blocks:
  for id in block['pageRefs']:
   if id in result:result[id]['blocks'].append(block['id'])
 for question in questions:
  for id in question.get('pages',[]):
   if id in result:result[id]['questions'].append(question['id'])
 return result

def refs(n):
 if isinstance(n,dict):
  if isinstance(n.get('componentRef'),str):yield n['componentRef']
  for v in n.values():yield from refs(v)
 elif isinstance(n,list):
  for v in n:yield from refs(v)
def uses(p,components):
 found=set(refs(p['structure'])); queue=list(found)
 while queue:
  for k in refs(components[queue.pop()]['structure']):
   if k not in found:found.add(k);queue.append(k)
 return found
