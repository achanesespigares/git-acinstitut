---
title: "Unir dos ramas"
subtitle: ¿Cómo se juntan dos versiones sin pisar ninguna?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

Dos amigos corrigen la misma receta, cada uno en su fotocopia. Al acabar, quieres pasar a limpio las dos.

En una fotocopia pone «pimienta». En la otra, no.

¿La ha añadido uno, o la ha tachado el otro? Con las dos fotocopias delante **no se puede saber**. Hace falta la tercera hoja: la original.

Con ella es fácil. Si en la original había pimienta, alguien la ha tachado.

## La pregunta

En `main` hay seis huevos. En `cebolla` hay cebolla, y cuatro huevos.

Quieres una receta con las dos ideas. ¿Cómo sabe Git que tiene que coger los huevos de un lado y la cebolla del otro?

## La idea

| Las fotocopias | En Git |
|---|---|
| La hoja original | El **último commit que comparten** las dos ramas |
| Lo que ha hecho cada amigo | La diferencia entre la original y cada rama |
| La hoja en limpio | Un commit nuevo, que **viene de dos sitios** |

La regla cabe en una línea: **si solo ha cambiado uno, gana ese**. Si han cambiado los dos lo mismo de distinta manera, Git pregunta. De eso va el capítulo 5.

## Construcción

### 1 · Cuando solo hay que avanzar

Empezamos por el caso más fácil. Hiciste `cebolla`, te gusta, y en `main` no ha pasado nada mientras tanto.

:::{tip} Predice
Para que `main` tenga la cebolla, ¿hace falta un commit nuevo?
:::

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/04-unir-1.json","titulo":"El nombre alcanza al otro","etiqueta":"1 · git merge","idea":"Estás en `main`, y quieres traer lo que hay en `cebolla`.",
"notas":[
"`cebolla` va un commit por delante. En la mano llevas `main`.",
"No ha aparecido ningún commit: `main` ha avanzado hasta donde estaba `cebolla`. Git lo llama *fast-forward*, avance rápido.",
"La rama ya ha hecho su trabajo. Esta vez `-d` no protesta, porque a ese commit también llega `main`."]}
```

Se dice «une `cebolla` **en la rama donde estoy**». Primero te colocas en la que quieres que reciba, y después unes.

### 2 · El commit que viene de dos sitios

Ahora sí hay algo en los dos lados.

:::{tip} Predice
`main` tiene un commit que `cebolla` no tiene, y al revés. ¿Le basta a `main` con avanzar?
:::

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/04-unir-2.json","titulo":"Se abre y se cierra","etiqueta":"2 · Un commit de unión","idea":"Mira las líneas que llegan al último punto, y mira tu carpeta.",
"notas":[
"Dos caminos que salen de «Más patatas». A un lado, seis huevos; al otro, cebolla.",
"Un commit nuevo, y **le llegan dos líneas**. En la carpeta están los seis huevos y la cebolla. `--no-edit` acepta el mensaje que propone Git.",
"El mismo dibujo, en la terminal. Los dos caminos se vuelven a juntar arriba.",
"Puedes borrar el nombre: los commits de `cebolla` siguen en la historia, porque se llega a ellos desde `main`."]}
```

Por detrás de esa foto pone que va detrás de **dos** commits. Es lo único que tiene de especial. Por lo demás, es un commit como los otros, con su carpeta entera.

`main` se ha movido, porque la llevabas en la mano. `cebolla` se queda donde estaba.

### 3 · Línea a línea

¿Y cómo ha decidido Git? Hazlo tú, con una receta un poco más larga.

:::{tip} Predice
Pulsa «Predicción» y decide cada línea antes de verla. Mira siempre primero la columna «Antes».
:::

```{anywidget} ../widgets/union.mjs
{"ramas":["main","cebolla"],
"antes":["Tortilla","4 huevos","leche","5 patatas","aceite","pimienta","cuajar","sal gorda"],
"una":["Tortilla","6 huevos","leche","5 patatas","aceite","cuajar","sal"],
"otra":["Tortilla","4 huevos","leche","5 patatas","1 cebolla","aceite","pimienta","cuajar","sal"],
"titulo":"Tres hojas y una en limpio","etiqueta":"3 · Quién gana","idea":"En verde, lo que ha cambiado respecto a la hoja de antes."}
```

En la línea de la pimienta está todo el truco. Sin la primera columna, no sabrías si ponerla o quitarla.

Por eso se llama **unión a tres bandas**. Copiar un archivo encima de otro no es unir: es quedarse con uno de los dos.

### 4 · ¿Quién une a quién?

Podrías haberlo hecho al revés: colocarte en `cebolla` y traer lo de `main`.

:::{tip} Predice
¿Cambiará la receta que sale? ¿Y qué nombre se moverá?
:::

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/04-unir-3.json","titulo":"La misma receta, otro nombre","etiqueta":"4 · Al revés","idea":"Compara con el apartado 2: la carpeta, y qué etiqueta avanza.",
"notas":[
"Ahora en la mano llevas `cebolla`.",
"La receta es la misma: seis huevos y cebolla. Pero la que ha avanzado es `cebolla`.",
"Al volver a `main`, no hay cebolla. **`main` no se ha enterado de nada.**"]}
```

Esto es muy útil cuando llevas días en una rama. Traes lo nuevo de `main`, compruebas que todo funciona junto, y lo haces **sin tocar `main`**. Si algo falla, falla en tu rama.

### 5 · Unir sin choques no es unir bien

Git une líneas. No entiende lo que dicen.

Un ejemplo con dos archivos de Python. En `main`, alguien le cambia el nombre a una función: `total` pasa a llamarse `suma`. En otra rama, mientras tanto, escribes un archivo nuevo que usa `total`.

Cada rama, por su lado, funciona. Las unes:

```text
$ git merge --no-edit descuento
Merge made by the 'ort' strategy.
 caja.py | 3 +++
 1 file changed, 3 insertions(+)
$ python3 caja.py
ImportError: cannot import name 'total' from 'cuentas'
```

Ni un aviso, y el programa no arranca. Para Git no había nada que preguntar: los cambios estaban en archivos distintos.

Con textos pasa lo mismo. Uno quita la sal de la lista, el otro añade «echa la sal al final», y la unión sale limpia y absurda.

**Después de unir, comprueba.** Ejecuta las pruebas, o léelo. En el capítulo 11 lo hará GitHub por ti.

### 6 · Probarlo en tu ordenador

| | En la terminal | En VS Code | En github.com |
|---|---|---|---|
| Traer `cebolla` a `main` | `git switch main` y después `git merge cebolla` | Cámbiate a `main`. En la paleta de comandos, *Git: Merge…* y elige `cebolla` | Con un *pull request* (capítulo 9) |
| Ver el dibujo | `git log --oneline --graph --all` | El apartado *Graph* | |
| Borrar la rama ya unida | `git branch -d cebolla` | *Git: Delete Branch* | *Delete branch* |

Si al unir se te abre un editor con un texto ya escrito, no te asustes: es el mensaje del commit. Guarda, cierra y listo. Para que sea VS Code quien lo abra: `git config --global core.editor "code --wait"`.

::::{div}
:class: afondo
### 7 · La otra manera: volver a hacer los commits

Hay quien prefiere una historia en línea recta. Para eso está `git rebase`: coge tus commits y los **vuelve a hacer** encima de los de la otra rama.

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/04-unir-4.json","titulo":"El mismo cambio, otro commit","etiqueta":"7 · A fondo","idea":"Fíjate en los identificadores de los dos «Con cebolla».",
"notas":[
"Estás en `cebolla`, y `main` tiene los seis huevos.",
"Ha aparecido un commit con el mismo mensaje y el mismo cambio, pero **detrás de «Más huevos»**. Es otro: tiene otro identificador. El antiguo se queda sin nombre.",
"Una sola línea, como si hubieras empezado después de los seis huevos.",
"Vuelves a `main`.",
"Y como `cebolla` está justo delante, basta con avanzar."]}
```

La carpeta que sale es la misma que uniendo. Lo que cambia es la historia: se lee mejor, pero ya no cuenta lo que pasó.

La norma que evita los disgustos: **no hagas `rebase` de commits que ya has compartido**. Otras personas tienen los antiguos, y acabarán con los dos.

### 8 · ¿Y cuál es la hoja original?

El último commit al que se llega desde las dos ramas. Git lo calcula cada vez, siguiendo las líneas hacia atrás, y puedes preguntárselo:

```text
$ git merge-base main cebolla
1defa991108d7431147f752d01244d6a59479360
```

Después de unir, ese punto cambia: ahora es el último commit de `cebolla` que has traído. Si sigues trabajando en las dos ramas y vuelves a unir, Git parte de ahí, y no te pregunta otra vez por lo que ya está resuelto.
::::

## Conexiones

- En un conjunto de Python, `a | b` junta dos conjuntos sin ninguna duda: nada se ha «quitado», porque un conjunto no tiene un antes. Unir ramas es más difícil justo por eso.
- En matemáticas, el dibujo ya no es un árbol. Un commit puede tener dos anteriores, y aun así nunca se puede dar una vuelta y volver al mismo punto. Se llama **grafo dirigido acíclico**.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"python","ruta":"/capitulos/tuplas-y-conjuntos","texto":"Unir, cortar y restar conjuntos."},
{"libro":"python","ruta":"/capitulos/probar-y-depurar","texto":"Pruebas que se ejecutan solas, para comprobar después de unir."}
]}
```

## La grieta

En `main`, las cinco patatas ahora son seis. En `cebolla`, las cinco patatas ahora son tres y una cebolla.

La misma línea, cambiada por los dos lados. La hoja original dice «5 patatas», y no ayuda: los dos han tachado eso.

¿Quién gana?

## Ejercicios

1. **¿Avanza, crea o nada?** Estás en `main` y escribes `git merge x`. Di qué pasa en cada caso:
   - a) `x` tiene un commit más, y en `main` no ha habido nada nuevo.
   - b) `x` tiene un commit que `main` no tiene, y `main` tiene otro que `x` no tiene.
   - c) `main` tiene un commit más, y en `x` no ha habido nada nuevo.

2. **¿Cuál se mueve?** Llevas `fotos` en la mano y escribes `git merge main`. ¿Qué nombre cambia de sitio?

3. **La lista de la compra.** Haz tú la unión:

   | Antes | `main` | `bruno` |
   |---|---|---|
   | pan | leche | pan |
   | leche | huevos | leche |
   | huevos | arroz | huevos |
   | arroz | | arroz |
   | | | café |

4. **Solo dos hojas.** Una versión de un texto tiene un párrafo que la otra no tiene. Un amigo dice: «pues lo dejamos, por si acaso». ¿Qué le falta saber? ¿En qué caso se equivoca?

5. **Unión limpia, programa roto.** Pon un ejemplo tuyo, con un programa o con un texto, en el que dos cambios se unan sin preguntar y el resultado esté mal.

6. **¿Verdadero o falso?**
   - a) Al unir `cebolla` en `main`, la rama `cebolla` desaparece.
   - b) Un commit de unión tiene dos commits anteriores.
   - c) Si Git no pregunta nada, el resultado está bien.
   - d) Traer `main` a tu rama no cambia `main`.

::::{div}
:class: afondo
7. **¿Por qué otro identificador?** El cambio de «Con cebolla» es el mismo antes y después del `rebase`. ¿Por qué no se llama igual?

8. **La hoja original.** ¿Cuál es, en este dibujo, el último commit que comparten `main` y `fotos`?

   ```text
   * 504cebf (main) Corrige el índice
   | * ade7a16 (HEAD -> fotos) Fotos
   |/
   * 79cc766 Índice
   * ce811df Portada
   ```
::::

## Solucionario

1. a) **Avanza**: `main` va hasta el commit de `x`, y no se crea nada. b) **Crea** un commit con dos anteriores. c) **Nada.** Git contesta `Already up to date`: `main` ya tiene todo lo que hay en `x`.
2. `fotos`, que es el que llevas en la mano.
3. Leche, huevos, arroz y café. `main` ha quitado el pan, y `bruno` ha añadido el café.
4. Le falta saber si el párrafo **estaba antes**. Si estaba, alguien lo ha quitado a propósito, y dejándolo deshace su trabajo.
5. Muchas respuestas valen. Por ejemplo: en un horario, uno cambia «la reunión es el lunes» por «el martes», y otro añade al final «traed el informe el mismo lunes».
6. a) **Falso.** El nombre sigue ahí hasta que lo borres. b) **Verdadero.** c) **Falso.** Quiere decir que no había dos cambios en el mismo sitio. d) **Verdadero.** Solo avanza el nombre que llevas en la mano.

::::{div}
:class: afondo
7. Porque el commit lleva escrito detrás de cuál va, y ahora va detrás de otro. Además, los archivos no son los mismos: en la foto nueva hay seis huevos.
8. `79cc766`, «Índice». Es el punto donde se separan.
::::
