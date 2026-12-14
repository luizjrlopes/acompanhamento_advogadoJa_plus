from pathlib import Path
import json
root=Path(__file__).resolve().parent
paths=["data.json","shared/module.css","shared/tree-adapter.js","shared/embedded.css"]
for m in json.loads((root/"data.json").read_text(encoding="utf-8")):
    paths += [m["folder"]+"/"+f for f in ("index.html","style.css","app.js","data.json")]
# Incluir motor de jornadas e arquivos indicados pelo índice, inclusive novas jornadas.
viewer="05_Revisao_Visual/visualizador_jornadas/"
paths += [viewer+name for name in ("index.html","style.css","telas.js","app.js","data/index.json")]
journeys=json.loads((root/viewer/"data/index.json").read_text(encoding="utf-8"))
for _, ident, _ in journeys["menu"]:
    if not ident or any(c not in "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-" for c in ident):
        raise ValueError("ID de jornada inválido: "+str(ident))
    paths.append(viewer+"data/"+ident+".json")
payload={p:(root/p).read_text(encoding="utf-8") for p in paths}
(root/"shared/offline.js").write_text("/* GERADO - não editar. */\nwindow.AJ_OFFLINE="+json.dumps(payload,ensure_ascii=True,separators=(",",":"))+";\n",encoding="utf-8")
print("Cópia offline atualizada.")
