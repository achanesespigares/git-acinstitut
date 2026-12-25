#!/usr/bin/env python3
"""Comprueba el libro antes de publicarlo. Si encuentra algo mal, lo escribe y termina con un 1, y el flujo se para ahí.

    python3 herramientas/comprobar.py

Mira que cada capítulo del índice exista, que cada visualizador y cada archivo de datos que cita un capítulo estén en su sitio,
que las notas de cada historia sean tantas como sus pasos, que los enlaces entre capítulos lleven a algún sitio
y que el número de versión sea el mismo en CITATION.cff, .zenodo.json y package.json.
"""
import json, pathlib, re, sys
RAIZ = pathlib.Path(__file__).resolve().parent.parent; mal, n = [], dict(capitulos=0, visualizadores=0, datos=0, enlaces=0)
indice = re.findall(r"- file: (\S+)", (RAIZ / "myst.yml").read_text("utf-8")); rutas = {re.sub(r"^\d+-", "", pathlib.Path(f).stem) for f in indice}
for f in indice:
    p = RAIZ / f; n["capitulos"] += 1
    if not p.exists(): mal.append(f"myst.yml cita {f}, que no existe"); continue
    t = p.read_text("utf-8"); dice = lambda q: mal.append(f"{f}: {q}")
    for w, cfg in re.findall(r"^```\{anywidget\} (\S+)\n(.*?)\n```", t, re.S | re.M):
        n["visualizadores"] += 1
        if not (p.parent / w).exists(): dice(f"falta el visualizador {w}")
        try: C = json.loads(cfg)
        except ValueError as e: dice(f"la configuración de {w} no se entiende ({e})"); continue
        for v in C.get("variantes") or [C]:
            a = v.get("archivo") or C.get("archivo")
            if not a: continue
            n["datos"] += 1
            if not (RAIZ / a).exists(): dice(f"faltan los datos {a}"); continue
            D = json.loads((RAIZ / a).read_text("utf-8")); pasos = D.get("pasos"); notas = v.get("notas") or C.get("notas")
            if "ejecuciones" in D: pasos = [0, *D["ejecuciones"][v.get("ejecucion", 0)]["pasos"]]
            if re.search(r"(grafo|viaje|zonas|accion)\.mjs$", w) and pasos and notas and len(pasos) != len(notas): dice(f"{a} tiene {len(pasos)} pasos y {len(notas)} notas")
    for a in re.findall(r"^```\{literalinclude\} (\S+)", t, re.M):
        if not (p.parent / a).exists(): dice(f"falta {a}")
    prosa = re.sub(r"`[^`\n]*`", "", re.sub(r"^```.*?^```", "", t, flags=re.S | re.M))  # lo que está escrito como código no es un enlace
    for a in re.findall(r"\]\(([^)\s:#]+\.md)", prosa):
        n["enlaces"] += 1
        if not (p.parent / a).exists(): dice(f"enlaza a {a}, que no existe")
for a in sorted((RAIZ / "datos").rglob("*.json")):
    try: json.loads(a.read_text("utf-8"))
    except ValueError: mal.append(f"{a.relative_to(RAIZ)} no es un JSON válido")
cita = (RAIZ / "CITATION.cff").read_text("utf-8")
dicen = {"CITATION.cff": re.findall(r"^\s*version: (\S+)", cita, re.M), **{a: [json.loads((RAIZ / a).read_text("utf-8"))["version"]] for a in (".zenodo.json", "package.json")}}
if len({v for vs in dicen.values() for v in vs}) != 1: mal.append(f"la versión no es la misma en todos los sitios: {dicen}")
print("\n".join(mal) or "Todo bien: " + ", ".join(f"{v} {k}" for k, v in n.items()))
sys.exit(1 if mal else 0)
