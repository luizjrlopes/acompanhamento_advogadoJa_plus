"""Gera as distribuições da V2 sem repor os caminhos antigos."""
from pathlib import Path
import json
import subprocess
import sys
from gerar_projecoes import model, validate

ROOT = Path(__file__).resolve().parents[1]


def main():
    validate()
    source, _ = model()
    assets = ROOT / 'data/assets/inline.generated.json'
    assets.write_text(json.dumps(source['assets'], separators=(',', ':'))+'\n', encoding='utf-8')
    for name in ('prototipo/docs/gerar_contrato.py', 'prototipo/exportar.py',
                 'controle/sincronizar_documentacao.py', 'data/validar.py'):
        subprocess.run([sys.executable, '-B', '-X', 'utf8', str(ROOT / name)], cwd=ROOT, check=True)


if __name__ == '__main__':
    main()
