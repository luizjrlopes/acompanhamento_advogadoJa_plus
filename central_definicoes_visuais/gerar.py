"""Gera projeções de consulta sem alterar as fontes nem aprovar referências."""
import json
import pathlib
import hashlib
import sys
import copy

ROOT = pathlib.Path(__file__).resolve().parent.parent
HERE = pathlib.Path(__file__).resolve().parent
PROTO = ROOT / "prototipo"
DATA = HERE / "data"
IDS = ("splash", "welcome", "login", "account_type", "identification", "consents",
       "registration_legal_document", "registration_review", "registration_complete",
       "password_recovery", "password_reset")

def read(p):
    return json.loads(p.read_text(encoding="utf-8"))

def main():
    catalog = read(PROTO / "dados/catalogo_telas.json")
    meta = read(PROTO / "dados/metadados.json")
    pages = {p["id"]: p["arquivo"] for p in catalog["pages"]}
    if any(i not in pages for i in IDS):
        raise SystemExit("Catálogo incompleto: não foram gravadas fichas.")
    output = []
    records = []
    for ident in IDS:
        source = PROTO / pages[ident]
        raw = source.read_bytes()
        page = json.loads(raw)
        if page["identity"]["id"] != ident:
            raise SystemExit("ID divergente: " + ident)
        m = meta.get(ident, {})
        record = {"id": ident, "nome": page["identity"]["name"],
                  "fonte": "prototipo/" + pages[ident],
                  "fonte_sha256": hashlib.sha256(raw).hexdigest(),
                  "rota": m.get("route", ""), "situacao": m.get("status", ""),
                  "descricao": m.get("current", ""), "regra": m.get("rule", ""),
                  "proximo": m.get("next", ""), "tela": page}
        output.append((ident, record))
        records.append({"id": ident, "nome": page["identity"]["name"]})
    DATA.mkdir(exist_ok=True)
    for ident, record in output:
        (DATA / (ident + ".json")).write_text(json.dumps(record, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    (DATA / "index.json").write_text(json.dumps({"escopo": "entrada e cadastro", "telas": records}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    # Cópia de construção local: a central não carrega arquivos ou motores do Protótipo em execução.
    sys.path.insert(0, str(PROTO))
    from exportar import assemble
    model = assemble()
    contract = copy.deepcopy(model["contract"])
    contract["pages"] = {i: contract["pages"][i] for i in IDS}
    def resolve(value):
        if isinstance(value, str) and value.startswith("@AJ_ASSET:") and value[10:].isdigit():
            idx = int(value[10:])
            if idx >= len(model["assets"]):
                raise ValueError("Asset inexistente: " + value)
            return model["assets"][idx]
        if isinstance(value, dict):
            return {k: resolve(v) for k, v in value.items()}
        if isinstance(value, list):
            return [resolve(v) for v in value]
        return value
    contract = resolve(contract)
    (DATA / "preview.json").write_text(json.dumps(contract, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    (HERE / "motor_tela.js").write_text((PROTO / "motores/motor_tela.js").read_text(encoding="utf-8"), encoding="utf-8")
    (HERE / "tela.css").write_text((PROTO / "estilos/tela.css").read_text(encoding="utf-8"), encoding="utf-8")
    print("Geradas", len(records), "fichas públicas e prévia independente.")

if __name__ == "__main__":
    main()
