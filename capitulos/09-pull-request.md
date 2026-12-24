---
title: "Pull request: proponer y revisar"
subtitle: ¿Cómo cambias algo sin imponerlo?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

El recetario de la asociación está en la cocina, y nadie escribe en él directamente.

Si quieres cambiar una receta, dejas dentro una hoja suelta: «propongo quitar esto y poner esto otro». Alguien la lee y apunta al margen, a lápiz: «¿y con la mitad de sal?». Tú la corriges.

Cuando está bien, se pasa a limpio.

## La pregunta

Bruno quiere poner pimiento, y Ada no lo tiene claro.

¿Cómo puede enseñarle **exactamente** qué cambiaría, hablarlo y decidirlo antes de tocar `main`?

## La idea

Un *pull request* es **una petición de unir una rama, con una conversación al lado**.

| El recetario | En GitHub |
|---|---|
| La hoja suelta | Una rama, con sus commits |
| «Propongo cambiar esto» | El *pull request* |
| Las notas a lápiz | La revisión |
| Pasarlo a limpio | Unir la rama en `main` |

Git no sabe qué es un *pull request*. Es cosa de GitHub. Por debajo hay lo que ya conoces: una rama, un envío y una unión.

## Construcción

### 1 · De la rama a la propuesta

:::{tip} Predice
Bruno abre el *pull request* y Ada le pide un cambio. Para mandárselo, ¿tiene que abrir otro?
:::

```{anywidget} ../widgets/viaje.mjs
{"archivo":"datos/viajes/09-pr-1.json","titulo":"Una propuesta que crece","etiqueta":"1 · Abrir y corregir","idea":"Fíjate en `main`, en los tres sitios: no se mueve en ningún momento.",
"notas":[
"Los tres tienen lo mismo.",
"Lo primero, una rama. `verde` nace donde está `main`.",
"El cambio, en su carpeta.",
"Un commit en `verde`.",
"Envía **la rama**, no `main`. GitHub tiene ahora dos nombres.",
"Esto se hace en la web. No ha cambiado ningún commit: solo hay una petición, con el número 1.",
"Ada lo ha leído y pide medio pimiento. La conversación queda escrita al lado del cambio.",
"Bruno corrige en la misma rama.",
"Otro commit. De momento, solo lo tiene él.",
"**El *pull request* se actualiza solo.** Lo que propone es la rama, y la rama ha avanzado."]}
```

En github.com, después de enviar una rama nueva, aparece un aviso amarillo con el botón *Compare & pull request*. Se elige adónde va (`base: main`) y de dónde sale (`compare: verde`), se escribe un título y una explicación, y *Create Pull Request*.

Si aún no está listo y solo quieres enseñarlo, ábrelo como borrador, *Draft*. Un borrador no se puede unir por accidente.

### 2 · Una explicación que se agradece

Quien revisa no estaba en tu cabeza. Con tres líneas le ahorras media hora:

```text
Qué cambia:  medio pimiento verde, con la cebolla.
Por qué:     la probamos el domingo y gustó más.
Qué mirar:   no sé si hay que subir el tiempo de freír.
```

Y una cosa cada vez. Un cambio de veinte líneas se lee. Uno de dos mil se aprueba sin leer.

### 3 · Revisar

Ahora te toca a ti. Otro *pull request*, otra receta. Trae tres problemas.

:::{tip} Predice
Lee primero lo que dice el autor. Después, toca las líneas en las que dejarías un comentario, y comprueba.
:::

```{anywidget} ../widgets/revisa.mjs
{"archivo":"datos/historias/09-revisa.json","titulo":"Encuentra los tres","etiqueta":"3 · Files changed","idea":"En rojo, lo que se quita. En verde, lo que se pone. Sin color, lo que se queda igual.",
"pr":"Para seis, con pimiento","dice":"Sube la receta a 6 personas, con 6 huevos, y añade un pimiento.",
"mirar":{"-sal":"La explicación no habla de quitar la sal. ¿Es un descuido?","+Freír 200 minutos":"Doscientos minutos son más de tres horas. Sobra un cero, y tampoco lo ha contado."," 5 patatas":"La más difícil, porque **no ha cambiado**. Si hay más gente y más huevos, ¿por qué las mismas patatas? Un cambio también falla por lo que le falta."},
"bien":{"-Para 4 personas":"Es lo que dice la explicación.","+Para 6 personas":"Es lo que dice la explicación.","-4 huevos":"Es lo que dice la explicación.","+6 huevos":"Es lo que dice la explicación.","+1 pimiento":"Es lo que dice la explicación.","-Freír 20 minutos":"Lo raro es la línea que la sustituye."}}
```

Las tres preguntas que has contestado sirven siempre:

1. **¿Hace lo que dice?**
2. **¿Hace algo que no dice?**
3. **¿Le falta algo?**

En la web, la pestaña es *Files changed*. Pasas por encima de una línea y sale un **+** azul para comentarla. *Start a review* va juntando tus comentarios, y al final los envías todos a la vez con una de estas tres respuestas:

| | Quiere decir |
|---|---|
| *Comment* | Ahí van mis notas, sin decidir |
| *Approve* | Por mí, adelante |
| *Request changes* | Esto hay que arreglarlo antes |

Habla del cambio y no de la persona. «Aquí falta la sal» funciona mejor que «te has olvidado la sal».

### 4 · Unir, borrar y ponerse al día

Aprobado. Alguien pulsa el botón.

:::{tip} Predice
Ada une el *pull request* en la web. ¿Quién tiene el pimiento en su `main`: Ada, Bruno, los dos o ninguno?
:::

```{anywidget} ../widgets/viaje.mjs
{"archivo":"datos/viajes/09-pr-2.json","titulo":"Lo que queda por hacer","etiqueta":"4 · Merge pull request","idea":"Unir en la web solo cambia la columna de en medio.",
"notas":[
"El *pull request* está aprobado. El pimiento solo está en `verde`.",
"Un commit de unión, **hecho en GitHub**. Ada lo ha pulsado, y en su ordenador no ha cambiado nada.",
"La rama ya ha hecho su trabajo, y GitHub ofrece borrarla. Los commits se quedan: se llega a ellos desde `main`.",
"Ada trae el cambio. Ahora sí tiene el pimiento.",
"Bruno vuelve a `main`, y el pimiento desaparece de su carpeta. Es normal: su `main` es el de antes.",
"Y al traerlo, vuelve. `--prune` olvida además los nombres que ya no están en GitHub, como `origin/verde`.",
"Borra su rama. Todo limpio para la siguiente."]}
```

Los tres últimos pasos se olvidan mucho. Si después de unir sigues trabajando en la rama vieja, el próximo *pull request* saldrá enredado.

### 5 · Tres maneras de unir

La flecha del botón esconde otras dos opciones. La receta que sale es la misma. Lo que cambia es la historia que queda.

:::{tip} Predice
El *pull request* tiene dos commits. ¿Cuántos se añadirán a `main` con cada una?
:::

```{anywidget} ../widgets/grafo.mjs
{"variantes":[
{"nombre":"Create a merge commit","archivo":"datos/historias/09-une-1.json","notas":[
"`verde` tiene dos commits. Mientras tanto, en `main` han subido los huevos.",
"**Tres más**: los dos de `verde` y el que los une. Se ve de dónde vino todo.",
"La rama se borra sin protestar: a sus commits se llega desde `main`."]},
{"nombre":"Squash and merge","archivo":"datos/historias/09-une-2.json","notas":[
"`verde` tiene dos commits. Mientras tanto, en `main` han subido los huevos.",
"*Squash* es «aplastar». Junta todos los cambios y los deja preparados, sin commit todavía.",
"**Uno solo**, con el título del *pull request* y su número. Quien lea la historia no verá las idas y venidas.",
"Git no quiere borrar la rama: para él, esos dos commits **no están en `main`**. Tiene razón. Lo que hay es otro, con los mismos cambios. Aquí sí toca `-D`."]},
{"nombre":"Rebase and merge","archivo":"datos/historias/09-une-3.json","notas":[
"`verde` tiene dos commits. Mientras tanto, en `main` han subido los huevos.",
"**Dos**, copiados uno a uno detrás de «Más huevos». Mismo mensaje, otro identificador. Una sola línea.",
"Tampoco aquí se deja borrar: los originales no están en `main`."]}],
"titulo":"La misma receta, tres historias","etiqueta":"5 · El botón de unir","idea":"Las órdenes hacen aquí lo que hace GitHub al pulsar cada opción. Compara las tres pestañas."}
```

| | Va bien cuando… |
|---|---|
| *Create a merge commit* | Los commits de la rama cuentan algo que quieres conservar |
| *Squash and merge* | La rama es una sola idea, con commits del tipo «ahora sí» |
| *Rebase and merge* | Los commits están cuidados y quieres una línea recta |

En un proyecto, lo cómodo es elegir una y usar siempre la misma.

### 6 · Cuando el proyecto no es tuyo

No puedes enviar una rama a un repositorio en el que no te han invitado. Pero puedes proponer.

*Fork* hace **tu copia en GitHub**, con tu nombre delante. A esa sí puedes enviar. El camino es:

1. *Fork*, arriba a la derecha.
2. Clonas **tu** copia, haces una rama y la envías.
3. Abres el *pull request* desde tu copia hacia el original.
4. Quien lo lleva lo lee y decide.

Para una errata no hace falta ni clonar. Entras en el archivo, pulsas el lápiz y luego *Fork this repository*. GitHub prepara la copia y la rama por ti.

Tu copia no se entera sola de lo que cambia en el original. El botón *Sync fork* la pone al día.

### 7 · Probarlo en tu ordenador

| | En la terminal | En VS Code | En github.com |
|---|---|---|---|
| Abrir | `gh pr create` | *Create Pull Request*, con la extensión *GitHub Pull Requests* | *Compare & pull request* |
| Ver el cambio | `git diff main...verde` | La misma extensión | *Files changed* |
| Revisar | `gh pr review --approve` | La misma extensión | *Start a review* y *Submit review* |
| Unir | `gh pr merge` | La misma extensión | *Merge pull request* |
| Copiar un proyecto ajeno | `gh repo fork` | | *Fork* |

Los tres puntos de `main...verde` importan: enseñan **lo que ha hecho la rama** desde que se separó. Con dos, saldría también lo que ha cambiado `main`, al revés, como si `verde` lo quitara.

Si GitHub te dice que hay conflictos, los arreglas en tu ordenador: en tu rama, traes `main`, decides como en el capítulo 5 y vuelves a enviar.

::::{div}
:class: afondo
### 8 · Probarlo antes de aprobar

Leer un cambio no es ejecutarlo. Puedes traerte el *pull request* de otro a tu ordenador:

```text
gh pr checkout 1
```

Sin `gh`, cada *pull request* tiene su propio nombre en GitHub, y se puede pedir:

```text
git fetch origin pull/1/head:prueba
git switch prueba
```

Lo pruebas y vuelves a `main`. En el capítulo 11, las pruebas las pasará GitHub cada vez, sin que nadie se acuerde.

### 9 · Que nadie escriba directamente en `main`

De momento es una costumbre. Se puede convertir en norma: en *Settings*, *Rulesets*, *New ruleset*, creas un conjunto de reglas para `main` y marcas:

- *Require a pull request before merging*: a `main` solo se llega por esta puerta.
- *Block force pushes*, que ya viene marcada: adiós al `--force` del capítulo 8.

La norma vale también para ti, si no te apuntas en la lista de excepciones. En repositorios públicos es gratis. En los privados hace falta un plan de pago.

¿Tiene sentido si trabajas en solitario? A veces. GitHub no te deja aprobar tus propios *pull requests*, pero sí unirlos, y el rato que pasa entre abrirlo y unirlo es cuando ves la errata.
::::

## Conexiones

- En ciencia, un artículo pasa por una **revisión por pares** antes de publicarse. Es lo mismo: alguien que no lo ha escrito lo lee, pregunta y pide cambios.
- Al repasar una demostración ajena haces las tres preguntas: si prueba lo que dice, si usa algo que no ha dicho y si falta un caso.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"python","ruta":"/capitulos/probar-y-depurar","texto":"Las pruebas: el revisor que no se cansa."},
{"libro":"rust","ruta":"/capitulos/verificador","texto":"Un compilador que revisa cada préstamo antes de dejarte pasar."}
]}
```

## La grieta

El pimiento ya está en la receta. Pero ¿de dónde salió la idea? Bruno la comentó un domingo, de palabra.

También falta una foto. Y la sal sale dos veces en la lista. Todo eso está en la cabeza de alguien.

¿Dónde se apunta lo que falta por hacer?

## Ejercicios

1. **Ordena.** Pon en orden: unir, hacer una rama, revisar, enviar la rama, borrar la rama, hacer commits, abrir el *pull request*.

2. **¿Dónde está?** Bruno ha abierto un *pull request* con la rama `fotos`. Ada aún no lo ha unido y no ha hecho ningún `fetch`. ¿En qué sitios están los commits de `fotos`: en el ordenador de Ada, en GitHub o en el de Bruno?

3. **Tres preguntas.** La explicación dice: «Corrige la fecha de la reunión». Este es el cambio. ¿Qué comentarías?

   ```text
   -La reunión es el lunes 11.
   +La reunión es el martes 11.
   -Traed el informe el lunes.
    Se hará en el aula 3.
   ```

4. **¿Cuántos commits?** Una rama tiene cinco commits, y `main` ha avanzado mientras tanto. ¿Cuántos se añaden a `main` con cada una de las tres maneras de unir?

5. **Otra manera de decirlo.** Reescribe este comentario para que ayude: «Esto está fatal, ¿lo has probado?»

6. **¿Verdadero o falso?**
   - a) Abrir un *pull request* cambia `main`.
   - b) Si envías otro commit a la rama, el *pull request* se actualiza.
   - c) Al unir en la web, tu `main` se actualiza en tu ordenador.
   - d) Se puede proponer un cambio en un proyecto en el que no te han invitado.

::::{div}
:class: afondo
7. **La rama que no se jubila.** Unes `verde` con *Squash and merge*. Sigues haciendo commits en `verde` y abres otro *pull request*. ¿Por qué salen también los commits antiguos? ¿Qué tendrías que haber hecho?

8. **Dos o tres puntos.** `verde` añade el pimiento. En `main`, mientras tanto, los cuatro huevos han pasado a seis. ¿Qué enseña `git diff main...verde`? ¿Y `git diff main..verde`?
::::

## Solucionario

1. Hacer una rama, hacer commits, enviar la rama, abrir el *pull request*, revisar, unir y borrar la rama.
2. En **GitHub** y en el ordenador de **Bruno**. Ada los puede leer en la web, pero en su ordenador no están.
3. Que quita la línea del informe y no lo ha contado: ¿es a propósito? Y que «lunes 11» y «martes 11» no pueden ser los dos verdad: ¿ha cambiado el día de la semana, o también el número?
4. Con *merge commit*, **seis**: los cinco y el de unión. Con *squash*, **uno**. Con *rebase*, **cinco**.
5. Muchas valen. Por ejemplo: «A mí, con la lista vacía, me da error en la línea 12. ¿Te pasa también?». Dice qué, dónde y cómo repetirlo.
6. a) **Falso.** Solo lo propone. b) **Verdadero.** c) **Falso.** Hay que hacer `git pull`. d) **Verdadero**, desde un *fork*.

::::{div}
:class: afondo
7. Porque en `main` hay un commit nuevo con los mismos cambios, pero los originales no están. Para Git, `verde` sigue teniendo commits que `main` no tiene, y hasta puede haber conflictos con ellos mismos. Había que borrar la rama y empezar otra desde `main`.
8. Con tres, solo el pimiento: lo que ha hecho `verde`. Con dos, compara las dos versiones tal como están, y parece que `verde` quite los seis huevos para poner cuatro.
::::
