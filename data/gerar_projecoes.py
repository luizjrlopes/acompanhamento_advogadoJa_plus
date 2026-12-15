"""Contrato em memória para os leitores Python da V2. Não grava cópias de telas."""
from functools import lru_cache
from pathlib import Path
import json
import sys

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / 'data'
sys.path.insert(0, str(ROOT / 'prototipo'))
from exportar import assemble
from docs.gerar_contrato import resolve, validate_references


def read(path):
    return json.loads(path.read_text(encoding='utf-8'))


@lru_cache(maxsize=1)
def model():
    source = assemble()
    contract = resolve(source['contract'], source['assets'])
    validate_references(contract)
    return source, contract


def hydrate(doc):
    source, contract = model()
    if 'component-data' in doc:
        doc['component-data'].update(components=contract['components'], layouts=contract['layouts'],
                                    css=(ROOT / 'shared/renderer/tela.css').read_text(encoding='utf-8'))
    if 'embedded-study' in doc:
        study = doc['embedded-study']
        study.update(contract)
        study['study']['journeys'] = source['journeys']
    if 'questions' in doc.get('embedded-data', {}):
        doc['embedded-data']['journeys'] = source['journeys']
    return doc


def compact(doc):
    if 'component-data' in doc:
        for key in ('components','layouts','css'):
            doc['component-data'].pop(key, None)
    if 'embedded-study' in doc:
        study = doc['embedded-study']
        for key in ('components','layouts','pages'):
            study.pop(key, None)
        study['study'].pop('journeys', None)
    if 'questions' in doc.get('embedded-data', {}):
        doc['embedded-data'].pop('journeys', None)
    if 'index-data' in doc:
        doc['index-data']['__catalog'].pop('journeys', None)
    return doc


def validate():
    source, contract = model()
    pages = contract['pages']
    files = DATA / 'central_definicoes_visuais/data'
    ids = [x['id'] for x in read(files / 'index.json')['telas']]
    active = {k for k in pages if not source['meta'][k]['status'].startswith('Legado')}
    if len(ids) != len(set(ids)) or set(ids) != active:
        raise ValueError('Inventário de fichas divergente')
    for key in ids:
        record = read(files / (key + '.json'))
        if record['id'] != key or 'tela' in record or pages[key]['identity']['id'] != key:
            raise ValueError('Ficha divergente ou duplicada: ' + key)
    print(f'Catálogo validado com {len(ids)} fichas e {len(source["journeys"])} jornadas.')


if __name__ == '__main__':
    validate()
