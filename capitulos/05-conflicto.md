---
title: "Resolver un conflicto"
subtitle: ¿Quién decide cuando dos cambian lo mismo?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

La cena era a las ocho. Ana, que organiza, la cambia a las nueve. Bruno, sin saberlo, la cambia a las diez.

¿A qué hora es la cena? Ninguna regla lo sabe. Ni la última que llegó, ni la media.

Alguien tiene que llamar a Ana y a Bruno, y preguntar.

## La pregunta

Has unido dos ramas y Git ha contestado `CONFLICT`. Suena a que has roto algo.

¿Qué ha pasado con tus archivos? ¿Y qué se espera de ti?

## La idea

| La cena | En Git |
|---|---|
| Dos horas distintas para la misma cena | Dos cambios distintos en la **misma línea** |
| «Llámalos y pregunta» | Git **se para** y te enseña las dos versiones |
| La hora que acordáis | Lo que escribes tú en el archivo |

**Un conflicto no es un error. Es una pregunta.** Git ha unido todo lo que podía decidir solo, y te deja lo que no.

## Construcción

### 1 · La línea que nadie puede decidir

La misma regla del capítulo 4, con la receta de la grieta.

:::{tip} Predice
¿En cuál de estas cuatro líneas se va a parar?
:::

```{anywidget} ../widgets/union.mjs
{"ramas":["main","cebolla"],
"antes":["Tortilla","4 huevos","5 patatas","sal"],
"una":["Tortilla","4 huevos","6 patatas","sal"],
"otra":["Tortilla","4 huevos","3 patatas y 1 cebolla","sal"],
"titulo":"Aquí Git se para","etiqueta":"1 · El choque","idea":"Tres hojas. Ve línea a línea, como en el capítulo 4."}
```

### 2 · Cómo pregunta

Git escribe las dos versiones **dentro del archivo**, separadas por tres marcas:

```text
Tortilla
4 huevos
<<<<<<< HEAD
6 patatas
=======
3 patatas y 1 cebolla
>>>>>>> cebolla
sal
```

Se lee así:

| | |
|---|---|
| De `<<<<<<<` a `=======` | Lo que hay en **tu** rama, la que llevas en la mano (`HEAD`) |
| De `=======` a `>>>>>>>` | Lo que viene de la **otra**, con su nombre |
| Fuera de las marcas | Ya está decidido. No lo toques |

Son líneas de texto corrientes, metidas en tu archivo. Si lo abres con cualquier editor, las verás.

### 3 · Contestar

Son tres pasos: escribir la respuesta, prepararla y guardar.

:::{tip} Predice
Después de resolverlo en el editor, ¿cómo le dices a Git que ya está?
:::

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/05-choque-1.json","titulo":"De la pregunta al commit","etiqueta":"3 · Resolver","idea":"Mira tu carpeta después de cada orden, y cuándo aparece el commit.",
"notas":[
"Seis patatas en `main`. Tres y una cebolla en la otra rama.",
"Git se para. En la historia **no ha cambiado nada**: ni un commit, ni un nombre movido. La pregunta está en tu carpeta.",
"`git status` te dice qué archivos esperan respuesta, y las dos salidas que tienes: seguir o abandonar.",
"Lo decides tú: cuatro patatas y una cebolla. No es ninguna de las dos versiones, y está bien. **Borras también las tres marcas.**",
"`git add` significa aquí «este ya está resuelto».",
"Y el commit cierra la unión, con sus dos anteriores.",
"El dibujo es el mismo que el de una unión sin preguntas."]}
```

Lo que escribes puede ser lo tuyo, lo del otro, las dos cosas o algo nuevo. Git no opina. Solo quiere que el archivo quede **como debe quedar**.

:::{warning} Git no comprueba que hayas borrado las marcas
Si haces `git add` y dejas un `=======` por ahí, lo guarda tal cual. Antes de preparar, escribe `git diff --check`: te dice en qué líneas quedan marcas.
:::

### 4 · Ahora no

Has unido con prisa, salen siete preguntas y tienes que irte. No hace falta contestarlas hoy.

:::{tip} Predice
Si abandonas a medias, ¿cómo queda tu carpeta?
:::

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/05-choque-2.json","titulo":"Como si no lo hubieras intentado","etiqueta":"4 · git merge --abort","idea":"La salida de emergencia.",
"notas":[
"Justo antes de unir.",
"La pregunta.",
"Todo como estaba antes de escribir `git merge`. Las dos ramas siguen ahí, para cuando tengas tiempo."]}
```

Saber que existe esta orden quita el miedo a unir. **Prueba sin compromiso.**

### 5 · A veces pregunta por líneas que no chocan

Uno cambia los huevos, y el otro, las patatas. Son líneas distintas, pero van seguidas:

:::{tip} Predice
¿Se unirán solas?
:::

```text
Tortilla
<<<<<<< HEAD
6 huevos
5 patatas
=======
4 huevos
3 patatas
>>>>>>> otra
sal
```

No. Git compara **trozos de líneas seguidas**, y aquí los dos han tocado el mismo trozo. Prefiere preguntar de más que mezclar de menos.

La respuesta es coger lo nuevo de cada lado: seis huevos y tres patatas. Con una sola línea sin tocar entre medias, Git lo habría unido sin preguntar.

En un texto pasa mucho, porque un párrafo entero suele ser **una sola línea**. Si escribes un libro, prueba a poner cada frase en la suya. Chocarás mucho menos.

### 6 · Que te pregunte menos

- **Ramas cortas.** Una rama de dos días choca menos que una de dos meses.
- **Trae `main` a tu rama a menudo**, como en el capítulo 4. Mejor cinco preguntas pequeñas que una enorme.
- **No cambies lo que no toca.** Si ordenas todo el archivo mientras corriges una errata, chocarás con cualquiera que haya escrito en él.
- **Hablad.** «Hoy estoy con el capítulo 3» evita más conflictos que cualquier orden.

### 7 · Probarlo en tu ordenador

| | En la terminal | En VS Code | En github.com |
|---|---|---|---|
| ¿Qué falta por resolver? | `git status` | La vista *Source Control*, en *Merge Changes* | Lo avisa el *pull request* |
| Contestar | Editas el archivo y borras las marcas | Encima de cada choque: *Accept Current Change*, *Accept Incoming Change* o *Accept Both Changes*. O lo escribes tú | *Resolve conflicts*, editas y *Mark as resolved* |
| Ya está | `git add receta.txt` y `git commit` | El **+**, y *Commit* | *Commit merge* |
| Abandonar | `git merge --abort` | *Git: Abort Merge* | Cierra la página |

En VS Code, *Current* es tu rama e *Incoming*, la que llega. Y ojo con *Accept Both Changes*: pone una versión debajo de la otra, y casi nunca es lo que quieres sin retocarlo.

En la web solo se resuelven los choques sencillos, los de líneas. Para los demás, tu ordenador.

::::{div}
:class: afondo
### 8 · Ver también la hoja original

Las marcas de siempre enseñan dos hojas, y ya sabes que con dos no basta. Hay un estilo que añade la tercera:

```text
git config --global merge.conflictStyle zdiff3
```

Con el ejemplo del apartado 5, sale esto:

```text
<<<<<<< HEAD
6 huevos
5 patatas
||||||| 686e04d
4 huevos
5 patatas
=======
4 huevos
3 patatas
>>>>>>> otra
```

En el medio, entre `|||||||` y `=======`, lo que ponía **antes**. Ahora se ve de un vistazo quién ha tocado qué. Es una línea de configuración, y no hay vuelta atrás: cuando te acostumbras, no quieres la otra.

### 9 · Fotos y documentos

Git no puede mezclar dos versiones de una imagen, ni escribir marcas dentro:

```text
warning: Cannot merge binary files: foto.png (HEAD vs. otra)
CONFLICT (content): Merge conflict in foto.png
```

Deja la tuya en la carpeta, y hay que elegir una entera. Para coger la otra: `git restore --theirs foto.png`. Después, `git add` y `git commit`, como siempre.

Lo mismo pasa con un Word o un PDF. Es una de las razones para escribir en texto plano si vas a trabajar con más gente.
::::

## Conexiones

- Rust no deja que dos partes de un programa cambien el mismo dato a la vez: el compilador se niega. Git sí te deja, cada uno en su copia, y pregunta al juntarlas.
- Es el mismo problema de fondo que tienen un documento compartido o una hoja de cálculo con dos personas dentro. Cambia **cuándo** se decide: en cada tecla, o cuando tú quieras.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"rust","ruta":"/capitulos/prestar","texto":"Muchas visitas o una obra: por qué no pueden escribir dos a la vez."},
{"libro":"rust","ruta":"/capitulos/hilos","texto":"Dos cocineros y una sola olla."}
]}
```

## La grieta

Has unido, has contestado deprisa y has guardado. Al día siguiente te das cuenta: elegiste la versión que no era.

El commit ya está hecho, y los commits no se cambian.

¿Se puede deshacer algo que no se puede cambiar?

## Ejercicios

1. **Leer las marcas.** Has escrito `git merge ana` y tu archivo está así:

   ```text
   Cena de Navidad
   <<<<<<< HEAD
   a las 9
   =======
   en casa de Ana
   >>>>>>> ana
   traed postre
   ```

   Antes ponía «a las 8». ¿Qué has cambiado tú? ¿Qué ha cambiado la otra rama? ¿Cómo dejarías el archivo?

2. **¿Pregunta o no?** Dos ramas cambian…
   - a) archivos distintos.
   - b) la primera y la última línea de un archivo de seis.
   - c) la misma línea, y las dos ponen exactamente lo mismo.
   - d) la misma línea, y cada una pone una cosa.

3. **Un `=======` en la web.** En la página publicada sale una línea de iguales y dos versiones del mismo párrafo. ¿Qué ha pasado? ¿Por qué no avisó Git?

4. **Me he liado.** Estás a medio resolver, has borrado algo que no debías y quieres volver a empezar. ¿Qué orden escribes?

5. **¿En qué orden?** Pon en orden: `git commit` · editar el archivo · `git merge cebolla` · `git add receta.txt` · `git switch main`.

6. **¿Verdadero o falso?**
   - a) Si hay un conflicto, alguien ha hecho algo mal.
   - b) Mientras no contestas, la historia sigue como estaba.
   - c) Hay que elegir una de las dos versiones.
   - d) Unir a menudo hace que los conflictos sean más pequeños.

::::{div}
:class: afondo
7. **Con las tres hojas.** ¿Qué ha hecho cada rama? ¿Qué escribes?

   ```text
   <<<<<<< HEAD
   El museo abre de 10 a 20 h.
   ||||||| 686e04d
   El museo abre de 10 a 18 h.
   =======
   El museo abre de martes a domingo, de 10 a 18 h.
   >>>>>>> horarios
   ```

8. **Uno lo borra y el otro lo mejora.** En `main` has borrado `gazpacho.txt`, y en la otra rama alguien lo ha cambiado. ¿Qué crees que hace Git al unir?
::::

## Solucionario

1. Tú has cambiado la hora, de las 8 a las 9. La otra rama ha cambiado esa misma línea por el sitio. Seguramente las dos cosas valen: «a las 9, en casa de Ana». Es una respuesta que **no estaba en ninguna de las dos**. Y conviene preguntar si Ana quería quitar la hora.
2. a) **No** pregunta. b) **No**: hay líneas sin tocar entre medias. c) **No**: los dos dicen lo mismo. d) **Sí.**
3. Alguien resolvió el conflicto sin borrar las marcas y lo guardó. Para Git son texto corriente: con `git add` le dijo que ya estaba resuelto, y le creyó. Con `git diff --check` lo habría visto.
4. `git merge --abort`, y a empezar de nuevo con `git merge`.
5. `git switch main`, `git merge cebolla`, editar el archivo, `git add receta.txt`, `git commit`.
6. a) **Falso.** Dos personas han trabajado en lo mismo, nada más. b) **Verdadero.** No hay commit nuevo ni se mueve ningún nombre. c) **Falso.** Puedes escribir otra cosa. d) **Verdadero.**

::::{div}
:class: afondo
7. `main` ha cambiado la hora de cierre, de 18 a 20. `horarios` ha añadido los días. Se quedan las dos: «El museo abre de martes a domingo, de 10 a 20 h.»
8. Pregunta. Contesta `CONFLICT (modify/delete)`, «uno lo ha cambiado y el otro lo ha borrado», y te deja el archivo en la carpeta. Si lo quieres, `git add gazpacho.txt`. Si no, `git rm gazpacho.txt`. Y después, el commit.
::::
