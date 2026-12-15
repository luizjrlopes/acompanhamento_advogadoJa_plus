"""Confere a V2 sem modificar o manifesto histórico da V1."""
from pathlib import Path
import subprocess
import sys
from gerar_projecoes import DATA, ROOT, model, read, validate

validate()
src, contract = model()
routes = src['journeys']
index = read(DATA/'index.json')
for old, new in index['canonical'].items():
    assert (ROOT/new).is_file(), new
    assert not (ROOT/old).is_file(), old
assert read(DATA/'assets/inline.generated.json') == src['assets']
assert [x['id'] for x in routes] == [f'J{i:02}' for i in range(1,12)]+['H01']
execution = read(DATA/'central_execucao/JORNADAS.json')
for journey, record in zip(routes, execution['jornadas'], strict=True):
    key = journey['id']
    assert key == record['id']
    ids = set()
    for path in journey['paths']:
        refs = [s['pageRef'] for s in path['steps']]
        ids.update(refs)
        assert not {'support_tickets','ticket_detail'}.intersection(refs)
        if key == 'J01':
            assert not {'consents','registration_legal_document'}.intersection(refs)
        for end in ('client_onboarding_complete','lawyer_onboarding_complete'):
            if end in refs and key in ('J03','J05'):
                assert refs.index('consents') < refs.index(end)
    assert ids == set(record['telas']), key
    assert ids == {i for i,x in execution['telas'].items() if key in x['jornadas']}
for file in ('prototipo/testes/validar.py','prototipo/docs/gerar_contrato.py','controle/sincronizar_documentacao.py'):
    subprocess.run([sys.executable,'-B','-X','utf8',str(ROOT/file),'--check'],cwd=ROOT,check=True)
print('V2 conferida. Nenhuma homologação visual ou integração real presumida.')
