#!/usr/bin/env python3
"""Ejecuta las historias que pasan en tres sitios (historias/viajes/*.txt) y guarda lo que quedó en cada uno (datos/viajes/*.json).

    python3 herramientas/viaja.py [08-viaja-1 …] [--comprobar]        GIT=/ruta/a/git para otra versión

Los sitios: el ordenador de Ada, el de Bruno y GitHub. GitHub lo hace una carpeta de este ordenador que solo tiene historia
(un repositorio «bare», que es lo que guarda un servidor). Para llamar a https://github.com/ada/tortilla.git, Git usa el programa
git-remote-https; aquí se le pone otro que contesta desde esa carpeta. Git no nota la diferencia, y no se retoca nada de lo que escribe.
Lo único que falta son las líneas «remote: …» que añade el servidor de GitHub.

    ada$ git push                       una orden, y quién la escribe
    ada> receta.txt: +1 cebolla         Ada cambia el archivo en su editor (como en graba.py)
    web: texto                          algo que se hace en github.com y no toca la historia
    web: texto || git merge …           lo mismo, y lo que hace Git en el servidor
    pr: 1 | título | abierto            cómo queda el pull request después de la línea anterior
    ---                                 lo de antes ya había pasado
"""
import json, os, pathlib, re, shlex, subprocess, sys, tempfile
from graba import ENT, GIT, RAIZ
SAL, HIST, URL = RAIZ / "datos/viajes", RAIZ / "historias/viajes", "https://github.com/ada/tortilla.git"
CARTERO = """#!/bin/sh
# Hace de git-remote-https: en lugar de salir a internet, abre la carpeta que hace de GitHub (ver gitremote-helpers, «connect»)
[ "$2" = "$URL_GITHUB" ] || { echo "aquí solo existe $URL_GITHUB" >&2; exit 1; }
while read -r l; do case "$l" in
  capabilities) printf 'connect\\n\\n';;
  "connect "*) printf '\\n'; s=${l#connect git-}; exec "$GIT_DE_VERDAD" "$s" "$CARPETA_GITHUB";;
  *) exit 0;;
esac; done
"""


def edita(a, que):
    a.parent.mkdir(exist_ok=True); t = a.read_text().split("\n")[:-1] if a.exists() else []
    if que.startswith("= "): t = [x.strip() for x in que[2:].split("|")]
    elif que[0] == "+": t.append(que[1:])
    elif que[0] == "-": t.remove(que[1:])
    else: v, n = que.split(" => "); t[t.index(v)] = n
    a.write_text("\n".join(t) + "\n")


def graba(f):
    with tempfile.TemporaryDirectory() as d:
        d = pathlib.Path(d); hub = d / "github" / "tortilla.git"; taller = d / "taller"; commits, reloj, pr = {}, 0, None
        casa = {"ada": d / "ada" / "tortilla", "bruno": d / "bruno" / "tortilla"}
        for c in casa.values(): c.parent.mkdir()
        casa["ada"].mkdir(); subprocess.run([GIT, "init", "-q", "--bare", "-b", "main", str(hub)], env={**ENT, "HOME": str(d)}, check=True)
        (d / "exec").mkdir(); real = pathlib.Path(subprocess.run([GIT, "--exec-path"], capture_output=True, text=True).stdout.strip())
        for x in real.iterdir():
            if x.name != "git-remote-https": (d / "exec" / x.name).symlink_to(x)
        (d / "exec/git-remote-https").write_text(CARTERO); (d / "exec/git-remote-https").chmod(0o755)
        def git(orden, donde, quien="ada"):
            fecha = f"2027-01-11T{8 + reloj:02d}:00:00+01:00"; n = quien.capitalize()
            ent = {**ENT, "HOME": str(d), "GIT_AUTHOR_NAME": n, "GIT_COMMITTER_NAME": n, "GIT_AUTHOR_EMAIL": f"{quien}@example.com", "GIT_COMMITTER_EMAIL": f"{quien}@example.com", "GIT_AUTHOR_DATE": fecha, "GIT_COMMITTER_DATE": fecha,
                   "GIT_EXEC_PATH": str(d / "exec"), "URL_GITHUB": URL, "CARPETA_GITHUB": str(hub), "GIT_DE_VERDAD": GIT}
            r = subprocess.run([GIT if a == "git" else a for a in (shlex.split(orden) if isinstance(orden, str) else orden)], cwd=donde, env=ent, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
            return r.returncode, "\n".join(re.sub(r".*\r", "", x).rstrip() for x in r.stdout.rstrip("\n").split("\n"))
        lee = lambda orden, donde: git(orden, donde)[1]
        def sitio(q):
            donde = hub if q == "github" else casa[q]
            if not (donde / ("HEAD" if q == "github" else ".git")).exists(): return None
            refs = [x.split(" ") for x in lee("git for-each-ref --format='%(refname) %(objectname:short)' refs/heads refs/remotes", donde).split("\n") if x]
            ramas = {r[11:]: h for r, h in refs if r.startswith("refs/heads/")}; remotas = {r[13:]: h for r, h in refs if r.startswith("refs/remotes/") and not r.endswith("/HEAD")}
            vistos = lee("git rev-list --topo-order --reverse --all", donde).split("\n") if refs else []
            for h in vistos:
                if h and h not in commits:
                    c, padres, msg, quien = lee(["git", "log", "-1", "--format=%h%x09%p%x09%s%x09%an", h], donde).split("\t"); commits[h] = dict(id=c, padres=padres.split(), mensaje=msg, de=quien)
            if q == "github": archivos = {n: lee(f"git show main:{n}", donde).rstrip("\n") + "\n" for n in lee("git ls-tree -r --name-only main", donde).split("\n") if n} if "main" in ramas else {}; mano, pend = None, False
            else: archivos = {p.name: p.read_text() for p in sorted(donde.iterdir()) if p.is_file()}; mano = lee("git symbolic-ref --short -q HEAD", donde) or None; pend = bool(lee("git status --porcelain", donde))
            return dict(ramas=ramas, remotas=remotas, mano=mano, commits=[commits[h]["id"] for h in vistos if h], archivos=archivos, pendiente=pend)
        estado = lambda: {q: sitio(q) for q in ("ada", "github", "bruno")} | {"pr": pr}
        pasos, previo = [], True
        for l in f.read_text("utf-8").split("\n"):
            if not l.strip(): continue
            if l == "---": previo = False; pasos.append(dict(tipo="inicio", **estado())); continue
            if l.startswith("pr: "):
                n, t, e = [x.strip() for x in l[4:].split("|")]; pr = dict(n=int(n), titulo=t, estado=e)
                if pasos: pasos[-1]["pr"] = pr
                continue
            if m := re.match(r"(ada|bruno)\$ (.+)$", l):
                quien, orden = m.groups(); reloj += bool(re.match(r"git (commit|merge|pull|rebase)", orden)); donde = casa[quien]
                cod, sale = git(orden, donde if donde.exists() else donde.parent, quien); paso = dict(tipo="orden", quien=quien, orden=orden, sale=sale, mal=cod != 0)
                if previo and cod: raise SystemExit(f"{f.name}: falla lo previo: {orden}\n{sale}")
            elif m := re.match(r"(ada|bruno)> (\S+?): (.*)$", l): edita(casa[m[1]] / m[2], m[3]); paso = dict(tipo="editar", quien=m[1], archivo=m[2])
            elif l.startswith("web: "):
                texto, *orden = [x.strip() for x in l[5:].split("||")]; paso = dict(tipo="web", texto=texto)
                if orden:                                                            # el servidor une en una copia suya y mueve el nombre
                    reloj += 1; subprocess.run(["rm", "-rf", str(taller)]); git(["git", "clone", "-q", URL, str(taller)], d)
                    for o in orden:
                        cod, sale = git(o, taller)
                        if cod: raise SystemExit(f"{f.name}: falla en el servidor: {o}\n{sale}")
            else: raise SystemExit(f"{f.name}: no entiendo «{l}»")
            e = estado()
            if not previo: pasos.append({**paso, **e})
        return dict(historia=f.stem, git=lee("git --version", d).split()[2], commits=list(commits.values()), pasos=pasos)


if __name__ == "__main__":
    pide = [a for a in sys.argv[1:] if a != "--comprobar"]; SAL.mkdir(parents=True, exist_ok=True); mal = 0
    for f in sorted(HIST.glob("*.txt")):
        if pide and f.stem not in pide: continue
        D = graba(f); dest = SAL / (f.stem + ".json")
        if "--comprobar" in sys.argv:
            v = json.loads(dest.read_text()); igual = {**v, "git": 0} == {**D, "git": 0}; mal += not igual; print(f.stem, "igual" if igual else "HA CAMBIADO", "· grabado con", v["git"], "· ahora", D["git"])
        else: dest.write_text(json.dumps(D, ensure_ascii=False, indent=1) + "\n", "utf-8"); print(f.stem, len(D["pasos"]), "pasos,", len(D["commits"]), "commits, Git", D["git"])
    sys.exit(mal > 0)
