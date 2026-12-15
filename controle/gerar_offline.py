"""Gera e verifica a cópia offline do Controle, com gzip independente por arquivo."""
import base64
import gzip
import json
import re
import tempfile
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent
OUTPUT = ROOT / "shared/offline.js"
PREFIX = "/* GERADO - não editar. */\nwindow.AJ_OFFLINE_GZIP="
VIEWER = "05_Revisao_Visual/visualizador_jornadas/"


def source_paths():
    paths = ["data.json", "shared/module.css", "shared/tree-adapter.js", "shared/embedded.css"]
    for module in json.loads((ROOT.parent / "data/controle/data.json").read_text(encoding="utf-8")):
        for name in ("index.html", "style.css", "app.js", "data.json"):
            paths.append(f"{module['folder']}/{name}")

    for name in ("index.html", "style.css", "telas.js", "app.js", "data/index.json"):
        paths.append(VIEWER + name)
    paths += ["@root/"+str(p.relative_to(ROOT.parent)).replace("\\","/") for p in (ROOT.parent/"data").rglob("*.json") if p.relative_to(ROOT.parent/"data").parts[0] in ("telas","componentes","dados","assets")]
    paths += ["@root/shared/renderer/motor_tela.js","@root/shared/renderer/tela.css"]
    paths.append("@root/shared/renderer/catalogo.js")
    return sorted(paths)


def source_bytes(path):
    # Preserva a normalização de quebras de linha da cópia offline anterior.
    if path.startswith("@root/"): return (ROOT.parent/path[6:]).read_text(encoding="utf-8").encode("utf-8")
    return ((ROOT.parent / "data/controle" / path) if path.endswith(".json") else (ROOT / path)).read_text(encoding="utf-8").encode("utf-8")


def validate_offline(output=OUTPUT):
    script = output.read_text(encoding="utf-8").rstrip()
    if not script.startswith(PREFIX) or not script.endswith(";"):
        raise ValueError("Formato da cópia offline inválido")
    entries = json.loads(script[len(PREFIX):-1])
    paths = source_paths()
    if not isinstance(entries, dict) or entries.keys() != set(paths):
        raise ValueError("Inventário offline divergente")
    for path in paths:
        compressed = base64.b64decode(entries[path], validate=True)
        if gzip.decompress(compressed) != source_bytes(path):
            raise ValueError(f"Conteúdo offline divergente: {path}")


def main():
    entries = {}
    for path in source_paths():
        compressed = gzip.compress(source_bytes(path), compresslevel=6, mtime=0)
        entries[path] = base64.b64encode(compressed).decode("ascii")

    # Substitui a cópia anterior apenas depois de conferir todos os arquivos.
    with tempfile.TemporaryDirectory(dir=OUTPUT.parent) as folder:
        candidate = Path(folder) / OUTPUT.name
        with candidate.open("w", encoding="utf-8", newline="\n") as script:
            script.write(PREFIX)
            json.dump(entries, script, indent=2)
            script.write(";\n")
        validate_offline(candidate)
        # No Windows um leitor pode bloquear a troca por alguns instantes.
        for attempt in range(4):
            try:
                candidate.replace(OUTPUT)
                break
            except PermissionError:
                if attempt == 3:
                    raise
                time.sleep(0.2 * (attempt + 1))
    print(f"Cópia offline atualizada: {len(entries)} arquivos, {OUTPUT.stat().st_size / 2**20:.2f} MiB.")


if __name__ == "__main__":
    main()
