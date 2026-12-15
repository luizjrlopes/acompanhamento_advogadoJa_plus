"""Valida inventário, projeções, referências e registro. Não altera arquivos."""
from core import *
import argparse, tempfile, contextlib, io, gzip, base64, zlib

def validate(check_log=True,check_offline=True):
 errors=[]; m=load_export(); c=m['contract']; pages=c['pages']; ids=set(pages); states=pairs(pages); a=mod('components'); b=mod('blocks'); s=b['study']; q=mod('questions'); d=mod('decisions'); review=mod('review'); cat=review['__catalog']
 def ok(cond,msg):
  if not cond:errors.append(msg)
 ok(c==read(P/'dist/contrato_aplicacao.json'),'Contrato agregado desatualizado.')
 pc=read(DATA/'dados/catalogo_telas.json')
 ok({x['arquivo'] for x in pc['pages']}=={x.relative_to(DATA).as_posix() for x in (DATA/'telas').rglob('*.json')},'Arquivos de tela não catalogados ou ausentes.')
 ok(set(m['meta'])<=ids and set(m['lab']['pages'])<=ids,'Metadados ou interações com referência a tela excluída.')
 from exportar import export
 with tempfile.TemporaryDirectory() as tmp, contextlib.redirect_stdout(io.StringIO()):
  generated=Path(tmp)/'visual.html';export(generated)
  def unpack_html(path):
   html=path.read_text(encoding='utf-8');pattern=r'(<script id="lab-data-gzip"[^>]*>)([^<]+)(</script>)';match=re.search(pattern,html)
   return re.sub(pattern,r'\1PAYLOAD\3',html),json.loads(gzip.decompress(base64.b64decode(match[2])))
  ok(unpack_html(generated)==unpack_html(P/'dist/Visualizador_Autocontido.html'),'HTML autocontido desatualizado.')
 for k in ('pages','components','layouts'):ok(c[k]==b[k],f'Definições: {k} divergentes.')
 for k in ('components','layouts'):ok(c[k]==a[k],f'Componentes: {k} divergentes.')
 ok(a['css']==(ROOT/'shared/renderer/tela.css').read_text(encoding='utf-8'),'CSS do módulo Componentes divergente.')
 ok(set(s['pageMeta'])==ids,'Metadados das Definições: inventário divergente.')
 ok(set(q['pages'])==ids,'Metadados do Questionário: inventário divergente.')
 if set(s['pageMeta'])==ids:
  expected=question_pages(pages,s['pageMeta'],q['questions'],q['blocks'],q['journeys'])
  missing=[id for id,d in expected.items() if any(k not in q['pages'].get(id,{}) or q['pages'][id][k]!=d[k]
           for k in ('states','occ','blocks','questions','observed'))]
  ok(not missing,'Contexto das telas no Questionário desatualizado (estados, ocorrências, blocos, perguntas ou textos).')
 ok(set(cat['index'])==ids,'Revisão visual: páginas divergentes.')
 ok({(i,e['state']) for i,es in cat['index'].items() for e in es}==states,'Revisão visual: estados divergentes.')
 paths=[e['path'] for es in cat['index'].values() for e in es]
 ok(len(paths)==len(set(paths)) and len(paths)==len(states) and all(x.startswith('03_telas/') and x.endswith('.html') for x in paths),'Prévias ausentes, duplicadas ou órfãs.')
 ok(cat['groups']==dict(m['groups']),'Grupos da revisão divergentes.')
 for i in pages:
  for x in uses(pages[i],c['components']):ok(any(r['id']==i for r in a['uses'].get(x,[])),f'Consumidor ausente: {x}/{i}')
 for k,rs in a['uses'].items():
  for r in rs:ok(r['id'] in ids and k in uses(pages[r['id']],c['components']),f'Consumidor obsoleto: {k}/{r["id"]}')
 for name,js in [('Protótipo',m['journeys']),('Definições',s['journeys']),('Questionário',q['journeys'])]:
  for j,r,i,st in journey_refs(js):ok((i,st) in states,f'{name}: {j}/{r} aponta para {i}/{st} ausente.')
 for name,bs in [('Definições',s['blocks']),('Questionário',q['blocks']),('Revisão',cat['blocks'])]:
  for block in bs:ok(set(block['pageRefs'])<=ids,f'{name}: bloco {block["id"]} com tela ausente.')
 ok(not any(x['id']=='classificar-telas' and x['pageRefs'] for x in s['blocks']),'Classificação documental de novas telas pendente.')
 approved={x['id']:x for x in d['records'] if x.get('status')=='approved'}; qids={x['id'] for x in q['questions']}; jids={x['id'] for x in q['journeys']}
 for x in q['questions']:
  ok(set(x.get('pages',[]))<=ids,f'Pergunta {x["id"]}: tela ausente.')
  ok(set(x.get('journeys',[]))<=jids,f'Pergunta {x["id"]}: jornada ausente.')
  for k in x.get('approvedRefs',[]):ok(k in approved,f'Pergunta {x["id"]}: decisão inválida {k}.')
  ok(set(x.get('approvedRefs',[]))=={r['id'] for r in q['approved'].get(x['id'],[])},f'Pergunta {x["id"]}: projeção de aprovação divergente.')
 for k,rs in q['approved'].items():
  ok(k in qids and all(approved.get(r['id'])==r for r in rs),f'Aprovação desatualizada: {k}.')
 manifest=read(MAN)
 ok(manifest['referenciaVisual']==visual_signature(m),'Referência visual alterada: execute sincronizar.py --aplicar --regerar-previas e registre a mudança.')
 ok(manifest['hashRevisao']==sha(DC/'05_Revisao_Visual/data.json'),'Dados da revisão visual alterados sem atualização do manifesto de geração.')
 if check_offline:
  try:
   check_offline_copy()
  except (OSError, ValueError, EOFError, TypeError, zlib.error) as error:
   errors.append(f'Controle offline inválido: {error}. Execute controle/gerar_offline.py.')
 if check_log:
  diff=changes(manifest['arquivos'],tracked());ok(not diff,'Mudanças sem registro: '+', '.join(x['arquivo'] for x in diff[:20])+(' …' if len(diff)>20 else ''))
  log=read(H)['evolution'];ok(manifest.get('hashHistorico')==sha(H),'Linha do tempo modificada fora do registrador.');ok(bool(log['records']) and log['records'][-1]['id']==manifest['ultimoRegistro'],'Linha do tempo/manifesto divergentes.')
 # Proteção da referência visual; a regressão no navegador é um gate separado.
 pv=ROOT/'central_padroes_visuais'
 if (pv/'validar.py').is_file():
  sys.path.insert(0,str(pv))
  from validar import sources, sha as pv_sha
  import zipfile
  try:
   expected=read(pv/'contrato.json')['arquivos']
   with zipfile.ZipFile(pv/'referencia.zip') as z: baseline={k:pv_sha(z.read(k)) for k in z.namelist()}
   ok(baseline==expected,'Central visual: referência corrompida.')
   ok({k:pv_sha(v) for k,v in sources(ROOT).items()}==expected,'Central visual: fontes divergentes da referência; revisar antes de promover.')
  except Exception as exc:errors.append('Central visual: '+str(exc))
 else:errors.append('Diagnóstico histórico indisponível: central_padroes_visuais/validar.py ausente.')
 return errors,len(ids),len(states)
if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('--antes-de-registrar',action='store_true'); a=p.parse_args(); e,n,s=validate(not a.antes_de_registrar)
 if e: print('\n'.join('ERRO: '+x for x in e));sys.exit(1)
 print(f'OK: {n} telas, {s} estados; projeções, referências e'+(' preparação para registro.' if a.antes_de_registrar else ' registro consistentes.'))
