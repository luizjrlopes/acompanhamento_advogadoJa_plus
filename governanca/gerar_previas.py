# Na V2 as capturas só podem ser exportadas para diagnóstico fora das fontes.
from pathlib import Path
import json,sys,html,collections,re,hashlib
from html import escape as esc
root=Path(__file__).resolve().parents[1];control=root/'controle';module=control/'05_Revisao_Visual';proto=root/'prototipo';sys.path.insert(0,str(proto));from exportar import assemble
m=assemble();pages=m['contract']['pages'];cat=m['groups'];rows=[json.loads(l) for l in (Path(sys.argv[1])/'rendered.jsonl').open(encoding='utf-8')];total=sum(len(p['states']) for p in pages.values());assert len(rows)==total,(len(rows),total)
# Each file is an independently stored HTML preview, with a common style and review-only script inserted on export.
# No application runtime or prototype paths are loaded in Control.
def j(v):return json.dumps(v,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')
responsive_count=0;fallback_count=0
# A compact representation of the actual responsive changes observed in the source engine.
def rep(views):
 global responsive_count,fallback_count
 base=views[1];same=all(v['signature']==base['signature'] for v in views)
 if not same:
  fallback_count+=1;return {'html':base['html'],'variants':[v['html'] for v in views]}
 diffs=[];changed=[i for i,v in enumerate(base['styles']) if any(x['styles'][i]!=v for x in views)]
 for i in changed:diffs.append([i,*[v['styles'][i] for v in views]])
 responsive_count+=bool(diffs);return {'html':base['html'],'styles':diffs}
review_script=r'''(()=>{'use strict';const cfg=JSON.parse(document.getElementById('aj-review-config').textContent),stage=document.getElementById('aj-review-stage');let menu=cfg.menuOpen,band=-1,variant=cfg.normal;const sections=new Map();function sizeBand(){let w=document.documentElement.clientWidth;return w<=359?0:w<=480?1:w<(cfg.wideFrom??700)?2:3}function accordion(){for(const e of stage.querySelectorAll('[data-section-toggle]')){let id=e.dataset.nodeRef,target=e.getAttribute('aria-controls'),body=document.getElementById(target);if(!body)continue;let open=sections.has(id)?sections.get(id):e.getAttribute('aria-expanded')==='true';e.setAttribute('aria-expanded',String(open));body.hidden=!open;body.style.display=open?'flex':'none';const c=e.querySelector('[data-chevron]');if(c)c.textContent=open?'⌃':'⌄'}}function resize(){const b=sizeBand();if(b===band)return;band=b;if(variant.variants){stage.innerHTML=variant.variants[b]}else{const nodes=[...stage.querySelectorAll('*')];for(const [i,...styles] of variant.styles){let n=nodes[i];if(n){let s=styles[b];if(s==null)n.removeAttribute('style');else n.setAttribute('style',s)}}}accordion()}function show(next){if(next===menu||!cfg.alternate)return;menu=next;variant=menu===cfg.menuOpen?cfg.normal:cfg.alternate;stage.innerHTML=variant.html;band=-1;resize();stage.querySelector(menu?'[aria-label="Fechar menu"]':'[aria-label="Abrir menu"]')?.focus()}stage.addEventListener('submit',e=>e.preventDefault());stage.addEventListener('click',e=>{const toggle=e.target.closest('[data-section-toggle]');if(toggle){e.preventDefault();sections.set(toggle.dataset.nodeRef,toggle.getAttribute('aria-expanded')!=='true');accordion();return}const el=e.target.closest('[data-intent]');if(el){e.preventDefault();let a;try{a=JSON.parse(el.dataset.intent)}catch{return}if(a.kind==='menu'){show(!!a.open);return}if(a.kind==='navigate'&&a.pageRef&&parent!==window){parent.postMessage({type:'aj-review-navigate',pageRef:a.pageRef,stateRef:a.stateRef},'*');return}if(a.kind==='logout'&&parent!==window){parent.postMessage({type:'aj-review-navigate',pageRef:'exit_confirm'},'*');return}}if(e.target.closest('a[href="#"]'))e.preventDefault()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu){e.preventDefault();show(false)}});window.addEventListener('resize',resize);resize()})();'''
# stage has display:contents so the base layout sees exactly the same viewport geometry.
css=(proto/'estilos/tela.css').read_text(encoding='utf-8')+'\n#aj-review-stage{display:contents}\n'
files={'__review_css':css,'__review_script':review_script};index={};matrix=[];groups={};titles={};page_profile={};comp_names=set(m['contract']['components'])
def scan(n,out):
 if isinstance(n,dict):
  if n.get('componentRef') in comp_names:out.add(n['componentRef'])
  for v in n.values():scan(v,out)
 elif isinstance(n,list):
  for v in n:scan(v,out)
labels={'Compartilhadas':'compartilhadas','Jornada Cliente':'cliente','Jornada Advogado':'advogado','Cliente · pós-Home':'cliente','Advogado · pós-Home':'advogado','Escritório':'escritorio','Estudante':'estudante','IA Jurídica':'ia_juridica','Compartilhadas · pós-Home':'compartilhadas'}
profile_labels={'compartilhadas':'Compartilhadas','cliente':'Cliente','advogado':'Advogado','escritorio':'Escritório','estudante':'Estudante','ia_juridica':'IA Jurídica'}
for name,ids in cat:
 groups[name]=ids
 for id in ids:page_profile[id]=labels.get(name,"compartilhadas")
for row in rows:
 id,st=row['id'],row['st'];p=pages[id];s=next(s for s in p['states'] if s['id']==st);title=m['meta'].get(id,{}).get('title') or p['identity'].get('name') or id;titles[id]=title;profile=page_profile[id];path=f'03_telas/{profile}/{id}/estado_{st:03d}.html';normal=rep(row['views']);alt=rep(row['menuViews']) if row['menuViews'] else None
 # Base body exists literally in the exported HTML, not reconstructed from a prototype reference.
 body=normal.pop('html');cfg={'menuOpen':row['menuOpen'],'normal':{**normal,'html':body if alt else ''},'alternate':alt}
 # No duplication of initial body: review script takes it from the current DOM before interactions.
 cfg['normal']['html']=''
 if row.get('wideFrom',700)!=700:cfg['wideFrom']=row['wideFrom']
 files[path]='<!doctype html><html lang="pt-BR" class="preview-document"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+esc(title)+' | AdvogadoJá Plus</title><style id="aj-review-css">/* AJ_REVIEW_CSS */</style></head><body><div id="aj-review-stage">'+body+'</div><script id="aj-review-config" type="application/json">'+j(cfg)+'</script><script>/* AJ_REVIEW_SCRIPT */</script></body></html>'
 refs=set();scan(next(x for x in p['structure'] if x['id']==s['structureRef']),refs); # transitive dependencies
 for ref in list(refs):scan(m['contract']['components'][ref],refs)
 index.setdefault(id,[]).append({'path':path,'state':st,'name':s.get('name',f'Estado {st}'),'components':sorted(refs)})
 matrix.append({'pageRef':id,'stateRef':st,'widths':[v['actual'] for v in row['views']],'menu':bool(alt),'responsive':bool(normal.get('styles') or normal.get('variants'))})
# Initial DOM is preserved once and reused on menu close.
files['__review_script']=review_script.replace('let menu=cfg.menuOpen','cfg.normal.html=stage.innerHTML;let menu=cfg.menuOpen')
files['__catalog']={'groups':groups,'profileLabels':profile_labels,'profiles':page_profile,'titles':titles,'index':index,'blocks':[{'id':b['id'],'title':b['title'],'pageRefs':[i for i in b['pageRefs'] if i in pages]} for b in m['blocks']]}
# Rebuild journey links against the actual current state IDs, preserving names and order.
journey=['<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Jornadas e caminhos</title><style>body{font:14px/1.5 system-ui;margin:24px;color:#10233f}a{color:#1a5286}details{border:1px solid #dce3ec;border-radius:8px;padding:12px;margin:8px 0}summary{cursor:pointer;font-weight:bold}</style><h1>Jornadas e caminhos</h1><a href="index.html">Voltar ao catálogo</a>']
for k in m['journeys']:
 journey.append('<h2>'+esc(k['id']+' · '+k['title'])+'</h2>')
 for p in k['paths']:
  journey.append('<details><summary>'+esc(p['title'])+'</summary><ol>')
  for step in p['steps']:
   id=step['pageRef'];st=step.get('stateRef',0);entry=next(e for e in index[id] if e['state']==st);journey.append('<li><a href="'+esc(entry['path'])+'">'+esc(titles[id]+' · '+entry['name'])+'</a></li>')
  journey.append('</ol></details>')
files['jornadas.html']=''.join(journey)+'</html>'
files['LEIA-ME.md']='# Índice de revisão visual\n\nCatálogo independente do Controle, sincronizado com o Protótipo vigente. Cada combinação tela/estado possui seu próprio HTML, exportável. Os formatos usam as mesmas regras responsivas da referência (320–359, 360–480, 481–699 e faixa ampla conforme a estrutura). O catálogo não executa o motor do Protótipo nem depende de seus arquivos. Os cenários são isolados para revisão. Menu e seções abrem localmente; destinos explícitos do menu e da campainha abrem a tela correspondente no catálogo.\n'
files['00_controle/dependencias.json']=json.dumps({id:{'states':[{k:v for k,v in e.items() if k!='path'} for e in entries],'components':sorted({c for e in entries for c in e['components']})} for id,entries in index.items()},ensure_ascii=False,indent=2)
# Keep independent module shell, data loading and central integration. Generate only the catalog body.
module=Path(sys.argv[1]).resolve()
original=control/'05_Revisao_Visual'
if module==root or root in module.parents:raise SystemExit('Use uma pasta temporária externa para capturas históricas.')
control=module
old=(original/'index.html').read_text(encoding='utf-8');start=old.index('<div class="stats">');end=old.index('</main>',start)
stats=''.join(f'<div class="stat"><b>{sum(1 for i in pages if page_profile[i]==profile)}</b>{esc(label)} · telas</div>' for profile,label in profile_labels.items());stats+=f'<div class="stat"><b>{len(pages)}</b>Telas distintas</div><div class="stat"><b>{total}</b>Estados</div>'
body='<div class="stats">'+stats+'</div><p class="muted">Prévias independentes sincronizadas com o Protótipo vigente. Selecione uma tela, estado e formato; exporte o HTML individual sem depender do Protótipo.</p><div class="controls"><input id="search" placeholder="Buscar tela, ID, estado ou componente" aria-label="Buscar"><select id="profile"><option value="">Todas as áreas</option>'+''.join(f'<option value="{k}">{esc(v)}</option>' for k,v in profile_labels.items())+'</select><select id="comp"><option value="">Todos os componentes</option>'+''.join('<option>'+esc(c)+'</option>' for c in sorted(comp_names))+'</select></div><p id="count" class="muted"></p><div id="catalog"></div>'
new=old[:start]+body+old[end:];new=new if 'id="reviewWidth"' in new else new.replace('<button id="backjourney"','<label id="formatLabel">Largura <select id="reviewWidth" aria-label="Largura da prévia">'+''.join(f'<option value="{w}"'+(' selected' if w==390 else '')+f'>{w} px</option>' for w in [320,360,390,540,720,1024,1280])+'<option value="auto">Adaptável</option></select></label><label id="heightLabel">Altura <select id="reviewHeight" aria-label="Altura da prévia"><option value="640">640 px</option><option value="780">780 px</option><option value="844" selected>844 px</option><option value="900">900 px</option></select></label><button id="backjourney"');(module/'index.html').write_text(new,encoding='utf-8')
(module/'data.json').write_text(json.dumps({'index-data':files},ensure_ascii=False,separators=(',',':'))+'\n',encoding='utf-8')
(control/'VALIDACAO_REVISAO_VISUAL.json').write_text(json.dumps({'telas':len(pages),'estados':total,'largurasRenderizadas':sorted({w for entry in matrix for w in entry['widths']}),'regrasResponsivas':'359/480 e início da faixa ampla conforme a estrutura','variantesResponsivas':responsive_count,'fallbackEstrutural':fallback_count,'matriz':matrix},ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print('Built',len(pages),total,'responsive',responsive_count,'fallback',fallback_count,'data bytes',(module/'data.json').stat().st_size)
