"""Instala hook opcional sem sobrescrever hooks existentes."""
from core import *
repo=Path(subprocess.check_output(['git','rev-parse','--show-toplevel'],cwd=ROOT,text=True).strip()).resolve()
if repo!=ROOT:raise SystemExit('Use o hook apenas se a raiz Git for o Projeto 16; em monorepo integre o comando ao hook existente.')
configured=subprocess.run(['git','config','--get','core.hooksPath'],cwd=ROOT,capture_output=True,text=True)
if configured.returncode==0:raise SystemExit('core.hooksPath personalizado: integre manualmente o validador.')
p=Path(subprocess.check_output(['git','rev-parse','--git-path','hooks/pre-commit'],cwd=ROOT,text=True).strip());p=p if p.is_absolute() else ROOT/p
if p.exists():raise SystemExit('Hook existente: integre manualmente python governanca/validar_consistencia.py.')
p.parent.mkdir(parents=True,exist_ok=True);p.write_text('#!/bin/sh\ncd "$(git rev-parse --show-toplevel)" || exit 1\npython governanca/validar_consistencia.py\n');p.chmod(0o755);print('Hook instalado. Valida a árvore de trabalho; revise também o staging antes do commit.')
