---
title: "Encargar una tarea"
subtitle: ¿Cómo se le pide algo a quien no conoce tu cocina?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} Esta parte se revisa cada mes
Los capítulos 15 a 17 hablan de herramientas que cambian deprisa. Las ideas van en el texto. Lo que puede caducar va en un recuadro como este, con su fecha. **Última revisión: 25 de diciembre de 2026.**
:::

## Punto de partida

Viene un cocinero a ayudarte una hora. Es rápido, ha leído todos los libros de cocina y no conoce tu casa. Mañana no se acordará de hoy.

Le dices «arregla la tortilla» y te vas.

Cuando vuelves, la tortilla lleva cebolla. No ha hecho nada mal. **Ha hecho una de las cosas que cabían en lo que le has dicho.**

## La pregunta

Un agente es un programa que recibe un encargo escrito con palabras y decide él los pasos: qué archivos abre, qué cambia y qué órdenes ejecuta. Cómo lo decide está en el libro de IA, en [Herramientas y agentes](https://ia.antonychanes.com/capitulos/agentes). Aquí nos interesa lo que le toca a tu repositorio.

¿Cómo se le pide algo para que después puedas decir si está bien? ¿Y dónde lo pones a trabajar para que no pise lo tuyo?

## La idea

| En la cocina | En tu repositorio |
|---|---|
| Un papel que dice qué quieres y cómo sabrás que está | Un *issue* que se puede comprobar |
| Otra encimera, para no estorbarte | Una rama en otra carpeta: `git worktree` |
| La nota de la nevera, para cualquiera que venga | Un archivo `AGENTS.md` |
| Lo pruebas antes de servirlo | El *pull request* |

Fíjate en que casi todo ya lo tenías. Son los capítulos 3, 9 y 10. Trabajar con agentes es, sobre todo, trabajar con otra persona, pero más deprisa.

## Construcción

### 1 · Un encargo es un filtro

La comprobación del capítulo 11 está en rojo:

```text
receta.txt, línea 4: «aceite» no dice cuánto
```

Bruno abre un *issue* y escribe «Arregla la receta». Abajo hay seis maneras de cumplirlo. Las seis están hechas en un repositorio de verdad, y lo que se ve es su `git diff`.

:::{tip} Predice
Con «Arregla la receta» y nada más, ¿cuántas de las seis podría devolver Bruno diciendo «esto no es lo que pedí»?
:::

```{anywidget} ../widgets/encargo.mjs
{"archivo":"datos/agente/15-encargo.json","titulo":"¿Cuáles tendrías que aceptar?","etiqueta":"1 · El encargo","idea":"Toca los botones para ir añadiendo frases al encargo. En gris, las entregas que ya puedes devolver.","base":"Arregla la receta.",
"piezas":{"que":{"nombre":"Qué falta","texto":"El aceite no dice cuánto. Son 200 ml."},"donde":{"nombre":"Dónde","texto":"Toca solo `receta.txt`."},"nada":{"nombre":"Qué no","texto":"No cambies ningún otro ingrediente."},"prueba":{"nombre":"Cómo se sabe","texto":"Está cuando `python3 comprueba.py cantidades` dice «Todo bien»."}}}
```

Ninguna. Un encargo no dice cómo hacerlo. **Dice qué entregas podrás devolver.** Y cada una de las cuatro frases quita algo que las otras dejan pasar:

1. **Qué falta**, con los datos que solo sabes tú. Los 200 ml no están en ningún archivo.
2. **Dónde**, para que no arregle lo que no toca.
3. **Qué no**, para lo que harías sin pensar y otra persona no adivina.
4. **Cómo se sabe que está**, mejor si es una orden que se ejecuta. Así también puede comprobarlo él antes de decirte que ha terminado.

La cuarta es la más barata, porque ya tienes la comprobación. Y es la que más ahorra: sin ella, la única prueba eres tú.

### 2 · En otra encimera

En el capítulo 3 viste que una rama es un nombre, y que al cambiar de rama cambia tu carpeta. Con un ayudante eso es un problema: si él cambia de rama, **te la cambia a ti**, a media frase.

Git puede tener un mismo repositorio en dos carpetas a la vez. Cada una, con su rama:

```{anywidget} ../widgets/carpetas.mjs
{"archivo":"datos/carpetas/15-carpeta.json","titulo":"Dos carpetas, una historia","etiqueta":"2 · git worktree","idea":"A la izquierda trabajas tú. A la derecha, el agente. Abajo, la historia, que es la misma.",
"notas":[
"Tu repositorio de siempre, con una carpeta.",
"Estás en lo tuyo. Has cambiado los huevos y **no lo has guardado todavía**.",
"Pides otra carpeta con una rama nueva. Mira los huevos de la derecha: son 4. Sale del último commit, así que **lo que no habías guardado no está**.",
"El agente trabaja en la suya. Tu archivo no se mueve.",
"Y lo guarda en su rama.",
"Tú ya ves su commit. No ha hecho falta `push` ni `pull`, porque **no son dos copias: es la misma historia**.",
"Miras lo que ha hecho sin salir de tu carpeta. De eso va el capítulo 16.",
"Tú terminas lo tuyo y lo guardas.",
"Te gusta, y lo unes. Es la unión del capítulo 4: los dos cambios están.",
"La carpeta sobra y la quitas.",
"Y el nombre también. Queda la historia."]}
```

Antes de que empiece, dos segundos: `git status`. **Que lo tuyo esté guardado.** Si algo sale mal, sabrás qué líneas son suyas y cuáles tuyas. Es el punto al que siempre podrás volver.

### 3 · La nota de la nevera

Hay cosas que no cambian de un encargo a otro: cómo se comprueba, cómo escribís las cantidades, qué no se toca. Repetirlas cansa, y un día se te olvidan.

Se ponen una vez en un archivo que se llama `AGENTS.md`, en la carpeta principal. El agente lo lee al empezar:

```markdown
# Recetas de casa

Cada receta es un archivo de texto. La primera línea es el título.

## Antes de decir que está
- `python3 comprueba.py cantidades` y `python3 comprueba.py enlaces`.
  Las dos tienen que decir «Todo bien».

## Cómo escribimos
- La cantidad, delante: «200 ml de aceite».
- Un cambio en cada propuesta.

## Sin preguntar, no
- `comprueba.py` y la carpeta `.github`.
- Quitar un ingrediente.
```

El `README.md` del capítulo 7 es para las personas que llegan. Este es para quien viene a trabajar, y no tiene nada de mágico: es texto. Tres consejos:

- **Corto.** Si hay cien normas, la importante se pierde.
- **Lo que no se deduce.** Que es una receta ya lo ve. Que la cantidad va delante, no.
- **Cuando se equivoque dos veces en lo mismo, apúntalo.**

Es una nota, no un cerrojo. Casi siempre hará caso. Qué pasa el día que no, en el capítulo 17.

:::{note} Con fecha: 25 de diciembre de 2026
[AGENTS.md](https://agents.md) es un formato abierto que cuida una fundación, la Agentic AI Foundation, dentro de la Linux Foundation. Lo leen Codex, Copilot, Gemini CLI y muchas otras herramientas. **Claude Code** lo lee desde la versión 2.1.277, y solo si no hay un `CLAUDE.md`. Si tienes los dos, pon `@AGENTS.md` en la primera línea del segundo.
:::

### 4 · Dónde trabaja

Hay dos sitios, y lo que cambia es **qué tiene a mano**:

| | En tu ordenador | En GitHub |
|---|---|---|
| Cómo se le pide | Escribiendo en la terminal o en el editor | Asignándole un *issue*, como a una persona |
| Qué ve | Lo que ves tú, si no lo limitas | El repositorio, en un ordenador prestado |
| Dónde deja el trabajo | En tu carpeta, o en la que le des | En una rama y un *pull request* |
| Bueno para | Ir viendo y corrigiendo sobre la marcha | Encargos cerrados, mientras haces otra cosa |

Para el segundo, el *issue* **es** todo lo que sabe. Vuelve a mirar las cuatro frases del apartado 1.

:::{note} Con fecha: 25 de diciembre de 2026
En GitHub, el agente de la casa se llama **Copilot cloud agent**, y está en los planes de pago de Copilot. Trabaja en una rama suya y, en GitHub Actions, un máximo de 59 minutos cada vez. También se le puede asignar un *issue* a Claude o a Codex, de momento en pruebas. En tu ordenador hay muchos: Claude Code, Codex, Gemini CLI, los que llevan dentro los editores… ([Copilot](https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github), [otros agentes](https://docs.github.com/en/copilot/concepts/agent-capabilities/about-agents/about-third-party-coding-agents).)
:::

### 5 · Qué le encargas y qué no

| Buen encargo | Mejor lo haces tú |
|---|---|
| Un fallo que sabes repetir | «Mejora la web», sin saber qué quieres |
| Escribir comprobaciones que faltan | Algo que toca veinte sitios a la vez |
| Poner al día la documentación | Contraseñas y datos de personas |
| Una tarea pesada con una regla clara | **Lo que estás aprendiendo a hacer** |

Las cuatro de la derecha están también en [lo que recomienda GitHub](https://docs.github.com/en/copilot/tutorials/cloud-agent/get-the-best-results). La última es la que más se olvida. Si el ejercicio era aprender a hacer una tortilla, una tortilla hecha no te sirve de nada.

:::{note} Con fecha: 25 de diciembre de 2026
Un estudio con 7.156 propuestas hechas por cinco agentes miró cuántas se aceptaban. De las de documentación, el **82,1 %**. De las que añadían algo nuevo, el **66,1 %**. El tipo de tarea contaba más que el agente elegido. ([arXiv 2602.08915](https://arxiv.org/abs/2602.08915).) Ojo: que se acepte no quiere decir que esté bien.
:::

### 6 · Probarlo en tu ordenador

| | En la terminal | En github.com |
|---|---|---|
| Abrir una carpeta para él | `git worktree add ../agente -b agente/aceite` | |
| Ver qué carpetas hay | `git worktree list` | |
| Quitarla | `git worktree remove ../agente` | |
| Encargar con un *issue* | `gh issue create` | *Issues*, *New issue*, y a la derecha *Assignees* |
| La nota de la nevera | Crear `AGENTS.md` y guardarlo | *Add file*, *Create new file* |

No necesitas ningún agente para probar los tres primeros. Abre la segunda carpeta y haz tú de ayudante.

::::{div}
:class: afondo
### 7 · Qué comparten las dos carpetas

La segunda carpeta no tiene dentro un repositorio. Donde debería estar la carpeta `.git` hay **un archivo de una línea**:

```text
gitdir: ~/cocina/.git/worktrees/agente
```

Apunta al tuyo. De ahí sale todo lo demás:

| Es común | Es de cada carpeta |
|---|---|
| Los commits, las ramas y las etiquetas | En qué rama está |
| La configuración y los remotos | Los archivos y lo que hay preparado con `add` |
| Lo que apartas con `git stash` | Lo que Git ignora |

Dos consecuencias que sorprenden:

- **La misma rama no puede estar en las dos.** Si lo intentas, Git se niega: `fatal: 'agente/aceite' is already used by worktree at '~/agente'`.
- **El archivo `.env` no viaja**, porque Git no lo guarda. Si el agente no necesita tus claves, mejor así.

### 8 · Tres a la vez

Con una carpeta para cada uno puedes tener tres agentes trabajando. No se estorban mientras trabajan. Pero si dos tocan la misma línea, el choque llega igual **al unir**:

```text
Auto-merging receta.txt
CONFLICT (content): Merge conflict in receta.txt
Automatic merge failed; fix conflicts and then commit the result.
```

Es el capítulo 5. La carpeta aparte retrasa el choque, no lo evita. Se evita repartiendo bien: encargos que toquen archivos distintos.

Y hay otro límite que no es de Git. Tres entregas son tres revisiones, y esas las haces tú, de una en una.
::::

## Conexiones

- En matemáticas, añadir una condición a un sistema quita soluciones. El encargo hace lo mismo: «Arregla la receta» es un sistema con seis soluciones, y con cuatro condiciones queda una.
- En programación, decir qué entra, qué sale y cómo se comprueba antes de escribir nada tiene nombre: especificar.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"python","ruta":"/capitulos/especificacion","texto":"Qué entra, qué sale y cómo se comprueba, antes de escribir código."},
{"libro":"ia","ruta":"/capitulos/pedir","texto":"Cómo cambia la respuesta de un modelo según lo que le pides."},
{"libro":"ia","ruta":"/capitulos/agentes","texto":"Qué hace un agente por dentro, vuelta a vuelta."}
]}
```

## La grieta

Han pasado diez minutos. En su rama hay un commit nuevo y un mensaje:

> He arreglado el fallo del aceite. Ahora la comprobación pasa.

Vas a mirar, y es verdad: está en verde.

¿Lo unes?

## Ejercicios

1. **Le falta una frase.** «Corrige las faltas de ortografía de `historia.md`. No cambies ninguna frase de sitio». ¿Cuál de las cuatro falta, y cómo la escribirías?

2. **Encuentra la sexta entrega.** Tu encargo dice: «Pon la fecha en la portada. Toca solo `portada.md`». Escribe dos entregas distintas que lo cumplan y que no te gustarían.

3. **¿Encargo o nota?** Di qué va en el *issue* y qué va en `AGENTS.md`:
   - a) «Las imágenes van en la carpeta `imagenes`»
   - b) «En el capítulo 3, la figura 2 está al revés»
   - c) «No se publica nada con nombres de alumnos»
   - d) «Los decimales, con coma»

4. **¿Se lo encargarías?** Y si es que no, ¿por qué?
   - a) Cambiar «email» por «correo» en 40 páginas
   - b) Decidir el orden de los temas de tu curso
   - c) El ejercicio de programación que entregas el lunes para aprender bucles
   - d) Una página que da error siempre que se abre desde el móvil

5. **La carpeta perdida.** Has borrado `../agente` arrastrándola a la papelera, y `git worktree list` la sigue enseñando. ¿Has perdido el commit que hizo allí?

6. **¿Verdadero o falso?**
   - a) La segunda carpeta ve los cambios que tienes a medias en la primera.
   - b) Para ver los commits del agente en tu carpeta hay que hacer `git pull`.
   - c) `AGENTS.md` impide que el agente haga lo que pone en «Sin preguntar, no».

::::{div}
:class: afondo
7. **Y la rama.** Quitas la carpeta con `git worktree remove` sin haber unido nada. ¿Dónde está el trabajo? ¿Qué orden lo enseña?

8. **Repartir.** Tienes cuatro encargos: el índice, el capítulo 1, el capítulo 2 y «cambia el título del libro en todas partes». Solo puedes tener tres a la vez. ¿Cuál dejas para el final, y por qué?
::::

## Solucionario

1. **Cómo se sabe que está.** Por ejemplo: «Está cuando el corrector no marca nada en `historia.md`», y dices cuál usas. También ayuda decir qué no son faltas: los nombres propios, o una cita antigua.
2. Hay muchas. La fecha en inglés. La de hoy, cuando querías la del curso. La fecha en vez del título. Si se te ocurren enseguida, es que al encargo le falta un dato.
3. a) y d) **AGENTS.md**: valen siempre. b) ***Issue***: es de hoy. c) **AGENTS.md**, y además algo más fuerte que una nota, porque si falla una vez ya no tiene arreglo. Es el capítulo 17.
4. a) **Sí**, con una regla clara y una comprobación, que es buscar «email» y no encontrarlo. b) **No**: no sabe a quién das clase. c) **No**: lo que necesitas es haberlo hecho. d) **Sí**: se puede repetir, y se sabe cuándo está.
5. **No.** El commit está en la historia, que es la de tu carpeta. Lo que has perdido es lo que no estuviera guardado. `git worktree prune` quita de la lista las carpetas que ya no existen.
6. a) **Falso**: sale del último commit. b) **Falso**: es el mismo repositorio, y ya están. c) **Falso**: es una nota.

::::{div}
:class: afondo
7. En su rama, que sigue ahí. `git branch` la enseña, y `git log agente/aceite`, sus commits. `remove` quita la carpeta y no toca la historia.
8. **El título.** Toca todos los archivos, así que chocaría con los otros tres al unir. Los tres primeros van en archivos distintos.
::::
