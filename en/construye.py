"""construye.py · monta el libro en inglés en en/_obra y, con --web, lo construye con MyST en /en.

    python3 en/construye.py              capítulos, visualizadores y datos (sin web)
    python3 en/construye.py --web        además, la web en en/_obra/_build/html, lista para copiar a /en
    python3 en/construye.py --graba      antes, vuelve a ejecutar en Git las historias y los programas en inglés (en/scripts y
                                         en/programs) y guarda lo que contestan en en/datos
    python3 en/construye.py --comprobar  lo mismo, sin guardar nada: se para si algo ha cambiado
    python3 en/construye.py --fotos      vuelve a construir el libro del capítulo 18 y a hacer sus fotos

Lo que contesta Git se guarda en el repositorio, como hace el libro en español con datos/: al publicar no hace falta ningún Git
en particular. Tras cambiar una historia o un programa hay que pasar --graba. Se graba con Git 2.98 (GIT=/ruta/a/git), en Linux y
como administrador (lo piden los cierres del capítulo 17), con PyYAML y cmarkgfm. Las fotos piden MyST 1.15.0 (MYST=/ruta/a/myst),
Playwright con Chromium y Pillow.
"""
import json, os, re, shutil, subprocess, sys
from pathlib import Path

EN = Path(__file__).resolve().parent
RAIZ, OBRA = EN.parent, EN / "_obra"
WIDGETS = sorted(f"widgets/{p.name}" for p in (RAIZ / "widgets").glob("*.mjs"))
ORDENES = [("graba.py",), ("viaja.py",), ("reparte.py",), ("agente.py", "encargo", "verdes", "revisa", "busca", "cierres"),
           ("ejecuta.py", "receta"), ("grupo.py",)]                                   # todas tienen --comprobar
HERRAMIENTAS = [f"herramientas/{o[0]}" for o in ORDENES] + ["herramientas/leeme.py", "herramientas/primerlibro.py"]
PUBLICACION = "datos/acciones/12-libro.json"                                          # el registro de GitHub: no se vuelve a grabar
TITULO_A_FONDO = 'content:"A fondo"', 'content:"In depth"'


def corre(*a, **k):
    subprocess.run(a, check=True, **k)


def traduce(archivos, tabla):
    corre(sys.executable, EN / "traduce.py", *[x for f in archivos for x in (RAIZ / f, EN / "textos" / tabla.format(Path(f).name), OBRA / f)])


pide = {a for a in sys.argv[1:]}
if pide - {"--web", "--graba", "--comprobar", "--fotos"}:
    raise SystemExit(__doc__)
shutil.rmtree(OBRA, ignore_errors=True)
OBRA.mkdir()
shutil.copytree(EN / "chapters", OBRA / "chapters")
shutil.copytree(EN / "programs", OBRA / "programs")
shutil.copytree(EN / "scripts", OBRA / "historias")                                   # las herramientas las buscan ahí
shutil.copytree(EN / "datos", OBRA / "datos")
for f in ("index.md", "myst.yml"):
    shutil.copy(EN / f, OBRA / f)
shutil.copytree(RAIZ / "estilo", OBRA / "estilo")
css = OBRA / "estilo" / "ac-institut.css"
texto = css.read_text(encoding="utf-8")
if texto.count(TITULO_A_FONDO[0]) != 1:
    raise SystemExit("estilo/ac-institut.css: ya no está la cápsula «A fondo»")
css.write_text(texto.replace(*TITULO_A_FONDO) + (EN / "estilo-en.css").read_text(encoding="utf-8"), encoding="utf-8")
(OBRA / "node_modules").symlink_to(RAIZ / "node_modules")
shutil.copy(RAIZ / "package.json", OBRA)

traduce(WIDGETS, "{}.txt")
traduce([PUBLICACION], "datos-{}.txt")                                                # sus comentarios y sus nombres; lo demás, igual
json.loads((OBRA / PUBLICACION).read_text(encoding="utf-8"))

if pide & {"--graba", "--comprobar", "--fotos"}:
    traduce(HERRAMIENTAS, "herramientas-{}.txt")
if pide & {"--graba", "--comprobar"}:
    solo = [] if "--graba" in pide else ["--comprobar"]
    for h, *a in ORDENES:
        corre(sys.executable, OBRA / "herramientas" / h, *a, *solo, cwd=OBRA)
    antes = (OBRA / "datos" / "leeme.json").read_text(encoding="utf-8") if (OBRA / "datos" / "leeme.json").exists() else ""
    corre(sys.executable, OBRA / "herramientas" / "leeme.py", cwd=OBRA)
    if solo and antes != (OBRA / "datos" / "leeme.json").read_text(encoding="utf-8"):
        raise SystemExit("leeme.json: HA CAMBIADO")
if "--fotos" in pide:
    corre(sys.executable, OBRA / "herramientas" / "primerlibro.py", cwd=OBRA)
if pide & {"--graba", "--fotos"}:
    shutil.rmtree(EN / "datos")
    shutil.copytree(OBRA / "datos", EN / "datos", ignore=lambda d, fs: [f for f in fs if Path(d).name == "acciones" and f == Path(PUBLICACION).name])

if "--web" in pide:
    # lo que cita cada capítulo tiene que estar: los datos de los visualizadores, con una nota por paso
    for c in sorted((OBRA / "chapters").glob("*.md")):
        for w, cfg in re.findall(r"^```\{anywidget\} (\S+)\n(.*?)\n```", c.read_text(encoding="utf-8"), re.S | re.M):
            C = json.loads(cfg)
            for v in C.get("variantes") or [C]:
                a = v.get("archivo") or C.get("archivo")
                if a and not (OBRA / a).exists():
                    raise SystemExit(f"{c.name}: faltan los datos {a}")
    corre(RAIZ / "node_modules" / ".bin" / "myst", "build", "--html", cwd=OBRA, env={**os.environ, "BASE_URL": "/en"})
    web = OBRA / "_build" / "html"
    shutil.copytree(OBRA / "datos", web / "datos")
    shutil.copy(OBRA / "widgets" / "base.mjs", web / "_public")                       # MyST solo copia los que se citan en los capítulos
