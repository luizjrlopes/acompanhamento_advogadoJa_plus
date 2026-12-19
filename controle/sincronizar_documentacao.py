"""Regenera projeções documentais a partir da Central e metadados de associação.
Não altera regras aprovadas, contratos de telas, capturas ou roteiros por inferência.
Uso: python sincronizar_documentacao.py [--check]. Alterações de negócio e de
inventário devem ser curadas antes da sincronização. Histórico na Central de Evolução.
"""
import json, hashlib, copy, sys, subprocess
from pathlib import Path
HERE=Path(__file__).resolve().parent
R=HERE.parent/'data/controle'
sys.path.insert(0,str(HERE.parent/'data'))
from gerar_projecoes import hydrate,compact,model
B='02_Definicoes/data.json'; Q='04_Questionario/data.json'; D='03_Central_de_Decisoes/data.json'; V='05_Revisao_Visual/data.json'; C='01_Componentes/data.json'
def read(p):return hydrate(json.loads((R/p).read_text(encoding='utf-8'))) if p in (B,Q,C) else json.loads((R/p).read_text(encoding='utf-8'))
def write(p,o):(R/p).write_text(json.dumps(compact(o),ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
def uniq(x):return list(dict.fromkeys(x))
def project(r):
 return {'id':r['id'],'title':r['title'],'status':r['status'],'text':r['decision']+'\n\n'+'\n'.join('- '+x for x in r['rules'])+'\n\n## Critérios de aceite\n'+'\n'.join('- '+x for x in r['acceptance'])+'\n\n'+r.get('notes','')+ ('\nAprovação provisória, revisável.' if r.get('provisional') else '')}
def summary(k,r):return '- '+k+': '+r['decision']+(' (provisória)' if r.get('provisional') else '')
def sync():
 bd=read(B);b=bd['embedded-study'];s=b['study'];qd=read(Q);q=qd['embedded-data'];dd=read(D);d=dd['embedded-data'];vd=read(V);v=vd['index-data'];rec={x['id']:x for x in d['records']}; retired={k for k,m in s['pageMeta'].items() if m['status'].startswith('Legado')}; assert len(rec)==len(d['records']); before=copy.deepcopy((bd,qd,vd));
 s['decisions']=[x for x in s['decisions'] if x['id'] not in rec]+[project(r) for r in d['records']];q['decisions']=copy.deepcopy(s['decisions'])
 for x in q['questions']:
  refs=x['approvedRefs'];assert all(k in rec for k in refs),x['id'];q['approved'][x['id']]=[copy.deepcopy(rec[k]) for k in refs];x['approvalStatus']='provisional' if any(rec[k].get('provisional') for k in refs) else 'approved';x['specificationStatus']='pending_details' if x.get('pendingDetails') else 'approved_scope';x['pages']=[p for p in x['pages'] if p not in retired]
  x['contextNote']='Decisão vigente: '+', '.join(refs)+('. Aprovação provisória, revisável.' if x['approvalStatus']=='provisional' else '. Aprovação registrada.')+(' Pendências: '+x['pendingDetails'] if x.get('pendingDetails') else '')+' Opções originais são históricas; aprovação não comprova implementação.'
  for p in x['pages']:
   m=s['pageMeta'][p];m['decisionRefs']=uniq(m.get('decisionRefs',[])+refs)
 for p,m in s['pageMeta'].items():
  refs=m.get('decisionRefs',[]);assert all(k in rec for k in refs),(p,refs)
  if refs:m['rule']=('Tela legada; não implementar no fluxo vigente.\n' if p in retired else '')+'## Regras vigentes (projeção da Central de Decisões)\n'+'\n'.join(summary(k,rec[k]) for k in refs)
 for block in s['blocks']:
  refs=[k for k in block['decisionRefs'] if k in rec];refs += [k for p in block['pageRefs'] if p not in retired for k in s['pageMeta'][p].get('decisionRefs',[])];block['decisionRefs']=uniq(refs);block['pageRefs']=[p for p in block['pageRefs'] if p not in retired]
  block['definition']='## Regras vigentes no recorte\n'+'\n'.join(summary(k,rec[k]) for k in block['decisionRefs'])+'\n\nOs detalhes, regras, critérios de aceite e pendências são consultados na seção Decisões vinculadas. Implementação e homologação são estados independentes.'
  if block['id']=='settings':block['definition']+='\nO suporte por e-mail substitui o sistema interno; as duas telas legadas estão fora dos roteiros vigentes.'
  if block['id']=='paridade-prototipos':block['definition']+='\nHTML: cenários locais versionados. Next.js: API Node e MongoDB reais; Mock auxiliar consome APIs normais. Flutter: repositórios simulados/reais. Painéis multiator somente em desenvolvimento/testes; contratos e evidências comuns, motores independentes.'
 # rebuild page projection preserving the required frontend fields
 pages={k:copy.deepcopy(m) for k,m in s['pageMeta'].items()};
 for k,m in pages.items():
  m['states']=len(b['pages'][k]['states']);m['occ']=[];m['blocks']=[a['id'] for a in s['blocks'] if k in a['pageRefs']];m['questions']=[x['id'] for x in q['questions'] if k in x['pages']];m['observed']=[a['text'] for a in m.get('observedScenarios',[]) if 'text' in a][:3]
 for j in s['journeys']:
  for pa in j['paths']:
   assert pa['steps'],pa['id']
   for st in pa['steps']:
    k=st['pageRef'];assert k not in retired and any(a['id']==st['stateRef'] for a in b['pages'][k]['states']),(pa['id'],k)
    pages[k]['occ'].append({'j':j['id'],'p':pa['id'],'s':st['stateRef']})
 
 # A associação explícita da decisão prevalece quando o roteiro ainda retrata o fluxo anterior.
 journey_ids={j['id'] for j in s['journeys']}
 for x in q['questions']:
  decisions=q['approved'][x['id']]
  if len(decisions)==1 and 'questionJourneys' in decisions[0]:
   decision=decisions[0]
   assert set(decision['questionJourneys'])<=journey_ids,decision['id']
   x['journeys']=decision['questionJourneys'].copy()
   x['contextNote']=decision['notes']
  else:
   x['journeys']=[j['id'] for j in s['journeys'] if any(st['pageRef'] in x['pages'] for pa in j['paths'] for st in pa['steps'])]
 q['pages']=pages;q['journeys']=copy.deepcopy(s['journeys']);q['blocks']=[{k:copy.deepcopy(x[k]) for k in ('id','title','pageRefs','decisionRefs')} for x in s['blocks']];q['counts']={'pages':len(b['pages']),'states':sum(len(p['states']) for p in b['pages'].values()),'journeys':sum(not j.get('transversal',False) for j in s['journeys']),'transversal':sum(bool(j.get('transversal')) for j in s['journeys']),'paths':sum(len(j['paths']) for j in s['journeys']),'steps':sum(len(p['steps']) for j in s['journeys'] for p in j['paths'])};s['coverage']['catalogOccurrences']=q['counts']['steps'];q['specificationSummary']={'answered':len(q['approved']),'provisionalQuestions':[x['id'] for x in q['questions'] if x['approvalStatus']=='provisional'],'pendingDetails':{x['id']:x['pendingDetails'] for x in q['questions'] if x.get('pendingDetails')},'note':'Aprovação não equivale a especificação completa ou implementação.'};newhash=hashlib.sha256(json.dumps({k:q[k] for k in ['questions','approved','pages','journeys','blocks']},sort_keys=True,ensure_ascii=False).encode()).hexdigest();
 if newhash!=q['hash']:q['previousHashes']=uniq(q.get('previousHashes',[])+[q['hash']]);q['hash']=newhash
 cat=v['__catalog']
 cat['blocks']=copy.deepcopy(q['blocks'])
 cat['groups']=dict(model()[0]['groups'])
 for k,entries in cat['index'].items():
  page=b['pages'][k]
  names={state['id']:state['name'] for state in page['states']}
  for entry in entries:entry['name']=names[entry['state']]
  cat['titles'][k]=s['pageMeta'][k]['title']
 v['00_controle/dependencias.json']=json.dumps({k:{'states':[{a:b for a,b in e.items() if a!='path'} for e in items],'components':sorted({c for e in items for c in e['components']})} for k,items in cat['index'].items()},ensure_ascii=False,indent=2)

 if s.get('journeyOrganization'):
  assert [j['id'] for j in s['journeys']]==[row[1] for row in read('05_Revisao_Visual/visualizador_jornadas/data/index.json')['menu']], 'Índices de jornadas divergentes'
  assert {st['pageRef'] for j in s['journeys'] for pa in j['paths'] for st in pa['steps']}==set(b['pages'])-retired

 assert read(C)['component-data']['components']==b['components'],'Componentes divergentes'
 assert set(v['__catalog']['index'])==set(b['pages']),'Inventário visual divergente'
 for k,entries in v['__catalog']['index'].items():
  assert {x['state'] for x in entries}=={x['id'] for x in b['pages'][k]['states']},k
  assert len(entries)==len(b['pages'][k]['states']),k
 assert len(q['questions'])==len(q['approved']) and set(q['approved'])=={x['id'] for x in q['questions']}
 if '--check' in sys.argv:
  assert before==(bd,qd,vd),'Projeções desatualizadas; execute sincronizar_documentacao.py'
  from gerar_offline import validate_offline
  validate_offline()
 else:
  for p,x in [(B,bd),(Q,qd),(V,vd)]:write(p,x)
  subprocess.run([sys.executable,'-B','-X','utf8',str(HERE/'gerar_offline.py')],check=True)
 print('OK: referências, projeções, componentes, inventário visual, roteiros e questionário.',q['counts'],'decisões',len(rec))
if __name__=='__main__':sync()
