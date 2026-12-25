# Mirar y ver · Git y GitHub · cómo piensa tu historia

[![DOI](https://zenodo.org/badge/github/1510482969.svg)](https://doi.org/10.5281/zenodo.25640525)

Libro de Git y GitHub de la colección «Mirar y ver» (AC Institut): Jupyter Book 2 (motor MyST), dos rutas (base y «A fondo») y publicación en GitHub Pages, en <https://git.antonychanes.com>.

Son 20 capítulos en cinco partes. Comprobado con **Git 2.98**; el libro de ejemplo del capítulo 18, con MyST 1.15.0.

```
capitulos/              un fichero por capítulo
historias/              las órdenes que enseña cada visualizador; en viajes/, las que pasan en tres sitios; en carpetas/, las de un repositorio con dos carpetas
widgets/grafo.mjs       la historia, los nombres y la carpeta, orden a orden
widgets/zonas.mjs       las tres zonas: la carpeta, lo preparado y el último commit
widgets/ficha.mjs       lo que hay dentro de cada commit
widgets/huella.mjs      los identificadores, calculados en el navegador
widgets/union.mjs       unir tres versiones línea a línea
widgets/viaje.mjs       qué viaja entre dos ordenadores y GitHub
widgets/leeme.mjs       un README que crece, y cómo se ve
widgets/revisa.mjs      revisar un cambio línea a línea, en uno o en varios archivos
widgets/cierra.mjs      qué issues cierra un mensaje
widgets/tablero.mjs     un tablero de GitHub Projects
widgets/accion.mjs      un flujo de Actions, paso a paso, con lo que hizo cada uno
widgets/cuando.mjs      qué pone en marcha un flujo
widgets/direccion.mjs   en qué dirección sale una página de Pages
widgets/numero.mjs      qué número de versión toca
widgets/queda.mjs       qué se sigue viendo de una cita, con el tiempo
widgets/rastro.mjs      buscar un texto en toda la historia
widgets/encargo.mjs     qué entregas puedes rechazar según lo que dice el encargo
widgets/carpetas.mjs    un repositorio con dos carpetas (git worktree), orden a orden
widgets/verdes.mjs      dos entregas que dejan la comprobación en verde
widgets/busca.mjs       encontrar el commit que lo estropeó, como git bisect
widgets/cierres.mjs     qué consigue un programa con cada combinación de cierres
widgets/vistas.mjs      el mismo issue, lo que ves tú y lo que lee un agente
widgets/libro.mjs       un libro pequeño que crece: el archivo que cambia y cómo queda la página
widgets/grupo.mjs       un trabajo de cuatro personas, medido de cuatro maneras
widgets/elige.mjs       qué montaje cumple lo que necesitas en clase
widgets/escaparate.mjs  qué se lleva quien entra en un perfil
widgets/cuadro.mjs      qué commits pintan un cuadro verde
widgets/base.mjs        lo que comparten todos menos grafo.mjs (el flujo de publicación lo copia aparte)
datos/                  lo que hizo Git de verdad (historias/ y viajes/), lo que hizo cada paso de un flujo (acciones/), las entregas y los cierres de la parte IV (agente/, carpetas/), el libro de ejemplo y el trabajo en grupo de la parte V (libro/, clase/), y el README convertido por cmark-gfm
programas/              los archivos que se enseñan enteros en el texto
herramientas/graba.py   ejecuta las historias y lo guarda; con --comprobar, solo mira si algo ha cambiado
herramientas/viaja.py   lo mismo, con dos ordenadores y un servidor que hace de GitHub
herramientas/reparte.py lo mismo, con un repositorio en dos carpetas
herramientas/agente.py  las entregas y los cierres de la parte IV, ejecutados (los cierres piden Linux y ser administrador)
herramientas/ejecuta.py ejecuta el flujo del capítulo 11 paso a paso, y guarda una publicación real de este libro
herramientas/primerlibro.py  construye el libro del capítulo 18 etapa a etapa y hace las fotos (pide MyST, Playwright y Chrome)
herramientas/grupo.py   el trabajo en grupo del capítulo 19, hecho y medido
herramientas/comprobar.py  mira que el libro esté entero; se ejecuta antes de cada publicación
herramientas/leeme.py   convierte el README del capítulo 7
herramientas/vista.py   una vista previa en una sola página
comprobaciones/         lo que afirman el texto y los solucionarios, ejecutado
```

```bash
npm ci
npx myst build --html && cp -r datos _build/html/ && cp widgets/base.mjs _build/html/_public/
npx serve _build/html
GIT=git python3 herramientas/graba.py && GIT=git python3 herramientas/viaja.py && GIT=git python3 herramientas/reparte.py
GIT=git python3 herramientas/agente.py encargo verdes revisa busca && sudo GIT=git python3 herramientas/agente.py cierres
GIT=git python3 herramientas/ejecuta.py receta
MYST=/ruta/a/myst python3 herramientas/primerlibro.py && GIT=git python3 herramientas/grupo.py
python3 herramientas/leeme.py && python3 herramientas/comprobar.py
for i in 01 02 03 04 05 06 07 08 09 11 13 14 15 16 17 19 20; do bash comprobaciones/$i.sh > comprobaciones/$i.txt 2>&1; done
python3 comprobaciones/union.py
node comprobaciones/huella.mjs && node comprobaciones/cierra.mjs && node comprobaciones/12.mjs
```

## Cómo citarlo

Chanes Espigares, A. (2026). *Mirar y ver · Git y GitHub · cómo piensa tu historia* (versión 0.1.0). AC Institut. <https://doi.org/10.5281/zenodo.25640526>

Ese DOI lleva siempre a la 0.1.0. Para recomendar el libro en general, usa <https://doi.org/10.5281/zenodo.25640525>, que lleva a la última versión.

## Versiones

Cada versión numerada se publica como *release* y queda archivada en Zenodo con su DOI. Antes de cada una se cambian `version` y la fecha en `CITATION.cff`, `version` en `.zenodo.json` y en `package.json`, y se ejecuta `herramientas/comprobar.py`, que mira que las tres digan lo mismo.

## Licencia

[CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/deed.es), con el texto completo en `LICENSE`. Los programas escritos para el libro pueden copiarse, modificarse y compartirse libremente para aprender o enseñar. © Antonio Chanes Espigares · AC Institut.
