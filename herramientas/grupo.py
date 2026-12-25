#!/usr/bin/env python3
"""El trabajo en grupo del capítulo 19: cuatro personas y un repositorio, hecho de verdad. Guarda lo que mide Git en datos/clase/19-grupo.json.

    GIT=/ruta/a/git python3 herramientas/grupo.py [--comprobar]

Las personas y sus cambios están escritos aquí. Los números los saca Git: `shortlog`, `log --numstat` y `blame`.
"""
import collections, json, pathlib, re, subprocess, sys, tempfile
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from graba import ENT, GIT, RAIZ
QUIEN = ["Ada", "Bruno", "Carla", "Dani"]
F = lambda *t: list(t)
BASE = {"intro": F("# Cuántas tortillas para la fiesta", "", "Vendrán 120 persnas y queremos que nadie se quede sin probarla."),
        "datos": F("## Los datos", "", "Una tortilla de cinco patatas da para cuatro persnas.", "Hemos preguntado en clase quien repite.", "Repiten 30 de cada 100."),
        "cuenta": F("## La cuenta", "", "120 + 30 = 150 raciones.", "150 / 4 = 37,5 tortillas."),
        "compra": F("## La compra", "", "38 tortillas son 190 patatas.", "Tambien 152 huevos.", "El aceite, aparte."),
        "final": F("## En resumen", "", "Hacen falta 38 tortillas.")}


def hazlo():
    with tempfile.TemporaryDirectory() as d:
        d = pathlib.Path(d); c = d / "trabajo"; c.mkdir(); D = {}; L = []
        def git(*a, quien="Ada", dia=1, hora=17):
            f = f"2027-02-{dia:02d}T{hora:02d}:00:00+01:00"; n = quien.lower(); e = {**ENT, "HOME": str(d), "GIT_AUTHOR_DATE": f, "GIT_COMMITTER_DATE": f, "GIT_AUTHOR_NAME": quien, "GIT_COMMITTER_NAME": quien, "GIT_AUTHOR_EMAIL": n + "@example.com", "GIT_COMMITTER_EMAIL": n + "@example.com"}
            return subprocess.run([GIT, *a], cwd=c, env=e, capture_output=True, text=True, check=True).stdout
        def guarda(quien, dia, hora, msg, con=None):
            t = [l for k in ("intro", "datos", "cuenta", "compra", "historia", "final") if k in D for l in D[k] + [""]]; (c / "trabajo.md").write_text("\n".join(t[:-1]) + "\n", "utf-8"); git("add", "-A")
            git("commit", "-qm", msg, *(["-m", f"Co-authored-by: {con} <{con.lower()}@example.com>"] if con else []), quien=quien, dia=dia, hora=hora)
        def cambia(k, a, b): i = next(i for i, l in enumerate(D[k]) if a in l); D[k][i] = D[k][i].replace(a, b)
        git("init", "-q", "-b", "main")
        D["intro"] = BASE["intro"]; guarda("Ada", 2, 17, "Empieza el trabajo")
        D["datos"] = BASE["datos"]; guarda("Ada", 4, 18, "Añade los datos de la encuesta", "Dani")
        D["cuenta"] = BASE["cuenta"]; guarda("Ada", 8, 17, "Hace la cuenta")
        D["compra"] = BASE["compra"]; guarda("Ada", 9, 17, "Añade la compra")
        D["final"] = BASE["final"]; guarda("Ada", 11, 17, "Escribe el resumen")
        # Dani encuentra el fallo: 30 de cada 100 no son 30 personas
        D["cuenta"] = F("## La cuenta", "", "Repiten 30 de cada 100. De 120, son 36.", "120 + 36 = 156 raciones.", "156 / 4 = 39 tortillas."); guarda("Dani", 15, 18, "Corrige la cuenta: 30 de cada 100 no son 30")
        cambia("compra", "38 tortillas son 190", "39 tortillas son 195"); cambia("compra", "152", "156"); cambia("final", "38", "39"); guarda("Ada", 16, 17, "Pone al día la compra y el resumen")
        # Carla corrige, de una en una, en una tarde
        for k, a, b, m in [("intro", "persnas", "personas", "Errata"), ("datos", "persnas", "personas", "Otra errata"), ("datos", "quien repite", "quién repite", "Tilde"), ("compra", "Tambien", "También", "Otra tilde"), ("intro", "Vendrán", "Vienen", "Mejor en presente"), ("datos", "Hemos preguntado", "Preguntamos", "Más corto"), ("datos", "Preguntamos en clase", "Preguntamos en las cuatro clases", "Concreta"), ("compra", "El aceite, aparte.", "El aceite va aparte.", "Falta el verbo"), ("final", "Hacen falta", "Se necesitan", "Cambia el verbo"), ("final", "Se necesitan", "Hacen falta", "Mejor como estaba")]: cambia(k, a, b); guarda("Carla", 17, 19, m)
        # Bruno, la noche antes: una página entera de golpe
        D["historia"] = F("## Historia de la tortilla", "") + [f"Párrafo {i} sobre la historia de la patata y del huevo." for i in range(1, 41)]; guarda("Bruno", 18, 23, "Añade la historia")
        D["historia"] = D["historia"][:5]; guarda("Ada", 19, 8, "Recorta la historia a tres párrafos")
        for l in git("log", "--reverse", "--format=%x01%h%x09%an%x09%ad%x09%s%x09%(trailers:key=Co-authored-by,valueonly,separator=%x2C)", "--date=format:%-d·%-H", "--numstat").split("\x01")[1:]:
            cab, *n = l.strip("\n").split("\n"); h, q, f, m, co = cab.split("\t"); mas = sum(int(x.split("\t")[0]) for x in n if "\t" in x); dia, hora = f.split("·"); L.append(dict(id=h, quien=q, dia=int(dia), hora=int(hora), mensaje=m, mas=mas, con=re.sub(r" <.*", "", co)))
        corto = {m[2]: int(m[1]) for m in re.finditer(r"\s*(\d+)\t(\w+)", git("shortlog", "-sn", "HEAD"))}
        quedan = collections.Counter(re.findall(r"^author (\w+)$", git("blame", "--line-porcelain", "trabajo.md"), re.M))
        M = dict(commits=corto, mas={q: sum(x["mas"] for x in L if x["quien"] == q) for q in QUIEN}, quedan=dict(quedan), dias={q: len({x["dia"] for x in L if x["quien"] == q}) for q in QUIEN})
        assert corto == dict(collections.Counter(x["quien"] for x in L)), corto
        return dict(personas=QUIEN, medidas={k: {q: v.get(q, 0) for q in QUIEN} for k, v in M.items()}, commits=L, final=(c / "trabajo.md").read_text("utf-8"), shortlog=git("shortlog", "-sn", "HEAD"))


if __name__ == "__main__":
    S = RAIZ / "datos/clase/19-grupo.json"; S.parent.mkdir(exist_ok=True); D = hazlo()
    if "--comprobar" in sys.argv: ok = json.loads(S.read_text()) == D; print("igual" if ok else "HA CAMBIADO"); sys.exit(not ok)
    S.write_text(json.dumps(D, ensure_ascii=False, indent=1) + "\n", "utf-8"); print(D["shortlog"], json.dumps(D["medidas"], ensure_ascii=False)); print(D["final"])
