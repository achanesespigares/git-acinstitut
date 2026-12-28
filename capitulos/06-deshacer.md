---
title: "Deshacer sin miedo"
subtitle: ¿Qué se puede recuperar, y qué no?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

En un libro de cuentas no se arrancan hojas. Si el martes apuntaste 100 € de más, el jueves escribes otra línea: «−100 €, corrección del martes».

En tu libreta es distinto. Si nadie la ha leído, tachas, arrancas y vuelves a empezar.

La diferencia no es el error. Es **si alguien más tiene ya esa hoja**.

## La pregunta

Los commits no se cambian. Y, sin embargo, todo el mundo se equivoca: una errata en el mensaje, un archivo que faltaba, tres commits que no debían estar.

¿Cómo se deshace algo que no se puede cambiar? ¿Y cuándo se pierde de verdad?

## La idea

Tres reglas. Con ellas se decide casi todo.

| | |
|---|---|
| **Si estuvo en un commit, casi siempre vuelve** | Los commits no se borran al momento. Lo que se pierde es el nombre que llevaba hasta ellos |
| **Si nunca se guardó, Git no lo tiene** | Ahí es donde se pierde trabajo de verdad |
| **Si ya lo has compartido, no arranques hojas** | Añade un commit que lo corrija |

## Construcción

### 1 · ¿Qué quieres deshacer?

Busca aquí tu caso. Cada orden tiene su apartado.

| Lo que ha pasado | La orden | ¿Se puede perder algo? |
|---|---|---|
| He cambiado un archivo y no me gusta | `git restore` (capítulo 2) | **Sí**: esos cambios no estaban guardados |
| He preparado algo que no tocaba | `git restore --staged` (capítulo 2) | No |
| El último commit tiene una errata, o le falta un archivo | `git commit --amend` | No |
| Un commit que ya he compartido está mal | `git revert` | No |
| Quiero quitar mis últimos commits, que nadie más tiene | `git reset` | Depende: apartado 4 |
| Creo que he perdido un commit | `git reflog` | |
| Quiero apartar esto un momento | `git stash` | No |

### 2 · Corregir el último

Has guardado y, justo después, ves la errata: «Más huebos».

:::{tip} Predice
`--amend` quiere decir «enmendar». ¿Cambiará el commit, o habrá otro?
:::

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/06-deshacer-1.json","titulo":"Otro commit en el mismo sitio","etiqueta":"2 · git commit --amend","idea":"Mira los identificadores y qué señala `main`.",
"notas":[
"Una errata en el mensaje del último commit.",
"Hay **otro commit**, con el mensaje bien escrito y detrás del mismo de antes. `main` señala el nuevo. El de la errata se ha quedado sin nombre.",
"La historia sale limpia. Nadie diría que hubo un «huebos»."]}
```

También sirve cuando se te ha olvidado un archivo. Lo preparas con `git add` y escribes `git commit --amend --no-edit`: entra en el último commit, con el mismo mensaje.

Como en realidad es otro commit, vale la regla de siempre: **solo si no lo has compartido**.

### 3 · Un commit que deshace otro

Cuarenta huevos. Y ya lo has enviado a GitHub, donde lo han visto todos.

:::{tip} Predice
Después de `git revert`, ¿cuántos commits habrá: uno menos, los mismos o uno más?
:::

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/06-deshacer-2.json","titulo":"La línea de corrección","etiqueta":"3 · git revert","idea":"Como en el libro de cuentas: el error se queda, y debajo va lo que lo corrige.",
"notas":[
"El último commit pone cuarenta huevos. Ya lo tiene más gente.",
"**Un commit más**, que hace justo lo contrario. La receta vuelve a tener cuatro huevos.",
"En la historia están los dos: el error y la corrección. Quien ya tuviera el primero solo tiene que recibir el segundo."]}
```

No hace falta que sea el último. Puedes deshacer un commit de hace un mes, y lo que vino después se queda. Si otro cambio tocó las mismas líneas, Git te preguntará, como en el capítulo 5.

### 4 · Mover el nombre hacia atrás

Con `git reset`, el nombre que llevas en la mano vuelve a un commit anterior. Lo que decides es **qué hace con las otras dos zonas**.

:::{tip} Predice
Las tres quitan el commit «Más patatas». ¿En cuál de ellas siguen las cinco patatas en tu carpeta?
:::

```{anywidget} ../widgets/zonas.mjs
{"variantes":[
{"nombre":"--soft","archivo":"datos/historias/06-reset-soft.json","notas":[
"Las tres zonas tienen cinco patatas, que es lo que guardó el último commit.",
"Solo se mueve la historia. Las cinco patatas siguen en tu carpeta **y preparadas**.",
"`M` en la primera columna: listo para guardar otra vez, de otra manera."]},
{"nombre":"--mixed","archivo":"datos/historias/06-reset-mixed.json","notas":[
"Las tres zonas tienen cinco patatas, que es lo que guardó el último commit.",
"Se mueven la historia y el escaparate. Las cinco patatas siguen **en tu carpeta**, sin preparar. Es lo que hace si no dices nada.",
"`M` en la segunda columna: cambiado, sin preparar."]},
{"nombre":"--hard","archivo":"datos/historias/06-reset-hard.json","notas":[
"Las tres zonas tienen cinco patatas, que es lo que guardó el último commit.",
"Las tres zonas vuelven atrás. En tu carpeta hay tres patatas.",
"Nada que contar: todo está como en la primera receta."]}],
"titulo":"Tres fuerzas","etiqueta":"4 · git reset","idea":"`main~1` es el commit anterior a `main`. Compara las tres pestañas."}
```

| | La historia | Lo preparado | Tu carpeta |
|---|---|---|---|
| `--soft` | Atrás | Se queda | Se queda |
| `--mixed` | Atrás | Atrás | Se queda |
| `--hard` | Atrás | Atrás | **Atrás** |

La primera es ideal para juntar tres commits pequeños en uno: vuelves tres atrás con `--soft` y guardas de una vez.

:::{warning} Antes de un `--hard`, `git status`
Se lleva por delante, sin preguntar, cualquier cambio sin guardar de los archivos que Git ya conoce. El commit que quitas se puede recuperar. Lo que estabas escribiendo, no.
:::

### 5 · Encontrar lo perdido

Has quitado dos commits con `--hard`. Uno te hacía falta.

:::{tip} Predice
`git log` ya no los enseña. ¿Siguen en alguna parte?
:::

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/06-deshacer-3.json","titulo":"El diario de por dónde has pasado","etiqueta":"5 · git reflog","idea":"Los puntos a trazos son commits a los que no llega ningún nombre.",
"notas":[
"Tres commits, y `main` en el último.",
"`main` ha vuelto al primero. Los otros dos se han quedado sin nombre, pero **siguen ahí**.",
"`git log` sale de `main` y va hacia atrás. Lo que está por delante no lo ve.",
"`git reflog` apunta **cada sitio por el que has pasado**, con lo que hiciste. En la segunda línea está el que buscas: `642c6bc`, «Con cebolla».",
"Vuelves a ese identificador, y está todo."]}
```

El *reflog* es la mejor red de seguridad de Git, y casi nadie la conoce. Cualquier desastre con `reset`, `--amend`, `rebase` o una rama borrada se arregla igual: buscas la línea de antes del desastre y vuelves a ese commit.

Si no quieres mover `main`, ponle un nombre y míralo con calma: `git branch rescate 642c6bc`.

Tiene dos límites. Es **solo de tu ordenador**: no viaja a GitHub, y quien clona el proyecto no lo recibe. Y no es eterno: por defecto, Git conserva un mes lo que se ha quedado sin nombre.

### 6 · Apartar esto un momento

Estás a medias con el perejil. Te piden que corrijas ya los huevos.

No quieres un commit a medias. Tampoco quieres perderlo.

:::{tip} Predice
Después de `git stash`, ¿qué hay en tu carpeta?
:::

```{anywidget} ../widgets/zonas.mjs
{"archivo":"datos/historias/06-aparta.json","titulo":"Guardado en un cajón","etiqueta":"6 · git stash","idea":"Mira aparecer y desaparecer el perejil en tu carpeta.",
"notas":[
"El perejil, a medias, solo en tu carpeta.",
"Carpeta limpia, como en el último commit. El perejil está en un cajón.",
"Corriges los huevos.",
"Y lo guardas, sin que se cuele nada del perejil.",
"`pop` saca lo del cajón y lo pone **encima de lo que hay ahora**: seis huevos y el perejil, otra vez a medias."]}
```

Es para un rato. Si lo vas a dejar para la semana que viene, haz una rama y un commit: tienen nombre y mensaje, y un cajón no. `git stash list` te dice qué tienes ahí olvidado.

Los archivos nuevos no van al cajón si no lo pides, con `git stash -u`.

### 7 · Lo que no vuelve

Ninguna orden de este capítulo recupera lo que **nunca** pasó por Git. Son pocas las maneras de perderlo, y conviene conocerlas:

- `git restore archivo`, que pisa tu carpeta.
- `git reset --hard`, si tenías cambios sin guardar.
- `git clean -f`, que borra los archivos nuevos que Git no conoce.
- Borrar el archivo a mano antes de haberlo guardado.

La defensa es la misma para todas: **haz commits pequeños y a menudo**. En tu rama, aunque no estén perfectos. Ya los juntarás. Un commit feo se arregla; uno que no existe, no.

### 8 · Probarlo en tu ordenador

| | En la terminal | En VS Code | En github.com |
|---|---|---|---|
| Corregir el último | `git commit --amend` | En la flecha del botón *Commit*, *Commit (Amend)* | |
| Quitar el último y conservar lo escrito | `git reset --soft HEAD~1` | *Commit*, *Undo Last Commit* | |
| Deshacer uno ya compartido | `git revert 642c6bc` | | *Revert*, en el *pull request* ya unido |
| Apartar y recuperar | `git stash` y `git stash pop` | *Git: Stash* y *Git: Pop Latest Stash* | |
| Buscar lo perdido | `git reflog` | | |

`HEAD~1` es «el commit anterior a donde estoy», sea cual sea la rama. Es más cómodo que escribir su nombre.

::::{div}
:class: afondo
### 9 · El último rescate

Hay algo entre «lo guardé» y «nunca lo guardé»: lo que pasó por `git add` y no llegó a ningún commit.

En el capítulo 1 viste que el contenido se guarda al prepararlo. Así que está. Pero no lo señala nadie, ni siquiera el *reflog*.

```text
$ git add f
$ git reset --hard
$ git fsck --lost-found
dangling blob 813c5b7f4601e74d51a2e5983f0fe484cfc1f296
$ git show 813c5b7
A
B
C
idea buena
```

`dangling` es «colgando»: un contenido al que no llega nada. Sale sin nombre de archivo, porque el nombre está en el árbol y no había árbol. Si hay muchos, tendrás que mirarlos uno a uno.

### 10 · ¿Hasta cuándo?

Git hace limpieza de vez en cuando, con `git gc`. Estos son los plazos si no los cambias:

| | Plazo |
|---|---|
| Líneas del *reflog* de commits a los que aún llega un nombre | 90 días |
| Líneas del *reflog* de commits que ya no tienen nombre | 30 días |
| Contenidos y commits que no señala nadie, ni el *reflog* | 2 semanas |

Un commit sin nombre dura **al menos** un mes. Si te hace falta más tiempo, ponle un nombre: es gratis.

El cajón de `git stash` también es un commit, pero lo que sacas de él no queda en el *reflog*: puede desaparecer cuando pasan dos semanas desde que lo apartaste. Al sacarlo, Git escribe su identificador, `Dropped refs/stash@{0} (9ccc930…)`. Si te arrepientes, `git stash apply 9ccc930` te lo devuelve.
::::

## Conexiones

- En Python, un objeto al que no llega ningún nombre se tira en cuanto se puede. Git hace lo mismo con los commits, pero espera unas semanas por si te lo piensas.
- En matemáticas, `git revert` es sumar el **opuesto**: no quitas el +36, añades un −36. Por eso se puede deshacer lo deshecho: el opuesto del opuesto es lo de antes.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"c","ruta":"/capitulos/malloc","texto":"Memoria a la que ya no apunta nadie: allí no hay reflog."},
{"libro":"python","ruta":"/capitulos/probar-y-depurar","texto":"Encontrar el porqué antes de deshacer nada."}
]}
```

## La grieta

Ya sabes guardar, probar, unir y deshacer. Y toda esa historia está en una carpeta oculta de **un** ordenador.

Si se rompe el disco, no hay *reflog* que valga. Y si alguien quiere ayudarte con la receta, ¿qué haces, le mandas la carpeta por correo?

De eso va la parte II.

## Ejercicios

1. **¿Qué orden?**
   - a) El mensaje del último commit tiene una errata, y no lo has enviado.
   - b) Un commit de la semana pasada, que ya tiene todo el equipo, ha roto la portada.
   - c) Has hecho `git add .` y se ha colado `borrador.txt`.
   - d) Tus tres últimos commits son «prueba», «otra» y «ahora sí», y quieres que sean uno.
   - e) Has borrado con `-D` una rama que hacía falta.

2. **Tres fuerzas.** El último commit añadió la línea `C` a un archivo que tenía `A` y `B`. ¿Qué líneas hay en tu carpeta y qué líneas hay preparadas después de `git reset --soft HEAD~1`, de `--mixed` y de `--hard`?

3. **¿Uno más o uno menos?** Tienes cinco commits. ¿Cuántos enseña `git log` después de…
   - a) `git revert --no-edit HEAD`?
   - b) `git reset HEAD~1`?
   - c) `git commit --amend --no-edit`?

4. **El rescate.** Esto dice `git reflog`. Quieres recuperar «Con cebolla» sin perder «Con pimiento»:

   ```text
   7193a34 HEAD@{0}: commit: Con pimiento
   84aadd8 HEAD@{1}: reset: moving to main~2
   f003aac HEAD@{2}: commit: Con cebolla
   d594036 HEAD@{3}: commit: Más patatas
   84aadd8 HEAD@{4}: commit (initial): Primera receta
   ```

   ¿Qué pasó? ¿Qué orden escribes?

5. **¿Vuelve o no vuelve?** Alguien hace `git reset --hard HEAD~1`. Tenía, además, media página escrita sin guardar en Git. ¿Qué puede recuperar y qué no?

6. **¿Verdadero o falso?**
   - a) `git revert` borra un commit de la historia.
   - b) `git commit --amend` crea un commit nuevo.
   - c) El *reflog* de tu compañera está en GitHub.
   - d) Un commit sin nombre se puede recuperar durante unas semanas.

::::{div}
:class: afondo
7. **Preparado y perdido.** ¿Por qué se puede rescatar algo que pasó por `git add`, y no algo que solo guardaste en el editor?

8. **Deshacer lo deshecho.** Haces `git revert` de un commit y, después, `git revert` de ese *revert*. ¿Cuántos commits se han añadido? ¿Cómo queda el archivo?
::::

## Solucionario

1. a) `git commit --amend`. b) `git revert` con su identificador: ya está compartido. c) `git restore --staged borrador.txt`. d) `git reset --soft HEAD~3` y un `git commit` con un buen mensaje. e) `git reflog` para encontrar su último commit y `git branch nombre identificador`.
2. Con `--soft`: `A B C` en la carpeta y `A B C` preparado. Con `--mixed`: `A B C` en la carpeta y `A B` preparado. Con `--hard`: `A B` en los dos sitios.
3. a) **Seis**: añade uno. b) **Cuatro.** c) **Cinco**: cambia el último por otro.
4. Había tres commits, volvió al primero con un `reset` y desde ahí hizo «Con pimiento». Con `git branch rescate f003aac` le pone un nombre a «Con cebolla», y `main` no se mueve. Después puede unir las dos ramas.
5. El commit, **sí**: está en el *reflog*. La media página, **no**: Git nunca la tuvo. Quizá la guarde su editor. VS Code, por ejemplo, tiene su propio historial de cada archivo, en *Timeline*.
6. a) **Falso.** Añade uno que hace lo contrario. b) **Verdadero.** c) **Falso.** Está solo en su ordenador. d) **Verdadero.** Un mes, si no lo has cambiado.

::::{div}
:class: afondo
7. Porque `git add` guarda el contenido en `.git` en ese momento, aunque no haya commit. El editor solo escribe en tu carpeta.
8. **Dos.** El archivo queda como antes de empezar a deshacer. Git incluso cambia el mensaje: el segundo no dice `Revert "Revert "C""`, dice `Reapply "C"`, «volver a aplicar C».
::::
