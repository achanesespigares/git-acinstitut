---
title: "Tu perfil como escaparate"
subtitle: ¿Qué ve quien entra dos minutos?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

Detrás de una panadería hay un obrador. Sacos, harina por el suelo, una bandeja que salió mal, tres pruebas de un pan nuevo.

En el escaparate hay tres panes y el nombre.

Nadie engaña a nadie. **El obrador es para trabajar, y el escaparate, para quien pasa.**

## La pregunta

Dani tiene ocho repositorios. Es su obrador, y está bien que lo sea.

Pero su nombre es un enlace. Lo pulsa quien da las prácticas, un profesor, alguien que ha visto un comentario suyo. No le conoce y tiene dos minutos. ¿Qué se lleva?

## La idea

| La panadería | Tu perfil de GitHub |
|---|---|
| El rótulo | Tu nombre, una frase y un enlace |
| Los tres panes de delante | Los repositorios **fijados**. Caben seis |
| El cartelito de cada pan | La descripción y el README de cada uno |
| Las luces encendidas | Los cuadros verdes |
| El obrador | Todo lo demás. Sigue abierto para quien quiera entrar |

No hay que hacer nada nuevo. Hay que **elegir** qué se pone delante.

## Construcción

### 1 · Elige tres

Quien entra trae cuatro preguntas, aunque no las diga. Tú contestas con lo que has fijado.

:::{tip} Predice
Con tres sitios se pueden contestar las cuatro. ¿Con cuáles?
:::

```{anywidget} ../widgets/escaparate.mjs
{"titulo":"El escaparate de Dani","etiqueta":"1 · Tres sitios","idea":"Pulsa un repositorio para fijarlo. Cada uno lleva escrito a qué preguntas contesta. En GitHub caben seis: aquí jugamos con tres.","sitios":3,
"preguntas":{"hace":"¿Qué sabe hacer?","acaba":"¿Termina lo que empieza?","explica":"¿Sabe explicarlo?","equipo":"¿Trabaja con otros?"},
"repos":[
{"nombre":"ejercicios-python","que":"","dice":{},"pega":"cuarenta archivos sin decir qué son. Hay trabajo, y no se ve."},
{"nombre":"tortillas-fiesta","que":"Cuántas tortillas hacen falta para 120 personas. Trabajo de cuatro","dice":{"equipo":"Con tres más. Encontró un fallo en la cuenta y lo dijo bien"}},
{"nombre":"prueba1","que":"","dice":{},"pega":"está vacío."},
{"nombre":"cuenta-patatas","que":"Dices cuántos sois y te hace la compra. En Python, con pruebas","dice":{"hace":"Programa en Python, y comprueba lo que hace"}},
{"nombre":"vscode","que":"Visual Studio Code","dice":{},"pega":"es una copia de un programa muy conocido, y no ha cambiado nada."},
{"nombre":"recetas","que":"Un libro de recetas que se puede leer en el móvil","dice":{"acaba":"Hay una web, se abre y está entera","explica":"Se entiende sin saber nada"}},
{"nombre":"prueba-final-2","que":"","dice":{},"pega":"no se sabe de qué era la prueba."},
{"nombre":"apuntes-fisica","que":"Apuntes con dibujos. Falta la segunda mitad","dice":{"explica":"Los dibujos ayudan"}}],
"notas":["Sin fijar nada, GitHub pone los que él llama *populares*. No sabe cuáles son los tuyos.","Quedan preguntas sin contestar.","**Las cuatro, con tres repositorios.** Los otros cinco siguen ahí."]}
```

De los ocho, cuatro no dicen nada. No porque sean malos: `ejercicios-python` son dos meses de trabajo. **Es que nadie lo ha contado.** Con una frase y un README, ya diría algo.

:::{note} Con fecha: 25 de diciembre de 2026
La guía de GitHub para buscar trabajo recomienda fijar **de tres a cinco** proyectos, y avisa de que quien selecciona suele mirarlos un par de minutos. ([La guía](https://docs.github.com/en/account-and-profile/tutorials/using-your-github-profile-to-enhance-your-resume).) Se fijan desde el perfil, en *Customize your pins*.
:::

### 2 · El cartelito

Para cada uno de los tres, diez minutos:

| Qué | Dónde | Un ejemplo |
|---|---|---|
| Una frase que lo cuente | En el repositorio, la rueda junto a *About* | «Dices cuántos sois y te hace la compra» |
| El enlace a lo que se puede abrir | En el mismo sitio, *Website* | La web del capítulo 12 |
| Las tres primeras líneas del README | `README.md` | Qué es, para quién, cómo se usa |
| Una imagen | En el README | Lo que se ve al usarlo |

La frase cuenta **qué hace por quien lee**. «Proyecto final de Python» habla de ti. «Dices cuántos sois y te hace la compra» habla de lo que hace.

Y lo que ya no tocas, márcalo: *Settings*, *Archive this repository*. Se sigue leyendo, y deja de parecer abandonado.

### 3 · Un README para ti

Hay un repositorio especial. Si se llama **igual que tu usuario**, es público y tiene un `README.md`, sale en lo alto de tu perfil. Dani, que en GitHub es `dani-cuentas`, crea `dani-cuentas/dani-cuentas`:

```markdown
# Hola, soy Dani

Me gusta que las cuentas se entiendan.

**Empieza por aquí:** [¿Cuántas tortillas para 120 personas?](https://github.com/…)
Un trabajo de cuatro. Yo encontré el fallo: 30 de cada 100 no son 30.

Ahora estoy aprendiendo a hacer webs.
```

Cuatro cosas: quién, qué te gusta, **por dónde se empieza** y en qué estás. Lo demás sobra casi siempre: los treinta logotipos, los contadores, las medallas. Quien tiene dos minutos los gasta ahí en vez de en tu trabajo.

### 4 · Los cuadros verdes

Debajo hay un año en cuadritos. Cada día que has hecho algo se pone verde, y cuanto más, más oscuro. Engancha, y tiene sus reglas.

```{anywidget} ../widgets/cuadro.mjs
{"titulo":"¿Pinta un cuadro?","etiqueta":"4 · Un commit de hoy","idea":"No está grabado: aplica las reglas de la documentación de GitHub. Cambia una cosa cada vez.",
"reglas":[{"si":"Con un correo de tu cuenta","no":"Con otro correo","porque":"GitHub no sabe que eres tú. Añade ese correo a tu cuenta y **aparecerá**, aunque el commit sea antiguo."},{"si":"En la rama principal","no":"En otra rama","porque":"Solo cuentan la principal y `gh-pages`. Cuando la unas, contará."},{"si":"En un repositorio tuyo","no":"En un fork","porque":"En una copia no cuenta. Si propones el cambio y lo unen al original, sí."},{"si":"Público","no":"Privado","porque":"Cuenta, y solo lo ves tú. Puedes elegir que se enseñen los privados. Los demás verán que ese día hubo algo, no qué."}],
"notas":["**Se ve.** Y no dice si era una coma o un capítulo.","**No se ve.** El commit está, y Git lo guarda igual. Solo falta el cuadro:"]}
```

Es la explicación de casi todos los «he trabajado y no sale nada». Puede tardar hasta un día. ([Las reglas](https://docs.github.com/en/account-and-profile/reference/profile-contributions-reference).)

Y dos razones para no mirarlos mucho.

**Un cuadro no pesa.** Es el capítulo 19: contar no es leer. Una tarde pensando no pinta nada.

**Y la fecha la escribe quien hace el commit.** Mira:

```text
$ git commit -m "Mi primer programa" --date="1995-06-01T10:00:00"
$ git log --format="%ad · %s" --date=short
1995-06-01 · Mi primer programa
```

En 1995 no existía Git. GitHub usa esa fecha para pintar el cuadro, así que un año entero en verde se hace en una tarde. No lo hagas. Pero recuérdalo cuando mires el de otro, o el de un alumno. Lo que sí tiene una fecha que no pones tú es una *release*, un *pull request* o un DOI.

Descansar los domingos deja huecos. Son huecos buenos.

### 5 · Lo que enseñas sin querer

Cada *commit* lleva tu correo escrito dentro. En una página de un *commit*, añade `.patch` al final de la dirección y ahí está, para cualquiera.

Se arregla en un minuto:

1. En *Settings*, *Emails*, marca *Keep my email addresses private*. GitHub te da otro, algo como `1234567+dani-cuentas@users.noreply.github.com`.
2. Marca también *Block command line pushes that expose my email*. Si se te olvida el paso 3, te para.
3. Díselo a Git:

```bash
git config --global user.email "1234567+dani-cuentas@users.noreply.github.com"
```

Los cuadros siguen saliendo, porque GitHub sabe de quién es. **Vale de ahora en adelante.** Los *commits* de antes ya llevan el otro, y cambiarlos es reescribir la historia. Capítulo 14.

Ya que estás, mira el resto con ojos de desconocido:

- ¿Hace falta tu apellido? ¿Y tu ciudad, y tu instituto? **Si eres menor, no.** Una frase y un buen repositorio dicen más.
- ¿Hay algo de otras personas? Nombres de compañeros, fotos, correos.
- ¿Queda alguna clave en la historia? Capítulo 14.

### 6 · Tres escaparates

| Si eres | Pon delante | Lo que sobra |
|---|---|---|
| Estudiante | Un programa que se pueda usar, un trabajo en grupo, algo publicado | Los ejercicios del curso, uno por uno |
| Docente | Un libro o unos apuntes que se abran en el móvil, un enunciado que otro pueda reutilizar | Los repositorios de tus alumnos. **Esos no se enseñan** |
| Investigador | El código de un artículo, con su DOI y cómo repetirlo | Quince carpetas `analisis-v3` |

En los tres es la misma pregunta: **¿qué puede hacer quien entra?** Usarlo, leerlo, repetirlo. Si puede hacer algo, vuelve.

### 7 · Probarlo

| Mira | Cómo |
|---|---|
| Lo que ve un desconocido | Tu perfil en una ventana privada, sin la sesión abierta |
| Lo que se entiende en dos minutos | Enséñaselo a alguien, con un reloj, y que te cuente qué haces |
| Qué correo llevan tus *commits* | `git log -1 --format="%an <%ae>"` |
| Si hay enlaces rotos | Púlsalos en el móvil |

::::{div}
:class: afondo
### 8 · Tu página

Si el repositorio se llama `usuario.github.io`, lo que publiques con Pages sale en la raíz: `https://dani-cuentas.github.io/`. Los demás cuelgan de ahí, `…/recetas/`. Es el capítulo 12.

Sirve para lo que no cabe en un perfil: contar un proyecto despacio, juntar lo que está en varios sitios. Y puede llevar tu dominio. Con uno propio, el día que cambies de herramienta **la dirección sigue siendo tuya**.

### 9 · Si publicas investigación

- **ORCID** es un número para una persona, como el DOI para un trabajo. Distingue a los tres A. García de tu departamento. En los ajustes de tu perfil de GitHub se puede conectar, y sale verificado.
- **`CITATION.cff`** en cada repositorio que quieras que se cite, y una versión en Zenodo. Capítulo 13.
- Fija el código del artículo, y en la descripción pon el título. Es lo que buscará quien venga de leerlo.
::::

## El libro en veinte frases

| | |
|---|---|
| [1](01-commit.md) | Un *commit* es una foto de la carpeta entera, no una lista de cambios. |
| [2](02-zonas.md) | Preparas lo que quieres guardar, y guardas solo eso. |
| [3](03-rama.md) | Una rama es un nombre. No cuesta nada. |
| [4](04-unir.md) | Para unir dos versiones hace falta una tercera: la última que tenían en común. |
| [5](05-conflicto.md) | Un conflicto no es un error. Es una pregunta que solo puedes contestar tú. |
| [6](06-deshacer.md) | Lo que has guardado casi siempre vuelve. Lo que no, casi nunca. |
| [7](07-readme.md) | El README es lo primero que se lee, y a veces lo único. |
| [8](08-viajar.md) | Viaja lo guardado, y cuando tú lo dices. |
| [9](09-pull-request.md) | Un *pull request* propone. No impone. |
| [10](10-issues.md) | Lo que falta se apunta donde lo vean los demás. |
| [11](11-actions.md) | Lo que se comprueba siempre igual, que lo compruebe un flujo. |
| [12](12-pages.md) | Pages enseña una carpeta en una dirección. Nada más. |
| [13](13-versiones.md) | Una web enseña lo último. Un DOI, esta y no otra. |
| [14](14-secretos.md) | Una clave que se ha escapado se cambia. Borrarla no basta. |
| [15](15-encargar.md) | Lo que no pone en el encargo no lo puedes reclamar. |
| [16](16-revisar.md) | Que esté en verde no quiere decir que esté bien. |
| [17](17-permisos.md) | Un cartel no es un cierre. |
| [18](18-primer-libro.md) | Un libro es una carpeta con un orden. |
| [19](19-clase.md) | La historia se lee. No se cuenta. |
| [20](20-perfil.md) | Pon delante tres cosas acabadas. |

## Conexiones

- En un problema bien escrito, el resultado va recuadrado y las cuentas están debajo, para quien quiera verlas. Un perfil es eso.
- Un índice elige. Un inventario lo pone todo. **Quien llega necesita un índice.**

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"ia","ruta":"/capitulos/documentos","texto":"Lo que otros pueden encontrar en lo que has publicado."},
{"libro":"r","ruta":"/capitulos/informes-quarto","texto":"Un análisis que cualquiera puede abrir y repetir."},
{"libro":"python","ruta":"/capitulos/especificacion","texto":"Decir qué hace algo, en una frase, para quien no lo ha escrito."}
]}
```

## La última grieta

Empezamos con una foto de la mesa y cuatro cosas escritas por detrás: quién, cuándo, qué ha pasado y detrás de qué foto va.

Todo lo que ha venido después sale de ahí. Una rama es un nombre para una foto. Unir es mirar tres. Un *pull request* es enseñar las tuyas antes de ponerlas en el montón. Publicar es dejar que otros las vean.

Queda una cosa que ninguna herramienta decide por ti, y es la única que importa: **qué vas a cocinar**.

## Ejercicios

1. **¿Fijado o no?** Di si lo pondrías delante, y qué le falta.
   - a) Un programa que funciona, sin README
   - b) Una web publicada, con su descripción
   - c) Un *fork* de un proyecto famoso, sin cambios
   - d) Un *fork* en el que arreglaste un fallo, y lo aceptaron

2. **La frase.** Reescribe estas descripciones para que cuenten qué hace por quien lee:
   - a) «Trabajo de Tecnología de 2.º»
   - b) «Mi primer proyecto en Python!!!»
   - c) «Repositorio de apuntes»

3. **¿Por qué no sale?** Ada ha trabajado toda la semana y no hay ni un cuadro verde. Da tres motivos posibles y cómo mirar cada uno.

4. **Ojos de desconocido.** Abre tu perfil en una ventana privada, dos minutos, con reloj. Escribe qué sabrías de ti. ¿Qué cambiarías primero?

5. **Un año en verde.** Alguien te enseña un perfil sin un solo hueco. ¿Qué sabes de esa persona? ¿Qué mirarías?

6. **¿Verdadero o falso?**
   - a) Un *commit* que no pinta un cuadro se ha perdido.
   - b) Escondiendo el correo, desaparece también de los *commits* antiguos.
   - c) Lo que no está fijado no se puede encontrar.
   - d) Para tener un README en el perfil hace falta un repositorio con tu nombre de usuario.

::::{div}
:class: afondo
7. **Dos ordenadores.** En casa, los *commits* de Bruno pintan cuadros. En el instituto, no. Los envía al mismo repositorio y a la misma rama. ¿Qué pasa? Da dos maneras de arreglarlo, y di cuál arregla también los de antes.

8. **La prueba.** Necesitas demostrar que un trabajo tuyo estaba hecho el 3 de marzo. ¿Por qué no sirve la fecha del *commit*? ¿Qué usarías en su lugar?
::::

## Solucionario

1. a) **Sí**, en cuanto tenga README: ahora no dice nada. b) **Sí.** c) **No**: no hay nada tuyo. d) **Sí**, y en la descripción di qué arreglaste. Enseña que trabajas con otros mejor que casi nada.
2. Por ejemplo: a) «Una lámpara que se enciende sola al anochecer. Planos y programa». b) «Te hace la lista de la compra a partir del menú de la semana». c) «Física de 2.º de Bachillerato en veinte dibujos». Si no sabes qué hace el proyecto, no puedes escribirla. **Eso también es una respuesta.**
3. El correo no es de su cuenta: `git log -1 --format="%ae"`. Trabaja en una rama que aún no ha unido: `git branch`. Está en un *fork*, o en un repositorio privado: lo pone junto al nombre. O no ha enviado nada: `git status`.
4. No hay una respuesta. Lo que más veces falta es **por dónde empezar**.
5. Que ha hecho algo cada día, o que lo ha escrito una tarde. De cómo trabaja, nada. Miraría un repositorio fijado y leería un cambio.
6. a) **Falso**: está en la historia. b) **Falso**: vale de ahora en adelante. c) **Falso**: está en la pestaña *Repositories*. d) **Verdadero.**

::::{div}
:class: afondo
7. En el instituto, Git tiene otro correo. Una: cambiar `user.email` en ese ordenador. Arregla los de ahora en adelante. Otra: añadir ese correo a su cuenta de GitHub. **Arregla también los de antes**, porque el dibujo se rehace. Si el correo es del centro, mejor preguntar primero.
8. Porque la escribe quien hace el *commit*. Sirve algo con una fecha que ponga **otro**: un DOI de Zenodo, una *release*, un *pull request*, un correo enviado. Cuanto menos dependa de ti quien la guarda, mejor.
::::
