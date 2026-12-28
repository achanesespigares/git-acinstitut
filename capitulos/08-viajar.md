---
title: "Enviar y traer"
subtitle: ¿Qué viaja, y cuándo?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

Dos hermanas tienen el mismo álbum de fotos. Cada una guarda el suyo en casa, y hay un tercero en casa de su madre.

Cuando una hace una foto, la pega en su álbum. El de la madre no cambia solo: tiene que llevarle una copia.

Y la otra hermana no la tendrá hasta que pase por allí a recogerla.

## La pregunta

Ada acaba de enviar «Más huevos» a GitHub. Bruno, en su ordenador, escribe `git status`, y Git le contesta que está al día.

¿Miente?

## La idea

| Los álbumes | En Git |
|---|---|
| El de cada hermana | Tu copia, con **toda la historia** |
| El de la madre | El repositorio de GitHub. Git lo llama `origin` |
| Llevar tus fotos | `git push`, enviar |
| Recoger las nuevas | `git fetch`, ir a buscar |
| Lo que recuerdas de la última visita | `origin/main` |

La última fila es la que más cuesta. `origin/main` **no es GitHub**: es lo que tú sabes de GitHub desde la última vez que hablaste con él.

Y Git solo habla con GitHub cuando se lo pides. Todo lo de la parte I funciona sin internet.

## Construcción

### 1 · La primera vez

Ada tiene dos commits. Ha pedido un repositorio vacío en GitHub, como en el capítulo 7. Bruno todavía no tiene nada.

:::{tip} Predice
Al clonar, ¿qué le llegará a Bruno: los archivos, o toda la historia?
:::

```{anywidget} ../widgets/viaje.mjs
{"archivo":"datos/viajes/08-viaja-1.json","titulo":"Tres copias","etiqueta":"1 · push y clone","idea":"Tres columnas, tres sitios. Cada fila es un commit, y el círculo dice quién lo tiene.",
"notas":[
"Solo Ada tiene los dos commits. GitHub está vacío.",
"Nada ha viajado. Ada solo ha apuntado una dirección, y la ha llamado `origin`.",
"**Ahora sí.** GitHub tiene los dos commits y un `main`. Y en el ordenador de Ada ha aparecido `origin/main`: lo que sabe de GitHub.",
"Bruno tiene **los dos commits**, los mismos nombres y la carpeta. Ya podría trabajar sin conexión."]}
```

`-u` se escribe solo la primera vez. Apunta que tu `main` va con el de GitHub, y a partir de ahí basta con `git push`.

La primera vez también se te pedirá entrar en tu cuenta. En la terminal **no sirve la contraseña de GitHub**: se abre el navegador, o se usa una clave aparte. VS Code lo hace por ti, y `gh auth login` también. Las claves son del capítulo 14.

Para que Bruno pueda enviar, Ada tiene que haberle invitado.

### 2 · Mirar no es traer

Ada mejora la receta y la envía. Volvemos a la pregunta del principio.

:::{tip} Predice
Bruno escribe `git fetch`. ¿Cambiará la receta que tiene en su carpeta?
:::

```{anywidget} ../widgets/viaje.mjs
{"archivo":"datos/viajes/08-viaja-2.json","titulo":"Lo que sabe Bruno","etiqueta":"2 · fetch y merge","idea":"Sigue con la mirada la etiqueta a trazos `origin/main` de Bruno.",
"notas":[
"Los tres tienen lo mismo.",
"Ada cambia los huevos en su carpeta.",
"Un commit nuevo, solo en su ordenador. `main` se ha separado de `origin/main`: tiene algo que GitHub no tiene.",
"Enviado. GitHub ya lo tiene. **Bruno, no.**",
"Bruno pregunta, y Git dice que está al día. **No miente**: compara con `origin/main`, con lo que sabe. No ha llamado a GitHub.",
"Ahora sí ha llamado. El commit ha llegado, y `origin/main` ha avanzado. Pero su `main` y **su carpeta están igual**.",
"La misma pregunta, otra respuesta: le falta un commit.",
"Y lo une a lo suyo, como en el capítulo 4. Ya tiene los seis huevos."]}
```

Son dos cosas distintas: **enterarse** y **unirlo**. `git pull` hace las dos seguidas. Es lo que usarás casi siempre.

`fetch` sirve cuando quieres mirar antes de tocar nada:

```text
$ git fetch
$ git log --oneline main..origin/main
b54d57c Más huevos
```

«Lo que hay en `origin/main` y no en `main`». Con `git diff main origin/main` ves también las líneas.

### 3 · Cuando GitHub dice que no

Ada envía «Más huevos». Bruno, que no lo sabe, hace «Con cebolla» y lo envía.

:::{tip} Predice
¿Qué hará GitHub con el commit de Bruno: aceptarlo, unirlo o rechazarlo?
:::

```{anywidget} ../widgets/viaje.mjs
{"archivo":"datos/viajes/08-viaja-3.json","titulo":"Primero trae, después envía","etiqueta":"3 · Un envío rechazado","idea":"Bruno tiene un commit que GitHub no tiene, y al revés.",
"notas":[
"Dos commits que salen del mismo sitio. Bruno todavía no sabe nada del de Ada.",
"**Rechazado.** Para poner `main` en «Con cebolla», GitHub tendría que soltar «Más huevos». No lo hace, y no se ha perdido nada.",
"Ha traído el commit de Ada, pero se para al unir: hay dos caminos, y quiere saber cómo los juntas.",
"`--no-rebase` quiere decir «con un commit de unión», como en el capítulo 4. Seis huevos **y** cebolla.",
"Ahora lo de Bruno contiene lo de Ada. GitHub solo tiene que avanzar, y acepta.",
"Y Ada lo recibe. Los tres vuelven a tener lo mismo."]}
```

El mensaje asusta, pero no se ha roto nada: ese «no» es lo que impide que pises el trabajo de otro. Se arregla siempre igual: **traer, unir, enviar**.

Para que `git pull` no se pare a preguntar, díselo una vez y para siempre:

```text
git config --global pull.rebase false
```

Si los dos habéis cambiado la misma línea, habrá un conflicto. Es el del capítulo 5, ni más ni menos.

### 4 · Lo que no viaja

:::{tip} Predice
Tienes una rama `fotos`, algo apartado con `git stash` y un cambio sin guardar. Escribes `git push`, estando en `main`. ¿Qué llega a GitHub?
:::

Nada de eso. Un envío lleva **los commits de la rama que envías, y su nombre**.

| No viaja | Qué hacer |
|---|---|
| Lo que no está en un commit | Haz el commit |
| Tus otras ramas | `git push -u origin fotos`, cada una con el suyo |
| El cajón de `git stash` | Es solo tuyo |
| El *reflog* y tu configuración | Son solo tuyos |

Tampoco viaja un archivo demasiado grande. GitHub avisa a partir de 50 MiB y rechaza los de más de 100.

«Está en Git» y «está en GitHub» no son lo mismo. Si se te rompe el ordenador, tendrás lo que enviaste, no lo que guardaste.

### 5 · La costumbre

Casi todos los líos de esta parte salen de llevar días sin hablar con GitHub. Tres gestos los evitan:

1. **Al empezar**, `git pull`.
2. Mientras trabajas, commits pequeños.
3. **Al acabar**, `git push`.

También si trabajas en solitario, con dos ordenadores. El otro ordenador eres tú, haciendo de Bruno.

### 6 · Probarlo en tu ordenador

| | En la terminal | En VS Code | En github.com |
|---|---|---|---|
| Copiar un repositorio | `git clone` y la dirección | *Git: Clone* | La dirección está en el botón *Code* |
| Enviar una rama por primera vez | `git push -u origin main` | *Publish Branch* | |
| Enviar | `git push` | *Sync Changes*, que primero trae y después envía | |
| Enterarte sin tocar nada | `git fetch` | *Fetch*, en los tres puntos de *Source Control* | |
| Traer y unir | `git pull` | *Git: Pull* | |

VS Code te pone dos números abajo, al lado del nombre de la rama: los commits que tienes por traer y los que tienes por enviar.

::::{div}
:class: afondo
### 7 · Traer sin commit de unión

En el apartado 3 quedó un commit que solo dice «Merge branch 'main'». Si cada `pull` deja uno, la historia se llena de ruido.

La otra manera es volver a hacer tus commits encima de los que han llegado, con `rebase`:

```{anywidget} ../widgets/viaje.mjs
{"archivo":"datos/viajes/08-viaja-4.json","titulo":"Lo tuyo, encima","etiqueta":"7 · A fondo","idea":"Hay dos «Con cebolla». Fíjate en el identificador y en quién lo tiene.",
"notas":[
"La misma situación de antes.",
"El commit de Bruno se ha **hecho otra vez** detrás de «Más huevos». Es otro, con otro identificador. El primero ya no lo nombra nadie.",
"Una sola línea, y GitHub acepta a la primera."]}
```

Aquí no se salta la norma del capítulo 4: el commit que rehace Bruno **no lo tenía nadie más**. Por eso puede. Para que sea lo normal, `git config --global pull.rebase true`.

### 8 · Forzar

`git push --force` le dice a GitHub: «pon `main` donde yo digo, caiga lo que caiga». Ada lo prueba sin saber que Bruno ha enviado algo.

```{anywidget} ../widgets/viaje.mjs
{"archivo":"datos/viajes/08-viaja-5.json","titulo":"Lo que se cae","etiqueta":"8 · A fondo","idea":"Mira la fila de «Con cebolla», que es de Bruno.",
"notas":[
"GitHub tiene «Con cebolla». Ada no lo sabe: su `origin/main` es viejo.",
"`--force-with-lease` fuerza **solo si GitHub está como tú crees**. No lo está, y se niega. `stale info` es «lo que sabes está caducado».",
"`--force` a secas no pregunta. «Con cebolla» **ha desaparecido de GitHub**.",
"Bruno se entera. Su commit sigue en su ordenador, por suerte.",
"Y ahora tiene que arreglarlo él."]}
```

Forzar tiene sentido en **tu** rama, después de un `--amend` o un `rebase`. Usa siempre `--force-with-lease`. En `main`, nunca: en el capítulo 9 verás cómo prohibirlo.

### 9 · ¿Y qué hay en GitHub?

Lo mismo que en tu carpeta oculta `.git`, y nada más. No hay nadie trabajando allí, así que no hace falta una carpeta con los archivos sueltos. La web los saca del último commit para enseñártelos.

Un repositorio así se llama *bare*, «desnudo», y lo puedes hacer tú con `git init --bare`. En los visualizadores de esta parte, GitHub es uno de esos, en nuestro ordenador. Las órdenes y las respuestas son las de verdad. Solo faltan unas líneas que añade el servidor de GitHub y que empiezan por `remote:`.

Y `origin/main` es, otra vez, un nombre que señala un commit. En el ordenador de Ada está escrito en `.git/refs/remotes/origin/main`.
::::

## Conexiones

- En matemáticas, un envío es una **resta de conjuntos**: los commits que tienes tú menos los que ya tiene GitHub. Por eso es tan rápido, aunque la historia sea enorme.
- En un documento compartido en la nube hay una sola copia, y todos escriben encima. En Git hay tantas como personas, y ninguna manda. GitHub es, simplemente, el sitio donde habéis quedado.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"python","ruta":"/capitulos/tuplas-y-conjuntos","texto":"Restar conjuntos: lo que tienes tú y no tiene el otro."},
{"libro":"go","texto":"Mandar algo por un canal, y esperar a que alguien lo recoja.","ruta":"/capitulos/canales"}
]}
```

## La grieta

Ada y Bruno envían los dos a `main`. Funciona mientras son dos y se fían.

Pero Bruno quiere poner pimiento, y no está seguro de que a Ada le guste. Si lo envía, ya estará puesto.

¿Cómo se propone algo sin imponerlo?

## Ejercicios

1. **¿Quién lo tiene?** Ada hace un commit y un `push`. Bruno hace `git fetch`, y nada más. ¿Está el commit en el ordenador de Bruno? ¿Ha cambiado su carpeta?

2. **Al día.** `git status` te dice que estás al día con `origin/main`. Tu compañera jura que ha enviado algo hace una hora. ¿Quién tiene razón? ¿Qué orden lo aclara?

3. **Ordena.** Te han rechazado un envío. Pon en orden: enviar otra vez, comprobar que todo funciona, traer y unir.

4. **¿Llega a GitHub?** Estás en `main` y escribes `git push`.
   - a) Un commit que hiciste ayer en `main`.
   - b) Un commit que hiciste en la rama `fotos`.
   - c) Un archivo que has cambiado y no has guardado en un commit.
   - d) Un archivo apuntado en `.gitignore`.

5. **Leer la respuesta.** ¿Qué te está diciendo Git? ¿Qué dos órdenes escribes?

   ```text
   Your branch and 'origin/main' have diverged,
   and have 2 and 1 different commits each, respectively.
   ```

6. **¿Verdadero o falso?**
   - a) `git clone` trae solo la última versión de los archivos.
   - b) `origin/main` cambia solo, cuando alguien envía algo.
   - c) `git pull` es `git fetch` y `git merge`.
   - d) Si GitHub rechaza tu envío, pierdes tus commits.

::::{div}
:class: afondo
7. **Conjuntos.** Tú tienes los commits {A, B, C, E, F}. GitHub tiene {A, B, C, D}. ¿Cuáles tendría que mandar un `push`? ¿Por qué lo rechaza?

8. **¿Se puede forzar?** Has hecho `git commit --amend` en un commit que ya habías enviado. ¿En cuál de estos casos fuerzas, y con qué opción?
   - a) Es tu rama `fotos`, y nadie más la usa.
   - b) Es `main`, y sois cuatro.
::::

## Solucionario

1. **Sí** está: `fetch` lo ha traído, y lo señala `origin/main`. Su carpeta **no** ha cambiado, porque su `main` sigue donde estaba.
2. Pueden tenerla las dos. `git status` compara con lo último que sabe, sin llamar a GitHub. `git fetch` lo aclara.
3. Traer y unir (`git pull`), comprobar y enviar. Lo de en medio es lo que se olvida.
4. a) **Sí.** b) **No**: hay que enviar esa rama. c) **No.** d) **No.**
5. Tienes dos commits que GitHub no tiene, y GitHub tiene uno que tú no tienes. `git pull` y después `git push`.
6. a) **Falso.** Trae toda la historia. b) **Falso.** Cambia cuando hablas con GitHub: `fetch`, `pull` o `push`. c) **Verdadero**, si no has pedido `rebase`. d) **Falso.** Siguen en tu ordenador, donde estaban.

::::{div}
:class: afondo
7. E y F, la resta. Lo rechaza porque D está en GitHub y no en lo tuyo: si `main` pasara a F, a D no le llegaría ningún nombre.
8. a) Sí, con `--force-with-lease`. b) **No.** Los otros tres ya tienen el commit antiguo. Deja el commit como está y corrígelo con otro.
::::
