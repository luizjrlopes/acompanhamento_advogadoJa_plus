"""Regenera o Controle offline após a extração do patch e valida a base."""
from core import *
from validar_consistencia import validate
run(C/'gerar_offline.py');errors,n,s=validate()
if errors:raise SystemExit('Instalação requer conciliação:\n'+'\n'.join(errors))
print(f'Governança instalada: {n} telas, {s} estados.')
