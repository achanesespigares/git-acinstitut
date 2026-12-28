---
title: "Publica tu primer libro"
subtitle: ¿Cuándo unas notas empiezan a ser un libro?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} Lo que cambia con los años
Las herramientas y los menús de esta parte van con su fecha. **Última revisión: 25 de diciembre de 2026.**
:::

## Punto de partida

Ada tiene las recetas en un cajón. Hojas sueltas, una servilleta, la foto de un cuaderno.

Ella las encuentra. Nadie más puede.

Un domingo las ordena, les pone un título delante y las sujeta con una espiral. Son las mismas hojas. **Pero ahora se pueden prestar.**

## La pregunta

Tú también tienes ese cajón: apuntes, ejercicios, guiones, programas comentados.

¿Qué les falta para que otra persona pueda leerlos de principio a fin, en el móvil, sin preguntarte nada?

## La idea

Falta poco, y casi nada es escribir:

| Con el cajón | Con tu carpeta |
|---|---|
| Las hojas | Archivos de texto, uno por capítulo |
| La espiral y el índice | Un archivo, `myst.yml`: el título, quién firma y el orden |
| La imprenta | Un programa, **MyST**, que lo convierte en páginas |
| La librería | GitHub Pages, capítulo 12 |

Escribes igual que en el README del capítulo 7. Lo demás lo pone el programa: el menú, el buscador, el botón de siguiente y la versión para el móvil.

## Construcción

### 1 · De un archivo a un libro

Hay que instalar el programa una vez, y preparar la carpeta otra:

```bash
npm install -g mystmd      # o bien: pip install mystmd
cd recetas
git init -b main
myst init
myst start
```

`myst init` crea dos archivos, `myst.yml` y `.gitignore`. El segundo, solo si la carpeta ya es un repositorio de Git: por eso va antes `git init`. `myst start` abre el libro en tu ordenador, en `http://localhost:3000`, y lo rehace cada vez que guardas.

:::{tip} Predice
Pulsa «Predicción» y ve paso a paso. En la tercera etapa Ada añade las croquetas la última. ¿Saldrán las últimas?
:::

```{anywidget} ../widgets/libro.mjs
{"archivo":"datos/libro/18-libro.json","titulo":"Un libro que crece","etiqueta":"1 · Seis etapas","idea":"Es un libro de verdad, construido seis veces. En verde, lo que Ada añade. En rojo, lo que quita.",
"fotos":["Una página con el título Recetas de casa y una frase. El menú solo tiene el título.","El menú tiene ahora Recetas de casa y Tortilla.","El menú dice Recetas de casa, Croquetas y Tortilla, en ese orden.","El menú dice Recetas de casa, Tortilla y Croquetas, y arriba pone Recetas de casa.","La página de la tortilla, con un recuadro, una fórmula, una tabla y un dibujo.","La misma página, con el nombre de Ada Soler y los símbolos de la licencia."],
"preguntas":[null,{"pregunta":"Ada crea `tortilla.md` y no toca nada más. ¿Qué pasa con el menú?","opciones":{"no":"Nada: hay que apuntarla","si":"Aparece la tortilla"},"acierto":"si"},{"pregunta":"Ahora crea `croquetas.md`. ¿En qué orden salen?","opciones":{"ult":"Tortilla y Croquetas","alf":"Croquetas y Tortilla"},"acierto":"alf"},null,null,null],
"notas":["Un archivo con un título y una frase. **Ya es un libro**, aunque sea de una página.","Un archivo más, una página más. El título del menú es la primera línea de la receta.","Las ordena **por el nombre del archivo**. Para un diccionario va bien. Para un libro, casi nunca.","En `myst.yml`, el orden que Ada quiere: la lista se llama `toc`, de *table of contents*. De paso, el título del libro.","Un recuadro, una fórmula, una tabla y una figura. Son cuatro trozos de texto, y se siguen leyendo bien sin convertirlos.","Quién lo ha hecho y qué se puede hacer con él. Dos líneas, y salen en **todas** las páginas."]}
```

Fíjate en la etapa cuatro. Ada no ha tocado ninguna receta. **Ha decidido un orden**, y eso es lo que separa un libro de una carpeta.

### 2 · Lo que no está en la lista no está en el libro

El `toc` manda. Tiene dos consecuencias:

- Si escribes un capítulo y no lo apuntas, no sale. Viene bien para los borradores.
- Si apuntas uno que no existe, MyST lo dice, `Table of contents entry does not exist`, y sigue. El libro sale sin él.

Hay otra forma de poner orden sin lista: un número delante, `01-tortilla.md`, `02-croquetas.md`. MyST lo usa para ordenar y luego lo quita de la dirección. Sirve hasta el día que quieres meter un capítulo entre el 1 y el 2.

### 3 · El fallo que nadie te cuenta

Ada pone en la portada un enlace a la tortilla. Escribe mal el nombre del archivo, con una sola `l`:

```text
Empieza por la [tortilla](tortila.md).
```

Construye el libro:

```text
$ myst build --html
📖 Built index.md
📖 Built tortilla.md
📖 Built croquetas.md
📚 Built 3 pages for project
```

Todo perfecto. Lo publica, y el primero que pulsa se encuentra una página de error.

El programa ha hecho su trabajo: construir. Nadie le ha pedido que mire los enlaces. Hay que pedírselo:

```text
$ myst build --html --strict --check-links
🔗 Checked 1 link in index.md
📚 Built 3 pages for project
⛔️ index.md:5 Link for "tortila.md" did not resolve.
```

Dice el archivo y la línea. Y `--strict` hace que la orden **termine mal**, que es lo que mira Actions para ponerse en rojo.

:::{tip} Mirar y ver
Que algo se construya no quiere decir que esté bien. Es la cruz roja del capítulo 11, y las entregas en verde del 16: **una comprobación solo dice lo que le has preguntado.**
:::

`--check-links` mira también los enlaces de fuera. Si ese día falla la web de otro, se queja del tuyo. Por eso va bien en tu ordenador, antes de enviar. En el flujo que publica, piénsalo: ¿quieres que tu libro espere a que otra web se arregle?

### 4 · Publicarlo

Lo has hecho ya, por partes: el repositorio en el capítulo 7, el flujo en el 11, Pages en el 12. Aquí va junto:

1. En la carpeta: `git add .` y `git commit -m "Primera versión"`. (El `git init` ya lo hiciste al principio.) El `.gitignore` que puso `myst init` deja fuera lo construido.
2. `myst init --gh-pages`. Escribe el flujo por ti, en `.github/workflows/deploy.yml`. Guárdalo con otro commit.
3. En GitHub, crea el repositorio vacío y envía. **Con el plan gratuito, público**: Pages lo pide.
4. En *Settings*, *Pages*, en *Source*, elige *GitHub Actions*.

La primera ejecución puede haber fallado, porque Pages aún no estaba puesto. En *Actions*, *Re-run all jobs*. Al terminar, está en `https://ada.github.io/recetas/`.

Desde ahí, publicar es enviar:

```bash
git commit -am "Añade el gazpacho"
git push
```

:::{note} Con fecha: 25 de diciembre de 2026
Hecho con MyST **1.15.0**. Jupyter Book 2 es este mismo programa por dentro, y con él las órdenes empiezan por `jupyter book` en vez de por `myst`. ([Primeros pasos](https://mystmd.org/guide/quickstart), [publicar en GitHub Pages](https://mystmd.org/guide/deployment-github-pages).) Hemos construido el libro de Ada y su flujo está sacado de `myst init --gh-pages`. No lo hemos publicado: `ada.github.io/recetas` es un ejemplo.
:::

### 5 · Publica con un capítulo

La tentación es esperar a que esté entero. Y entonces no sale nunca.

Un capítulo publicado vale más que diez en el cajón. Se lo enseñas a alguien, te dice dónde se ha perdido, y el segundo ya lo escribes mejor. El libro que estás leyendo salió así: primero un capítulo, y después parte a parte.

Antes de enviar el enlace, cinco minutos:

| Mira | Porque |
|---|---|
| Ábrelo **en el móvil** | Es donde lo van a abrir |
| Pulsa los enlaces de la portada | Es lo primero que pulsan |
| Que se sepa **de quién es** y **qué se puede hacer** con él | Sin licencia, nadie puede reutilizarlo. Capítulo 7 |
| Las fotos y los textos de otros | Ahora los publicas tú |
| Adónde se escribe si hay un error | Un enlace a los *issues*. Capítulo 10 |

Y una sexta, si das clase: que no haya nombres, notas ni correos de alumnos. Ni en las páginas ni en la historia. Capítulo 14.

### 6 · Probarlo en tu ordenador

| Quieres | Escribes |
|---|---|
| Verlo mientras escribes | `myst start` |
| Que escriba él la lista, para luego cambiarla | `myst init --write-toc` |
| Mirarlo todo antes de enviar | `myst build --html --strict --check-links` |
| Que GitHub lo publique solo | `myst init --gh-pages` |

::::{div}
:class: afondo
### 7 · La versión que no has cambiado

Mira esta línea del flujo que escribe MyST:

```yaml
        run: npm install -g mystmd
```

Instala **la última versión que haya ese día**. Dentro de un año corriges una tilde, envías, y el libro se construye con un programa que no es el que probaste. Casi siempre irá bien.

En este libro hay un archivo, `package.json`, que dice cuál:

```json
  "dependencies": {
    "mystmd": "1.12.0"
  }
```

Y en el flujo, `npm ci`, que instala justo esa. Si queremos otra, la cambiamos, miramos el libro entero y hacemos un commit. **Así, si algo se rompe, hay un commit al que mirar.**

Es lo mismo que fijar una acción por su identificador, capítulo 14, y que citar una versión y no una web, capítulo 13.

### 8 · Este libro, por dentro

Es un repositorio como el de Ada, y [está abierto](https://github.com/achanesespigares/git-acinstitut). Lo que tiene de más:

| Carpeta | Para qué |
|---|---|
| `capitulos/` | Un archivo por capítulo |
| `widgets/` | Los visualizadores |
| `historias/` y `datos/` | Las órdenes de Git que ves, y lo que contestó Git |
| `herramientas/` | Los programas que las ejecutan |
| `comprobaciones/` | Lo que afirma el texto, ejecutado capítulo a capítulo |

Antes de construirlo, el flujo ejecuta `comprobar.py`. Mira cosas tontas: que cada capítulo de la lista exista, que cada visualizador esté en su sitio, que los enlaces entre capítulos lleven a algún lado. Son justo las que acabas de ver que MyST no para. Tarda menos de un segundo y, si algo falta, la web se queda como estaba.

**Cuando se te escape algo, no te conformes con arreglarlo.** Añade la comprobación que lo habría visto.

### 9 · Un cuaderno, un documento

- **Un cuaderno de Jupyter** es una página más. Pon `cuenta.ipynb` en la lista, y salen el texto, el código y los resultados que tuviera guardados.
- **Un documento de Word**: `myst build tortilla.md --docx`. Para PDF está `--pdf`, y hace falta tener instalado LaTeX o Typst.

Del mismo texto salen los tres. Corriges en un sitio.
::::

## Conexiones

- **Ordenar es enseñar.** Las recetas eran las mismas en la etapa tres y en la cuatro. En matemáticas pasa igual: con los mismos teoremas se escriben cursos distintos, y lo que decide cuál es el orden.
- **Que compile no es que funcione.** Un programa que pasa el compilador puede dar mal la cuenta. Un libro que se construye puede tener la portada llena de enlaces rotos.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"r","ruta":"/capitulos/informes-quarto","texto":"El mismo camino con otro programa: del análisis a un informe publicado."},
{"libro":"python","ruta":"/capitulos/probar-y-depurar","texto":"Preguntarle al programa lo que de verdad te importa."},
{"libro":"typescript","ruta":"/capitulos/pruebas","texto":"Por qué una prueba en verde solo contesta a lo que pregunta."}
]}
```

## La grieta

El libro de Ada lo ha escrito Ada. En la historia hay un solo nombre.

¿Y si lo escriben veinticinco? Tú das clase, quieres ver **cómo** ha trabajado cada uno, y al final hay que poner una nota.

## Ejercicios

1. **¿Qué archivo tocas?** Di cuál, y qué pones.
   - a) Cambiar el título del libro
   - b) Que las croquetas vayan las primeras
   - c) Que la licencia salga en todas las páginas
   - d) Corregir la cantidad de sal de la tortilla

2. **No sale.** Bruno escribe `gazpacho.md`, construye, y no aparece en el menú. En `myst.yml` hay un `toc`. ¿Qué ha pasado? ¿Y si no hubiera `toc`?

3. **¿Avisa o no avisa?** Con `myst build --html`, sin nada más:
   - a) La lista cita un capítulo que no existe
   - b) Un enlace a otro capítulo tiene mal el nombre
   - c) Una figura cita una imagen que no está

4. **Ordena los pasos** para publicar un libro nuevo: elegir *GitHub Actions* en *Pages* · primer commit · `myst init` · enviar · `myst init --gh-pages`.

5. **Tu cajón.** Elige unos apuntes tuyos. Escribe solo la lista: el título del libro y tres capítulos, en orden. ¿Por qué ese orden y no otro?

6. **¿Verdadero o falso?**
   - a) Para publicar el libro hay que subir también lo construido.
   - b) Si se construye sin errores, los enlaces están bien.
   - c) Se puede publicar un libro de un solo capítulo.

::::{div}
:class: afondo
7. **El enlace a un borrador.** Ada tiene `paella.md` en la carpeta y no lo ha puesto en la lista. En la portada escribe `[la paella](paella.md)`. Pruébalo con `--strict --check-links`. ¿Avisa? ¿Adónde lleva el enlace?

8. **Un año después.** El flujo tiene `npm install -g mystmd`. Corriges una tilde y la web sale distinta. El commit solo cambia una letra. ¿Qué ha cambiado? ¿Cómo lo habrías evitado?
::::

## Solucionario

1. a) `myst.yml`, en `title`. b) `myst.yml`, en `toc`. c) `myst.yml`, en `license`. d) **`tortilla.md`**. Lo que es del libro va en uno, y lo que es de la receta en el otro.
2. No lo ha apuntado en la lista. Sin `toc` habría salido solo, en su sitio por orden alfabético: entre las croquetas y la tortilla.
3. a) **Avisa.** b) **No avisa.** Hace falta `--check-links`. c) **Avisa.** Con `--strict`, además, la orden termina mal en c). En a) no: lo escribe en la pantalla y publica el libro sin ese capítulo. **Hay que leer lo que contesta**, no solo mirar si es verde.
4. `myst init`, primer commit, `myst init --gh-pages`, enviar, elegir *GitHub Actions*. El flujo se puede escribir antes o después del primer commit. Lo que no puede faltar es que esté enviado y que *Pages* esté puesto.
5. No hay una respuesta. Si puedes explicar **por qué el segundo va después del primero**, tienes un libro. Si da igual, tienes una colección, y también vale: entonces ordénala por el nombre.
6. a) **Falso**: lo construye GitHub, y `_build` se queda fuera con `.gitignore`. b) **Falso**: es el apartado 3. c) **Verdadero**, y es lo mejor.

::::{div}
:class: afondo
7. **No avisa.** El archivo existe, así que para MyST el enlace está bien. Pero no es una página del libro: el enlace lleva al archivo de texto tal cual, con sus almohadillas y sus asteriscos. Y tu borrador, que creías guardado, está publicado.
8. El programa: ese día se instaló una versión nueva. Con la versión fijada, `package.json` y `npm ci`, habría salido igual. Y el día que quisieras cambiarla, habría un commit que lo diga.
::::
