#!/usr/bin/env python3
"""Ejecuta programas/comprobar.yml sobre varias versiones de la receta y guarda qué hizo cada paso (datos/acciones/11-receta.json).
También guarda una publicación de verdad de este libro, con los tiempos que da GitHub (datos/acciones/12-libro.json).

    GIT=/ruta/a/git python3 herramientas/ejecuta.py receta [--comprobar]
    python3 herramientas/ejecuta.py libro 51692769495           necesita gh, con acceso al repositorio

«receta» no usa GitHub: hace aquí lo que hace el ordenador de GitHub. Lee el mismo archivo YAML, clona el repositorio en una carpeta
vacía (actions/checkout) y pasa cada «run» a bash -e, en orden. Si un paso termina con un número que no es 0, los siguientes no se hacen.
"""
import json, os, pathlib, subprocess, sys, tempfile, yaml
from graba import ENT, GIT, RAIZ
SAL = RAIZ / "datos/acciones"; SAL.mkdir(parents=True, exist_ok=True)


def partes(texto):
    """Las líneas del YAML que ocupa cada paso de cada trabajo: [(trabajo, paso, primera, última)]."""
    hijo = lambda nodo, k: next(v for q, v in nodo.value if q.value == k)
    raiz, L, sal = yaml.compose(texto), texto.split("\n"), []
    for nombre, trabajo in hijo(raiz, "jobs").value:
        for paso in hijo(trabajo, "steps").value:
            a, b = paso.start_mark.line, paso.end_mark.line
            while b > a + 1 and (b > len(L) or not L[b - 1].strip() or L[b - 1].strip().startswith("#") and not L[b].strip().startswith("-") or b > a + 1 and L[b - 1].strip().startswith("#") and "run" not in L[a]): b -= 1
            sal.append((nombre.value, yaml.safe_load(yaml.serialize(paso)), a + 1, max(b, a + 1)))
    return sal


CASOS = [  # quién, qué pasa, rama, mensaje del commit, cambios {archivo: texto}
    ("Ada", "envía un commit a `main`", "main", "Más patatas", {"receta.txt": "Tortilla\n4 huevos\n5 patatas\nsal\n"}),
    ("Bruno", "abre el *pull request* #2", "cebolla", "Con cebolla", {"receta.txt": "Tortilla\n4 huevos\n5 patatas\ncebolla\nsal\n"}),
    ("Bruno", "corrige y envía otro commit", "cebolla", "Dice cuánta cebolla", {"receta.txt": "Tortilla\n4 huevos\n5 patatas\n1 cebolla\nsal\n"}),
    ("Ada", "abre el *pull request* #3", "nombre", "Cambia el nombre del archivo de la foto", {"foto.txt": None, "tortilla.txt": "(una foto)\n"}),
]


def receta():
    texto = (RAIZ / "programas/comprobar.yml").read_text("utf-8"); P = partes(texto); sal = []
    with tempfile.TemporaryDirectory() as d:
        d = pathlib.Path(d); casa = d / "cocina"; casa.mkdir(); env = {**ENT, "HOME": str(d)}; reloj = 8
        def git(*a, donde=casa):
            r = subprocess.run([GIT, *a], cwd=donde, env={**env, "GIT_AUTHOR_DATE": f"2027-01-18T{reloj:02d}:00:00+01:00", "GIT_COMMITTER_DATE": f"2027-01-18T{reloj:02d}:00:00+01:00"}, capture_output=True, text=True, check=True); return r.stdout.strip()
        git("init", "-q", "-b", "main"); (casa / ".github/workflows").mkdir(parents=True); (casa / ".github/workflows/comprobar.yml").write_text(texto)
        (casa / "comprueba.py").write_text((RAIZ / "programas/comprueba.py").read_text("utf-8")); (casa / "receta.txt").write_text("Tortilla\n4 huevos\n3 patatas\nsal\n")
        (casa / "README.md").write_text("# Tortilla\n\n[La receta](receta.txt) y [la foto](foto.txt).\n"); (casa / "foto.txt").write_text("(una foto)\n"); git("add", "-A"); git("commit", "-qm", "Primera receta")
        for k, (quien, hace, rama, msg, cambios) in enumerate(CASOS):
            reloj += 1; env.update(GIT_AUTHOR_NAME=quien, GIT_COMMITTER_NAME=quien)
            git("switch", "-q", *(["-c"] if rama != "main" and rama not in git("branch", "--format=%(refname:short)").split("\n") else []), rama, *(["main"] if rama != "main" and rama not in git("branch", "--format=%(refname:short)").split("\n") else []))
            for a, t in cambios.items(): (casa / a).unlink() if t is None else (casa / a).write_text(t)
            git("add", "-A"); git("commit", "-qm", msg); c = git("rev-parse", "--short", "HEAD")
            nube = d / f"maquina-{k}"; pasos, seguir = [], True
            for trabajo, paso, a, b in P:
                if not seguir: r = dict(estado="no", sale="", codigo=None)
                elif "uses" in paso: git("clone", "-q", "-b", rama, str(casa), str(nube), donde=d); r = dict(estado="bien", sale="Archivos: " + " ".join(sorted(x.name for x in nube.iterdir() if x.name != ".git")), codigo=0)
                else:
                    guion = d / "paso.sh"; guion.write_text(paso["run"] + "\n"); x = subprocess.run(["bash", "-e", str(guion)], cwd=nube, env=env, capture_output=True, text=True)
                    r = dict(estado="bien" if x.returncode == 0 else "mal", sale=(x.stdout + x.stderr).strip(), codigo=x.returncode); seguir = x.returncode == 0
                pasos.append(dict(trabajo=trabajo, nombre=paso.get("name") or paso["uses"], lineas=[a, b], **r))
            sal.append(dict(quien=quien, hace=hace, rama=rama, commit=c, mensaje=msg, pasos=pasos, bien=seguir))
            if rama == "main" or k == 2: git("switch", "-q", "main"); git("merge", "-q", "--no-edit", rama) if rama != "main" else None
    return dict(archivo=".github/workflows/comprobar.yml", yaml=texto.rstrip("\n").split("\n"), ejecuciones=sal)


def libro(run):
    pide = lambda u: subprocess.run(["gh", "api", f"repos/achanesespigares/git-acinstitut/{u}"], capture_output=True, text=True, check=True).stdout
    from datetime import datetime as D; seg = lambda a, b: int((D.fromisoformat(b.replace("Z", "+00:00")) - D.fromisoformat(a.replace("Z", "+00:00"))).total_seconds())
    R, J = json.loads(pide(f"actions/runs/{run}")), json.loads(pide(f"actions/runs/{run}/jobs"))["jobs"]
    REG = {j["id"]: [l[29:] for l in pide(f"actions/jobs/{j['id']}/logs").split("\n")] for j in J}; import re                      # el registro: solo las líneas que cuentan algo
    BUSCA = r"^(Syncing repository|Todo bien|Found in cache|added \d+ package|📚 Built|Artifact \S+ has been|Created deployment|Reported success)"; DE = {"actions/checkout": 0, "Comprobar": 1, "actions/setup-node": 2, "Instalar": 3, "Construir": 4, "actions/upload": 5, "actions/deploy": 6}
    CLAVES = ["Syncing", "Todo bien", "Found in", "added", "📚", "Artifact", "Created|Reported"]
    texto = subprocess.run([GIT, "show", f"{R['head_sha']}:.github/workflows/publicar.yml"], cwd=RAIZ, capture_output=True, text=True, check=True).stdout; pasos = []
    for trabajo, paso, a, b in partes(texto):
        j = next(x for x in J if x["name"] == trabajo); n = paso.get("name") or "Run " + paso["uses"]; s = next(x for x in j["steps"] if x["name"] == n)
        pasos.append(dict(trabajo=trabajo, nombre=paso.get("name") or paso["uses"], lineas=[a, b], estado="bien" if s["conclusion"] == "success" else "mal", segundos=seg(s["started_at"], s["completed_at"]),
            sale="\n".join(l for l in REG[j["id"]] if re.match(BUSCA, l) and any(re.match(CLAVES[i], l) for k, i in DE.items() if (paso.get("name") or paso["uses"]).startswith(k)))))
    return dict(archivo=".github/workflows/publicar.yml", yaml=texto.rstrip("\n").split("\n"), enlace=R["html_url"], ejecuciones=[dict(quien="", hace="", rama=R["head_branch"], commit=R["head_sha"][:7], mensaje=R["head_commit"]["message"].split("\n")[0], pasos=pasos, bien=R["conclusion"] == "success",
        trabajos={j["name"]: seg(j["started_at"], j["completed_at"]) for j in J}, total=seg(R["created_at"], max(j["completed_at"] for j in J)), fecha=R["created_at"])])


if __name__ == "__main__":
    que = sys.argv[1]; D = receta() if que == "receta" else libro(sys.argv[2]); f = SAL / ("11-receta.json" if que == "receta" else "12-libro.json")
    if "--comprobar" in sys.argv: igual = json.loads(f.read_text()) == D; print(f.name, "igual" if igual else "HA CAMBIADO"); sys.exit(not igual)
    f.write_text(json.dumps(D, ensure_ascii=False, indent=1) + "\n", "utf-8"); print(f.name, len(D["ejecuciones"]), "ejecuciones")
