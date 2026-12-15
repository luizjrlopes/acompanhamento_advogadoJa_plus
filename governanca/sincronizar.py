"""Planeja ou aplica a sincronização das projeções do Controle. Não altera decisões aprovadas."""
from core import *
import argparse, tempfile, copy, base64

def plan(m):
 c=m['contract']; b=mod('blocks'); old=b['pages']; now=c['pages']; a=mod('components'); manifest=read(MAN)
 return {'telasAdicionadas':sorted(set(now)-set(old)),'telasExcluidas':sorted(set(old)-set(now)), 'telasAlteradas':sorted(i for i in set(now)&set(old) if now[i]!=old[i]), 'estadosAdicionados':sorted(pairs(now)-pairs(old)), 'estadosExcluidos':sorted(pairs(old)-pairs(now)), 'componentesAlterados':sorted(k for k in set(c['components'])|set(a['components']) if c['components'].get(k)!=a['components'].get(k)), 'regenerarPrevias':manifest['referenciaVisual']!=visual_signature(m), 'arquivosAlterados':changes(manifest['arquivos'],tracked())}

def apply(m,regen):
 run(DATA/'gerar_compatibilidade.py')

def _historico_v1(m,regen):
 raise RuntimeError('A escrita de capturas no formato V1 foi desativada na V2.')

 c=m['contract']; pages=c['pages']; ids=set(pages); states=pairs(pages); a=mod('components'); b=mod('blocks'); s=b['study']; q=mod('questions'); d=mod('decisions'); manifest=read(MAN)
 # No arbitrary business decisions: require explicit replacement of invalid question refs and documentary journey steps.
 conflicts=[]
 for x in q['questions']:
  gone=set(x.get('pages',[]))-ids
  if gone:conflicts.append(f'{x["id"]}: redefinir páginas {sorted(gone)} (não apagar pergunta/resposta).')
 # Keep documentary-only paths, refresh implemented paths, preserve the documentary descriptions where no prototype change occurred.
 proto_ids={j['id'] for j in m['journeys']}; js=copy.deepcopy(m['journeys'])+[j for j in s['journeys'] if j['id'] not in proto_ids and j['id'] not in manifest.get('jornadasPrototipo',[])]
 for j,r,i,st in journey_refs(js):
  if (i,st) not in states:conflicts.append(f'Jornada {j}/{r}: corrigir {i}/{st}.')
 if conflicts:raise SystemExit('Conciliação semântica necessária antes de aplicar:\n'+'\n'.join(conflicts))
 if manifest['referenciaVisual']!=visual_signature(m) and not regen:raise SystemExit('Alteração visual/funcional: use --regerar-previas para produzir HTMLs próprios. Nenhuma fonte foi alterada.')
 # Validate original sources first; build visual artifact in temporary directory.
 run(P/'testes/validar.py')
 if regen:
  with tempfile.TemporaryDirectory() as tmp:
   run(G/'capturar_previas.py',tmp);run(G/'gerar_previas.py',tmp)
  manifest['referenciaVisual']=visual_signature(m);manifest['hashRevisao']=sha(C/'05_Revisao_Visual/data.json')
 a.update(components=copy.deepcopy(c['components']),layouts=copy.deepcopy(c['layouts']),css=(P/'estilos/tela.css').read_text(encoding='utf-8'))
 a['uses']={k:[{'id':i,'title':p['identity']['name']} for i,p in pages.items() if k in uses(p,c['components'])] for k in c['components']}
 a['variants']={k:v for k,v in a['variants'].items() if k in c['components']}
 for k in c['components']:a['variants'].setdefault(k,[])
 def walk(n):
  if isinstance(n,dict):
   yield n
   for v in n.values():yield from walk(v)
  elif isinstance(n,list):
   for v in n:yield from walk(v)
 if 'header' in c['components']:
  unique={}
  for i,p in pages.items():
   for n in walk(p['structure']):
    if n.get('componentRef')=='header':
     pr=n.get('properties',{});unique.setdefault(digest(pr),{'label':p['identity']['name'],'props':pr,'context':p.get('data',{}).get('values',{}).get('menuContext',{})})
  a['variants']['header']=list(unique.values())
 # Components without curated variants can preview parameters already present in their consumers.
 inferred={k:{} for k,variants in a['variants'].items()
           if k!='header' and all(v.get('source')=='occurrence' for v in variants)}
 for p in pages.values():
  state_by_structure={st['structureRef']:st for st in reversed(p['states'])}
  context=p['data'].get('values',{}).get('menuContext',{})
  for structure in p['structure']:
   state=state_by_structure.get(structure['id'],{})
   for n in walk(structure['elements']):
    ref=n.get('componentRef')
    if ref not in inferred:continue
    props={k:v for k,v in n.get('properties',{}).items() if k!='layoutRegion'}
    label=p['identity']['name']
    if len(p['states'])>1 and state.get('name'):label+=' · '+state['name']
    inferred[ref].setdefault(digest([props,context]),{
     'label':label,'props':props,'context':context,'source':'occurrence'})
 for ref,variants in inferred.items():a['variants'][ref]=list(variants.values())
 # Copy renderer definitions at build time only; no runtime dependency between environments.
 motor=(P/'motores/motor_tela.js').read_text(encoding='utf-8'); css=(P/'estilos/tela.css').read_text(encoding='utf-8')
 # The Componentes module renders a component directly, without a page wrapper.
 motor,count=re.subn(r'(window\.ScreenRenderer=Object\.freeze\(\{[^}]+)(\}\);)',
                      lambda m: m[1]+('' if 'renderElement' in m[1].split(',') else ',renderElement')+m[2],
                      motor,count=1)
 if count!=1:raise SystemExit('A interface do motor mudou; revise o adaptador dos módulos do Controle.')
 for folder in ('01_Componentes','02_Definicoes'):
  p=C/folder/'app.js'; text=p.read_text(encoding='utf-8'); start=text.index('/* Motor da aplicação:');end=text.index('window.ScreenRenderer=Object.freeze',start);end=text.index('})();',end)+5
  text=text[:start]+motor+'\n'+text[end:];text=re.sub(r'const previewCSS="data:text/css;base64,[^"]+"',lambda _: 'const previewCSS="data:text/css;base64,'+base64.b64encode(css.encode()).decode()+'"',text,count=1);p.write_text(text,encoding='utf-8')
 b.update({k:copy.deepcopy(c[k]) for k in ('pages','components','layouts')});s['componentRefs']={k:{'file':'02_Definicoes/data.json','id':k} for k in c['components']}
 s['componentOverrides']={k:v for k,v in s.get('componentOverrides',{}).items() if k in c['components']}
 # Preserve normative fields, refresh explicit visual metadata from source.
 s['pageMeta']={i:{**s['pageMeta'].get(i,{}),**{k:v for k,v in m['meta'].get(i,{}).items() if k not in ('rule','notes','decisionRefs','sourceRefs') or i not in s['pageMeta']},'title':p['identity']['name'],'sourceRefs':[{'kind':'Contrato local','file':'02_Definicoes/data.json','pointer':'/embedded-study/pages/'+i}]} for i,p in pages.items()}
 for j in js:
  for route in j['paths']:
   for step in route['steps']:
    old=step.get('lab',{});step['lab']={'guided':True,**({'autoMs':old['autoMs']} if 'autoMs' in old else {})}
 s['journeys']=js
 # Match existing blocks by ID, include new ones; retain approved definitions and references, remove orphan screen refs.
 by={x['id']:x for x in s['blocks']}
 for x in m['blocks']:
  if x['id'] not in by:by[x['id']]=copy.deepcopy(x)
  else:by[x['id']]['pageRefs']=list(dict.fromkeys(by[x['id']]['pageRefs']+x['pageRefs']))
 for x in by.values():x['pageRefs']=[i for i in x['pageRefs'] if i in ids]
 covered={i for x in by.values() for i in x['pageRefs']};new=sorted(ids-covered)
 if new:
  by['classificar-telas']={'id':'classificar-telas','title':'Telas a classificar','scope':'Atribuir bloco funcional antes de concluir.','pageRefs':new,'decisionRefs':[],'definition':'Classificação documental pendente; não constitui decisão aprovada.'}
 s['blocks']=list(by.values());s['coverage']['catalogRoutes']=len(pages);s['coverage']['catalogOccurrences']=sum(1 for _ in journey_refs(js))
 approved={r['id']:r for r in d['records'] if r.get('status')=='approved'};q['approved']={}
 for x in q['questions']:
  links=set(x.get('approvedRefs',[]))&set(approved)
  links.update(k for k,r in approved.items() if any(ref==x['id'] or ref.startswith(x['id']+'.') for ref in r.get('sourceRefs',[])))
  x['approvedRefs']=sorted(links)
  if links:q['approved'][x['id']]=[approved[k] for k in sorted(links)]
  x['journeys']=[j['id'] for j in js if any(i in x.get('pages',[]) for _,_,i,_ in journey_refs([j]))]
 q['journeys']=copy.deepcopy(js)
 q['blocks']=[{k:v for k,v in x.items() if k in ('id','title','pageRefs','decisionRefs')} for x in s['blocks']]
 q['pages']=question_pages(pages,s['pageMeta'],q['questions'],q['blocks'],q['journeys'])
 q['counts']={'pages':len(pages),'states':len(states),'journeys':len(js),'paths':sum(len(j['paths']) for j in js),'steps':sum(1 for _ in journey_refs(js))}
 # Update normative projections using exact approvals; never edit Central itself.
 s['decisions']=[x for x in s['decisions'] if x['id'] not in approved]+[{'id':r['id'],'title':r['title'],'status':'approved','text':r['decision']+'\n\n'+'\n'.join('- '+v for v in r.get('rules',[]))+('\n\n'+r['notes'] if r.get('notes') else '')} for r in approved.values()]
 q['decisions']=copy.deepcopy(s['decisions'])
 oldhash=q['hash'];newhash=digest({k:v for k,v in q.items() if k not in ('hash','previousHashes')});q['hash']=newhash
 if oldhash!=newhash:q['previousHashes']=list(dict.fromkeys([oldhash]+q.get('previousHashes',[])))
 for k,v in [('components',a),('blocks',b),('questions',q)]:save(k,v)
 run(P/'docs/gerar_contrato.py');run(P/'exportar.py');manifest['jornadasPrototipo']=sorted(proto_ids);write(MAN,manifest);run(C/'gerar_offline.py')
 print('Projeções atualizadas. Revise regras textuais, blocos e variantes específicas, execute validações e registre a alteração.')
 if new: print('ATENÇÃO: atribua blocos funcionais às telas:',new)
if __name__=='__main__':
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('--aplicar',action='store_true');p.add_argument('--regerar-previas',action='store_true');a=p.parse_args();m=load_export();print(json.dumps(plan(m),ensure_ascii=False,indent=2));
 if a.aplicar:apply(m,a.regerar_previas)
