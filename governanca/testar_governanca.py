"""Testa detecção de alteração, exclusão/adição planejadas e registro em uma cópia temporária."""
from core import *
import tempfile, shutil, copy

def call(root,name,*args,ok=True):
 r=subprocess.run([sys.executable,str(root/'governanca'/name),*map(str,args)],cwd=root,text=True,capture_output=True)
 if (r.returncode==0)!=ok:raise AssertionError(r.stdout+r.stderr)
 return r.stdout+r.stderr
with tempfile.TemporaryDirectory() as tmp:
 root=Path(tmp)/'projeto_16';shutil.copytree(ROOT,root,ignore=shutil.ignore_patterns('__pycache__','.git','node_modules','.venv'))
 call(root,'validar_consistencia.py'); p=root/'README.md';p.write_text(p.read_text()+'\nTeste temporário.\n')
 assert 'Mudanças sem registro' in call(root,'validar_consistencia.py',ok=False)
 # Register a documentation-only test change on the temporary copy.
 f=read(root/'governanca/ficha_exemplo.json');f.update(titulo='Teste temporário',motivo='Verificar registro',descricao='Alteração exclusiva de documentação',validacao=['Teste automatizado em cópia isolada'])
 for v in f['ambientes'].values():v.update(status='nao_aplicavel',nota='Teste isolado de governança')
 f['ambientes']['controle'].update(status='validado',evidencia='Validador estrutural')
 ficha=Path(tmp)/'ficha.json';write(ficha,f);call(root,'registrar_alteracao.py',ficha);call(root,'validar_consistencia.py');assert len(read(root/'controle/06_Central_de_Evolucao/data.json')['evolution']['records'])>=2
 # Alter the catalogue only in the test copy: remove an existing screen and add a new ID, reusing shape for the synthetic fixture.
 p=root/'prototipo/dados/catalogo_telas.json';cat=read(p);source=cat['pages'][0];new=copy.deepcopy(read(root/'prototipo'/source['arquivo']));new['identity']['id']='teste_governanca';new['identity']['name']='Teste de governança';rel='telas/compartilhadas/teste_governanca.json';write(root/'prototipo'/rel,new);cat['pages']=[x for x in cat['pages'] if x['id']!=source['id']]+[{'id':'teste_governanca','grupo':source['grupo'],'arquivo':rel}];
 for group,ids in cat['groups']:
  if source['id'] in ids:ids[ids.index(source['id'])]='teste_governanca'
 write(p,cat);plan=json.loads(call(root,'sincronizar.py'));assert plan['telasAdicionadas']==['teste_governanca'] and source['id'] in plan['telasExcluidas'];assert plan['regenerarPrevias'];assert call(root,'validar_consistencia.py',ok=False)
 print('OK: base, mudança não registrada, registro, adição/exclusão planejadas e rejeição de catálogo divergente.')
