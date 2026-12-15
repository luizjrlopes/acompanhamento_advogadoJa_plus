"""Verifica fichas sem materializar uma segunda cópia do catálogo."""
from pathlib import Path
import sys
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'data'))
from gerar_projecoes import validate

if __name__ == '__main__':
    validate()
