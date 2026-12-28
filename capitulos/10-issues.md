---
title: "Issues y proyectos"
subtitle: ¿Dónde se apunta lo que falta?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

En la puerta de la nevera hay tres notas: «falta sal», «hacer una foto», «¿y sin huevo?».

Cada nota dice una cosa. Cuando está hecha, se quita. Y si alguien pregunta qué falta, no hay que acordarse: se mira la nevera.

## La pregunta

En un proyecto hay siempre más ideas que tiempo. Unas te las dicen, otras se te ocurren en el autobús, y otras son fallos que alguien ha visto.

¿Dónde van, para que no dependan de tu memoria? ¿Y cómo se quitan cuando están hechas, sin que nadie se acuerde de quitarlas?

## La idea

| La nevera | En GitHub |
|---|---|
| Una nota | Un ***issue***: un título, un número y una conversación |
| Quitar la nota | **Cerrarlo**. No se borra: se puede leer siempre |
| La puerta de la nevera | La pestaña *Issues* |
| Las notas en columnas: por hacer, a medias, hechas | Un ***project*** |

*Issue* es «asunto». Puede ser un fallo, una idea, una pregunta o una tarea.

## Construcción

### 1 · Una nota que otro pueda entender

«No va» es una nota. También es inútil: ¿qué no va, dónde, desde cuándo?

Esta la puede arreglar alguien que no te conoce:

```text
La sal sale dos veces en la lista

Dónde:         receta.txt, líneas 4 y 9
Qué pasa:      pone «sal» en las dos
Qué esperaba:  que saliera una vez
```

Con un programa, añade **cómo repetirlo**: qué hiciste, paso a paso, hasta que falló. Es lo que más ayuda.

Se abre en *Issues*, *New issue*. Un título que se entienda solo, el texto y *Submit new issue*.

:::{tip} Predice
El *pull request* del pimiento era el #1. ¿Qué número tendrá el primer *issue*?
:::

El **#2**. Los *issues* y los *pull requests* comparten la numeración. Escribir `#2` en cualquier comentario pone un enlace, y no hay duda de a qué se refiere.

### 2 · Ordenar sin pasarse

A la derecha de cada *issue* hay casillas para clasificarlo, y debajo del texto, un botón para partirlo. Con tres o cuatro notas no hacen falta. Con treinta, sí.

| | Para qué | Ejemplo |
|---|---|---|
| *Assignees* | Quién se encarga | Bruno |
| *Labels* | De qué clase es | `bug`, un fallo. `enhancement`, una mejora. `question`, una pregunta |
| *Milestone* | Para cuándo | «Cena del 14 de febrero» |
| *Sub-issues* | Partir algo grande | «La carta entera», con un *issue* por plato |

Hay una etiqueta para recibir gente: `good first issue`, algo pequeño y bien explicado para quien empieza.

Lo que más ayuda no es clasificar. Es **decir quién**. Una nota de todos no es de nadie.

### 3 · Que se cierre solo

La nota está hecha y sigue en la nevera. Pasa siempre.

GitHub la quita por ti si se lo dices en el *pull request* o en el commit. Funciona con nueve palabras inglesas: `close`, `closes`, `closed`, `fix`, `fixes`, `fixed`, `resolve`, `resolves` y `resolved`. Una de ellas y el número.

:::{tip} Predice
Prueba los ejemplos. Antes de mirar abajo, di cuáles cierra cada uno.
:::

```{anywidget} ../widgets/cierra.mjs
{"titulo":"¿Cuáles cierra?","etiqueta":"3 · Closes #4","idea":"Escribe lo que pondrías en un *pull request*. Sigue la regla que da GitHub en su documentación.",
"ejemplos":["Una versión sin huevo. Closes #4","Cierra #4","Fixes #2, #3","Fixes #2, fixes #3","Como dijimos en el #3"]}
```

Tres cosas que hay que saber:

- **Tiene que ser en inglés.** «Cierra #4» solo pone un enlace.
- **Cada número, con su palabra.** «Fixes #2, #3» cierra el primero y nombra el segundo.
- **Se cierra al llegar a la rama principal**, la que GitHub llama *default* y suele ser `main`. Mientras el *pull request* esté abierto, no pasa nada.

### 4 · El tablero

Una lista dice qué falta. Un tablero dice **cómo va**. Se hace en la pestaña *Projects*, y las tarjetas son tus *issues*: no hay que copiarlos.

:::{tip} Predice
Pulsa «Predicción». En cada paso, di qué tarjetas cambian de columna.
:::

```{anywidget} ../widgets/tablero.mjs
{"titulo":"Una semana en la cocina","etiqueta":"4 · Projects","idea":"Un proyecto recién creado, sin tocar los ajustes. Este tablero no está grabado: sigue las reglas de la documentación de GitHub.",
"columnas":["Todo","In Progress","Done"],
"tarjetas":{"2":"La sal sale dos veces","3":"Falta una foto","4":"Una versión sin huevo"},
"pasos":[{},
{"pasa":"Ada empieza con el #4 y arrastra la tarjeta.","mueve":{"4":"In Progress"}},
{"pasa":"Bruno abre el *pull request* #5: «Una versión sin huevo. Closes #4»."},
{"pasa":"Ada lo revisa y lo aprueba."},
{"pasa":"Ada pulsa «Merge pull request».","mueve":{"4":"Done"},"cierra":[4]},
{"pasa":"Ada envía un commit a `main`: «Quita la sal repetida. Fixes #2».","mueve":{"2":"Done"},"cierra":[2]},
{"pasa":"Bruno une en la rama `verano` un *pull request* que dice «Closes #3»."},
{"pasa":"Ada hace la foto y cierra el #3 a mano.","mueve":{"3":"Done"},"cierra":[3]}],
"notas":[
"Tres notas por hacer.",
"Este movimiento es a mano: dice «estoy con ello».",
"Nada. El enlace ya está, pero la tarjeta espera.",
"Tampoco. Aprobado no es unido.",
"**Dos cosas seguidas**: el *pull request* cierra el *issue*, y el tablero lleva lo cerrado a *Done*.",
"Sirve igual en el mensaje de un commit, si llega a `main`.",
"Nada. `verano` no es la rama principal, y ahí esas palabras no hacen efecto.",
"Se cierre como se cierre, acaba en *Done*."]}
```

Un proyecto nuevo trae puesta esa norma: lo que se cierra o se une, a *Done*. El resto lo arrastras tú, o lo activas en *Workflows*.

El mismo proyecto se puede ver como tablero, como tabla o como hoja de ruta (*Roadmap*). Son los mismos *issues*, mirados de otra manera.

:::{note} En pruebas, en diciembre de 2026
GitHub está añadiendo a los *issues* un estado propio: *Backlog*, *Todo*, *In progress*, *In review*… Algunos cambian solos: al abrir un *pull request* con «Closes #4», el #4 pasa a *In review*. El tablero solo lo sigue si activas *Sync with issue status*, en *Workflows*. Puede cambiar.
:::

### 5 · El camino entero

Con esto ya tienes la parte II en una línea. Así viaja una idea, desde que se le ocurre a alguien hasta que está en la receta:

| | Dónde | Capítulo |
|---|---|---|
| 1. Se apunta: *issue* #4 | GitHub | 10 |
| 2. Se hace una rama | Tu ordenador | 3 |
| 3. Se cambia, en commits pequeños | Tu ordenador | 1 y 2 |
| 4. Se envía la rama | De tu ordenador a GitHub | 8 |
| 5. Se propone: *pull request* #5, «Closes #4» | GitHub | 9 |
| 6. Se revisa y se corrige | Los dos | 9 |
| 7. Se une, y el #4 se cierra solo | GitHub | 9 y 10 |
| 8. Se trae, y se borra la rama | De GitHub a todos los ordenadores | 8 y 9 |

Dentro de un año, alguien verá una línea rara en la receta. `git blame` le dirá qué commit la escribió. Del commit irá al *pull request*, y de ahí al *issue* donde se explicaba **por qué**.

No hace falta todo para todo. Una errata tuya, en un proyecto tuyo, es un commit y a otra cosa.

### 6 · Probarlo en tu ordenador

| | En la terminal | En VS Code | En github.com |
|---|---|---|---|
| Abrir uno | `gh issue create` | *Create Issue*, con la extensión *GitHub Pull Requests* | *Issues*, *New issue* |
| Ver los abiertos | `gh issue list` | La vista *Issues* de la extensión | *Issues* |
| Leer uno | `gh issue view 4` | | Pulsa el título |
| Cerrarlo a mano | `gh issue close 4` | | *Close issue* |
| Un tablero | | | *Projects*, *New project* |

::::{div}
:class: afondo
### 7 · Un formulario para las erratas

Si quien te escribe no usa GitHub cada día, no le pidas que sepa redactar un *issue*. Dale un formulario. Es un archivo dentro del repositorio, `.github/ISSUE_TEMPLATE/errata.yml`:

```{literalinclude} ../programas/errata.yml
:language: yaml
```

Al pulsar *New issue* saldrá «He encontrado una errata», con sus casillas. Lo que se conteste llega como un *issue* normal, ya con su etiqueta. La etiqueta hay que crearla antes, en *Issues*, *Labels*: si no existe, GitHub no la pone.

En clase va muy bien: los alumnos avisan de los fallos de los apuntes, y nadie pierde los avisos. Los formularios también están en pruebas, y pueden cambiar.

### 8 · Buscar entre cientos

La caja de búsqueda entiende filtros, y se pueden juntar:

| Escribes | Salen |
|---|---|
| `is:open is:issue no:assignee` | Los abiertos que no lleva nadie |
| `is:issue label:bug` | Los fallos |
| `is:open is:pr user-review-requested:@me` | Lo que está esperando **tu** revisión |
| `is:issue is:closed huevo` | Lo que ya se habló del huevo |

La última es la que más tiempo ahorra. Antes de abrir uno, mira si ya se habló.
::::

## Conexiones

- En Python, un programa que falla enseña el tipo de error, la línea y el camino hasta ella. Un buen *issue* es eso, escrito por una persona.
- En matemáticas, un contraejemplo pequeño vale más que «creo que no siempre se cumple». Cómo repetir un fallo es su contraejemplo.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"python","ruta":"/capitulos/probar-y-depurar","texto":"Reducir un fallo al caso más pequeño que lo repite."},
{"libro":"sql","ruta":"/capitulos/agrupar","texto":"Contar y agrupar fichas, que es lo que hace un tablero por dentro."}
]}
```

## La grieta

Cada vez que Ada une algo, comprueba lo mismo: que la receta se puede leer, que los enlaces llevan a algún sitio, que las cantidades cuadran.

El jueves tenía prisa y no lo hizo.

Es siempre lo mismo, y siempre en el mismo momento. ¿No podría hacerlo GitHub?

De eso va la parte III.

## Ejercicios

1. **Arregla la nota.** Un alumno escribe este *issue*: «El ejercicio 3 está mal». ¿Qué tres cosas le preguntarías? Escríbelo tú bien, inventando lo que falte.

2. **¿Cuáles se cierran?** Se unen en `main` *pull requests* con estos textos:
   - a) `Resolves #7`
   - b) `Arreglado el #7`
   - c) `Fixes #7, #8 y #9`
   - d) `Closes #7. Closes #8.`
   - e) `Relacionado con el #7`

3. **¿Por qué sigue abierto?** El *pull request* dice «Closes #12», está aprobado, y el #12 sigue abierto. Da dos motivos posibles.

4. **¿*Issue* o *pull request*?**
   - a) Has visto una errata y no sabes cómo se escribe bien.
   - b) Has visto una errata y la has corregido.
   - c) Propones cambiar el orden de los capítulos y quieres saber qué opinan.

5. **La numeración.** Un repositorio nuevo: se abren dos *issues*, después un *pull request* y después otro *issue*. ¿Qué número tiene cada uno?

6. **¿Verdadero o falso?**
   - a) Cerrar un *issue* lo borra.
   - b) En un proyecto nuevo, al aprobar un *pull request*, la tarjeta pasa a *Done*.
   - c) Las tarjetas de un tablero son copias de los *issues*.
   - d) Un commit puede cerrar un *issue*.

::::{div}
:class: afondo
7. **Tu formulario.** Adapta el del apartado 7 para algo tuyo: propuestas de lectura, dudas de clase, material que falta. ¿Qué dos preguntas harías obligatorias?

8. **Un filtro.** Escribe la búsqueda de los *issues* abiertos, con la etiqueta `question`, que lleva Ada.
::::

## Solucionario

1. Qué ejercicio (¿de qué tema?), qué hay escrito y qué cree que debería poner. Por ejemplo: «Tema 2, ejercicio 3. El solucionario da 12 y a mí me sale 14: creo que falta sumar el último término».
2. a) El **#7**. b) **Ninguno**: «arreglado» no es una de las nueve palabras. c) Solo el **#7**. d) El **#7 y el #8**. e) **Ninguno.**
3. Que aún no se ha unido: aprobar no basta. O que no iba hacia la rama principal.
4. a) ***Issue***: hay algo que resolver, y no tienes la solución. b) ***Pull request***: la solución va dentro. c) ***Issue***: primero se habla.
5. Los *issues*, **#1 y #2**. El *pull request*, **#3**. El último *issue*, **#4**.
6. a) **Falso.** Se puede leer y volver a abrir. b) **Falso.** Al unirlo o cerrarlo. c) **Falso.** Son los mismos: si cambias uno, cambia en los dos sitios. d) **Verdadero**, cuando llega a la rama principal.

::::{div}
:class: afondo
7. Las dos sin las que no podrías hacer nada: casi siempre, **dónde** y **qué**. Lo demás, opcional, o la gente no acaba el formulario.
8. `is:open is:issue label:question assignee:ada`.
::::
