"""visualizadores.py · los visualizadores de cada capítulo en inglés dicen lo mismo, y en los mismos pasos, que los del original.

    python3 en/comprobaciones/visualizadores.py

Mismo visualizador, mismas opciones, el mismo número de notas y los mismos trozos en `código` y en negrita. Cada archivo de
datos existe, y tiene tantos pasos como notas el visualizador (o como dice el original). Además, los bloques de código que no
son visualizadores tienen las mismas líneas, las mismas cifras y los mismos signos: solo cambian las palabras. Un bloque adaptado
a propósito se apunta en en/diferencias.txt: «archivo inglés | bloque 6 | por qué».
"""
import json, re, sys
from pathlib import Path
RAIZ = Path(__file__).resolve().parents[2]
ES, EN = RAIZ / "capitulos", RAIZ / "en" / "chapters"
LIBRES = (".mirar", ".bien")                                                          # sus claves son líneas del diff: se cuentan
ADAPTADOS = {tuple(x.strip() for x in l.split("|")[:2]) for l in (RAIZ / "en" / "diferencias.txt").read_text(encoding="utf-8").split("\n") if l.count("|") >= 2}
ID = re.compile(r"\b(?=[0-9a-f]*\d)[0-9a-f]{7,40}\b")


def saca(t):
    return [(Path(m[1]).name, json.loads(m[2])) for m in re.finditer(r"^```\{anywidget\} (\S+)\n(.*?)^```\s*$", t, re.S | re.M)]


def compara(a, b, donde):
    if type(a) is not type(b):
        return [f"{donde}: {type(a).__name__} / {type(b).__name__}"]
    if isinstance(a, dict):
        if donde.endswith(LIBRES) and len(a) == len(b):
            return [x for v, w in zip(a.values(), b.values()) for x in compara(v, w, donde)]
        if list(a) != list(b):
            return [f"{donde}: solo en español {sorted(set(a) - set(b))}, solo en inglés {sorted(set(b) - set(a))}"]
        return [x for k, v in a.items() for x in compara(v, b[k], f"{donde}.{k}")]
    if isinstance(a, list):
        if len(a) != len(b):
            return [f"{donde}: {len(a)} / {len(b)} elementos"]
        return [x for i, (v, w) in enumerate(zip(a, b)) for x in compara(v, w, f"{donde}[{i}]")]
    if isinstance(a, str):
        r = [f"{donde}: {a.count(c)} / {b.count(c)} «{c}»\n      {a}\n      {b}" for c in ("`", "**", "*") if a.count(c) != b.count(c)]
        cifras = lambda s: sorted(x.replace(",", ".").rstrip(".") for x in re.findall(r"\d+(?:[.,]\d+)*", ID.sub("", s)))
        return r + ([f"{donde}: cifras {cifras(a)} / {cifras(b)}"] if cifras(a) != cifras(b) else [])
    return [] if a == b else [f"{donde}: {a} / {b}"]


def pasos(ruta, D):
    return next((len(D[k]) for k in ("pasos", "entregas") if isinstance(D, dict) and k in D), None)


def bloques(t):
    t = re.sub(r"^```\{.*?^```\s*$", "", t, flags=re.S | re.M)
    return [m[2] for m in re.finditer(r"^( *)```\w*\n(.*?)^ *```\s*$", t, re.S | re.M)]


def firma(linea):                                                                    # el orden de las palabras puede cambiar
    l = ID.sub("#", linea).translate(str.maketrans("«»“”", '""""'))
    return sorted(re.findall(r"\d+|[^\w\s,.:;¿?¡!'’]", l))


mal = n = nb = 0
for q in sorted(EN.glob("*.md")):
    p = next(ES.glob(q.name[:3] + "*"))
    ta, tb = p.read_text(encoding="utf-8"), q.read_text(encoding="utf-8")
    a, b = saca(ta), saca(tb)
    fallos = [] if [x for x, _ in a] == [x for x, _ in b] else [f"visualizadores: {[x for x, _ in a]} / {[x for x, _ in b]}"]
    for i, ((w, x), (_, y)) in enumerate(zip(a, b), 1):
        n += 1
        fallos += compara(*({k: v for k, v in z.items() if k not in ("hilos", "capitulo")} for z in (x, y)), f"{i} {w}")
        fallos += compara([h["texto"] for h in x.get("hilos", [])], [h["texto"] for h in y.get("hilos", [])], f"{i} {w}")
        if [h["libro"] for h in x.get("hilos", [])] != [h["libro"] for h in y.get("hilos", [])]:
            fallos.append(f"{i} {w}: otros libros")
        if "archivo" in y:
            f, g = RAIZ / y["archivo"], RAIZ / "en" / y["archivo"]
            if x["archivo"] != y["archivo"] or not (g.exists() or "12-libro" in g.name):
                fallos.append(f"{i} {w}: no existe {y['archivo']}"); continue
            if g.exists():
                e, d = pasos(f, json.loads(f.read_text(encoding="utf-8"))), pasos(g, json.loads(g.read_text(encoding="utf-8")))
                if e != d:
                    fallos.append(f"{i} {w}: {e} pasos en español y {d} en inglés")
                if w in ("grafo.mjs", "carpetas.mjs", "viaje.mjs") and isinstance(y.get("notas"), list) and len(y["notas"]) != d:
                    fallos.append(f"{i} {w}: {len(y['notas'])} notas para {d} pasos")
    a, b = bloques(ta), bloques(tb)
    if len(a) != len(b):
        fallos.append(f"{len(a)} / {len(b)} bloques de código")
    for i, (x, y) in enumerate(zip(a, b), 1):
        nb += 1
        if (q.name, f"bloque {i}") not in ADAPTADOS and [firma(l) for l in x.split("\n")] != [firma(l) for l in y.split("\n")]:
            fallos.append(f"bloque {i}:" + "".join(f"\n      {l}\n      {m}" for l, m in zip(x.split("\n"), y.split("\n")) if firma(l) != firma(m)) + ("" if x.count("\n") == y.count("\n") else f"\n      {x.count(chr(10))} / {y.count(chr(10))} líneas"))
    print(("✗ " if fallos else "✓ ") + q.name + "".join("\n    " + f for f in fallos)); mal += bool(fallos)
print(n, "visualizadores y", nb, "bloques de código comparados")
sys.exit(bool(mal))
