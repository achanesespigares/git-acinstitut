#!/usr/bin/env python3
"""El libro del capítulo 18, construido de verdad etapa a etapa. Guarda lo que contesta MyST y una foto de la página en datos/libro/.

    MYST=/ruta/a/myst python3 herramientas/primerlibro.py      (hace falta Playwright y Chrome)
"""
import functools, http.server, io, json, os, pathlib, re, subprocess, tempfile, threading
from PIL import Image
from playwright.sync_api import sync_playwright
RAIZ = pathlib.Path(__file__).resolve().parent.parent; SAL = RAIZ / "datos/libro"; MYST = os.environ.get("MYST", "myst")
INDICE = "# Recetas de casa\n\nLas que hacemos los domingos.\n"
TORTILLA = "# Tortilla\n\nCuatro huevos, cinco patatas y sal.\n"
CROQUETAS = "# Croquetas\n\nLas de la abuela. Salen treinta.\n"
RICA = """# Tortilla

:::{note} Antes de empezar
Para cuatro personas. La sal, al final.
:::

Para $n$ personas hacen falta $\\frac{5n}{4}$ patatas.

| Qué | Cuánto |
|---|---|
| huevos | 4 |
| patatas | 5 |

```{figure} tortilla.svg
:width: 220px
Recién hecha.
```
"""
DIBUJO = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 120"><ellipse cx="110" cy="72" rx="100" ry="38" fill="#d9d4cc"/><ellipse cx="110" cy="62" rx="82" ry="32" fill="#c98a2b"/><ellipse cx="110" cy="54" rx="82" ry="32" fill="#f0bd4f"/><g fill="#d99a35"><ellipse cx="80" cy="46" rx="13" ry="6"/><ellipse cx="128" cy="42" rx="17" ry="7"/><ellipse cx="146" cy="62" rx="12" ry="5"/><ellipse cx="98" cy="66" rx="16" ry="6"/><ellipse cx="60" cy="60" rx="8" ry="4"/></g></svg>'
YML = lambda extra: "version: 1\nproject:\n  title: Recetas de casa\n" + extra + "  toc:\n    - file: index.md\n    - file: tortilla.md\n    - file: croquetas.md\nsite:\n  template: book-theme\n  options:\n    logo_text: Recetas de casa\n"
FIRMA = "  authors:\n    - name: Ada Soler\n  license: CC-BY-4.0\n"
# archivo que cambia, lo que tiene ahora, qué página se mira, y si en el móvil se abre el menú
ETAPAS = [("index.md", INDICE, "", False), ("tortilla.md", TORTILLA, "", True), ("croquetas.md", CROQUETAS, "", True), ("myst.yml", YML(""), "", True), ("tortilla.md", RICA, "tortilla/", False), ("myst.yml", YML(FIRMA), "tortilla/", False)]
limpia = lambda t: [l for l in re.sub(r"\x1b\[[0-9;?]*[a-zA-Z]", "", t).split("\n") if re.match(r"\s*(📖|📚|⛔|⚠|🔗)", l)]


class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s, *a): pass


def main():
    SAL.mkdir(parents=True, exist_ok=True); pasos = []
    with tempfile.TemporaryDirectory() as d, sync_playwright() as p:
        c = pathlib.Path(d) / "recetas"; c.mkdir(); (c / "tortilla.svg").write_text(DIBUJO)
        corre = lambda *a: subprocess.run([MYST, *a], cwd=c, capture_output=True, text=True, input="n\n")
        version = corre("--version").stdout.strip(); (c / "index.md").write_text(INDICE); corre("init")
        srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(H, directory=str(c / "_build/html"))); threading.Thread(target=srv.serve_forever, daemon=True).start(); b = p.chromium.launch(channel="chrome")
        for k, (archivo, texto, pagina, menu) in enumerate(ETAPAS):
            antes = (c / archivo).read_text() if (c / archivo).exists() and k else ""; (c / archivo).write_text(texto); r = corre("build", "--html"); assert r.returncode == 0, r.stdout
            sale = [re.sub(r" in [\d.]+ m?s\.", ".", l) for l in limpia(r.stdout + r.stderr)]
            for w, h, n in ((1300, 760, "g"), (390, 640, "m")):
                pg = b.new_page(viewport=dict(width=w, height=h), device_scale_factor=1.5 if n == "m" else 1); pg.goto(f"http://127.0.0.1:{srv.server_port}/{pagina}"); pg.wait_for_timeout(1500)
                if menu and n == "m": pg.get_by_role("button", name=re.compile("menu|navigation", re.I)).first.click(); pg.wait_for_timeout(600)
                Image.open(io.BytesIO(pg.screenshot())).convert("RGB").save(SAL / f"{k}-{n}.webp", quality=72, method=6); pg.close()
            pasos.append(dict(archivo=archivo, antes=antes, texto=texto, sale=sale)); print(k, archivo, sale)
        # el enlace roto: qué dice sin mirar los enlaces y qué dice mirándolos
        (c / "index.md").write_text(INDICE + "\nEmpieza por la [tortilla](tortila.md).\n"); roto = []
        for a in ((), ("--strict", "--check-links")): r = corre("build", "--html", *a); roto.append(dict(orden="myst build --html" + "".join(" " + x for x in a), sale=[re.sub(r" in [\d.]+ m?s\.?", "", l) for l in limpia(r.stdout + r.stderr)], codigo=r.returncode)); print(roto[-1])
    (SAL / "18-libro.json").write_text(json.dumps(dict(myst=version, pasos=pasos, roto=roto), ensure_ascii=False, indent=1) + "\n", "utf-8")


main()
