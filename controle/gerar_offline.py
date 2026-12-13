from pathlib import Path
import json
root=Path(__file__).resolve().parent
paths=["data.json","shared/module.css","shared/tree-adapter.js","shared/embedded.css"]
for m in json.loads((root/"data.json").read_text(encoding="utf-8")):
    paths += [m["folder"]+"/"+f for f in ("index.html","style.css","app.js","data.json")]
payload={p:(root/p).read_text(encoding="utf-8") for p in paths}
(root/"shared/offline.js").write_text("/* GERADO - não editar. */\nwindow.AJ_OFFLINE="+json.dumps(payload,ensure_ascii=True,separators=(",",":"))+";\n",encoding="utf-8")
print("Cópia offline atualizada.")
