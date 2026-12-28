---
title: "Qué guarda un commit"
subtitle: ¿Los cambios, o la carpeta entera?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

Cocinas, y de vez en cuando haces una foto de la mesa. Entera, con todo lo que hay encima.

Por detrás de cada foto escribes cuatro cosas: quién la ha hecho, cuándo, qué ha pasado y **detrás de qué foto va**.

Con ese montón de fotos puedes volver a ver la mesa de cualquier día. Y si pones dos fotos juntas, ves qué ha cambiado, aunque nadie lo apuntara.

## La pregunta

Tienes una receta en un archivo. El martes la cambias, y el jueves quieres recuperar la del lunes.

Guardar en el editor no te ayuda, porque cada vez que guardas pisas lo anterior.

Git guarda las versiones una detrás de otra. A cada una la llama **commit**. ¿Qué hay dentro de un commit: lo que ha cambiado, o todo?

## La idea

| El montón de fotos | En Git |
|---|---|
| Una foto de la mesa entera | Un **commit**: todos los archivos, tal como estaban |
| Lo escrito por detrás | Quién, cuándo, un mensaje y el commit anterior |
| El número de la foto | Un **identificador**, como `8a2ec5f` |
| El montón | La **historia**. Está en una carpeta oculta que se llama `.git` |

## Construcción

### 1 · La primera foto

Una carpeta vacía y cuatro líneas de receta.

:::{tip} Predice
Después de escribir la receta en el editor, ¿la tiene ya Git?
:::

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/01-commit-1.json","titulo":"De una carpeta vacía a dos commits","etiqueta":"1 · git init, add, commit","idea":"Cada punto que aparezca arriba será una foto guardada.",
"notas":[
"`git init` ha preparado esta carpeta para tener historia. Todavía no hay ninguna foto.",
"Escribes la receta con tu editor y la guardas. Está en tu carpeta, pero **Git aún no la tiene**.",
"`git add` dice qué quieres que salga en la foto. El capítulo 2 va solo de esto.",
"`git commit` hace la foto. `-m` es el mensaje, lo que se escribe por detrás. Git contesta con el identificador: `8a2ec5f`.",
"Cambias tres patatas por cinco. La foto de antes sigue como estaba.",
"Otra vez: esto es lo que quiero que salga.",
"La segunda foto. La línea que las une es «va detrás de».",
"`git log` enseña el montón, con lo más nuevo arriba."]}
```

Son tres gestos que repetirás siempre: **cambiar, preparar, guardar**. Editor, `git add`, `git commit`.

### 2 · Cada foto es entera

Ahora la carpeta tiene dos recetas. En cada commit cambiamos una sola.

:::{tip} Predice
En el tercer commit solo has tocado la tortilla. ¿Estará el gazpacho en esa foto?
:::

```{anywidget} ../widgets/ficha.mjs
{"archivo":"datos/historias/01-commit-2.json","titulo":"Cuatro fotos de la misma carpeta","etiqueta":"2 · Qué hay dentro","idea":"Toca un commit para ver la foto y lo que lleva escrito por detrás.",
"notas":[
"La primera foto. Hay un archivo, y todo su contenido es nuevo.",
"Has añadido el gazpacho. En la foto salen **los dos**, también la tortilla, que no has tocado.",
"Cinco patatas. La tortilla tiene un contenido nuevo; el gazpacho, el mismo de antes. Y sigue estando.",
"Vuelves a tres patatas. Ese contenido Git **ya lo tenía**, desde la primera foto. No guarda nada nuevo: apunta al mismo."]}
```

Un commit no guarda «he cambiado tres patatas por cinco». Guarda la carpeta entera.

¿Y no se llena el disco? No, porque cada contenido se guarda **una sola vez**. Si un archivo no ha cambiado, la foto nueva apunta al contenido que ya estaba.

### 3 · El número sale de lo que hay en la foto

`8a2ec5f` no es un número al azar ni un contador. Git lo calcula a partir de todo lo que lleva el commit: los archivos, el mensaje, quién, cuándo y **el identificador del anterior**.

:::{tip} Predice
Si cambias una letra del primer commit, ¿cuántos identificadores de los cuatro cambiarán?
:::

```{anywidget} ../widgets/huella.mjs
{"archivo":"datos/historias/01-commit-2.json","fichero":"tortilla.txt","titulo":"Toca algo antiguo","etiqueta":"3 · El identificador","idea":"Los identificadores se calculan aquí mismo mientras escribes, con la misma cuenta que hace Git. Cambia la receta, el mensaje o quién lo hizo."}
```

Por eso se dice que **un commit no se puede cambiar**. Si cambias algo, lo que sale es otro commit, con otro identificador. El primero sigue siendo el que era.

De ahí salen dos ventajas:

- Si alguien toca una versión antigua, se nota, porque deja de llamarse igual.
- Si dos personas tienen un commit con el mismo identificador, tienen exactamente lo mismo. Y toda la historia de antes, también.

El identificador entero tiene 40 caracteres. Git enseña los primeros, los justos para no confundirlo con otro.

### 4 · Lo que se escribe por detrás

Dentro de seis meses, el mensaje será lo único que leas. Compara:

| Así no | Así sí |
|---|---|
| cambios | Corrige el total cuando hay descuento |
| arreglo | Añade las fotos del capítulo 3 |
| versión final 2 | Quita la sal de la receta |

Un buen mensaje termina esta frase: «Este commit…». *Este commit* **corrige el total cuando hay descuento**.

¿Y cada cuánto se guarda? Cuando has terminado **una cosa** que puedas contar en una frase. Si necesitas una «y», quizá son dos commits.

### 5 · Mirar atrás

Con el identificador puedes pedir cualquier foto. `git show` la enseña comparada con la anterior:

```text
$ git show c845a04
commit c845a04b35909c2f8de46007b56ed81e8fd5e3cb
Author: Ada <ada@example.com>
Date:   Mon Jan 11 02:00:00 2027 +0100

    Más patatas

diff --git a/receta.txt b/receta.txt
index 3d0d996..cc1e0f2 100644
--- a/receta.txt
+++ b/receta.txt
@@ -1,4 +1,4 @@
 Tortilla
 4 huevos
-3 patatas
+5 patatas
 sal
```

Arriba, lo escrito por detrás. Abajo, lo que cambia: con `-`, lo que había; con `+`, lo que hay ahora. Lo demás está para que te orientes.

Fíjate en que **esa diferencia no estaba guardada**. Git acaba de calcularla, poniendo las dos fotos juntas. Por eso puedes comparar dos cualesquiera, aunque estén muy lejos: `git diff 8a2ec5f c845a04`.

### 6 · Probarlo en tu ordenador

La primera vez, dile a Git quién eres. Es lo que escribirá por detrás de cada foto:

```text
git config --global user.name "Tu nombre"
git config --global user.email "tu@correo.com"
```

Si se te olvida, no pasa nada grave. En algunos ordenadores, Git se niega a guardar y te dice `Please tell me who you are`: «dime quién eres». En otros, se inventa un nombre y un correo con los datos del equipo, y te avisa.

| | En la terminal | En VS Code | En github.com |
|---|---|---|---|
| Empezar una historia | `git init` | En la vista de control de código (*Source Control*), *Initialize Repository* | *New repository* (capítulo 7) |
| Preparar | `git add receta.txt` | El **+** al lado del archivo | No hace falta |
| Guardar | `git commit -m "Más patatas"` | Escribe el mensaje y pulsa *Commit* | Lápiz, cambias el archivo y *Commit changes…* |
| Ver la historia | `git log --oneline` | En la misma vista, el apartado *Graph* | *Commits*, encima de la lista de archivos |

Cuando lo pruebes, tus identificadores serán otros, aunque escribas la misma receta. Ya sabes por qué: tú no eres Ada, y no es la misma hora.

::::{div}
:class: afondo
### 7 · Un commit por dentro

`git cat-file -p` enseña lo que hay guardado, sin adornos:

```text
$ git cat-file -p c845a04
tree e9189d1fe67d501ffb6212b5d15d8f551b2a42a7
parent 8a2ec5f32d57147befa9dc726c02497f9e39cc32
author Ada <ada@example.com> 1799629200 +0100
committer Ada <ada@example.com> 1799629200 +0100

Más patatas
```

Esto es **todo** el commit. La hora está en segundos desde 1970. Los archivos no están aquí: hay un `tree`, un árbol, que es la lista de la carpeta.

```text
$ git cat-file -p e9189d1
100644 blob cc1e0f246f45e6a9adbc3cf52bf00f9658e7084a	receta.txt
```

Y el árbol tampoco tiene los archivos: dice cómo se llama cada uno y qué contenido le toca. Al contenido lo llama `blob`.

```text
$ git cat-file -p cc1e0f2
Tortilla
4 huevos
5 patatas
sal
```

Son tres piezas, cada una con su identificador. El commit señala un árbol; el árbol señala contenidos. **El nombre del archivo no está en el contenido, está en el árbol.** Por eso dos archivos iguales se guardan una vez, aunque se llamen distinto.

### 8 · La cuenta, en Python

El identificador de un contenido se calcula así: se escribe `blob`, un espacio, cuántos bytes ocupa y un byte cero. Se pega el contenido detrás. Y a todo junto se le aplica una función que se llama SHA-1.

```python
import hashlib
print(hashlib.sha1(b"blob 5\0hola\n").hexdigest())
```

Sale `5c1b14949828006ed75a3e8858957f86a2f7e2eb`, lo mismo que contesta `git hash-object` con un archivo que diga `hola`. El visualizador del apartado 3 hace esta cuenta en tu navegador.

Git 3.0 usará otra función en los proyectos nuevos, SHA-256, y sus identificadores tendrán 64 caracteres. La idea no cambia.

### 9 · ¿Y si un archivo grande cambia cien veces?

Entonces sí hay cien contenidos distintos, y Git los guarda enteros. Al principio.

Lo hemos medido con un texto de 231 kB y 101 commits, cambiando una línea en cada uno:

| | Ocupa |
|---|---|
| 101 copias del archivo | 23 MB |
| Recién guardado por Git, que comprime cada contenido | 8,7 MiB |
| Después de ordenar, con `git gc` | 160 KiB |

Al ordenar, Git sí busca parecidos y guarda algunos contenidos como «este, pero con esta línea cambiada». Es una manera de ahorrar sitio en el armario. Cuando le pides una foto, te la da entera.
::::

## Conexiones

- En un diccionario de Python eliges tú la clave de cada valor. Git guarda cada contenido con una clave que **sale del propio contenido**. Así no puede haber dos claves para lo mismo.
- En matemáticas, esto es una función: a cada contenido, un número. No es inyectiva, porque hay infinitos contenidos y un número finito de identificadores. Pero son tantos (2¹⁶⁰) que dos archivos corrientes no coincidirán por casualidad.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"c","ruta":"/capitulos/hash","texto":"Una función que convierte un texto en un número, para ir directo al sitio."},
{"libro":"python","ruta":"/capitulos/tuplas-y-conjuntos","texto":"Una tupla tampoco se cambia. Si quieres otra, haces otra."}
]}
```

## La grieta

Llevas toda la mañana con el proyecto. Has cambiado la tortilla y, de paso, has corregido una errata del gazpacho.

Son dos cosas, y tú quieres dos commits. Pero la foto es de **toda** la mesa.

¿Cómo haces que en la primera salga solo la tortilla?

## Ejercicios

1. **¿Cuántos archivos hay en la foto?** Una carpeta tiene `a.txt` y `b.txt`, y haces un commit. Después cambias solo `a.txt` y haces otro. ¿Cuántos archivos tiene el segundo commit? ¿Cuántos contenidos ha tenido que guardar Git en total?

2. **Dos nombres.** `x.txt` dice `hola`. Creas `y.txt`, que también dice `hola`. ¿Cuántos contenidos guarda Git?

3. **Mensajes.** ¿Cuál escribirías y por qué? «cosas de la web», «Cambia el teléfono de contacto», «cambio el teléfono y arreglo el menú y las fotos».

4. **Leer la historia.** Esto lo ha escrito `git log --oneline`:

   ```text
   4423274 Corrige el índice
   95b4054 Añade tres fotos
   611377b Índice
   670827f Portada
   ```

   ¿Cuál es el commit más antiguo? ¿Qué orden escribes para ver qué se cambió al corregir el índice?

5. **Ada y Bruno.** Los dos crean `x.txt` con la palabra `hola` y hacen un commit con el mensaje «Hola», a la misma hora exacta. ¿Tendrán el mismo identificador sus commits? ¿Y el contenido de `x.txt`?

6. **¿Verdadero o falso?**
   - a) Un commit guarda solo las líneas que han cambiado.
   - b) Guardar en el editor ya hace un commit.
   - c) Si cambias el mensaje de un commit, su identificador cambia.
   - d) Cuando haces el tercer commit, el primero se actualiza.

::::{div}
:class: afondo
7. **¿Por qué 5?** En el apartado 8, `hola` tiene cuatro letras, y en la cuenta pone 5. ¿Qué falta?

8. **Tocar el pasado.** Una historia tiene dos commits, `8a2ec5f` y `c845a04`. Alguien cambia el mensaje del primero y vuelve a hacer el segundo igual que estaba. ¿Conservará el segundo su identificador?
::::

## Solucionario

1. **Dos**: la foto es de toda la carpeta. En total, **tres** contenidos: el de `b.txt` y los dos que ha tenido `a.txt`.
2. **Uno.** El identificador sale del contenido, y es el mismo: `5c1b149`. Los dos nombres apuntan ahí.
3. «Cambia el teléfono de contacto». Dice qué hace y es una sola cosa. El primero no dice nada. El tercero sí lo dice, pero con dos «y»: son tres commits.
4. El más antiguo es el de abajo, `670827f`, «Portada». Para ver la corrección: `git show 4423274`.
5. Los commits, **no**: en uno pone Ada y en el otro Bruno. Salen `c3c5aaa` y `5289d27`. El contenido, **sí**: `5c1b149` en los dos ordenadores.
6. a) **Falso.** Guarda la carpeta entera. b) **Falso.** Guardar en el editor cambia tu carpeta; Git no guarda nada hasta que se lo pides. c) **Verdadero.** El mensaje entra en la cuenta. d) **Falso.** Los commits no cambian nunca.

::::{div}
:class: afondo
7. El salto de línea del final, que también es un byte. En la cuenta es el `\n`.
8. **No.** El segundo lleva escrito el identificador del anterior, que ahora es otro. Al probarlo han salido `00914ed` y `006cad2`. Es lo que has visto en el visualizador del apartado 3.
::::
