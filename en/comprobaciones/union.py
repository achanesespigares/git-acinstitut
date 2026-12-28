#!/usr/bin/env python3
"""Une con Git de verdad las tres versiones de cada visualizador union.mjs y mira si el visualizador dice lo mismo.   GIT=/ruta/a/git python3 en/comprobaciones/union.py"""
import json, os, pathlib, re, subprocess, sys, tempfile
RAIZ = pathlib.Path(__file__).resolve().parents[2] / "en"; GIT = os.environ.get("GIT", "git"); mal = 0
for cap in sorted((RAIZ / "chapters").glob("*.md")):
    for cfg in re.findall(r"^```\{anywidget\} \.\./widgets/union\.mjs\n(.+?)\n```", cap.read_text(), re.M | re.S):
        C = json.loads(cfg)
        js = f'import {{filas}} from "{(RAIZ / "_obra/widgets/union.mjs").as_uri()}"; console.log(JSON.stringify(filas({json.dumps({k: C[k] for k in ("antes", "una", "otra")})})))'
        F = json.loads(subprocess.run(["node", "--input-type=module", "-e", js], capture_output=True, text=True, check=True).stdout)
        with tempfile.TemporaryDirectory() as d:
            env = {**os.environ, "HOME": d, "GIT_CONFIG_NOSYSTEM": "1", "GIT_CONFIG_GLOBAL": "/dev/null", **{f"GIT_{x}_{y}": z for x in ("AUTHOR", "COMMITTER") for y, z in (("NAME", "Ada"), ("EMAIL", "a@example.com"))}}
            g = lambda *a, ok=True: subprocess.run([GIT, *a], cwd=d, env=env, capture_output=True, text=True, check=ok)
            pon = lambda l, m: ((pathlib.Path(d) / "r").write_text("\n".join(l) + "\n"), g("add", "r"), g("commit", "-qm", m))
            g("init", "-qb", "main"); pon(C["antes"], "a"); g("switch", "-qc", "otra"); pon(C["otra"], "o"); g("switch", "-q", "main"); pon(C["una"], "u")
            choca = g("merge", "--no-edit", "otra", ok=False).returncode != 0; sale = (pathlib.Path(d) / "r").read_text().splitlines()
        dice = any(f["que"] == "choca" for f in F); esp = [x for f in F for x in ([f["res"]] if f["que"] != "choca" and f["res"] is not None else ["<<<<<<< HEAD", f["una"], "=======", f["otra"], ">>>>>>> otra"] if f["que"] == "choca" else [])]
        bien = choca == dice and sale == esp; mal += not bien
        print("bien" if bien else "MAL ", cap.name, "·", C["titulo"], "·", "Git pregunta" if choca else "Git une solo"); print("    ", " | ".join(sale))
sys.exit(mal)
