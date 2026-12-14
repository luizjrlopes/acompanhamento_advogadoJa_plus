"""Reconstrói a prévia local a partir do índice e das fichas da própria Central."""
import copy
import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
HERE = pathlib.Path(__file__).resolve().parent
DATA = HERE / "data"
PROTO = ROOT / "prototipo"

def read(path):
    return json.loads(path.read_text(encoding="utf-8"))

def main():
    index = read(DATA / "index.json")
    entries = index.get("telas")
    if not isinstance(entries, list) or not entries:
        raise SystemExit("O índice deve conter uma lista não vazia de telas.")
    ids = [entry.get("id") for entry in entries]
    if any(not isinstance(i, str) or not i or any(c not in "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_-" for c in i) for i in ids) or len(set(ids)) != len(ids):
        raise SystemExit("IDs de tela inválidos ou duplicados no índice.")
    # O motor e as fichas da Central são independentes. Os assets são resolvidos
    # na construção a partir do catálogo de assets do Protótipo, como antes.
    sys.path.insert(0, str(PROTO))
    from exportar import assemble
    assets = assemble()["assets"]
    def resolve(value):
        if isinstance(value, str) and value.startswith("@AJ_ASSET:") and value[10:].isdigit():
            idx = int(value[10:])
            if idx >= len(assets):
                raise ValueError("Asset inexistente: " + value)
            return assets[idx]
        if isinstance(value, dict):
            return {k: resolve(v) for k, v in value.items()}
        if isinstance(value, list):
            return [resolve(v) for v in value]
        return value
    registry = read(DATA / "compartilhados.json")
    pages = {}
    for ident in ids:
        record = read(DATA / (ident + ".json"))
        page = record.get("tela")
        if record.get("id") != ident or not isinstance(page, dict) or page.get("identity", {}).get("id") != ident:
            raise SystemExit("Ficha ou identidade divergente: " + ident)
        pages[ident] = resolve(copy.deepcopy(page))
    registry["pages"] = pages
    # Não alterar fichas, componentes, layouts, motores ou estados aprovados.
    temp = DATA / "preview.json.tmp"
    temp.write_text(json.dumps(registry, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    temp.replace(DATA / "preview.json")
    print("Prévia regenerada:", len(pages), "telas; fichas preservadas.")

if __name__ == "__main__":
    main()
