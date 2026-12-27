"""datos.py · lo grabado en inglés tiene la misma forma que lo grabado en español: los mismos pasos, los mismos commits en el
mismo dibujo, los mismos nombres en su sitio, los mismos fallos y las mismas líneas en cada respuesta de Git.

    python3 en/comprobaciones/datos.py            compara
    python3 en/comprobaciones/datos.py --ids      además, escribe qué identificador inglés corresponde a cada uno español
"""
import json, re, sys
from pathlib import Path
RAIZ = Path(__file__).resolve().parents[2]
ES, EN = RAIZ / "datos", RAIZ / "en" / "datos"
IDS, mal, n = {}, 0, 0
NOMBRES = {"receta.txt": "recipe.txt", "clave-wifi.txt": "wifi-password.txt", "clave.txt": "key.txt", "borrador.tmp": "draft.tmp", "comprueba.py": "check.py", "revisa.txt": "check.txt",
           "cebolla": "onion", "sin-sal": "no-salt", "perejil": "parsley", "verde": "pepper", "seis": "six", "agente/aceite": "agent/oil", "origin/verde": "origin/pepper"}


def cita(a, b, donde):
    global mal
    if IDS.setdefault(a, b) != b:
        print("✗", donde, a, "→", IDS[a], "y también", b); mal += 1


def forma(x, C, clave=""):
    """El dato sin sus palabras: los identificadores, por su orden; los textos, por sus líneas y sus cifras."""
    if isinstance(x, dict):
        d = {NOMBRES.get(k, k): forma(v, C, k) for k, v in x.items() if k not in ("git", "crudo", "diff", "resumen", "final", "shortlog", "ordenes", "cartel", "html", "rama")}
        return [(k, d[k]) for k in sorted(d)]                        # por el nombre inglés: Git los da por orden alfabético, y cambia
    if isinstance(x, list):
        return [forma(v, C, clave) for v in x]
    if isinstance(x, str):
        if x in C:
            return C.index(x)
        t = re.sub(r"\b[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}\b|\b(?=[0-9a-f]*\d)[0-9a-f]{7,40}\b", "ID", x)
        t = re.sub(r"\d[\d,.]*\d|\d", lambda m: m.group().replace(",", "."), t)
        if clave == "sale":
            t = re.sub(r"^( \S+ +\| .*|[-+ ]*)$", "", t, flags=re.M)
        return t.count("\n"), re.findall(r"\d[\d.]*", t) if clave not in ("sale", "orden", "pasa") else None
    return x


for p in sorted(ES.rglob("*.json")):
    q = EN / p.relative_to(ES)
    if p.name == "12-libro.json":
        continue                                                     # el registro de GitHub se traduce, no se graba
    if not q.exists():
        print("✗ falta", q.relative_to(RAIZ)); mal += 1; continue
    a, b = (json.loads(f.read_text(encoding="utf-8")) for f in (p, q)); n += 1
    ca, cb = ([c["id"] for c in d.get("commits", []) if isinstance(c, dict)] for d in (a, b))
    for x, y in zip(ca, cb):
        cita(x, y, p.name)
    for x, y in zip(*[[(c.get("archivos") or {}) for c in d.get("commits", []) if isinstance(c, dict)] for d in (a, b)]):
        if isinstance(x, dict) and all(isinstance(v, dict) for v in x.values()):
            for f, u in x.items():
                if NOMBRES.get(f, f) in y:
                    cita(u["id"], y[NOMBRES.get(f, f)]["id"], p.name)
    fa, fb = forma(a, ca), forma(b, cb)
    if fa != fb:
        def busca(u, v, camino=""):
            if type(u) is not type(v) or not isinstance(u, (list, tuple)):
                return [] if u == v else [f"{camino}: {str(u)[:140]} / {str(v)[:140]}"]
            if len(u) != len(v):
                return [f"{camino}: {len(u)} / {len(v)}"]
            return [r for i, (s, t) in enumerate(zip(u, v)) for r in busca(s, t, f"{camino}/{i}")]
        d = busca(fa, fb); mal += 1
        print("✗", p.relative_to(ES), "\n    " + "\n    ".join(d[:6]))
print(n, "grabaciones comparadas;", mal, "diferencias")
if "--ids" in sys.argv:
    print(json.dumps(IDS, indent=0))
sys.exit(bool(mal))
