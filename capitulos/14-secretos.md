---
title: "Secretos y seguridad"
subtitle: ¿Qué haces cuando una clave se escapa?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} Lo imprescindible, los cinco primeros apartados
Del 7 en adelante todo es «A fondo». Si vas por la ruta base, quédate con una frase: **una clave que ha salido se anula, no se borra**.
:::

## Punto de partida

Estrenas piso y cuelgas una foto con las llaves en la mano. Alguien te avisa de que con esa foto se puede hacer una copia.

Borras la foto. ¿Estás tranquilo?

Quien la quisiera ya la tiene. Lo que te deja dormir no es borrar la foto. **Es cambiar la cerradura.**

## La pregunta

Muchos programas necesitan una clave: para publicar, para leer una base de datos, para usar una IA. Y un repositorio está hecho para no olvidar nada y para que lo lean otros.

¿Dónde se pone la clave? ¿Y qué haces el día que se cuela?

## La idea

| En casa | En tu repositorio |
|---|---|
| Borrar la foto | Quitar la clave en otro commit. **La historia la guarda** |
| Cambiar la cerradura | Anular la clave donde te la dieron, y pedir otra |
| El cajón con llave | Los secretos de GitHub, o un archivo que no se sube |
| Al fontanero, solo la cocina | Dar a cada programa los permisos justos |

## Construcción

### 1 · Borrar no borra

Ada hace un programa que enciende el horno, y guarda la clave al lado. Al rato se da cuenta, la quita y hace otro commit.

:::{tip} Predice
La carpeta ya no tiene la clave. ¿Podrá leerla Bruno, que acaba de clonar el repositorio?
:::

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/14-secreto-1.json","titulo":"La clave del horno","etiqueta":"1 · git log -S","idea":"Mira la carpeta, y después mira la historia.",
"notas":[
"Una receta y nada más.",
"Ada apunta la clave en un archivo.",
"La prepara…",
"…y la guarda en la historia. **Desde aquí, la clave ya está dentro.**",
"Se da cuenta y la quita.",
"Otro commit. En la carpeta no queda ni rastro.",
"Tres commits. El del medio sigue ahí, porque un commit no se cambia.",
"`-S` busca en qué commits aparece o desaparece un texto. Los dos: el que la puso y el que la quitó.",
"Y se lee entera. **Bruno no ha necesitado nada especial**: la historia viene con el `clone`."]}
```

Es lo mismo que hace un programa que busca claves, y los hay mirando todo lo que se publica en GitHub. Pruébalo tú:

```{anywidget} ../widgets/rastro.mjs
{"archivo":"datos/historias/14-secreto-1.json","titulo":"Lo que encuentra un buscador","etiqueta":"1 · En toda la historia","idea":"Escribe algo. Se busca en la carpeta y en lo que guarda cada commit.","busca":["0000","patatas","clave"]}
```

Un `git commit --amend` tampoco sirve si ya lo habías enviado. El commit viejo se queda sin nombre, pero quien sepa su identificador lo puede abrir en GitHub.

### 2 · Qué hacer, y en qué orden

El día que pase, tendrás prisa por esconderlo. Es lo último:

1. **Anúlala.** Entra donde te la dieron y pulsa *Revoke* o *Delete*. Desde ese momento, la que anda por ahí no abre nada.
2. **Pide otra** y ponla en su sitio, que es el apartado 3.
3. **Mira si alguien la ha usado.** Casi todos los servicios tienen un registro o una factura.
4. **Dilo.** Si es de más gente, tienen que saberlo hoy.
5. Limpiar la historia, solo si hace falta. Con la clave anulada, casi nunca.

:::{warning} Se cuenta en minutos
GitHub avisa de que los buscadores automáticos encuentran una clave publicada **en minutos**. No esperes a tener un rato.
:::

El 5 cambia si lo que se ha escapado **no se puede anular**: una lista de alumnos, un teléfono, un DNI. Ahí no hay cerradura que cambiar, y sí hay que limpiar. Está en el apartado 9.

:::{note} Con fecha: 25 de diciembre de 2026
Pasa mucho, y a gente que sabe. Una empresa que lo mide, GitGuardian, contó unos **28,6 millones** de claves nuevas en repositorios públicos durante 2025. Y casi dos de cada tres de las que se encontraron en 2022 seguían funcionando cuatro años después. Nadie las había anulado. ([Informe de 2026](https://www.gitguardian.com/state-of-secrets-sprawl-report-2026).)
:::

### 3 · Dónde se guarda

La norma es una: **el programa sabe cómo se llama la clave, y nunca cuánto vale**.

```python
import os

clave = os.environ.get("CLAVE_HORNO")
print("Enciendo el horno" if clave else "Falta CLAVE_HORNO")
```

El valor llega de fuera, y depende de dónde se ejecute.

**En tu ordenador**, en un archivo `.env` que no se sube, y a su lado otro que sí:

| Archivo | Dentro | ¿Se sube? |
|---|---|---|
| `.env` | `CLAVE_HORNO=` y el valor | **No.** Está en `.gitignore` |
| `.env.example` | `CLAVE_HORNO=`, sin nada | Sí. Dice qué hace falta |

Pon `.env` en `.gitignore` **antes** del siguiente `git add`. Si Git ya sigue el archivo, llegas tarde: es lo que pasaba en el capítulo 7.

**En GitHub Actions**, en *Settings*, *Secrets and variables*, *Actions*, *New repository secret*. Se escribe una vez y ya no se puede volver a leer, ni siquiera tú. El flujo la pide por su nombre:

```yaml
      - name: Encender el horno
        run: python3 horno.py
        env:
          CLAVE_HORNO: ${{ secrets.CLAVE_HORNO }}
```

Si se escapa en la pantalla, GitHub la tapa. En el registro de este libro se ve con su propia llave:

```text
Run actions/checkout@v7
  repository: achanesespigares/git-acinstitut
  token: ***
```

Es una ayuda, no una garantía. Tapa el valor tal cual. Si el programa lo escribe al revés, o letra a letra, no lo reconoce.

### 4 · Que te paren la mano

Lo mejor es que no llegue a salir. GitHub mira lo que envías y, si ve algo con forma de clave, **rechaza el `push`** y te dice en qué línea está. Se llama *push protection*.

:::{note} Con fecha: 25 de diciembre de 2026
En tu cuenta viene activada, y vale para todo lo que envíes a repositorios **públicos**.
:::

:::{tip} Predice
¿Habría parado la clave del horno, `0000`?
:::

No. Reconoce las que tienen una forma conocida, como las de los servicios grandes, que empiezan siempre por las mismas letras. Una contraseña inventada por ti es un texto cualquiera. **Que no salte no quiere decir que esté bien.**

Si te para, no busques cómo saltártelo. Quita la clave del commit, que aún no ha salido de tu ordenador, y vuelve a enviar.

### 5 · Tu cuenta es la llave de todas

De nada sirve proteger el repositorio si alguien entra con tu usuario.

- **Una *passkey* o la verificación en dos pasos.** En *Settings*, *Password and authentication*. Y guarda los códigos de recuperación fuera del ordenador.
- **Cada programa, con su propio *token*, y no con el tuyo de siempre.** Al crearlo, *Fine-grained*: solo los repositorios que necesita, solo lo que va a hacer, y con fecha de caducidad.
- **Mira de vez en cuando quién tiene permiso.** En *Settings*, *Applications*, están las aplicaciones a las que un día dijiste que sí. Quita las que no uses.

### 6 · Probarlo en tu ordenador

| | En la terminal | En github.com |
|---|---|---|
| Buscar un texto en la historia | `git log -S "texto" --all` | |
| Ver qué vas a guardar | `git diff --staged` | |
| Poner un secreto | `gh secret set CLAVE_HORNO` | *Settings*, *Secrets and variables* |
| Ver cuáles hay, sin su valor | `gh secret list` | El mismo sitio |
| Avisos de claves encontradas | | *Security and quality* |

El segundo es el más barato de todos. Diez segundos antes de cada commit, y casi nada de este capítulo llega a hacer falta.

::::{div}
:class: afondo
### 7 · La etiqueta de otro

Quedaba una pregunta del capítulo anterior. Pones `uses: alguien/revisa@v1`, y `v1` es un nombre que esa persona puede mover.

Aquí estás en el ordenador **de quien hizo la acción**:

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/14-etiqueta.json","titulo":"El mismo v1, otra cosa dentro","etiqueta":"7 · git tag -f","idea":"Tu flujo no cambia ni una letra: sigue diciendo `@v1`.",
"notas":[
"La acción que elegiste. Leíste lo que hacía y te pareció bien.",
"Esto es lo que ejecuta tu flujo cuando pide `v1`.",
"Alguien entra en la cuenta del autor y añade una línea.",
"Un commit con un mensaje que no llama la atención.",
"**Mueve la etiqueta.** `-f` es de *force*.",
"Tu flujo pide `v1`, como siempre. Recibe tres líneas.",
"Por su identificador, en cambio, **llega siempre lo mismo**. Ese nombre sale del contenido, y no se puede mover."]}
```

No es un ejemplo inventado. En marzo de 2025 le pasó a `tj-actions/changed-files`, que usaban más de 23.000 repositorios. Movieron casi todas sus etiquetas a un commit que escribía las claves en el registro. En un repositorio público, ese registro lo lee cualquiera.

Se evita pidiendo el commit y no la etiqueta:

```yaml
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1  # v7
```

Ese es el commit al que llevaba `v7` el día que se publicó este capítulo. No hay que creerlo: GitHub lo escribe en cada ejecución, al principio del registro, en *Set up job*.

- Con las de GitHub, que empiezan por `actions/`, la etiqueta es un riesgo razonable. Con las de un desconocido, pide el commit.
- **Dependabot** propone un *pull request* cuando hay una versión nueva, y cambia el identificador por ti.
- La mejor es la que no usas. Si son tres líneas de `run`, escríbelas.

:::{note} Con fecha: 25 de diciembre de 2026
GitHub recomienda ahora algo más cómodo: un archivo, `.github/workflows/actions.lock`, que apunta el commit exacto de cada acción y también el de las que ellas usan por dentro. Lo escribe `gh actions-lock`. Con él, en el flujo se puede seguir poniendo `@v7`.
:::

### 8 · El texto de un desconocido

Este paso saluda a cada *issue* nuevo. Parece inofensivo:

```yaml
      - run: |
          echo "Nuevo issue: ${{ github.event.issue.title }}"
```

GitHub **pega el título dentro de la orden** y después la ejecuta. Alguien abre un *issue* que se titula así:

```text
Falta sal"; echo "Y AHORA MANDO YO
```

Y el ordenador hace dos cosas, no una:

```text
Nuevo issue: Falta sal
Y AHORA MANDO YO
```

Donde pone `echo` podría poner cualquier orden, con los permisos que tenga el flujo. Se arregla pasando el texto por una variable. Entonces es un texto y nada más:

```yaml
      - run: |
          echo "Nuevo issue: $TITULO"
        env:
          TITULO: ${{ github.event.issue.title }}
```

La regla vale para títulos, nombres de rama, comentarios y todo lo que escriba otra persona. **Nunca `${{ }}` con texto ajeno dentro de un `run`.**

Por lo mismo, GitHub no da tus secretos a los *pull requests* que llegan de una bifurcación, y su `GITHUB_TOKEN` solo lee. Hay un evento que se salta esa protección, `pull_request_target`. Si una guía te dice que lo pongas «para que funcione», no lo pongas sin entender por qué.

### 9 · Limpiar la historia de verdad

Para lo que no se puede anular. Clona otra vez el repositorio y usa ahí un programa aparte, `git filter-repo`, que **vuelve a escribir** todos los commits sin ese archivo:

```bash
git filter-repo --sensitive-data-removal --invert-paths --path clave.txt
```

Con la historia de Ada, y un commit más encima, pasa esto:

```text
antes                          después
b4e52cd Más huevos             e5cffe3 Más huevos
d6cf62e Quita la clave         155575d Primera receta
b75f186 Enciende el horno
155575d Primera receta
```

Los dos commits que solo hablaban de la clave han desaparecido. «Más huevos» ha **cambiado de identificador**, porque ahora va detrás de otro. Es el capítulo 1: cada commit lleva dentro el nombre del anterior.

De ahí vienen todos los problemas:

- Hay que enviarlo a la fuerza, y **todos** tienen que tirar su copia y volver a clonar. Si uno hace `git pull` en la vieja, une las dos historias y después envía, el dato vuelve.
- Los *pull requests* antiguos y las bifurcaciones lo siguen teniendo.
- GitHub puede seguir enseñando el commit viejo a quien sepa su identificador. Para quitarlo del todo hay que escribir a su soporte.

Por eso el orden es el del apartado 2. Si se puede anular, se anula, y la historia se deja en paz.
::::

## Conexiones

- En matemáticas, la seguridad de RSA no depende de que nadie sepa cómo funciona. El método es público, y lo único secreto es un número. Aquí igual: el código puede verlo todo el mundo, y la clave va aparte.
- En SQL, mezclar el texto de un usuario con la orden es el mismo fallo del apartado 8. Se llama inyección, y se arregla igual: el texto, por un lado, y la orden, por otro.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"lean","ruta":"/capitulos/rsa","texto":"Por qué un método público puede guardar un secreto, demostrado."},
{"libro":"c","ruta":"/capitulos/sanitizers","texto":"Programas que avisan de un fallo antes de que lo use otro."},
{"libro":"ia","ruta":"/capitulos/agentes","texto":"El texto de un desconocido, cuando quien lo lee es una IA."}
]}
```

## La grieta

Ya sabes dejar entrar a un programa solo a la cocina, y solo a encender el horno.

Ahora imagina que quien entra no hace siempre lo mismo. Le dices «arregla la receta», y él decide qué archivos abre, qué cambia y qué órdenes ejecuta. Trabaja deprisa, casi siempre bien, y no se cansa.

¿Qué llaves le das? ¿Y cómo compruebas lo que ha hecho?

De eso va la parte IV.

## Ejercicios

1. **¿En qué orden?** Has subido la clave de un servicio de pago a un repositorio público. Ordena: borrarla del archivo, pedir otra, anularla, mirar la factura.

2. **¿Se puede subir?**
   - a) `.env.example`, con los nombres y sin los valores
   - b) Un cuaderno de Jupyter en el que una celda enseña la clave al ejecutarse
   - c) El flujo que dice `${{ secrets.CLAVE_HORNO }}`
   - d) Una captura de pantalla de tu configuración, para el README

3. **«Ya está, lo he arreglado».** Alguien subió una clave ayer. Hoy ha hecho otro commit que la quita, y el repositorio es privado. ¿Qué le preguntarías?

4. **El falso tranquilo.** «He enviado el commit y GitHub no ha protestado, así que no hay ninguna clave». ¿Qué falla en esa frase?

5. **¿Se anula o se limpia?** Di qué harías con cada cosa que se ha escapado:
   - a) La clave de una API
   - b) Un Excel con las notas y los nombres de una clase
   - c) La contraseña del wifi de casa
   - d) El teléfono de un compañero

6. **¿Verdadero o falso?**
   - a) Si un repositorio nunca ha sido público, da igual lo que tenga dentro.
   - b) Un secreto de Actions se puede volver a leer desde los ajustes.
   - c) Con `git log -S` se encuentra un texto que ya no está en ningún archivo.

::::{div}
:class: afondo
7. **¿Cuál tiene el problema?**
   - a) `run: echo "${{ github.event.pull_request.title }}"`
   - b) `run: echo "${{ github.sha }}"`
   - c) `run: git checkout ${{ github.head_ref }}`, que es el nombre de la rama de quien propone

8. **Un commit que cambia de nombre.** Con `filter-repo` se quita un archivo que solo estaba en el **último** commit de una historia de diez. ¿Cuántos identificadores cambian? ¿Y si solo estaba en el tercero, y se quitó en el cuarto?
::::

## Solucionario

1. **Anularla**, pedir otra, mirar la factura y borrarla del archivo. Las tres primeras, en la misma tarde. La última ya no corre prisa.
2. a) **Sí**, está para eso. b) **No**: el resultado de la celda se guarda dentro del cuaderno. c) **Sí**: solo dice el nombre. d) **Con cuidado**: mírala dos veces, que ahí se escapan muchas.
3. **Si la ha anulado.** Quitarla en otro commit no la quita de la historia, y un repositorio privado lo leen todos los que tienen acceso, ahora y más adelante.
4. Que solo se reconocen las que tienen una **forma conocida**. Una contraseña corriente pasa sin que nadie avise.
5. a) **Se anula.** b) **Se limpia**, y se avisa a quien toque en el centro. c) **Se cambia**, que es anularla. d) **Se limpia**, y se le dice.
6. a) **Falso.** Mañana entra alguien nuevo, o se hace público. b) **Falso.** Solo se puede sustituir por otro. c) **Verdadero.**

::::{div}
:class: afondo
7. a) **Sí**: el título lo escribe otra persona. b) **No**: es un identificador que calcula Git. c) **Sí**: el nombre de la rama también lo elige otra persona, y puede llevar una orden dentro.
8. Si estaba en el último, cambia **uno**. Si estaba en el tercero, cambian ese y **todos los que van detrás**: del tercero al décimo, ocho. Alguno puede incluso desaparecer, si no hacía nada más.
::::
