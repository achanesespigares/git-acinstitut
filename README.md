# Mirar y ver · Git y GitHub · cómo piensa tu historia

Libro de Git y GitHub de la colección «Mirar y ver» (AC Institut): Jupyter Book 2 (motor MyST), dos rutas (base y «A fondo») y publicación en GitHub Pages, en <https://git.antonychanes.com>.

De momento, la parte I (capítulos 1 a 6). Comprobado con **Git 2.98**.

```
capitulos/              un fichero por capítulo
historias/              las órdenes que enseña cada visualizador
widgets/grafo.mjs       la historia, los nombres y la carpeta, orden a orden
widgets/zonas.mjs       las tres zonas: la carpeta, lo preparado y el último commit
widgets/ficha.mjs       lo que hay dentro de cada commit
widgets/huella.mjs      los identificadores, calculados en el navegador
widgets/union.mjs       unir tres versiones línea a línea
widgets/base.mjs        lo que comparten los cuatro anteriores (el flujo de publicación lo copia aparte)
datos/historias/        lo que hizo Git de verdad
herramientas/graba.py   ejecuta las historias y lo guarda; con --comprobar, solo mira si algo ha cambiado
herramientas/vista.py   una vista previa en una sola página
comprobaciones/         lo que afirman el texto y los solucionarios, ejecutado
```

```bash
npm ci
npx myst build --html && cp -r datos _build/html/ && cp widgets/base.mjs _build/html/_public/
npx serve _build/html
GIT=git python3 herramientas/graba.py
for i in 01 02 03 04 05 06; do bash comprobaciones/$i.sh > comprobaciones/$i.txt 2>&1; done
python3 comprobaciones/union.py
node comprobaciones/huella.mjs
```

[CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/deed.es). Los programas escritos para el libro pueden copiarse, modificarse y compartirse libremente para aprender o enseñar. © Antonio Chanes Espigares · AC Institut.
