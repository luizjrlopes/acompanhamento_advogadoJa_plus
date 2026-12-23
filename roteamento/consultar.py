#!/usr/bin/env python3
"""Consulta seletiva do MD; biblioteca padrão Python 3.10+. Não executa conteúdo importado."""
import argparse
import hashlib
import json
import re
import sys
from collections import defaultdict, deque
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONFIG = "roteamento/rotas.json"
CACHE = "roteamento/indice_gerado.json"
BLOCK = re.compile(rb"^### ([^\r\n]+)\r?\n\s*?```json\r?\n(.*?)\r?\n```[ \t]*\r?$", re.M | re.S)
HEADING = re.compile(r"^(#{1,6}) (.+)$", re.M)
DEC = re.compile(r"\bDEC-[A-Z0-9]+(?:-[A-Z0-9]+)*\b")

def path(rel):
    p = (ROOT / rel).resolve()
    if not p.is_relative_to(ROOT): raise ValueError("caminho fora do projeto")
    return p

def hash_bytes(b): return hashlib.sha256(b).hexdigest()
def digest(rel): return hash_bytes(path(rel).read_bytes())
def load(rel): return json.loads(path(rel).read_bytes())
def show(value): print(json.dumps(value, ensure_ascii=False, indent=2))
def record_key(r): return r["kind"]+"/"+r["id"]

def document_section(rel, heading):
    text = path(rel).read_text(encoding="utf-8")
    headings = list(HEADING.finditer(text))
    matches = [h for h in headings if h[0] == heading]
    if len(matches) != 1: raise ValueError(f"seção ausente/ambígua: {rel}: {heading}")
    h = matches[0]
    end = next((m.start() for m in headings if m.start() > h.start() and len(m[1]) <= len(h[1])), len(text))
    return text[h.start():end].rstrip(), [text.count("\n",0,h.start())+1, text.count("\n",0,end)+int(end==len(text) and not text.endswith("\n"))]

def sources(cfg):
    docs = cfg["global_documents"]+[d for r in cfg["routes"].values() for d in r["documents"]]
    return sorted({CONFIG,"roteamento/consultar.py","roteamento/Roteamento_Projeto.md",cfg["master"],cfg["central"],*cfg["discovery_documents"],*(d["path"] for d in docs)})

def closure(seeds, mapping, types):
    seen=set(seeds); q=deque(seeds)
    while q:
        for edge in mapping.get(q.popleft(), []):
            if edge["type"] in types and edge["id"] not in seen:
                seen.add(edge["id"]);q.append(edge["id"])
    return sorted(seen)

def create_index(cfg):
    data=path(cfg["master"]).read_bytes()
    records={}; entries={}; edges=defaultdict(set); unresolved=set(); refs_partial=set()
    headings=list(re.finditer(rb"^### ([^\r\n]+)\r?$",data,re.M))
    for m in BLOCK.finditer(data):
        r=json.loads(m[2]); key=record_key(r)
        if m[1].decode()!=f"{r['kind']} / {r['id']}" or key in entries:
            raise ValueError(f"cabeçalho inválido ou ID duplicado: {key}")
        records[key]=r
        p=r["payload"]; title=p.get("title",p.get("identity",{}).get("name",r["id"])) if isinstance(p,dict) else r["id"]
        entries[key]={"start":m.start(),"end":m.end(),"sha256":hash_bytes(m[0]),"statusEnvelope":r["status"],"statusEfetivo":p.get("status",r["status"]) if r["kind"]=="decision" else r["status"],"title":title,"source":r["source"]}
    if len(headings)!=len(entries): raise ValueError("nem todos os cabeçalhos foram parseados")
    central_bytes=path(cfg["central"]).read_bytes()
    central=json.loads(central_bytes)["embedded-data"]["records"]
    canonical={r["id"]:r for r in central}
    if len(canonical)!=len(central): raise ValueError("IDs duplicados na Central")
    md={r["id"]:r["payload"] for r in records.values() if r["kind"]=="decision"}
    if md!=canonical:
        raise ValueError("MD e Central divergem: ausentes no MD="+str(sorted(canonical.keys()-md.keys()))+"; exclusivos MD="+str(sorted(md.keys()-canonical.keys()))+"; diferentes="+str(sorted(i for i in md.keys() & canonical.keys() if md[i]!=canonical[i]))+". Conciliar pela aprovação comprovada antes de indexar.")
    def link(src, target, typ):
        if target in entries:
            if src!=target: edges[src].add((target,typ))
        else: unresolved.add((src,target,typ))
    def walk(src,val):
        if isinstance(val,dict):
            for k,v in val.items():
                if k in ("componentRef","pageRef","resourceRef","layoutRef"):
                    kind,typ={"componentRef":("component","composicao"),"pageRef":("screen","navegacao"),"resourceRef":("resource","recurso"),"layoutRef":("layout","composicao")}[k]
                    if isinstance(v,str): link(src,kind+"/"+v,typ)
                    else: refs_partial.add((src,k,"referência dinâmica não resolvida"))
                elif k in ("entityRef","actionRef","eventRef","stateRef","styleRefs","nodeRef","targetRef","profileRef"):
                    # Normalização dos escopos locais e domínio não está completa no MD V5.
                    refs_partial.add((src,k,"escopo local/domínio; consultar catálogo e código"))
                walk(src,v)
        elif isinstance(val,list):
            for v in val: walk(src,v)
        elif isinstance(val,str) and src.startswith("decision/"):
            for ident in DEC.findall(val):
                if src!="decision/"+ident: link(src,"decision/"+ident,"mencao_decisao")
    for key,r in records.items():
        if r["kind"] in {"screen","component","decision","resource","layout","implementation"}: walk(key,r["payload"])
    forward={k:[{"id":t,"type":ty} for t,ty in sorted(v)] for k,v in sorted(edges.items())}
    reverse=defaultdict(list)
    for source, targets in forward.items():
        for t in targets: reverse[t["id"]].append({"id":source,"type":t["type"]})
    # Ciclos de composição são inválidos; ciclos de navegação não são testados como composição.
    for k in entries:
        direct=[x["id"] for x in forward.get(k,[]) if x["type"]=="composicao"]
        if k in closure(direct,forward,{"composicao"}): raise ValueError("ciclo de composição: "+k)
    # Aresta a si mesmo de composição: link() acima omite auto-menções, verificar diretamente.
    def self_component(obj, ident):
        if isinstance(obj,dict): return obj.get("componentRef")==ident or any(self_component(v,ident) for v in obj.values())
        if isinstance(obj,list): return any(self_component(v,ident) for v in obj)
        return False
    for key,r in records.items():
        if r["kind"]=="component" and self_component(r["payload"],r["id"]): raise ValueError("auto-composição: "+key)
    for n,route in cfg["routes"].items():
        missing=set(route["records"])-entries.keys()
        if missing: raise ValueError(f"rota {n} contém IDs inexistentes: {sorted(missing)}")
    docs = cfg["global_documents"]+[d for r in cfg["routes"].values() for d in r["documents"]]
    sections={}
    for d in docs:
        _, lines=document_section(d["path"],d["heading"])
        sections[d["path"]+"::"+d["heading"]]=lines
    files={rel:digest(rel) for rel in sources(cfg)}
    if files[cfg["master"]]!=hash_bytes(data) or files[cfg["central"]]!=hash_bytes(central_bytes): raise ValueError("fonte alterada durante indexação; reconciliar")
    return {"schema":1,"master":cfg["master"],"files":files,"entries":entries,"forward":forward,"reverse":dict(reverse),"sections":sections,
            "diagnostics":{"unresolved":[list(x) for x in sorted(unresolved)],"partial":[list(x) for x in sorted(refs_partial)],"coverage":"Arestas de composição/navegação/recurso e menções DEC no MD, não grafo completo de regras, dados, código ou permissões; revisar catálogos, matriz e fontes vigentes."}}

def index(cfg):
    idx=load(CACHE)
    if idx["schema"]!=1 or set(idx["files"])!=set(sources(cfg)) or any(digest(rel)!=h for rel,h in idx["files"].items()):
        raise ValueError("índice desatualizado; executar indexar (não usar cache antigo)")
    return idx

def read_record(idx,k):
    e=idx["entries"][k]
    with path(idx["master"]).open("rb") as f:
        f.seek(e["start"]); raw=f.read(e["end"]-e["start"])
    if hash_bytes(raw)!=e["sha256"]: raise ValueError("registro alterado durante leitura; reindexar")
    return raw.decode("utf-8")

def main():
    global ROOT
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--root",type=Path,default=ROOT,help="raiz do projeto")
    sub=ap.add_subparsers(dest="cmd",required=True)
    sub.add_parser("indexar");sub.add_parser("validar");sub.add_parser("rotas")
    q=sub.add_parser("plano");q.add_argument("temas",nargs="+");q.add_argument("--alvo",action="append",default=[])
    q=sub.add_parser("registro");q.add_argument("ids",nargs="+")
    q=sub.add_parser("impacto");q.add_argument("ids",nargs="+")
    q=sub.add_parser("buscar");q.add_argument("termo");q.add_argument("--kind",default="decision")
    q=sub.add_parser("documento");q.add_argument("arquivo");q.add_argument("heading")
    q=sub.add_parser("diagnostico");q.add_argument("--alvo",action="append",default=[])
    args=ap.parse_args();ROOT=args.root.resolve()
    cfg=load(CONFIG)
    if args.cmd=="rotas":
        show({k:v["aliases"] for k,v in cfg["routes"].items()}); return
    if args.cmd=="indexar":
        i=create_index(cfg);tmp=path(CACHE+".tmp");tmp.write_text(json.dumps(i,ensure_ascii=False,indent=2)+"\n",encoding="utf-8");tmp.replace(path(CACHE))
        show({"records":len(i["entries"]),"decisions":sum(k.startswith("decision/") for k in i["entries"]),"unresolved":len(i["diagnostics"]["unresolved"]),"partial":len(i["diagnostics"]["partial"]),"coverage":i["diagnostics"]["coverage"]});return
    if args.cmd=="documento":
        t,lines=document_section(args.arquivo,args.heading); print(f"{args.arquivo} | linhas {lines}\n{t}");return
    i=index(cfg)
    if args.cmd=="validar":
        fresh=create_index(cfg)
        if fresh!=i: raise ValueError("índice inconsistente; reindexar")
        show({"status":"índice íntegro, MD/Central conciliados","records":len(i["entries"]),"unresolved":len(i["diagnostics"]["unresolved"]),"partial":len(i["diagnostics"]["partial"]),"coverage":i["diagnostics"]["coverage"]});return
    if args.cmd=="registro":
        for k in args.ids: print(read_record(i,k),"\n")
    elif args.cmd=="buscar":
        term=args.termo.casefold()
        show([{"id":k,"title":e["title"],"status":e["statusEfetivo"]} for k,e in i["entries"].items() if k.startswith(args.kind+"/") and term in read_record(i,k).casefold()])
    elif args.cmd=="impacto":
        for k in args.ids:
            if k not in i["entries"]: raise ValueError("ID desconhecido: "+k)
        show({"seeds":args.ids,"consumidores_composicao":closure(args.ids,i["reverse"],{"composicao","recurso"}),"referencias_navegacao_e_mencoes":{k:i["reverse"].get(k,[]) for k in args.ids},"coverage":i["diagnostics"]["coverage"]})
    elif args.cmd=="plano":
        if any(t not in cfg["routes"] for t in args.temas): raise ValueError("tema desconhecido; consulte rotas e buscar, não concluir inexistência")
        seeds=set(cfg["context"]+args.alvo)
        docs=list(cfg["global_documents"]);gates=[]
        for t in args.temas:
            r=cfg["routes"][t];seeds.update(r["records"]);docs+=r["documents"];gates+=r["gates"]
        if seeds-i["entries"].keys(): raise ValueError("IDs não registrados: "+str(sorted(seeds-i["entries"].keys())))
        relevant=closure(seeds,i["forward"],{"composicao","recurso","mencao_decisao"})
        unique={(x["path"],x["heading"]):x for x in docs}
        candidates={}
        for theme in args.temas:
            words=[a.casefold() for a in cfg["routes"][theme]["aliases"] if len(a)>=4]
            candidates[theme]=[{"id":k,"title":e["title"],"status":e["statusEfetivo"]} for k,e in i["entries"].items() if k.startswith("decision/") and k not in relevant and any(w in e["title"].casefold() for w in words)]
        mentions={k:[e for e in i["reverse"].get(k,[]) if e["type"]=="mencao_decisao" and e["id"] not in relevant] for k in relevant if k.startswith("decision/")}
        mentions={k:v for k,v in mentions.items() if v}
        show({"temas":args.temas,"registros": [{"id":k,"title":i["entries"][k]["title"],"status":i["entries"][k]["statusEfetivo"]} for k in relevant],"candidatos_por_titulo":candidates,"mencoes_reversas_para_revisar":mentions,"normas":[dict(v,lines=i["sections"][v["path"]+"::"+v["heading"]]) for v in unique.values()],"impacto_composicao":closure([k for k in relevant if k.startswith(("component/","resource/","layout/"))],i["reverse"],{"composicao","recurso"}),"referencias_navegacao":{k:[e for e in i["forward"].get(k,[]) if e["type"]=="navegacao"] for k in args.alvo},"gates":gates,"unresolved_relevant":[x for x in i["diagnostics"]["unresolved"] if x[0] in relevant],"discovery":cfg["discovery_documents"],"coverage":i["diagnostics"]["coverage"]})
    elif args.cmd=="diagnostico":
        result=i["diagnostics"]
        if args.alvo: result={k:([x for x in v if x[0] in args.alvo] if isinstance(v,list) else v) for k,v in result.items()}
        show(result)
if __name__=="__main__":
    try: main()
    except (OSError,ValueError,KeyError,TypeError) as e:
        print("BLOQUEADO:",e,file=sys.stderr);sys.exit(2)
