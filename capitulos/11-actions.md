---
title: "Actions: que lo haga GitHub"
subtitle: ¿Quién comprueba cuando nadie se acuerda?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

En la puerta de la cocina hay una lista: «horno apagado, nevera cerrada, luz». Funciona hasta el día que hay prisa, que es el día que hacía falta.

Un sensor en la nevera no tiene prisa. Si la puerta se queda abierta, pita. Siempre.

## La pregunta

Ada mira varias cosas antes de unir una propuesta. Entre ellas, que la receta diga las cantidades y que los enlaces lleven a algún sitio.

¿Cómo se consigue que se miren **cada vez**, también el jueves con prisa?

## La idea

*GitHub Actions* es una frase: **cuando pase esto, haz aquello**.

| El sensor de la nevera | En GitHub |
|---|---|
| Cuando la puerta se queda abierta | El **evento**: un *push*, un *pull request*, una hora |
| El aparato que lo mira | Un ordenador que GitHub enciende para ti: el ***runner*** |
| Mira y pita | Los **pasos** |
| La luz verde o roja | El resultado, al lado del commit |
| Las instrucciones del aparato | Un archivo de tu repositorio: el **flujo**, o *workflow* |

El ordenador llega **vacío y nuevo** cada vez. Hace los pasos, dice cómo ha ido y desaparece.

## Construcción

### 1 · Primero, un programa que sepa decir «mal»

GitHub no sabe nada de tortillas. Lo que comprueba lo escribes tú, y puede ser cualquier programa. Este mira si cada ingrediente dice cuánto y si cada enlace lleva a un archivo que existe:

```{literalinclude} ../programas/comprueba.py
:language: python
```

Se prueba antes en tu ordenador. Con una receta buena:

```text
$ python3 comprueba.py cantidades
Todo bien
$ echo $?
0
```

Y con una línea que solo dice «cebolla»:

```text
$ python3 comprueba.py cantidades
receta.txt, línea 4: «cebolla» no dice cuánto
$ echo $?
1
```

Ese número es lo importante. **Todo programa acaba con uno: 0 quiere decir «bien», y cualquier otro, «mal».** `echo $?` enseña el del último.

GitHub no lee el mensaje. Mira el número. Si es 0, verde. Si no, rojo.

### 2 · El archivo que lo pide

Se guarda en una carpeta con un nombre fijo, `.github/workflows/`. El archivo se llama como quieras y acaba en `.yml`:

```{literalinclude} ../programas/comprobar.yml
:language: yaml
```

De arriba abajo:

| | Qué dice |
|---|---|
| `on` | **Cuándo.** Al llegar algo a `main`, y con cada *pull request* |
| `permissions` | Qué puede tocar. Aquí, solo leer |
| `jobs` | Los trabajos. Este se llama `receta` |
| `runs-on` | En qué ordenador. `ubuntu-latest` es un Linux |
| `steps` | **Los pasos, en orden** |
| `uses` | Un paso que ya ha escrito otra persona |
| `run` | Una orden, como en tu terminal |

En YAML manda la sangría, y se hace con espacios. Un nivel de más o de menos cambia de quién es cada línea.

Hay otra trampa. Si la orden lleva dos puntos y un espacio, como `echo "Listo: todo bien"`, YAML cree que empieza otra cosa y da error. Se escribe `run: |` y la orden, en la línea de abajo, más adentro. Así caben también varias.

`actions/checkout` va casi siempre lo primero. El ordenador está vacío, y ese paso hace el `git clone`.

:::{tip} Predice
Bruno propone «cebolla», sin decir cuánta. De los tres pasos, ¿cuántos acaban bien? Pulsa «Predicción» y dilo en cada uno.
:::

```{anywidget} ../widgets/accion.mjs
{"archivo":"datos/acciones/11-receta.json","titulo":"Tres pasos, en orden","etiqueta":"2 · Verde o rojo","idea":"En vino, el archivo. En negro, lo que hace el ordenador con él. Los pasos están ejecutados de verdad, por un programa del libro que hace lo mismo que el de GitHub.",
"variantes":[
{"nombre":"La cebolla de Bruno","ejecucion":1,"notas":[
"Bruno abre el *pull request*. Eso está en la lista de `on`, así que GitHub enciende un ordenador.",
"`checkout` clona el repositorio. **Sin este paso, la carpeta estaría vacía.**",
"El programa acaba con un 1. **El paso falla.** El mensaje dice qué línea hay que mirar.",
"Los enlaces no se miran. Cuando un paso falla, los siguientes no se hacen, y el trabajo entero queda en rojo."]},
{"nombre":"Bruno lo corrige","ejecucion":2,"notas":[
"Bruno envía otro commit a la misma rama. El *pull request* se actualiza, y el flujo **vuelve a empezar desde cero**.",
"Otro ordenador vacío, otra vez el `clone`.",
"«1 cebolla». Ahora acaba con un 0.",
"Todo en verde. Ada puede leer la propuesta sin mirar esas cosas: ya están miradas."]},
{"nombre":"La foto de Ada","ejecucion":3,"notas":[
"Ada le cambia el nombre a un archivo. No ha tocado la receta.",
"El `clone`. Fíjate en la lista: `foto.txt` ya no está.",
"Las cantidades están bien.",
"El README enlazaba a la foto. Nadie se habría dado cuenta hasta que alguien pulsara. **Para esto sirve.**"]}]}
```

En github.com lo verás en dos sitios. Al lado de cada commit, una marca verde o una cruz roja. Y en la pestaña *Actions*, cada ejecución con todo lo que escribió.

Si sale rojo, no adivines. Pulsa la cruz, abre el paso que falla y **lee las últimas líneas**.

### 3 · Cuándo arranca

La línea `on` es la mitad del flujo. Si está mal, o no se entera de nada o trabaja el doble.

:::{tip} Predice
Con nuestro archivo, ¿arranca cuando Bruno envía un commit a su rama y aún no ha abierto el *pull request*?
:::

```{anywidget} ../widgets/cuando.mjs
{"titulo":"Ocho cosas que pasan en una semana","etiqueta":"3 · on","idea":"Elige qué dice el archivo y toca cada cosa. No está grabado: aplica las reglas de la documentación de GitHub."}
```

- **No arranca con la rama a solas.** Aún no es asunto de nadie. Arranca al abrir la propuesta, y después con cada commit que se le añade.
- **Sin decir la rama, trabaja dos veces.** El mismo commit cuenta como *push* y como *pull request*. Por eso ponemos `branches: [main]`.
- **Al unir, arranca otra vez.** Unir es enviar un commit a `main`. Conviene: entre la última comprobación y la unión, `main` puede haber cambiado.

### 4 · Que no se pueda unir en rojo

Por ahora, la cruz roja solo avisa. El botón de unir sigue ahí.

Para que mande, se pone una regla: en *Settings*, *Rules*, *Rulesets*, *New ruleset*, *New branch ruleset*. Que valga para la rama principal, que esté en *Active*, y con dos casillas marcadas: *Require a pull request before merging* y *Require status checks to pass*. En la segunda se elige la comprobación por su nombre: `receta`, el del trabajo.

A partir de ahí, si está en rojo, nadie une. Tampoco Ada, si no se guarda una excepción.

:::{note} Con fecha: 25 de diciembre de 2026
En un repositorio público, estas reglas son gratis. En uno privado hace falta un plan de pago.
:::

### 5 · Qué cuesta

:::{note} Con fecha: 25 de diciembre de 2026
- **Repositorio público:** gratis, con los ordenadores normales de GitHub.
- **Repositorio privado:** el plan gratuito incluye 12 dólares al mes. El minuto de Linux cuesta 0,006, así que son unos 2.000 minutos. Windows y macOS gastan más deprisa.
- Si se acaban y no has puesto una tarjeta, **se para**. No te llega una factura.
- `ubuntu-latest` cambia con el tiempo. El día que se escribió esto, en el flujo de este libro era Ubuntu 26.04.
:::

Cada trabajo se redondea al minuto siguiente. El nuestro tarda unos segundos y cuenta como uno. Por eso, en un repositorio privado, lo que más gasta es repetir sin necesidad.

### 6 · Probarlo en tu ordenador

| | En la terminal | En VS Code | En github.com |
|---|---|---|---|
| Crear el flujo | Escribe `.github/workflows/comprobar.yml` y haz un commit | Igual. La extensión *GitHub Actions* avisa de los errores | *Actions*, *New workflow* |
| Ver cómo va | `gh run watch` | La vista de la extensión | *Actions* |
| Leer el fallo | `gh run view --log-failed` | Pulsa el paso | Pulsa el paso |
| Repetirlo | `gh run rerun` | Desde la misma vista | *Re-run jobs* |

Este libro lo usa. Antes de publicarse, un programa mira que no falte ningún visualizador, ningún dato y ningún enlace entre capítulos. Todas las ejecuciones están a la vista, en [la pestaña *Actions* de su repositorio](https://github.com/achanesespigares/git-acinstitut/actions).

::::{div}
:class: afondo
### 7 · A una hora

Hay cosas que se estropean solas. Un enlace a otra web funciona hoy y dentro de un año no. Nadie ha tocado nada, así que ningún *push* lo va a descubrir. Se mira cada cierto tiempo:

```yaml
on:
  schedule:
    - cron: '37 7 * * 1'
      timezone: Europe/Madrid
```

Las cinco casillas son minuto, hora, día del mes, mes y día de la semana. El asterisco es «todos». Aquí: a las 7:37, los lunes.

- **Sin `timezone`, la hora es la universal (UTC).** En España, una o dos horas menos que la del reloj.
- **No es un despertador.** Si GitHub va cargado, se retrasa o se lo salta. A las horas en punto hay más cola: por eso pone 37.
- **Se apaga solo** en un repositorio público si pasan 60 días sin actividad.

### 8 · En varios sitios a la vez

«En mi ordenador funciona» no es una prueba. Con `matrix` se hace el mismo trabajo en cada combinación:

```yaml
jobs:
  receta:
    strategy:
      matrix:
        sistema: [ubuntu-latest, windows-latest, macos-latest]
        python: ['3.12', '3.13', '3.14']
    runs-on: ${{ matrix.sistema }}
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-python@v7
        with:
          python-version: ${{ matrix.python }}
      - run: python comprueba.py cantidades
```

Son 3 × 3 = **9 trabajos**, en nueve ordenadores y a la vez. Lo que va entre `${{ }}` lo rellena GitHub en cada uno.

Se multiplica también el gasto. Añade una lista de cuatro y tienes 36. En un repositorio privado, piénsalo.

### 9 · Los permisos

GitHub le da a cada trabajo una llave de tu repositorio, `GITHUB_TOKEN`, que caduca al terminar. `permissions` dice qué abre:

```yaml
permissions:
  contents: read
```

En cuanto escribes esa línea, **lo que no nombras se queda sin permiso**. Ponla siempre, aunque el flujo funcione sin ella. Si un paso tiene algo malo dentro, solo podrá hacer lo que hayas dejado. El capítulo 14 lo cuenta entero.
::::

## Conexiones

- En Python, `assert` para el programa cuando algo no se cumple. Un flujo es un `assert` para todo el proyecto.
- En matemáticas, comprobar una solución suele ser más fácil que encontrarla. Aquí también: Bruno piensa la receta y la máquina mira si cumple las condiciones.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"python","ruta":"/capitulos/probar-y-depurar","texto":"Escribir pruebas: lo que después se ejecuta solo."},
{"libro":"rust","ruta":"/capitulos/pruebas","texto":"Las pruebas, dentro del propio lenguaje."},
{"libro":"sql","ruta":"/capitulos/restricciones","texto":"Reglas que la base de datos no deja romper, tenga prisa quien tenga."}
]}
```

## La grieta

Las recetas de Ada están comprobadas. Y nadie las lee, porque hay que entrar en un repositorio, encontrar el archivo y saber qué se está mirando.

Su abuela quiere una página web. Con una dirección, y ya está.

El ordenador de GitHub sabe hacer cualquier cosa que se le pida en un paso. ¿Y si uno de los pasos fuera **publicar**?

## Ejercicios

1. **Traduce.** Di en castellano, en una frase de «cuando… haz…», qué hace este flujo:

   ```yaml
   on:
     pull_request:
   jobs:
     apuntes:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v7
         - run: python3 enlaces.py
   ```

2. **La carpeta vacía.** Alguien quita la línea `uses: actions/checkout@v7`. ¿Qué escribirá el paso siguiente?

3. **¿Verde o rojo?** Cada paso termina con el número que se dice. ¿De qué color queda el trabajo, y qué pasos se hacen?
   - a) 0, 0, 0
   - b) 0, 2, 0
   - c) 1, 0, 0

4. **El que siempre dice que sí.** Un programa escribe «HAY 14 ERRORES» en la pantalla, y el flujo sale verde. ¿Por qué? ¿Cómo se arregla?

5. **¿Cuántas veces?** Con `on: [push, pull_request]`, Bruno tiene un *pull request* abierto y envía tres veces a su rama. ¿Cuántas ejecuciones hay? ¿Y con nuestro archivo?

6. **¿Verdadero o falso?**
   - a) El flujo se guarda en los ajustes de GitHub.
   - b) Lo que instala una ejecución sigue ahí en la siguiente.
   - c) Una cruz roja impide unir.
   - d) Si falla el paso 2, el 3 no se hace.

::::{div}
:class: afondo
7. **Escribe el `cron`.** a) Todos los días a las 6:15. b) El día 1 de cada mes a las 9:20. c) Los viernes a las 14:05, hora de Madrid, ¿qué línea hay que añadir?

8. **La cuenta de la matriz.** Dos sistemas, tres versiones de Python y dos idiomas. Cada trabajo tarda 4 minutos, y todos son de Linux. ¿Cuántos trabajos son? ¿Cuánto se gasta por ejecución en un repositorio privado, a 0,006 dólares el minuto?
::::

## Solucionario

1. Cuando alguien abra una propuesta o le añada commits, enciende un Linux, clona el repositorio y ejecuta `enlaces.py`.
2. Que **no encuentra `comprueba.py`**. El programa está en el repositorio, y el repositorio no está en ese ordenador.
3. a) **Verde**, se hacen los tres. b) **Rojo**: se hacen dos, y el tercero no. c) **Rojo**: solo se hace el primero.
4. Porque el programa **termina con un 0**. GitHub no lee lo que escribe. Hay que acabar con otro número cuando haya errores: en Python, `sys.exit(1)`.
5. **Seis**: cada envío cuenta dos veces. Con el nuestro, **tres**.
6. a) **Falso.** Es un archivo del repositorio, con su historia. b) **Falso.** El ordenador es nuevo cada vez. c) **Falso**, si no pones la regla del apartado 4. d) **Verdadero.**

::::{div}
:class: afondo
7. a) `15 6 * * *`. b) `20 9 1 * *`. c) `5 14 * * 5`, y debajo `timezone: Europe/Madrid`.
8. 2 × 3 × 2 = **12 trabajos**. Son 12 × 4 = 48 minutos, y 48 × 0,006 = **0,288 dólares**. Con 12 dólares al mes, unas 41 ejecuciones.
::::
