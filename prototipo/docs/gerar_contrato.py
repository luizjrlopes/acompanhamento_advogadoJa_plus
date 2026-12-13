#!/usr/bin/env python3
"""Gera/valida a representação agregada do contrato. Não altera fontes modulares."""
import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from exportar import assemble

ASSET = re.compile(r"@AJ_ASSET:(\d+)\Z")
TARGET = ROOT / "dist" / "contrato_aplicacao.json"
SCHEMA = ROOT / "docs" / "schemas" / "contrato.schema.json"


def resolve(value, assets):
    if isinstance(value, str):
        match = ASSET.fullmatch(value)
        if match:
            index = int(match[1])
            if index >= len(assets):
                raise ValueError(f"Asset inexistente: {value}")
            return assets[index]
        return value
    if isinstance(value, list):
        return [resolve(item, assets) for item in value]
    if isinstance(value, dict):
        return {key: resolve(item, assets) for key, item in value.items()}
    return value


def validate_references(contract):
    components = contract["components"]
    def walk(node, owner, stack=()):
        ref = node.get("componentRef")
        if ref:
            if ref not in components or ref in stack:
                raise ValueError(f"{owner}: componente inválido ou ciclo: {ref}")
            walk(components[ref]["structure"]["elements"], owner, (*stack, ref))
        for child in node.get("children", []):
            walk(child, owner, stack)
    for group in ("layouts", "components", "pages"):
        for key, document in contract[group].items():
            if key != document["identity"]["id"]:
                raise ValueError(f"ID divergente em {group}/{key}")
            structures = document["structure"] if group == "pages" else [document["structure"]]
            for structure in structures:
                walk(structure["elements"], key, (key,) if group == "components" else ())
            if group == "pages":
                for field in ("structure", "states", "navigation"):
                    ids = [item["id"] for item in document[field]]
                    if len(ids) != len(set(ids)):
                        raise ValueError(f"{key}: IDs duplicados em {field}")
                struct_ids = {item["id"] for item in document["structure"]}
                nav_ids = {item["id"] for item in document["navigation"]}
                for state in document["states"]:
                    if state["structureRef"] not in struct_ids or state["navigationRef"] not in nav_ids:
                        raise ValueError(f"{key}: referência inválida no estado {state['id']}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Compara com o arquivo gerado, sem gravar.")
    parser.add_argument("--schema", action="store_true", help="Valida usando jsonschema (dependência de desenvolvimento).")
    args = parser.parse_args()
    model = assemble()
    contract = resolve(model["contract"], model["assets"])
    validate_references(contract)
    if args.schema:
        try:
            from jsonschema import Draft202012Validator
        except ImportError as exc:
            raise SystemExit("Instale a dependência de desenvolvimento: python -m pip install jsonschema") from exc
        schema = json.loads(SCHEMA.read_text(encoding="utf-8"))
        Draft202012Validator.check_schema(schema)
        Draft202012Validator(schema).validate(contract)
    if args.check:
        if not TARGET.exists() or json.loads(TARGET.read_text(encoding="utf-8")) != contract:
            raise SystemExit("Contrato desatualizado. Execute python docs/gerar_contrato.py.")
        print("OK: contrato gerado equivalente às fontes modulares.")
    else:
        TARGET.parent.mkdir(parents=True, exist_ok=True)
        TARGET.write_text(json.dumps(contract, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print(f"Gerado: {TARGET.relative_to(ROOT)} ({len(contract['pages'])} páginas).")


if __name__ == "__main__":
    main()
