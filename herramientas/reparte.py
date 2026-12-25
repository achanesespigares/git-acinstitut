#!/usr/bin/env python3
"""Ejecuta cada historia de historias/carpetas/*.txt: un repositorio con dos carpetas (git worktree), la tuya y la del agente. Guarda lo que pasó en datos/carpetas/*.json.

    python3 herramientas/reparte.py              todas
    python3 herramientas/reparte.py --comprobar  no guarda: dice si algo ha cambiado

    tu$ git worktree add ../agente -b agente/aceite     una orden, en tu carpeta
    agente> receta.txt: aceite => 200 ml de aceite      un cambio con el editor, en la del agente
    ---                                                 lo de antes ya había pasado
"""
import json, pathlib, re, shlex, subprocess, sys, tempfile
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from graba import ENT, GIT, RAIZ
SAL = RAIZ / "datos/carpetas"; QUIEN = {"tu": "cocina", "agente": "agente"}


def reparte(f):
    with tempfile.TemporaryDirectory() as d:
        d = pathlib.Path(d); (d / "cocina").mkdir(); hora = 0; pasos, commits, previo = [], {}, True
        def corre(orden, donde):
            fecha = f"2027-01-12T{hora:02d}:00:00+01:00"; args = [GIT if a == "git" else a for a in shlex.split(orden)]
            if len(args) > 1 and args[1] == "log": args.insert(2, "--decorate=short")
            r = subprocess.run(args, cwd=d / donde, env={**ENT, "HOME": str(d), "GIT_AUTHOR_DATE": fecha, "GIT_COMMITTER_DATE": fecha}, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)      # las dos salidas juntas, en el orden en que salen
            return r.returncode, r.stdout.rstrip("\n").replace(str(d), "~")
        def estado():
            lee = lambda o, donde="cocina": corre(o, donde)[1]; carpetas = {}
            for h in reversed([x for x in lee("git rev-list --all").split("\n") if x]):
                if h not in commits: i, p, m = lee(f"git show -s --format=%h%x09%p%x09%s {h}").split("\t"); commits[h] = dict(id=i, padres=p.split(), mensaje=m)
            for q, c in QUIEN.items():
                if (d / c).exists() and corre("git rev-parse HEAD", c)[0] == 0: carpetas[q] = dict(rama=lee("git branch --show-current", c), archivo=(d / c / "receta.txt").read_text(), pendiente=bool(lee("git status --porcelain", c)))
            return dict(carpetas=carpetas, ramas=dict(l.split(" ") for l in lee("git for-each-ref --format='%(refname:short) %(objectname:short)' refs/heads").split("\n") if l), commits=[c["id"] for c in commits.values()])
        for l in f.read_text("utf-8").split("\n"):
            if not l.strip(): continue
            if l == "---": previo = False; pasos.append(dict(tipo="inicio", **estado())); continue
            q, signo, resto = re.match(r"(tu|agente)([$>]) (.*)", l).groups()
            if signo == "$":
                hora += resto.startswith(("git commit", "git merge")); cod, sale = corre(resto, QUIEN[q]); paso = dict(tipo="orden", quien=q, orden=resto, sale=sale, mal=cod != 0)
                if cod and previo: raise SystemExit(f"{f.name}: falla lo previo: {resto}\n{sale}")
            else:
                nombre, que = resto.split(": ", 1); a = d / QUIEN[q] / nombre; t = a.read_text().split("\n")[:-1] if a.exists() else []
                if que.startswith("= "): t = [x.strip() for x in que[2:].split("|")]
                else: v, n = que.split(" => "); t[t.index(v)] = n
                a.write_text("\n".join(t) + "\n"); paso = dict(tipo="editar", quien=q, archivo=nombre)
            if not previo: pasos.append({**paso, **estado()})
        return dict(historia=f.stem, git=corre("git --version", "cocina")[1].split()[2], commits=list(commits.values()), pasos=pasos)


if __name__ == "__main__":
    SAL.mkdir(parents=True, exist_ok=True); mal = 0
    for f in sorted((RAIZ / "historias/carpetas").glob("*.txt")):
        D = reparte(f); dest = SAL / (f.stem + ".json")
        if "--comprobar" in sys.argv: igual = {**json.loads(dest.read_text()), "git": 0} == {**D, "git": 0}; mal += not igual; print(f.stem, "igual" if igual else "HA CAMBIADO")
        else: dest.write_text(json.dumps(D, ensure_ascii=False, indent=1) + "\n", "utf-8"); print(f.stem, len(D["pasos"]), "pasos,", len(D["commits"]), "commits, Git", D["git"])
    sys.exit(mal > 0)
