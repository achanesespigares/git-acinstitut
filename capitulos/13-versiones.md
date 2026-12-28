---
title: "Versiones y DOI: esta, y no otra"
subtitle: ¿Cómo se señala algo que no para de cambiar?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

«Lo pone en la página 84». Vas a la 84 y no está.

No te han mentido. Tienen la tercera edición y tú la primera. Por eso los libros dicen, en letra pequeña, **qué edición son**.

## La pregunta

La web de Ada enseña siempre lo último. El jurado leyó cuatro huevos el lunes, y seis el jueves.

¿Cómo dice Ada «la que presento es **esta**»? ¿Y cómo la encuentra alguien dentro de diez años, cuando quizá ya no exista ni el repositorio?

## La idea

Una rama es un nombre que **se mueve**. Una etiqueta es un nombre que **se queda**.

| En los libros | En Git y GitHub |
|---|---|
| El manuscrito, que sigue cambiando | La rama `main` |
| «Primera edición» | Una **etiqueta** (*tag*): `v1.0.0` |
| La edición, con su portada y su prólogo | Una ***release***: la etiqueta, con una explicación |
| El ejemplar de la biblioteca | La copia en **Zenodo**, con su **DOI** |

Los dos primeros son de Git. La *release* es de GitHub. El DOI es de fuera, y es lo que se pone en una bibliografía.

## Construcción

### 1 · Un nombre que no se mueve

Vuelve el dibujo del capítulo 3. Un commit nuevo se lleva el nombre de la rama que tienes en la mano. Con una etiqueta no pasa.

:::{tip} Predice
Ada pone la etiqueta, cambia los huevos y hace otro commit. ¿Dónde estará `main`? ¿Y `v1.0.0`?
:::

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/13-version-1.json","titulo":"La que presenté al concurso","etiqueta":"1 · git tag","idea":"En vino, la rama. En negro, la etiqueta. Mira cuál de las dos se mueve.",
"notas":[
"Dos commits. La receta está lista para el concurso.",
"Aparece una etiqueta en el commit en el que estás. **Ni un commit más, ni un archivo más.** Es un nombre.",
"Ada sigue mejorando la receta.",
"`main` avanza con el commit nuevo. **La etiqueta se queda donde estaba.**",
"`git log` la escribe al lado de su commit: `tag: v1.0.0`.",
"Cuatro huevos: lo que leyó el jurado el lunes. Se lee sin moverse de sitio.",
"Y así vuelve entera a tu carpeta. No llevas ninguna rama en la mano: has venido a mirar.",
"De vuelta a lo último."]}
```

Para etiquetar un commit de antes, se dice cuál: `git tag v0.9.0 main~1`.

**Las etiquetas no viajan solas.** `git push` envía la rama y se las deja. Hay que nombrarlas:

```bash
git push origin v1.0.0
```

### 2 · Qué número toca

Podrías llamarlas `buena`, `buena2` y `buena-de-verdad`. Un número dice más, si todo el mundo entiende lo mismo.

El acuerdo más usado se llama **versionado semántico**. Son tres números, y cada uno avisa de una cosa:

| | Sube cuando… | Quien ya la usaba… |
|---|---|---|
| **2**.0.0 | **rompes** algo | tiene que mirar qué ha cambiado |
| 1.**5**.0 | **añades** algo | puede seguir igual |
| 1.4.**3** | **corriges** algo | puede actualizar sin pensar |

Al subir uno, los de su derecha vuelven a cero.

:::{tip} Predice
Marca dos cambios de distinta clase. ¿Cuál de los dos manda?
:::

```{anywidget} ../widgets/numero.mjs
{"titulo":"La siguiente versión","etiqueta":"2 · Rompe, añade, corrige","idea":"Marca lo que ha cambiado, elige el número y publícala. Después, sigue desde ahí.","version":"1.4.2",
"cambios":[["Corrige una errata: ponía «3 huevo»","corrige"],["Añade cómo hacerla al horno. Lo de antes sigue igual","anade"],["Añade una foto de cada paso","anade"],["Cambia las raciones: era para cuatro y ahora es para seis","rompe"],["Quita el apartado de la salsa, que otras recetas enlazaban","rompe"]]}
```

No son decimales. Después de la **1.9.0** viene la **1.10.0**, que es posterior. Se comparan número a número, de izquierda a derecha.

El primer número no mide el trabajo. Una versión con un año de esfuerzo que no rompe nada es una 1.5.0. Y mientras empieza por **0**, avisa de que todavía puede cambiar cualquier cosa.

Para un libro vale el mismo acuerdo. Una errata, el tercero. Un capítulo nuevo, el segundo. Si se renumeran los ejercicios y las citas de antes ya no sirven, el primero.

### 3 · La *release*: la etiqueta, contada

`v2.0.0` no explica nada. En GitHub, *Releases*, *Draft a new release*: se elige la etiqueta, se pone un título y se escribe **qué cambia para quien la usa**.

```text
Tortilla 2.0.0

Ahora es para seis personas. Si la hacías para cuatro, usa la 1.4.2.

- Seis huevos en lugar de cuatro.
- Nueva: cómo hacerla al horno.
- Corregida la errata del paso 3.
```

El botón *Generate release notes* hace un borrador con los *pull requests* unidos desde la anterior. Es un buen punto de partida, y a la gente le importa poco el número de cada uno. Reescríbelo.

GitHub añade solo dos archivos comprimidos con todo el proyecto tal como estaba. Puedes subir también el PDF, o lo que haga falta.

### 4 · Que te sepan citar

Alguien quiere citar la receta y no sabe cómo. Se lo dices con un archivo, `CITATION.cff`, en la raíz del repositorio:

```{literalinclude} ../programas/CITATION.cff
:language: yaml
```

GitHub lo lee y pone un enlace a la derecha, *Cite this repository*. Al pulsarlo, da la cita hecha, para copiarla:

```text
García, A. (2027). La tortilla de Ada (Version 1.0.0) [Computer software]. https://github.com/ada/tortilla
```

También la da en BibTeX, que es lo que piden LaTeX y Zotero.

Cambia `version` y `date-released` **antes** de poner la etiqueta. Si lo haces después, la versión 1.0.0 dirá que es otra.

Este libro [tiene el suyo](https://github.com/achanesespigares/git-acinstitut/blob/main/CITATION.cff), con su versión y su fecha.

### 5 · Un DOI: para dentro de diez años

Un enlace a GitHub funciona mientras exista el repositorio, no cambie de nombre y nadie toque la etiqueta. Para una bibliografía es poco.

Un **DOI** es un identificador permanente, como el de un artículo. Lo da **Zenodo**, un archivo de investigación abierto y gratuito que mantiene el CERN. Guarda **su propia copia**.

Se conecta una vez:

1. Entra en [zenodo.org](https://zenodo.org) con tu cuenta de GitHub.
2. En tu perfil, *GitHub*. Busca el repositorio y pon el interruptor en *On*. Tiene que ser público.
3. Vuelve a GitHub y publica una *release* **nueva**. Las que ya había no se copian.

A los pocos minutos, Zenodo ha guardado el proyecto y te da **dos DOI**:

| | Señala | Para |
|---|---|---|
| El de la versión | La 1.0.0, siempre | Decir **qué usaste** exactamente |
| El de todas | La última que haya | Recomendar el proyecto en general |

:::{tip} Predice
Has citado la 1.0.0 de cuatro maneras. Van pasando cosas. En cada paso, ¿con qué enlaces se sigue viendo lo que citaste?
:::

```{anywidget} ../widgets/queda.mjs
{"titulo":"Tu cita, con el tiempo","etiqueta":"5 · Qué se sigue viendo","idea":"La misma receta, citada de cuatro maneras. No está grabado: aplica lo que dicen las ayudas de GitHub y de Zenodo.",
"citada":"1.0.0",
"filas":{"rep":"El repositorio · `github.com/ada/tortilla`","etq":"La etiqueta · `…/tortilla/tree/v1.0.0`","ver":"El DOI de la versión · el de la 1.0.0","con":"El DOI de todas · el general"},
"pasos":[
{"pasa":"Ada publica la 1.0.0, con copia en Zenodo. Tú la citas en un trabajo.","ve":{"rep":"1.0.0","etq":"1.0.0","ver":"1.0.0","con":"1.0.0"}},
{"pasa":"Ada cambia los huevos en `main`.","ve":{"rep":"lo que haya hoy en `main`","etq":"1.0.0","ver":"1.0.0","con":"1.0.0"}},
{"pasa":"Ada publica la 1.1.0, también con copia en Zenodo.","ve":{"rep":"lo que haya hoy en `main`","etq":"1.0.0","ver":"1.0.0","con":"la 1.1.0, que es la última"}},
{"pasa":"Ada se hace un lío y mueve la etiqueta `v1.0.0` a otro commit.","ve":{"rep":"lo que haya hoy en `main`","etq":"lo que hay en el otro commit","ver":"1.0.0","con":"la 1.1.0, que es la última"}},
{"pasa":"Ada borra el repositorio.","ve":{"rep":"nada","etq":"nada","ver":"1.0.0","con":"la 1.1.0, que es la última"}}],
"notas":[
"El primer día, las cuatro llevan al mismo sitio. Por eso cuesta ver la diferencia.",
"El enlace al repositorio enseña lo último. Es la discusión del jurado.",
"El DOI general salta a la nueva. No está mal: es lo que promete.",
"Una etiqueta no se mueve sola, pero **se puede mover**. Quien abra tu enlace verá otra cosa, y nadie avisa.",
"**Solo queda el de la versión** enseñando lo que leíste. Zenodo tiene su propia copia."]}
```

:::{warning} Publicar en Zenodo es en serio
Tienes 30 días para borrar una publicación tuya. Después, solo se borra con un motivo justificado, como un problema de derechos o de datos personales. Mira bien qué hay en el repositorio **antes** de la primera *release*.
:::

### 6 · Probarlo en tu ordenador

| | En la terminal | En VS Code | En github.com |
|---|---|---|---|
| Poner una etiqueta | `git tag v1.0.0` | *Git: Create Tag* | Al hacer la *release* |
| Ver las que hay | `git tag` | | *Tags* |
| Enviarla | `git push origin v1.0.0` | *Git: Push Tags* | |
| Hacer la *release* | `gh release create v1.0.0` | | *Releases*, *Draft a new release* |
| Comparar dos | `git diff v1.0.0 v2.0.0` | | Añade `/compare/v1.0.0...v2.0.0` a la dirección |

Para probar lo de Zenodo sin dejar rastro hay una copia de ensayo, [sandbox.zenodo.org](https://sandbox.zenodo.org). Sus DOI no valen, y de eso se trata.

::::{div}
:class: afondo
### 7 · Una etiqueta con firma y fecha

La de antes es un nombre pelado. Con `-a` se guarda también **quién la puso, cuándo y por qué**. Son las que conviene usar para publicar.

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/13-version-2.json","titulo":"¿En qué versión estoy?","etiqueta":"7 · git describe","idea":"Estas etiquetas son anotadas. `git describe` busca la más cercana hacia atrás.",
"notas":[
"La 1.0.0 está un commit por detrás de `main`.",
"Se lee así: «la **1.0.0**, y **1** commit más. Estoy en el `a471357`». La `g` es de Git.",
"Ada publica la que tiene delante.",
"Ahora está justo en una versión, y no hace falta decir más.",
"Quién, cuándo y con qué mensaje. Después, el commit que señala.",
"Dos versiones comparadas. **De aquí salen las notas de la *release*.**"]}
```

`git describe` solo mira las anotadas. Para que cuente las otras, `git describe --tags`.

Muchos programas lo escriben en su «Acerca de». Si alguien te manda un fallo de la `v1.0.0-1-ga471357`, sabes exactamente qué código tenía.

### 8 · Que nadie la mueva

En el paso 4 de «Tu cita, con el tiempo», Ada movió una etiqueta sin querer. En los ajustes de un repositorio se puede activar ***Immutable releases***. A partir de ahí, en cada *release* que publiques, la etiqueta no se puede mover ni borrar, y los archivos adjuntos no se pueden cambiar. El título y las notas, sí.

Conviene preparar la *release* como borrador, con todos sus archivos, y publicarla entonces. Después ya no se añade nada.

### 9 · Lo que Zenodo lee de tu repositorio

- El título, los autores y la licencia los saca de `CITATION.cff`. Si hay también un `.zenodo.json`, **solo mira ese**.
- Pon tu ORCID en `CITATION.cff`, debajo de tu nombre: `orcid: "https://orcid.org/…"`. Así la publicación se asocia a ti, y no a alguien que se llama igual.
- El DOI no se sabe hasta que se publica. Por eso la 1.0.0 no puede llevar escrito el suyo. Se pone después, en el README, y ahí conviene el general.
- Si lo que publicas es un libro y no un programa, `preferred-citation`, dentro del mismo archivo, deja decir cómo quieres que se cite: `type: book`, con su editorial y su año. Eso vale para GitHub. A Zenodo se le dice en `.zenodo.json`, porque el `type` de `CITATION.cff` solo distingue programas y datos. Este libro lleva los dos.
::::

## Conexiones

- En Python, `pip install` baja la versión que le digas de un paquete. Esos números siguen casi siempre el mismo acuerdo, y por eso se puede actualizar el tercero sin miedo y el primero, leyendo antes.
- En matemáticas, un teorema demostrado no cambia. Un libro que lo cuenta, sí. Se cita el teorema por su nombre, y la página, con la edición.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"r","ruta":"/capitulos/proyecto-pinguinos","texto":"Un análisis entero, que otra persona puede repetir."},
{"libro":"python","ruta":"/capitulos/modulos","texto":"Usar lo que ha escrito otro, y en qué versión."}
]}
```

## La grieta

Una etiqueta se puede mover. Ada lo hizo sin querer, y no pasó nada grave.

Pero en el capítulo 11 escribiste `uses: actions/checkout@v7`. Ese `v7` es una etiqueta **de otra persona**. Cada vez que arranca el flujo, un ordenador con acceso a tu repositorio va a ver qué hay en ella y lo ejecuta.

¿Y si alguien la mueve **queriendo**?

## Ejercicios

1. **¿Se mueve?** Estás en `main`, que tiene la etiqueta `v1.0.0`. Haces tres commits. ¿Cuántos commits hay entre las dos?

2. **¿Qué número toca?** Un paquete de apuntes va por la **2.3.1**. Di la siguiente en cada caso, siempre desde la 2.3.1:
   - a) Se corrige una fórmula que estaba mal copiada.
   - b) Se añade un tema al final.
   - c) Se cambia el orden de los temas, y el 4 pasa a ser el 2.
   - d) Se añade un tema y se corrigen seis erratas.

3. **Ordena** de la más antigua a la más nueva: 1.10.0, 1.9.3, 1.9.12, 2.0.0, 1.2.0.

4. **No aparece.** Has hecho `git tag v1.0.0` y `git push`. En GitHub no está. ¿Qué falta?

5. **¿Qué enlace pones?**
   - a) En un artículo, para que se pueda repetir tu cálculo.
   - b) En un cartel: «descarga aquí los apuntes».
   - c) En un correo a un compañero: «mira qué cambié en la última versión».

6. **¿Verdadero o falso?**
   - a) Borrar una etiqueta borra el commit que señala.
   - b) Zenodo guarda solo un enlace a tu repositorio.
   - c) La 1.0.0 puede tener menos trabajo que la 0.9.0.

::::{div}
:class: afondo
7. **Traduce.** `git describe` contesta `v2.1.0-4-g9c1e0aa`. ¿Qué quiere decir?

8. **La versión que se contradice.** Alguien descarga la *release* 1.2.0, y dentro `CITATION.cff` pone `version: 1.1.0`. ¿Qué pasó? ¿Se arregla moviendo la etiqueta?
::::

## Solucionario

1. **Tres.** `main` avanza con cada uno, y la etiqueta se queda.
2. a) **2.3.2.** b) **2.4.0.** c) **3.0.0**: «ver el tema 4» ya no lleva al mismo sitio. d) **2.4.0**: manda el cambio más grande.
3. 1.2.0, 1.9.3, 1.9.12, 1.10.0, 2.0.0.
4. Enviar la etiqueta: `git push origin v1.0.0`.
5. a) El **DOI de la versión** que usaste. b) La **web**, o la página de *releases*: quien descarga quiere lo último. c) La página que compara las dos: `/compare/v1.1.0...v1.2.0`.
6. a) **Falso.** Se quita un nombre. b) **Falso.** Guarda una copia de los archivos. c) **Verdadero.** El número habla de lo que cambia para quien la usa, no del esfuerzo.

::::{div}
:class: afondo
7. Que estás **cuatro commits después** de la 2.1.0, en el que empieza por `9c1e0aa`.
8. Que se cambió el número después de etiquetar, o no se cambió. Mover la etiqueta engañaría a quien ya la descargó. Lo honrado es **publicar la 1.2.1** con el número bien puesto.
::::
