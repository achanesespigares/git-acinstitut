---
title: "Las tres zonas"
subtitle: ¿Por qué hay que preparar antes de guardar?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

Una pastelería tiene un obrador, un escaparate y un álbum con fotos del escaparate.

En el obrador hay de todo: harina por el suelo, un pastel a medias, tres pruebas. Nadie hace fotos ahí.

Cuando algo está listo, pones **una copia** en el escaparate. Y cuando el escaparate está como quieres, haces la foto.

Después de la foto, el escaparate se queda puesto. Mañana cambiarás un pastel, y lo demás seguirá igual.

## La pregunta

Has cambiado dos recetas en la misma mañana. Son dos asuntos distintos, y quieres dos commits.

Un commit es una foto de la carpeta entera. ¿Cómo sale en la foto una cosa sí y la otra no?

## La idea

| La pastelería | En Git |
|---|---|
| El obrador, donde trabajas | **Tu carpeta** |
| El escaparate | **Lo preparado**. En inglés, *staging area* o *index* |
| La foto del escaparate | **El commit** |
| Poner una copia en el escaparate | `git add` |
| Hacer la foto | `git commit` |

La foto **no es de tu carpeta**. Es del escaparate. Esa es toda la respuesta.

## Construcción

### 1 · Un cambio que pasa por las tres

`git status` es la orden que más vas a usar. No cambia nada: te dice en qué zona está cada cosa.

:::{tip} Predice
Después de `git add`, ¿en cuántas zonas habrá cinco patatas?
:::

```{anywidget} ../widgets/zonas.mjs
{"archivo":"datos/historias/02-zonas-1.json","titulo":"De izquierda a derecha","etiqueta":"1 · status, add, commit","idea":"Las tres zonas a la vez. Un borde de color marca la que acaba de cambiar.",
"notas":[
"Acabas de hacer un commit. Las tres zonas dicen lo mismo.",
"Cinco patatas, pero solo en tu carpeta.",
"`git status` lo cuenta con palabras: «cambios sin preparar». Y te dice la orden para prepararlos.",
"Una copia pasa al escaparate. La historia sigue con tres.",
"Ahora dice «cambios que se van a guardar».",
"La foto. Las tres zonas vuelven a ser iguales. Fíjate: **el escaparate no se ha vaciado**.",
"«Nada que guardar, la carpeta está limpia». Es la frase que quieres leer antes de irte a casa."]}
```

### 2 · Dos cambios, dos commits

Aquí está la respuesta a la pregunta de la mañana.

:::{tip} Predice
Has cambiado las dos recetas y preparas solo la tortilla. Al hacer el commit, ¿qué pasa con el ajo del gazpacho? ¿Se pierde?
:::

```{anywidget} ../widgets/zonas.mjs
{"archivo":"datos/historias/02-zonas-2.json","titulo":"Primero una cosa, después la otra","etiqueta":"2 · Separar","idea":"`git status -s` es la versión corta: dos letras por archivo.",
"notas":[
"Has tocado las dos recetas.",
"Dos columnas de letras. La **segunda** es tu carpeta: hay una `M`, de «modificado», en los dos archivos.",
"Al escaparate, solo la tortilla.",
"La `M` de la tortilla ha pasado a la **primera** columna, que es la de lo preparado. La del gazpacho sigue en la segunda.",
"En la foto sale la tortilla cambiada y el gazpacho como estaba. El ajo **sigue en tu carpeta**, esperando.",
"Ahora sí, el gazpacho.",
"Dos asuntos, dos commits. Si un día quieres quitar el ajo, no tendrás que tocar los huevos."]}
```

Aprende a leer esas dos letras de un vistazo:

| Primera letra: el escaparate | Segunda letra: tu carpeta | Qué quiere decir |
|---|---|---|
| | `M` | Cambiado en tu carpeta, sin preparar |
| `M` | | Preparado: saldrá en la foto |
| `M` | `M` | Una versión preparada y otra más nueva en tu carpeta |
| `?` | `?` | Archivo nuevo. Git no lo conoce todavía |

### 3 · Mirar antes de guardar

`git diff` compara dos zonas. Cuáles, depende de cómo lo pidas.

:::{tip} Predice
Preparas un cambio con `git add`. Si ahora escribes `git diff`, ¿saldrá ese cambio?
:::

```{anywidget} ../widgets/zonas.mjs
{"archivo":"datos/historias/02-zonas-3.json","titulo":"Dos preguntas distintas","etiqueta":"3 · git diff","idea":"Mira entre qué dos zonas está la diferencia en cada momento.",
"notas":[
"Seis huevos en tu carpeta, sin preparar.",
"`git diff` compara **tu carpeta con lo preparado**. Aquí está el cambio.",
"Lo preparas.",
"Y ahora `git diff` no enseña nada. No se ha perdido: tu carpeta y el escaparate son iguales.",
"Con `--staged` compara **lo preparado con el último commit**. Es la foto que vas a hacer."]}
```

Acostúmbrate a mirar `git diff --staged` antes de cada commit. Son diez segundos, y ahí se pillan la mayoría de los despistes.

### 4 · Al escaparate va una copia

Este es el detalle que más confunde.

:::{tip} Predice
Preparas la receta con cinco patatas. Te lo piensas mejor, la cambias a siete y haces el commit. ¿Cuántas patatas se guardan?
:::

```{anywidget} ../widgets/zonas.mjs
{"archivo":"datos/historias/02-zonas-4.json","titulo":"El commit que guardó lo de antes","etiqueta":"4 · El despiste","idea":"Fíjate en la zona del medio cuando cambies el archivo por segunda vez.",
"notas":[
"Las tres zonas, iguales.",
"Cinco patatas en tu carpeta.",
"Preparas esa versión.",
"Cambias a siete. **El escaparate no se entera**: tiene la copia de antes.",
"`MM`: hay algo preparado y, además, algo más nuevo en tu carpeta. Es el aviso.",
"El mensaje dice siete, y en la foto hay **cinco**. Git ha guardado lo que había en el escaparate.",
"Las siete siguen en tu carpeta, sin guardar.",
"Y `git diff` te lo enseña. Falta otro `git add` y otro commit."]}
```

`git add` no quiere decir «a partir de ahora, vigila este archivo». Quiere decir «**copia lo que hay ahora mismo**». Si lo cambias después, hay que volver a decirlo.

### 5 · Devolver las cosas a su sitio

Hay una orden para ir en sentido contrario: `git restore`, con `--staged` o sin él.

:::{tip} Predice
Has preparado un cambio que no querías. ¿Cuál de las dos órdenes puede hacerte perder trabajo?
:::

```{anywidget} ../widgets/zonas.mjs
{"archivo":"datos/historias/02-zonas-5.json","titulo":"De derecha a izquierda","etiqueta":"5 · git restore","idea":"Ahora las copias van al revés: de la historia al escaparate, y del escaparate a tu carpeta.",
"notas":[
"Nueve patatas, preparadas por error.",
"Con `--staged` vuelve a poner en el escaparate lo del último commit. **Tu carpeta no se toca**: las nueve siguen ahí.",
"Sin `--staged` pisa tu carpeta con lo que hay en el escaparate. Las nueve patatas han desaparecido."]}
```

:::{warning} La segunda no tiene vuelta atrás
`git restore receta.txt` borra los cambios que no has preparado. Da por hecho que no vuelven. Antes de escribirla, mira `git diff`: es justo lo que vas a perder.
:::

### 6 · El atajo, y lo que se deja

`git commit -am "mensaje"` prepara y guarda de una vez. Es cómodo cuando has hecho una sola cosa.

Pero solo recoge los archivos que Git **ya conoce**. Con una receta cambiada y otra recién creada, pasa esto:

```text
$ git commit -am "Todo"
[main 81c7907] Todo
 1 file changed, 1 insertion(+)
$ git status -s
?? gazpacho.txt
```

El gazpacho se ha quedado fuera, y Git no ha avisado. A los archivos nuevos hay que presentarlos una vez, con `git add`.

### 7 · Lo que no debe salir nunca en la foto

Contraseñas, archivos temporales, cosas que se pueden volver a generar. Escribe sus nombres en un archivo que se llame `.gitignore`, uno por línea:

```text
claves.txt
__pycache__/
*.log
```

El `*` vale por cualquier nombre. Desde ese momento, `git status` no los enseña y `git add .` se los salta.

:::{warning} Hazlo antes, no después
`.gitignore` no quita lo que ya está en la historia. Si has guardado una contraseña en un commit, seguirá en ese commit aunque después la borres. Cámbiala por otra. En el capítulo 14 vemos cómo evitarlo.
:::

### 8 · Probarlo en tu ordenador

| | En la terminal | En VS Code |
|---|---|---|
| ¿Cómo estoy? | `git status` | La vista *Source Control*: *Changes* es tu carpeta, y *Staged Changes*, el escaparate |
| Preparar | `git add receta.txt` | El **+** al lado del archivo |
| Quitar del escaparate | `git restore --staged receta.txt` | El **−** al lado del archivo |
| Tirar un cambio | `git restore receta.txt` | *Discard Changes* |
| Ver qué ha cambiado | `git diff` | Pulsa en el archivo |

En github.com no hay escaparate. Cambias un archivo, pulsas *Commit changes…* y eso ya es un commit.

::::{div}
:class: afondo
### 9 · Medio archivo

¿Y si los dos asuntos están en el mismo archivo? `git add -p` te enseña los cambios trozo a trozo y pregunta por cada uno.

En esta receta hemos cambiado los huevos, arriba, y la sal, abajo. Git los junta en un trozo, y con `s` le pedimos que lo parta:

```text
(1/1) Stage this hunk [y,n,q,a,d,s,e,p,P,?]? s
Split into 2 hunks.
```

Después pregunta por cada mitad. A los huevos les decimos `y`, que sí; a la sal, `n`. Y queda así:

```text
$ git status -s
MM receta.txt
```

Seis huevos en el escaparate, y la sal gorda esperando en tu carpeta. En el escaparate hay ahora una receta que **no has tenido nunca en tu carpeta**. Compruébala antes de guardarla.

En VS Code es más fácil: abre el archivo, selecciona las líneas y elige *Stage Selected Ranges*.

### 10 · El escaparate tiene la lista entera

Decimos «lo preparado» como si fuera solo lo que ha cambiado. Pero dentro están todos los archivos:

```text
$ git ls-files -s
100644 78981922613b2afb6025042ff6bd878ac1994e85 0	a
100644 61780798228d17af2d34fce4cfbdf35556832472 0	b
```

Cada nombre, con el identificador de su contenido. Es la lista de la próxima foto, y por eso un commit es tan rápido: el contenido ya está guardado desde el `git add`, y solo queda firmar la lista.
::::

## Conexiones

- En Python, lo que escribes en un fichero puede no estar en el disco hasta que lo cierras. También allí hay una zona intermedia entre lo que haces y lo que queda.
- Preparar es editar. Quien revise tu trabajo leerá tus commits uno a uno, y agradecerá que cada uno cuente una sola cosa.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"python","ruta":"/capitulos/ficheros","texto":"Abrir, escribir y cerrar: cuándo queda guardado de verdad."},
{"libro":"mojo","ruta":"/capitulos/copias","texto":"La diferencia entre tener una copia y tener el original."}
]}
```

## La grieta

Quieres probar la tortilla con cebolla. No sabes si te gustará, y no quieres estropear la de siempre.

Una sola fila de fotos no te sirve: cada una va detrás de la anterior.

¿Haces una copia de la carpeta?

## Ejercicios

1. **¿Qué sale en la foto?** Cambias `a.txt` y lo preparas. Después cambias `b.txt`. ¿Qué escribe `git status -s`? Si haces un commit ahora, ¿qué se guarda?

2. **Leer las letras.** Esto ha salido con `git status -s`:

   ```text
   MM fotos.md
   M  indice.md
    M portada.md
   ?? notas.txt
   ```

   Si haces un commit ahora, ¿qué cambios entran? ¿Y cuáles se quedan fuera?

3. **«Pero si lo corregí».** Un compañero escribe «Bienbenidos» en `web.txt`, hace `git add`, ve la errata, la corrige, guarda el archivo y hace el commit. En la historia sale «Bienbenidos». ¿Qué ha pasado? ¿Cómo lo arregla?

4. **La orden exacta.** ¿Qué escribes para ver…
   - a) lo que has cambiado y todavía no has preparado?
   - b) lo que va a entrar en el próximo commit?

5. **Separar.** Has cambiado `capitulo.md` y `figura.svg`, que van juntos, y una errata en `README.md`. Escribe las órdenes para dejarlo en dos commits.

6. **¿Verdadero o falso?**
   - a) `git add` guarda el cambio en la historia.
   - b) Después de un commit, el escaparate se queda vacío.
   - c) `git restore --staged receta.txt` borra los cambios de tu carpeta.
   - d) `git commit -am` se deja fuera los archivos nuevos.

::::{div}
:class: afondo
7. **Una versión que nunca existió.** Con `git add -p` has preparado la mitad de los cambios de un programa. En tu carpeta, el programa funciona. ¿Puedes estar seguro de que funciona el commit?

8. **Silencio.** Has cambiado cosas, `git diff` no enseña nada y no has hecho ningún commit. Di dos motivos posibles.
::::

## Solucionario

1. Sale esto, con la `M` de `a.txt` en la primera columna y la de `b.txt` en la segunda:

   ```text
   M  a.txt
    M b.txt
   ```

   Se guarda solo el cambio de `a.txt`. El de `b.txt` se queda en tu carpeta.
2. Entran `indice.md` y la versión de `fotos.md` que se preparó. Se quedan fuera lo último que has cambiado en `fotos.md`, todo lo de `portada.md` y `notas.txt`, que es nuevo.
3. Al escaparate fue la copia con la errata, y la corrección se quedó en su carpeta. Lo arregla con otro commit: `git add web.txt` y `git commit -m "Corrige Bienvenidos"`.
4. a) `git diff`. b) `git diff --staged`.
5. Por ejemplo:

   ```text
   git add capitulo.md figura.svg
   git commit -m "Añade la figura del capítulo"
   git add README.md
   git commit -m "Corrige una errata en el README"
   ```

6. a) **Falso.** Lo pone en el escaparate. A la historia llega con el commit. b) **Falso.** Se queda igual que la foto. c) **Falso.** Eso lo hace sin `--staged`. d) **Verdadero.**

::::{div}
:class: afondo
7. **No.** El commit tiene una mezcla que no has probado. Puedes apartar el resto un momento y probarla: es `git stash`, en el capítulo 6. Con `git stash --keep-index` se queda en tu carpeta solo lo preparado.
8. O ya lo has preparado todo, y hay que mirar con `--staged`; o lo que has hecho es crear archivos nuevos, que `git diff` no enseña. `git status` te saca de dudas.
::::
