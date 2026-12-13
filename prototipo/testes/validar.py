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
assert len(m['lab']['pages']['identification']['toggles'])==4
assert len(m['lab']['pages']['lawyer_professional']['toggles'])==6
print(f"OK: {len(pages)} telas, {sum(len(j['paths']) for j in m['journeys'])} roteiros, {len(c['components'])} componentes, {len(m['assets'])} assets.")
