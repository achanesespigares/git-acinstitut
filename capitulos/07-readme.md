---
title: "El repositorio y su README"
subtitle: ¿Qué ve quien llega por primera vez?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

En la cocina de un piso compartido hay una libreta de recetas. Llega alguien nuevo y la abre.

Si en la primera página pone «Recetas de casa. Las probadas llevan una estrella. Si cambias algo, apúntalo al final», ya sabe qué hacer.

Si no pone nada, la cierra.

## La pregunta

Vas a llevar tu proyecto a GitHub. ¿Qué tiene que haber dentro, además de tus archivos? ¿Y qué no debería entrar nunca?

## La idea

| La libreta | En GitHub |
|---|---|
| La libreta entera, con sus tachones | El **repositorio**: tu carpeta y toda su historia |
| La primera página | El archivo `README.md` |
| «Puedes copiarlas» | El archivo `LICENSE` |
| La llave de casa, que no se deja dentro | Lo que apuntas en `.gitignore` |

El repositorio ya lo tienes: es lo que hiciste con `git init`. GitHub le da una dirección, `github.com/ada/tortilla`, y enseña lo que hay dentro.

## Construcción

### 1 · Pedir el sitio

En github.com, el **+** de arriba a la derecha y *New repository*. Lo que hay que decidir es poco:

| | Qué eliges |
|---|---|
| El nombre | Corto y sin espacios. Será el final de la dirección |
| *Public* o *Private* | Público: lo ve cualquiera. Privado: solo tú y a quien invites |
| README, `.gitignore`, licencia | Depende de la pregunta de abajo |

**Público no quiere decir que cualquiera pueda cambiarlo.** Cualquiera puede verlo y llevarse una copia. Para escribir en el tuyo, tienes que invitarle: *Settings*, *Collaborators*, *Add people*.

:::{tip} Predice
En tu ordenador ya tienes un proyecto con tres commits. ¿Marcas la casilla para que GitHub te haga el README?
:::

No. GitHub lo haría con un commit suyo, y tendrías **dos historias que empiezan en sitios distintos**. En el capítulo 4 viste que para unir hace falta un commit en común. Aquí no lo hay, y Git se niega:

```text
$ git pull --no-rebase origin main
fatal: refusing to merge unrelated histories
```

Si ya tienes historia, pide el repositorio **vacío**. Si empiezas de cero, marca lo que quieras y tráelo a tu ordenador con `git clone`.

### 2 · Cinco preguntas

Quien llega no te conoce. Trae cinco preguntas en la cabeza, y tiene poca paciencia.

:::{tip} Predice
Pulsa «Predicción». En cada paso se añade un trozo: di qué pregunta contesta.
:::

```{anywidget} ../widgets/leeme.mjs
{"titulo":"Un README que crece","etiqueta":"2 · README.md","idea":"A la izquierda, lo que escribes. A la derecha, cómo se ve. Arriba, las preguntas que ya tienen respuesta.",
"notas":[
"Sin README, GitHub enseña la lista de archivos y nada más. Quien llega tiene que adivinar.",
"Un título y una frase. Con esto, la mitad de la gente ya sabe si se queda.",
"Lo que hay que tener. Quien no tenga una hora, lo sabe **antes** de empezar.",
"Tres pasos, y el primero lleva al archivo que toca. El enlace es corto porque el archivo está al lado.",
"Dónde contarlo, y quién contesta. Los *issues* son del capítulo 10.",
"Si no lo dices, la respuesta es que no. Lo verás en el apartado 5."]}
```

No hace falta más. Un README de quince líneas que contesta a las cinco vale más que uno de doscientas que empieza por la historia del proyecto.

Está escrito en **Markdown**: texto normal con unas pocas marcas.

| Escribes | Sale |
|---|---|
| `# Título` y `## Apartado` | Títulos |
| `**una hora**` | **una hora** |
| `- huevos` | Un punto de una lista |
| `[receta](receta.txt)` | Un enlace a un archivo de al lado |
| `![La tortilla, dorada](foto.jpg)` | Una foto. Lo del corchete lo lee quien no puede verla |

### 3 · Lo que no se sube

En tu carpeta hay cosas que no son del proyecto: un borrador, la clave del wifi. Se apuntan en un archivo que se llama `.gitignore`, con el punto delante.

:::{tip} Predice
Después de escribir la lista, ¿qué dirá `git status` del borrador y de la clave?
:::

```{anywidget} ../widgets/zonas.mjs
{"archivo":"datos/historias/07-ignora-1.json","titulo":"Como si no estuvieran","etiqueta":"3 · .gitignore","idea":"Mira la carpeta y el escaparate. En `*.tmp`, el asterisco quiere decir «lo que sea».",
"notas":[
"En tu carpeta hay tres archivos. Solo la receta está guardada.",
"`??`: Git ve dos archivos que no conoce. Con un `git add .`, los dos entrarían.",
"Dos líneas: todo lo que acabe en `.tmp`, y este archivo concreto.",
"**Ha dejado de verlos.** Siguen en tu carpeta, y ya no los menciona. Lo único nuevo es la propia lista.",
"`git add .` coge todo menos lo apuntado.",
"La lista se guarda como un archivo más. Así vale para todos los que trabajen en el proyecto."]}
```

Hay tres clases de cosas que casi siempre van ahí:

| | Ejemplos | Por qué |
|---|---|---|
| Lo que se puede volver a hacer | `*.pdf` generados, `_build/`, `node_modules/` | Ocupa mucho y cambia todo el rato |
| Lo que es de tu ordenador | `.DS_Store`, `Thumbs.db` | A nadie más le sirve |
| **Lo secreto** | Contraseñas, claves, `.env` | Quien lo vea puede usarlo |

GitHub tiene listas hechas para cada lenguaje, en [github/gitignore](https://github.com/github/gitignore), y te las ofrece al crear el repositorio.

### 4 · El que ya estaba dentro

La clave se guardó en el primer commit. Te das cuenta y la apuntas en `.gitignore`.

:::{tip} Predice
Cambias la clave del wifi en ese archivo. ¿Lo verá `git status`?
:::

```{anywidget} ../widgets/zonas.mjs
{"archivo":"datos/historias/07-ignora-2.json","titulo":"La lista llega tarde","etiqueta":"4 · git rm --cached","idea":"`.gitignore` ya tiene apuntada `clave-wifi.txt`. Pero estaba guardada de antes.",
"notas":[
"La clave está en las tres zonas, y también en la lista de lo que no se sube.",
"Cambias la clave.",
"**Lo ve.** `.gitignore` solo sirve para lo que Git aún no conoce. A este ya lo seguía.",
"`rm --cached` lo quita del escaparate y lo deja en tu carpeta.",
"El último commit ya no lo tiene.",
"Y ahora sí: Git no dice nada de él.",
"Pero mira esto: en el commit anterior **sigue estando la clave vieja**. Quien tenga la historia, la tiene."]}
```

:::{warning} Una clave que ha salido ya no es secreta
Quitarla del último commit no la quita de la historia. Si has subido una contraseña, lo primero es **cambiarla** donde se use. Limpiar la historia viene después, y es del capítulo 14.
:::

Un detalle si trabajas con más gente: a ti no se te borra el archivo, pero a los demás **sí**. Cuando traigan ese commit, Git verá que ya no está y lo quitará de su carpeta. Avísales antes.

### 5 · Que se vea no quiere decir que se pueda usar

Has hecho público tu proyecto. Alguien quiere aprovechar un trozo.

:::{tip} Predice
No has puesto ninguna licencia. ¿Puede?
:::

No. Sin licencia valen los derechos de autor de siempre: es tuyo, y nadie puede copiarlo, repartirlo ni hacer algo a partir de ello. En GitHub pueden verlo y hacer una copia dentro de GitHub, y poco más.

Si quieres que se use, dilo con un archivo `LICENSE`. Estas son las más corrientes, resumidas:

| Licencia | Lo que dice | Para qué se usa |
|---|---|---|
| MIT | Haz lo que quieras, y conserva este aviso | Programas |
| GPL-3.0 | Haz lo que quieras, y lo que repartas a partir de esto también será abierto | Programas |
| CC BY 4.0 | Copia y cambia, diciendo de quién es | Textos, fotos, apuntes |
| CC BY-NC-ND 4.0 | Comparte sin cambiarlo y sin ganar dinero | Este libro |

El resumen es para orientarse. Lo que vale es el texto de cada una. En [choosealicense.com](https://choosealicense.com) te ayudan a elegir.

### 6 · Probarlo en tu ordenador

| | En la terminal | En VS Code | En github.com |
|---|---|---|---|
| Crear el repositorio | `gh repo create` | *Publish to GitHub*, en la paleta de comandos: lo crea y sube tus commits | **+**, *New repository* |
| Escribir el README | Cualquier editor, y un commit | Igual. Con el botón de vista previa ves cómo queda | El lápiz, encima del archivo |
| No subir algo | Una línea en `.gitignore` | Igual | Una lista hecha, al crear el repositorio |
| Sacar algo que ya estaba | `git rm --cached archivo` | | |

`gh` es el programa de GitHub para la terminal. Se instala aparte, desde [cli.github.com](https://cli.github.com), y hace casi todo lo que se hace en la web.

::::{div}
:class: afondo
### 7 · Lo que GitHub añade a Markdown

Algunas marcas funcionan en GitHub y no en cualquier sitio. Estas vienen bien en apuntes y en clase:

````markdown
- [x] Freír las patatas
- [ ] Cuajar la tortilla

> [!WARNING]
> El aceite quema.

La nota media es $\frac{a+b}{2}$.

```mermaid
graph LR;
    Patatas-->Freír;
    Huevos-->Batir;
    Freír-->Cuajar;
    Batir-->Cuajar;
```
````

Una lista con casillas, un aviso, una fórmula en LaTeX y un esquema dibujado a partir de texto. El esquema es Markdown como lo demás: si cambias una flecha, el cambio se ve en el commit.

Funcionan también en los *issues* y en los *pull requests*.

### 8 · ¿Por qué no me hace caso?

Un archivo no aparece y no sabes por qué. Pregunta qué línea lo está tapando:

```text
$ git check-ignore -v notas/apuntes.pdf
.gitignore:1:*.pdf	notas/apuntes.pdf
```

La línea 1 de `.gitignore`. Para ver todo lo que se está ignorando, `git status --ignored`.

Si un archivo encaja con varias líneas, **manda la última**. Por eso se puede hacer una excepción, con una admiración delante:

```text
*.pdf
!programa.pdf
```

Todos los PDF menos el programa. Tiene un límite: dentro de una carpeta ignorada entera, Git no entra a mirar, y las excepciones no sirven.

Y si algo es solo de tu ordenador, como `.DS_Store`, no hace falta apuntarlo en cada proyecto. Ponlo una vez en `~/.config/git/ignore` y vale para todos.
::::

## Conexiones

- En Python, el texto entre comillas que va debajo de `def` es el README de una función: qué hace, qué necesita y qué devuelve. Contesta a las mismas preguntas.
- En matemáticas, un enunciado dice con qué se cuenta y qué se pide **antes** de empezar. Un proyecto sin README es una resolución sin enunciado.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"python","ruta":"/capitulos/funciones","texto":"La primera línea de una función: decir qué hace."},
{"libro":"r","ruta":"/capitulos/paquetes","texto":"Un proyecto preparado para que lo use otra persona."}
]}
```

## La grieta

La libreta tiene su primera página, y GitHub le ha guardado una dirección.

Pero si la abres en el navegador, no hay nada. Tus commits siguen en tu ordenador.

¿Cómo llegan hasta allí? ¿Y cómo te enteras de lo que han traído los demás?

## Ejercicios

1. **¿Qué falta?** Este es el README entero de un proyecto. ¿Cuáles de las cinco preguntas contesta y cuáles no?

   ```text
   # notas.py

   python notas.py lista.csv

   Licencia MIT.
   ```

2. **¿Sube o no sube?** Es un proyecto de apuntes de Física.
   - a) `tema1.md`
   - b) `tema1.pdf`, que se genera a partir de `tema1.md`
   - c) `.env`, con la clave de un servicio
   - d) `pendulo.png`, que sale en `tema1.md`
   - e) `.DS_Store`

3. **Los patrones.** Con este `.gitignore`, ¿cuáles de estos archivos verá Git? `receta.pdf`, `programa.pdf`, `borradores/idea.txt`, `notas/apuntes.pdf`, `receta.txt`.

   ```text
   *.pdf
   borradores/
   !programa.pdf
   ```

4. **¿Vacío o con README?** ¿Qué marcarías al crear el repositorio?
   - a) Todavía no has escrito nada.
   - b) Llevas un mes haciendo commits en tu ordenador.

5. **¿Verdadero o falso?**
   - a) Cualquiera puede cambiar los archivos de un repositorio público.
   - b) Un proyecto público sin licencia se puede copiar libremente.
   - c) Apuntar un archivo en `.gitignore` lo borra de tu carpeta.
   - d) `.gitignore` no hace nada con un archivo que ya está en un commit.

6. **El tuyo.** Elige una carpeta que tengas a medias y escribe su README en diez líneas o menos. Después, dáselo a alguien que no la conozca. ¿Qué te ha preguntado?

::::{div}
:class: afondo
7. **La excepción que no funciona.** Con estas dos líneas, `borradores/bueno.txt` sigue sin aparecer. ¿Por qué?

   ```text
   borradores/
   !borradores/bueno.txt
   ```

8. **La clave.** Alguien subió una contraseña, hizo `git rm --cached`, un commit, y dice que ya está arreglado. ¿Cómo le demuestras que no?
::::

## Solucionario

1. Contesta **por dónde empiezo** (la orden) y **si puedo usarlo** (MIT). No dice qué es, ni si me sirve (¿qué tiene que haber en `lista.csv`?), ni a quién preguntar.
2. a) **Sube.** b) **No**: se vuelve a generar. c) **Nunca.** d) **Sube**: sin ella, los apuntes están incompletos. e) **No.** Es de tu ordenador.
3. `programa.pdf` y `receta.txt`. Los otros dos PDF caen en la primera línea, y la idea está en la carpeta ignorada.
4. a) Con README y, si quieres, con licencia y `.gitignore`: después lo clonas. b) **Vacío**, sin marcar nada. Si no, habría dos historias sin un commit en común.
5. a) **Falso.** Lo puede ver y copiar; para escribir hay que invitarle. b) **Falso.** Sin licencia, no. c) **Falso.** Sigue ahí; Git hace como si no lo viera. d) **Verdadero.** Antes hay que sacarlo con `git rm --cached`.
6. Lo que te haya preguntado es lo que falta.

::::{div}
:class: afondo
7. Porque la carpeta entera está ignorada, y Git no entra a mirar dentro. Se arregla ignorando el contenido y no la carpeta: `borradores/*` y, debajo, `!borradores/bueno.txt`.
8. Con `git log --oneline -- clave.txt` se ven los commits que la tocaron, y con `git show` y el identificador del primero, la contraseña. Hay que cambiarla.
::::
