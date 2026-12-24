# Mirar y ver · Git y GitHub · cómo piensa tu historia

Libro de Git y GitHub de la colección «Mirar y ver» (AC Institut): Jupyter Book 2 (motor MyST), dos rutas (base y «A fondo») y publicación en GitHub Pages, en <https://git.antonychanes.com>.

En pruebas: de momento, el capítulo 3. Comprobado con **Git 2.98**; las historias salen iguales con la 2.43, salvo un consejo que Git añade al negarse a borrar una rama.

```
capitulos/              un fichero por capítulo
historias/              las órdenes que enseña cada visualizador
widgets/grafo.mjs       la historia, los nombres y la carpeta, orden a orden
datos/historias/        lo que hizo Git de verdad
herramientas/graba.py   ejecuta las historias y lo guarda; con --comprobar, solo mira si algo ha cambiado
herramientas/vista.py   una vista previa en una sola página
comprobaciones/         lo que afirman el texto y los solucionarios, ejecutado
```

```bash
npm ci
npx myst start
GIT=git python3 herramientas/graba.py
bash comprobaciones/03.sh > comprobaciones/03.txt
```

[CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/deed.es). Los programas escritos para el libro pueden copiarse, modificarse y compartirse libremente para aprender o enseñar. © Antonio Chanes Espigares · AC Institut.
