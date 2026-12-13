"""Registra uma alteração após validação; os estados de cada ambiente são declarados pelo responsável."""
from core import *
from validar_consistencia import validate
from datetime import datetime,timezone
import argparse

def main():
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('ficha',type=Path,help='JSON preenchido com descrição, decisão, impactos, status e evidências.');a=p.parse_args();f=read(a.ficha)
 for k in ('titulo','motivo','descricao','validacao','ambientes','decisoes','entidades','pendencias'):
  if k not in f:raise SystemExit('Campo obrigatório: '+k)
 if not all(isinstance(f[k],str) and f[k].strip() for k in ('titulo','motivo','descricao')):raise SystemExit('Título, motivo e descrição obrigatórios.')
 rules=read(G/'regras_sincronizacao.json');
 if set(f['ambientes'])!=set(rules['ambientes']):raise SystemExit('Informe todos os quatro ambientes.')
 for k,v in f['ambientes'].items():
  if v.get('status') not in rules['estados'] or not v.get('nota'):raise SystemExit('Status/nota inválido: '+k)
  if v['status']=='validado' and not v.get('evidencia'):raise SystemExit('Evidência obrigatória: '+k)
  if k in ('react','flutter') and not (ROOT/rules['ambientes'][k]['pasta']).exists() and v['status'] in ('implementado','validado'):raise SystemExit('Ambiente ainda não criado: '+k)
 errors,n,s=validate(False)
 if errors:raise SystemExit('\n'.join(errors))
 current=tracked();man=read(MAN);
 if man.get('hashHistorico')!=sha(H):raise SystemExit('Linha do tempo foi alterada fora do registrador. Não sobrescrever histórico.')
 diff=changes(man['arquivos'],current)
 if not diff:raise SystemExit('Nenhum arquivo vigente alterado desde o último registro.')
 log=read(H);records=log['evolution']['records'];num=max(int(x['id'].split('-')[-1]) for x in records)+1
 record={**f,'id':f'EVO-{num:06d}','data':datetime.now(timezone.utc).isoformat(timespec='seconds'),'arquivos':diff,'inventario':{'telas':n,'estados':s}}
 records.append(record);write(H,log);man.update(arquivos=current,ultimoRegistro=record['id'],hashHistorico=sha(H));write(MAN,man);run(C/'gerar_offline.py');print('Registrado:',record['id'])
if __name__=='__main__':main()
