#!/usr/bin/env python3
"""Verifica a integridade do catálogo e do contrato montado."""
import sys,json,hashlib,re
from pathlib import Path
root=Path(__file__).resolve().parents[1];sys.path.insert(0,str(root))
from exportar import assemble,read
m=assemble();c=m['contract'];cat=read('dados/catalogo_telas.json');pages=c['pages']; ids=[p['id'] for p in cat['pages']]
assert c['schema']=='advogadoja' and c['schemaVersion']=='2.0.0-visual-draft'
assert len(ids)==len(set(ids)) and set(ids)==set(pages)
flat=[id for _,group in cat['groups'] for id in group]; assert len(flat)==len(set(flat)) and set(flat)==set(ids)
for p in pages.values():
    assert {'identity','classification','structure','states','navigation','interactions','data','mocks'}<=set(p),p['identity']
    cl=p['classification']; assert isinstance(cl,dict) and isinstance(cl.get('profileRef'),str) and cl['profileRef'] and isinstance(cl.get('namespace'),list) and cl['namespace'] and all(isinstance(x,str) and x for x in cl['namespace']) and isinstance(cl.get('journeys'),list),p['identity']
    assert p['identity']['id'] in pages
    structs={s['id'] for s in p['structure']}; assert p['states'] and all(s['structureRef'] in structs for s in p['states'])
for j in m['journeys']:
    for route in j['paths']:
        for step in route['steps']:
            page=pages[step['pageRef']];assert any(s['id']==step.get('stateRef',0) for s in page['states']),(j['id'],route['id'],step)
for i,a in enumerate(read('assets/manifesto.json')):
    raw=(root/a['arquivo']).read_bytes(); assert raw
    if hashlib.sha256(raw).hexdigest()!=a['sha256']:print('Aviso: asset alterado desde a origem:',a['arquivo'])
for match in re.finditer(r'@AJ_ASSET:(\d+)',json.dumps(c)):
    assert int(match[1])<len(m['assets'])
# Configuração do laboratório: IDs e metadados vêm de JSON, sem valores duplicados no motor.
lab=m['lab'];services=lab.get('servicos_inspecao');rules=lab.get('inspecao_decisoes');highlights=lab.get('roteiros_destaque')
assert isinstance(services,dict) and all(isinstance(v,dict) and all(isinstance(v.get(k),str) and v[k] for k in ('fn','method','url','source')) for v in services.values()), 'Serviços de inspeção inválidos'
used=set(re.findall(r'\bS\.([A-Za-z_][A-Za-z0-9_]*)', (root/'motores/motor_visualizador.js').read_text(encoding='utf-8')))
assert used<=services.keys(), ('Serviços referenciados ausentes',used-services.keys())
assert isinstance(rules,list) and rules and rules[-1].get('padrao') is True, 'Critério padrão de decisões ausente'
assert all(set(rule.get('telas',[]))<=set(ids) for rule in rules), 'Tela ausente em critérios de decisão'
examples=lab['presentation']
assert set(examples['defaults']['password'])=={'•'}, 'Use apenas uma máscara no exemplo'
for journey in m['journeys']:
    if not journey.get('official'):
        continue
    actors=journey['lab']['actors']
    for route in journey['paths']:
        person=examples['people'][actors[route['profileContext']]]
        assert person['name'] and person['surname'] and 'password' not in person, journey['id']
def node_ids(node):
    yield node.get('id')
    for child in node.get('children',[]):
        yield from node_ids(child)
for ref,templates in examples['captions'].items():
    available={key for item in pages[ref]['structure'] for key in node_ids(item['elements'])}
    assert templates.keys()<=available,(ref,templates.keys()-available)
journey_ids={j['id'] for j in m['journeys']}
assert isinstance(highlights,list) and all(isinstance(h.get('descricao'),str) and h.get('jornada') in journey_ids for h in highlights), 'Roteiro em destaque inválido'
assert len(m['lab']['pages']['identification']['toggles'])==4
assert len(m['lab']['pages']['lawyer_professional']['toggles'])==6
print(f"OK: {len(pages)} telas, {sum(len(j['paths']) for j in m['journeys'])} roteiros, {len(c['components'])} componentes, {len(m['assets'])} assets.")
