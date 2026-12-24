---
title: "Una rama es un nombre"
subtitle: ¿Cuánto cuesta probar otra versión?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

Escribes un diario. Cada día, una página, y las páginas escritas no se tocan.

Para saber por dónde vas, usas un marcapáginas. Es un cartón con un nombre. Dentro no hay nada escrito: solo señala una página.

Un día quieres probar otro final sin estropear el tuyo. ¿Fotocopias el diario entero? No. Pones **otro marcapáginas en la misma página** y sigues escribiendo desde ahí.

## La pregunta

Tienes una receta de tortilla guardada con Git. Quieres probarla con cebolla, pero sin perder la de siempre.

Sin Git, mucha gente copia la carpeta: `receta_final`, `receta_final_2`, `receta_final_la_buena`. Y a la semana ya no sabe cuál es cuál.

¿Qué copia Git cuando abres una rama?

## La idea

| El diario | En Git |
|---|---|
| Una página escrita | Un **commit**, la foto del [capítulo 1](01-commit.md): no cambia nunca |
| Un marcapáginas con su nombre | Una **rama**: un nombre que señala un commit |
| El marcapáginas que llevas en la mano | `HEAD`: dice en qué rama estás |
| Escribir una página nueva | `git commit`: el marcapáginas de la mano pasa a la página nueva. Los demás se quedan donde estaban |

La palabra «rama» engaña. Suena a algo grande, con muchos commits dentro. Y es solo el cartón.

## Construcción

### 1 · Otro nombre en la misma página

La historia tiene dos commits, y un solo nombre: `main`.

:::{tip} Predice
Después de `git branch cebolla`, ¿cuántos commits habrá? ¿Y cuántas recetas en tu carpeta?
:::

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/03-rama-1.json","titulo":"Un nombre nuevo no copia nada","etiqueta":"1 · git branch","idea":"Cada punto es un commit. Cada etiqueta es un nombre que señala uno.",
"notas":[
"Dos commits, y `main` señala el último. Es también el nombre que llevas en la mano.",
"`git branch`, sin nada más, enseña los nombres que hay. El asterisco marca el de la mano.",
"Ahora hay dos nombres en el mismo commit. **Ni un commit más, ni un archivo más.** Y sigues con `main` en la mano.",
"Los dos nombres. El asterisco no se ha movido.",
"`git log` los escribe al lado del commit que señalan. `HEAD -> main` quiere decir «en la mano llevas `main`»."]}
```

Por eso abrir una rama es instantáneo, aunque el proyecto ocupe varios gigas. Git no copia el proyecto: apunta un nombre.

### 2 · El que llevas en la mano es el que avanza

`git switch` cambia el nombre que llevas en la mano. Después cambiamos la receta y guardamos.

:::{tip} Predice
Al hacer el commit hay dos nombres en el mismo sitio. ¿Se irán los dos al commit nuevo? Pulsa «Predicción» y dilo antes de cada paso.
:::

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/03-rama-2.json","titulo":"Solo se mueve uno","etiqueta":"2 · git switch","idea":"Fíjate en dos cosas: qué etiqueta se mueve y qué pasa en tu carpeta.",
"notas":[
"Dos nombres en el mismo commit. En la mano, `main`.",
"Has cambiado de mano. Los nombres siguen en su sitio, y la carpeta también: los dos señalan el mismo commit.",
"Añades la cebolla con tu editor. Para Git, todavía no ha pasado nada.",
"Aparece un commit, y `cebolla` se va con él porque la llevabas en la mano. **`main` ni se entera.**",
"Mira tu carpeta: **la cebolla ha desaparecido**. No se ha borrado. Has vuelto a la página que señala `main`, y en esa página no había cebolla."]}
```

El último paso asusta la primera vez. Cambias de rama y tus archivos cambian delante de ti.

Es justo lo que has pedido: `git switch` deja en tu carpeta **el commit que señala ese nombre**. La cebolla te espera en el suyo.

:::{note} Antes de cambiar, guarda
Si tienes cambios sin guardar y Git tendría que pisarlos, no te deja cambiar de rama. Te dice `Please commit your changes or stash them before you switch branches`: «guárdalos en un commit, o apártalos, antes de cambiar». No has perdido nada.
:::

### 3 · Y la historia se abre

Has vuelto a `main`. Y ahora se te ocurre otra cosa: seis huevos en vez de cuatro.

:::{tip} Predice
El commit nuevo saldrá de «Más patatas», que ya tiene uno detrás. ¿Dónde lo dibujarías?
:::

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/03-rama-3.json","titulo":"Dos caminos desde el mismo punto","etiqueta":"3 · Se abre","idea":"Aquí está la «rama» de verdad. Mira de dónde sale.",
"notas":[
"`cebolla` va un commit por delante. En la mano, `main`.",
"Cambias los huevos con el editor.",
"El commit nuevo va detrás de «Más patatas», que era donde estaba `main`. Ahora hay dos caminos que salen del mismo punto.",
"El mismo dibujo, hecho por Git en la terminal. Se lee de abajo arriba: lo más nuevo, encima.",
"Y si vuelves a `cebolla`, tienes la otra receta: cuatro huevos y cebolla."]}
```

Aprende esa orden de memoria. Cuando no sepas dónde estás, `git log --oneline --graph --all` te enseña el mapa.

La bifurcación no la hace `git branch`. La hacen **los commits**, cuando escribes desde el mismo punto con dos nombres distintos.

### 4 · Se te olvidó cambiar de mano

Es el error más común con las ramas, y no da ningún aviso.

:::{tip} Predice
Creas la rama `sin-sal`, quitas la sal y guardas. ¿Dónde ha ido a parar el commit?
:::

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/03-rama-4.json","titulo":"El commit que se fue a main","etiqueta":"4 · El despiste","idea":"Primero, el error. Los tres últimos pasos son el arreglo: mira cuántos commits hacen falta.",
"notas":[
"Quieres probar la tortilla sin sal, en una rama aparte.",
"El nombre está puesto. Pero mira cuál llevas en la mano.",
"Quitas la sal.",
"El commit se ha ido con `main`. `sin-sal` se ha quedado atrás, justo al revés de lo que querías. Git no ha dicho nada, porque para él no hay ningún error.",
"Aquí se ve: `HEAD -> main` está arriba, y `sin-sal`, un commit por detrás.",
"`-f` pone un nombre donde tú digas, aunque ya existiera. Sin decir dónde, lo trae al commit en el que estás.",
"Cambias de mano. Los dos nombres señalan lo mismo, así que la carpeta no cambia.",
"`main~1` se lee «el commit anterior a `main`». El nombre vuelve a su sitio y todo queda como querías."]}
```

Arreglarlo no ha creado ni borrado nada. Había dos marcapáginas en la página equivocada y los has movido.

Para que no te pase, crea la rama y cámbiate en la misma orden, con `-c` de *create*:

```text
git switch -c sin-sal
```

:::{warning} Solo si no lo has compartido
Mover `main` hacia atrás es cosa tuya mientras la historia esté solo en tu ordenador. Si ya la has enviado a GitHub, otras personas pueden tener ese commit, y se arregla de otra manera. Lo vemos en el capítulo 6.
:::

### 5 · Borrar un nombre

:::{tip} Predice
Si borras la rama `cebolla`, ¿se borra también la receta con cebolla?
:::

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/03-rama-5.json","titulo":"Se borra el nombre, no el commit","etiqueta":"5 · git branch -d","idea":"Cuando un commit se queda sin ningún nombre que llegue a él, lo verás a trazos.",
"notas":[
"`cebolla` tiene un commit que no está en `main`.",
"Git se niega: «la rama no está del todo unida». Si quitas ese nombre, nadie más sabe llegar a la receta con cebolla.",
"Con `-D` mayúscula, obedece. Pero fíjate en lo que contesta: te dice **qué commit señalaba**. El commit sigue ahí, sin nombre.",
"`git log` ya no lo enseña. Para verlo hay que saber su identificador.",
"Lo sabes, porque lo dijo al borrar. Le pones un nombre otra vez y aquí está."]}
```

Un commit sin nombre es una página sin marcapáginas en un diario de mil páginas. Está, pero ¿cómo la encuentras?

Git la conserva unas semanas por si acaso, y después puede tirarla al hacer limpieza. En el capítulo 6 verás cómo encontrarla aunque no hayas apuntado su número.

La `-d` minúscula es tu red de seguridad. Úsala siempre, y deja la `-D` para cuando estés seguro.

### 6 · Probarlo en tu ordenador

Crea una carpeta, escribe una receta y repite las historias de este capítulo. Si no quieres usar la terminal, los mismos nombres están en todas partes:

| | En la terminal | En VS Code | En github.com |
|---|---|---|---|
| ¿En qué rama estoy? | `git branch` | El nombre que sale abajo, en la barra de estado | El desplegable de ramas, junto a la lista de archivos |
| Crear una | `git switch -c cebolla` | Pulsa ese nombre y elige *Create new branch…* | Abre el desplegable, escribe el nombre y pulsa *Create branch* |
| Cambiar | `git switch main` | Pulsa ese nombre y elige la rama | Elígela en el desplegable |

Dos cosas que verás distintas:

- **Tus identificadores** no serán los del libro. Dependen de quién hace el commit y de cuándo, así que cada historia tiene los suyos.
- **Quizá tu primera rama se llame `master`.** Era el nombre de siempre, y Git pasará a `main` en la versión 3.0. Para tenerlo ya: `git config --global init.defaultBranch main`.

::::{div}
:class: afondo
### 7 · Sin nombre en la mano

A veces quieres visitar una página antigua. Puedes ir a un commit cualquiera, aunque no lo señale ningún nombre, con `--detach` (soltar).

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/03-rama-6.json","titulo":"De visita, sin marcapáginas","etiqueta":"7 · A fondo","idea":"Ahora `HEAD` no señala un nombre, sino un commit.",
"notas":[
"En la mano, `main`.",
"Vuelves a la primera receta. No llevas ningún nombre en la mano: `HEAD` señala el commit directamente.",
"Pruebas a añadir perejil.",
"El commit se crea, pero **ningún nombre avanza con él**. Solo `HEAD`.",
"Al irte, nadie se queda señalándolo. Git te avisa y te da la orden para salvarlo.",
"Un nombre, y ya no se pierde."]}
```

Se llama *detached HEAD*, y suena peor de lo que es. Para mirar, es perfecto. Si vas a guardar algo, ponle antes un nombre con `git switch -c`.

### 8 · Dónde está escrito el nombre

En la carpeta oculta `.git`. Hoy, cada rama es un archivo con una sola línea: el identificador completo de un commit.

```text
$ cat .git/refs/heads/main
9be91b1e9cd0c796254894d65d3566b168dd4c68
$ cat .git/HEAD
ref: refs/heads/main
```

Son 41 caracteres. Eso es lo que ocupa una rama.

Pero **no te acostumbres a leer esos archivos**. Git 3.0, anunciado para la primavera de 2027, guardará los nombres de otra forma en los proyectos nuevos, todos juntos en una tabla. Hemos creado un proyecto con ese formato, y esto es lo que se ve:

```text
$ cat .git/HEAD
ref: refs/heads/.invalid
```

Pregúntaselo a Git, que responde igual en los dos casos:

```text
$ git symbolic-ref HEAD
refs/heads/main
$ git rev-parse --short main
0130d99
```

Cambia dónde se guarda. La idea, no: una rama sigue siendo un nombre que señala un commit.
::::

## Conexiones

- En Python, `b = a` no copia la lista: le pone otro nombre. Aquí pasa igual, con una diferencia que te da tranquilidad. Una lista se puede cambiar desde cualquiera de sus nombres; un commit no lo cambia nadie.
- En matemáticas, este dibujo es un **grafo dirigido**: puntos y flechas. Cada commit señala al anterior, y por eso, saliendo de un nombre, siempre se puede volver hasta el principio.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"python","ruta":"/capitulos/listas-a-fondo","texto":"Dos nombres para la misma lista, y lo que pasa al copiarla."},
{"libro":"c","ruta":"/capitulos/punteros","texto":"Un puntero también es eso: algo que solo guarda dónde está otra cosa."}
]}
```

## La grieta

Tienes seis huevos en `main` y cebolla en `cebolla`. Las dos ideas eran buenas, y quieres una tortilla con seis huevos **y** cebolla.

Con mover nombres no basta. Ningún commit tiene las dos cosas.

Hace falta un commit que venga de dos sitios a la vez.

## Ejercicios

1. **¿Dónde está cada uno?** Dibuja la historia después de estas órdenes. ¿Cuántos commits hay? ¿Qué señalan `main` y `x`? (`A`, `B` y `C` son los mensajes de cada commit.)

   ```text
   git commit -m "A"
   git branch x
   git commit -m "B"
   git switch x
   git commit -m "C"
   ```

2. **Un solo paso.** ¿Qué orden hace lo mismo que `git branch sin-sal` seguida de `git switch sin-sal`?

3. **«¡Git me ha borrado la cebolla!»** Una compañera hizo ayer un commit en la rama `cebolla`. Hoy abre `receta.txt` y la cebolla no está. ¿Qué le preguntas primero? ¿Qué orden escribe para verla?

4. **Leer el mapa.** Esto lo ha escrito `git log --oneline --graph --all`:

   ```text
   * 504cebf (main) Corrige el índice
   | * ade7a16 (HEAD -> fotos) Fotos
   |/
   * 79cc766 Índice
   * ce811df Portada
   ```

   ¿En qué rama estás? ¿De qué commit salen los dos caminos? Si haces un commit ahora, ¿detrás de cuál irá?

5. **Iba en otra rama.** Has hecho en `main` el commit «Sección nueva». Querías hacerlo en una rama `seccion`, que ni siquiera has creado. No lo has compartido. Arréglalo con dos órdenes.

6. **¿Verdadero o falso?**
   - a) Crear una rama en un proyecto de dos gigas tarda un buen rato.
   - b) Al hacer un commit, avanzan todas las ramas que señalaban ese punto.
   - c) Dos ramas pueden señalar el mismo commit.
   - d) Al borrar una rama con `-D`, sus commits desaparecen en ese momento.

::::{div}
:class: afondo
7. **La lista vacía.** `git branch --show-current` no ha escrito nada. ¿Qué ha pasado? ¿Qué harías antes de guardar un cambio?

8. **Contar hacia atrás.** En el mapa del ejercicio 4, ¿qué commits son `main~1`, `fotos~1` y `main~2`? ¿Hay dos que sean el mismo?
::::

## Solucionario

1. Hay **tres** commits. `B` y `C` salen los dos de `A`. `main` señala `B`, y `x` señala `C`:

   ```text
   * d4ba259 (HEAD -> x) C
   | * d36e1d3 (main) B
   |/
   * 9be91b1 A
   ```

   La clave es la tercera orden. Al hacer `B`, en la mano iba `main`; `x` se quedó en `A`.

2. `git switch -c sin-sal`.
3. Le preguntas **en qué rama está**. Seguramente en `main`, donde nunca hubo cebolla. Para verla: `git switch cebolla`.
4. Estás en `fotos`, que es la que lleva `HEAD ->`. Los caminos salen de `79cc766`, «Índice». El commit nuevo irá detrás de `ade7a16`, «Fotos», porque es el que señala la rama que llevas en la mano.
5. Primero, un nombre para el commit en el que estás. Después, `main` vuelve uno atrás:

   ```text
   git switch -c seccion
   git branch -f main main~1
   ```

   En ese orden. Mientras llevas `main` en la mano, `git branch -f` se niega a moverla.

6. a) **Falso.** Solo apunta un nombre. b) **Falso.** Avanza la que llevas en la mano. c) **Verdadero.** Es lo que pasa siempre que creas una. d) **Falso.** Se quedan sin nombre, y Git los conserva unas semanas.

::::{div}
:class: afondo
7. No llevas ninguna rama en la mano: `HEAD` señala un commit directamente. Antes de guardar nada, ponle nombre con `git switch -c`.
8. `main~1` es `79cc766`, «Índice». `fotos~1` también: **son el mismo**, el punto donde se abre la historia. `main~2` es `ce811df`, «Portada».
::::
