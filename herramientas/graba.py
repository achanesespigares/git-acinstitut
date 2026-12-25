#!/usr/bin/env python3
"""Ejecuta cada historia (historias/*.txt) en una carpeta nueva y guarda lo que pasó después de cada orden (datos/historias/*.json).

    python3 herramientas/graba.py              todas
    python3 herramientas/graba.py 03-rama-1    solo esa
    python3 herramientas/graba.py --comprobar  no guarda: dice si algo ha cambiado
    GIT=/ruta/a/git python3 herramientas/graba.py …   con otra versión de Git

Una historia es una lista de líneas:
    $ git branch cebolla              una orden, tal como se escribe en la terminal
    > receta.txt: +1 cebolla          se añade una línea al archivo (con el editor)
    > receta.txt: 3 patatas => 5 patatas      se cambia una línea
    > receta.txt: -sal                se quita una línea
    > receta.txt: = Tortilla | sal    el archivo entero, línea a línea
    > comprueba.py: @programas/comprueba.py   una copia de un archivo del libro
    ---                               lo de antes ya había pasado: no se enseña paso a paso
{con cebolla} en una orden se cambia por el identificador corto del commit con ese mensaje.
"""
import json, os, pathlib, re, shlex, subprocess, sys, tempfile
RAIZ = pathlib.Path(__file__).resolve().parent.parent; SAL = RAIZ / "datos/historias"; GIT = os.environ.get("GIT", "git")
ENT = {"PATH": os.environ["PATH"], "LC_ALL": "C.UTF-8", "TZ": "Europe/Madrid", "GIT_CONFIG_NOSYSTEM": "1", "GIT_CONFIG_GLOBAL": "/dev/null", "GIT_PAGER": "cat",
       "GIT_AUTHOR_NAME": "Ada", "GIT_AUTHOR_EMAIL": "ada@example.com", "GIT_COMMITTER_NAME": "Ada", "GIT_COMMITTER_EMAIL": "ada@example.com"}


def graba(f):
    with tempfile.TemporaryDirectory() as d:
        ent = {**ENT, "HOME": d}; carpeta = pathlib.Path(d) / "cocina"; carpeta.mkdir(); commits, reloj = {}, 0
        def corre(orden, muestra=False):
            fecha = f"2027-01-{11 + reloj // 24:02d}T{reloj % 24:02d}:00:00+01:00"          # fechas fijas: así los identificadores salen siempre iguales
            # --decorate: en la terminal Git escribe los nombres al lado de cada commit; aquí no hay terminal y hay que pedírselo
            args = [GIT if a == "git" else a for a in shlex.split(orden)]
            if muestra and args[1] == "log": args.insert(2, "--decorate=short")
            r = subprocess.run(args, cwd=carpeta, env={**ent, "GIT_AUTHOR_DATE": fecha, "GIT_COMMITTER_DATE": fecha}, capture_output=True, text=True)
            return r.returncode, (r.stdout + r.stderr).rstrip("\n")
        lee = lambda o: corre(o)[1]
        def texto_de(objeto): return subprocess.run([GIT, "show", objeto], cwd=carpeta, env=ent, capture_output=True, text=True).stdout
        def arbol(h):                                                                   # lo que hay en la foto: nombre → identificador del contenido y texto
            return {n: dict(id=i[:7], texto=texto_de(f"{h}:{n}")) for i, n in (re.match(r"\S+ blob (\w+)\t(.+)", l).groups() for l in lee(f"git ls-tree -r {h}").split("\n") if l)}
        def estado(rama_antes):
            vistos = lee("git rev-list --all HEAD").split("\n") if corre("git rev-parse -q --verify HEAD")[0] == 0 else []
            for h in reversed(vistos):
                if h and h not in commits:
                    _, padres, msg = lee(f"git log -1 --format=%h%x09%p%x09%s {h}").split("\t")
                    commits[h] = dict(id=_, padres=padres.split(), mensaje=msg, rama=rama_antes, archivos=arbol(h), crudo=lee(f"git cat-file commit {h}"))
            ramas = dict(l.split(" ") for l in lee("git for-each-ref --format='%(refname:short) %(objectname:short)' refs/heads").split("\n") if l)
            cod, mano = corre("git symbolic-ref --short -q HEAD")
            etapas = [re.match(r"\S+ \w+ (\d)\t(.+)", l).groups() for l in lee("git ls-files -s").split("\n") if l]; uniendo = corre("git rev-parse -q --verify MERGE_HEAD")[0] == 0
            hay = corre("git rev-parse -q --verify HEAD")[0] == 0
            etiq = {a: (c or b)[:7] for a, b, c in (l.split(" ") for l in lee("git for-each-ref --format='%(refname:short) %(objectname) %(*objectname)' refs/tags").split("\n") if l)}
            return dict(**(dict(etiquetas=etiq) if "$ git tag" in texto else {}), indice={n: texto_de(f":{n}") for e, n in etapas if e == "0"}, historia={n: a["texto"] for n, a in arbol("HEAD").items()} if hay else {}, chocan=sorted({n for e, n in etapas if e != "0"}), uniendo=uniendo,
                        ramas=ramas, mano=mano if cod == 0 else None, en=lee("git rev-parse --short -q --verify HEAD") or None if hay else None, commits=[c["id"] for c in commits.values()],
                        sinNombre=[c["id"] for h, c in commits.items() if h not in vistos],
                        archivos={p.name: p.read_text() for p in sorted(carpeta.iterdir()) if p.is_file()}, pendiente=bool(lee("git status --porcelain")))
        pasos, previo, texto = [], True, f.read_text("utf-8"); hay = "\n---\n" in texto
        if not hay: previo = False
        mano = "main"
        for l in texto.split("\n"):
            if not l.strip(): continue
            if l == "---": previo = False; pasos.append(dict(tipo="inicio", **estado(mano))); continue
            if l.startswith("$ "):
                reloj += l.startswith("$ git commit")
                orden = re.sub(r"\{(.+?)\}", lambda m: next(c["id"] for c in commits.values() if c["mensaje"].lower() == m[1].lower()), l[2:])
                cod, sale = corre(orden, True); paso = dict(tipo="orden", orden=orden, sale=sale, mal=cod != 0)
                if previo and cod: raise SystemExit(f"{f.name}: falla lo previo: {orden}\n{sale}")
            else:
                nombre, que = re.match(r"> (\S+?): (.*)$", l).groups(); a = carpeta / nombre; a.parent.mkdir(parents=True, exist_ok=True); t = a.read_text().split("\n")[:-1] if a.exists() else []
                if que.startswith("= "): t = [x.strip() for x in que[2:].split("|")]
                elif que[0] == "@": t = (RAIZ / que[1:]).read_text("utf-8").split("\n")[:-1]
                elif que[0] == "+": t.append(que[1:])
                elif que[0] == "-": t.remove(que[1:])
                else: v, n = que.split(" => "); t[t.index(v)] = n
                a.write_text("\n".join(t) + "\n"); paso = dict(tipo="editar", archivo=nombre)
            e = estado(mano); mano = e["mano"] or "HEAD"
            if not previo: pasos.append({**paso, **e})
        return dict(historia=f.stem, git=lee("git --version").split()[2], commits=list(commits.values()), pasos=pasos)


if __name__ == "__main__":
    pide = [a for a in sys.argv[1:] if a != "--comprobar"]; SAL.mkdir(parents=True, exist_ok=True); mal = 0
    for f in sorted((RAIZ / "historias").glob("*.txt")):
        if pide and f.stem not in pide: continue
        D = graba(f); s = json.dumps(D, ensure_ascii=False, indent=1) + "\n"; dest = SAL / (f.stem + ".json")
        if "--comprobar" in sys.argv:
            v = json.loads(dest.read_text()); igual = {**v, "git": 0} == {**D, "git": 0}; mal += not igual; print(f.stem, "igual" if igual else "HA CAMBIADO", "· grabado con", v["git"], "· ahora", D["git"])
        else: dest.write_text(s, "utf-8"); print(f.stem, len(D["pasos"]), "pasos,", len(D["commits"]), "commits, Git", D["git"])
    sys.exit(mal > 0)
