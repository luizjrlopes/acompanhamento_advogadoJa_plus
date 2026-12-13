"""Promove referência somente com autorização explícita do responsável sobre o relatório exato."""
import argparse,json,zipfile
from validar import C,ROOT,read,sources,sha
p=argparse.ArgumentParser(description=__doc__);p.add_argument('relatorio');p.add_argument('autorizacao');a=p.parse_args()
from pathlib import Path
r=Path(a.relatorio); report=read(r); auth=read(Path(a.autorizacao)); contract=read(C/'contrato.json'); current=sources(ROOT)
if not auth.get('responsavel','').strip() or not auth.get('motivo','').strip() or auth.get('relatorio_sha256')!=sha(r.read_bytes()) or auth.get('aprovo_todas_as_divergencias') is not True:raise SystemExit('Autorização explícita inválida.')
if report.get('contrato_sha256')!=sha((C/'contrato.json').read_bytes()) or report.get('fontes_atuais')!={k:sha(v) for k,v in current.items()}:raise SystemExit('Fontes ou referência mudaram desde o relatório.')
if report.get('visual') not in ('APROVADA','REPROVADA') or report.get('larguras')!=contract['larguras'] or not report.get('telas_verificadas') or (not report.get('capturas_comparadas') and not report.get('estados_adicionados_ou_removidos')):raise SystemExit('Validação visual incompleta.')
# Para alterações de estados, o responsável deve verificar também os novos estados diretamente; eles não têm par anterior.
if report.get('estados_adicionados_ou_removidos') and auth.get('estados_novos_revisados') is not True:raise SystemExit('Revisão explícita dos estados novos/removidos obrigatória.')
if not report.get('divergencias'):raise SystemExit('Não há referência a promover.')
with zipfile.ZipFile(C/'referencia.nova.tmp','w',zipfile.ZIP_DEFLATED) as z:
 for k,v in sorted(current.items()):z.writestr(k,v)
contract.update(versao=contract['versao']+1,arquivos=report['fontes_atuais'],ultima_autorizacao={**auth,'relatorio_sha256':sha(r.read_bytes())})
(C/'contrato.novo.tmp').write_text(json.dumps(contract,ensure_ascii=False,indent=2)+'\n',encoding='utf-8');(C/'referencia.nova.tmp').replace(C/'referencia.zip');(C/'contrato.novo.tmp').replace(C/'contrato.json');print('Referência promovida. Registre a alteração na governança existente.')
