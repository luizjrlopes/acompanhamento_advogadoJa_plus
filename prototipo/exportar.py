#!/usr/bin/env python3
"""Gera uma edição autocontida a partir dos arquivos vigentes. Só biblioteca padrão."""
from pathlib import Path
import base64
import gzip
import json
import re
import sys
ROOT=Path(__file__).resolve().parent
def read(name): return json.loads((ROOT.parent/'data'/name).read_text(encoding='utf-8'))
def text(name): return (ROOT/name).read_text(encoding='utf-8')
def assemble():
    cat=read('dados/catalogo_telas.json')
    c=read('dados/contrato.json')
    c['layouts']={k:read(v) for k,v in cat['layouts'].items()}
    c['components']={k:read(v) for k,v in cat['components'].items()}
    c['pages']={p['id']:read(p['arquivo']) for p in cat['pages']}
    assets=[]
    for a in read('assets/manifesto.json'):
        b=(ROOT/a['arquivo']).read_bytes()
        # O SHA no manifesto registra a referência de origem; mudanças intencionais no asset são permitidas.
        assets.append('data:'+a['mime']+';base64,'+base64.b64encode(b).decode('ascii'))
    return dict(contract=c,groups=cat['groups'],journeys=read('dados/jornadas.json'),meta=read('dados/metadados.json'),blocks=read('dados/blocos.json'),decisions=read('dados/decisoes_estudo.json'),registry=read('dados/decisoes.json'),lab=read('dados/interacoes.json'),provenance=read('dados/origem.json'),assets=assets)
def inline_script(name):
    # Protege o srcdoc interno da leitura do HTML e da injeção de recarga do Live Server.
    return re.sub(r'</(?=script\b|body\b|html\b)', lambda _: '<\\/', text(name), flags=re.IGNORECASE)

def export(path):
    m=assemble(); h=text('index.html')
    data=json.dumps(m,ensure_ascii=False,separators=(',',':')).encode('utf-8')
    compressed=base64.b64encode(gzip.compress(data,compresslevel=9,mtime=0)).decode('ascii')
    payload='<script id="lab-data-gzip" type="application/octet-stream">'+compressed+'</script>\n<script id="app-css" type="text/plain">'+base64.b64encode((ROOT/'../shared/renderer/tela.css').read_bytes()).decode()+'</script>\n'
    h=h.replace('<link rel="stylesheet" href="estilos/visualizador.css">','<style>'+text('estilos/visualizador.css')+'</style>')
    h=h.replace('<script src="../shared/vendor/libphonenumber-min.js"></script>','<script id="phone-library">'+inline_script('../shared/vendor/libphonenumber-min.js')+'</script>')
    h=h.replace('<script src="../shared/renderer/motor_tela.js?v=20261216-lineheight"></script>',payload+'<script id="motor-tela">'+inline_script('../shared/renderer/motor_tela.js')+'</script>')
    h=h.replace('<script src="motores/apresentacao.js"></script>','<script id="apresentacao">'+inline_script('motores/apresentacao.js')+'</script>')
    h=h.replace('<script src="motores/motor_visualizador.js?v=20261216-nocache"></script>','<script id="motor-visualizador">'+inline_script('motores/motor_visualizador.js')+'</script>')
    path.parent.mkdir(parents=True,exist_ok=True); path.write_text(h,encoding='utf-8'); print(f'{path} — {path.stat().st_size:,} bytes')
if __name__=='__main__': export(Path(sys.argv[1]).resolve() if len(sys.argv)>1 else ROOT/'dist/Visualizador_Nativo.html')
