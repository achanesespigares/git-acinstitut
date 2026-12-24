#!/usr/bin/env python3
"""El README del capítulo 7, trozo a trozo, y cómo se ve (datos/leeme.json).

    pip install cmarkgfm && python3 herramientas/leeme.py

Lo convierte cmark-gfm, el programa con el que GitHub convierte Markdown (https://github.com/github/cmark-gfm). Los colores y los márgenes son nuestros.
"""
import json, pathlib
import cmarkgfm
TROZOS = [("", "", []),
 ("que", "# Tortilla de patatas\n\nLa receta de casa, probada muchos domingos. Para cuatro personas.\n", []),
 ("sirve", "\n## Lo que hace falta\n\n- 4 huevos y 5 patatas\n- Una sartén que no se pegue\n- **Una hora**\n", []),
 ("empiezo", "\n## Empezar\n\n1. Abre la [receta](receta.txt).\n2. Fríe las patatas a fuego bajo.\n3. Cuaja, y dale la vuelta con un plato.\n", []),
 ("pregunto", "\n## ¿Algo no te sale?\n\nCuéntalo en los [issues](https://github.com/ada/tortilla/issues). Contesta Ada.\n", []),
 ("usar", "\n## Licencia\n\nPuedes copiarla y cambiarla si dices de dónde sale: [CC BY 4.0](LICENSE).\n", ["LICENSE"])]
pasos, texto, archivos = [], "", ["receta.txt"]
for contesta, trozo, mas in TROZOS:
    texto += trozo; archivos = sorted({*archivos, *mas, *(["README.md"] if texto else [])})
    pasos.append(dict(contesta=contesta, nuevo=trozo, texto=texto, archivos=archivos, html=cmarkgfm.github_flavored_markdown_to_html(texto) if texto else ""))
sal = pathlib.Path(__file__).resolve().parent.parent / "datos/leeme.json"; sal.write_text(json.dumps(dict(motor="cmark-gfm " + cmarkgfm.cmark.cmark_version() if hasattr(cmarkgfm.cmark, "cmark_version") else "cmark-gfm", pasos=pasos), ensure_ascii=False, indent=1) + "\n", "utf-8")
print(sal.name, len(pasos), "pasos")
