---
title: "GitHub en clase"
subtitle: ¿Quién ha hecho qué, y cómo lo corriges?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

Llega la tortilla a la mesa. Está buena.

La han hecho entre cuatro. Uno peló las patatas, otra las cortó, una se dio cuenta de que faltaba sal. Otro llegó al final y la puso en el plato.

**En la tortilla no se ve nada de eso.**

## La pregunta

Un trabajo en grupo es esa tortilla. Entregan un documento, y hay cuatro nombres en la portada.

En un repositorio está la historia: quién escribió cada línea y cuándo. ¿Se puede leer ahí quién ha trabajado? ¿Se puede poner una nota con eso?

## La idea

| En la cocina | En un repositorio |
|---|---|
| El plato | El documento final |
| Una cámara en la cocina | La historia: `git log`, `git blame` |
| Contar cuántas veces abre cada uno la nevera | Contar *commits* |
| Preguntar «¿y esto por qué lo hiciste así?» | Leer un cambio con quien lo hizo |

La historia sirve de mucho. **Lo que no sirve es contarla.** Vamos a verlo.

## Construcción

### 1 · Cuatro personas, un trabajo

Ada, Bruno, Carla y Dani tienen que calcular cuántas tortillas hacen falta para la fiesta. Hay un repositorio y diecinueve *commits*. Están escritos por nosotros. Los números los ha sacado Git.

:::{tip} Predice
Antes de tocar nada: si pones la nota según quién tiene más *commits*, ¿a quién se la pones más alta?
:::

```{anywidget} ../widgets/grupo.mjs
{"archivo":"datos/clase/19-grupo.json","titulo":"¿Quién ha trabajado más?","etiqueta":"1 · El mismo trabajo","idea":"Cuatro maneras de medir lo mismo. En vino, quién gana en cada una. Deja «Leer los commits» para el final.",
"notas":{"commits":"Gana **Carla**, con diez. Es lo primero que enseña GitHub, y lo primero que se mira.","mas":"Gana **Bruno**, y de largo. Con un solo *commit*, el día antes de entregar, a las once de la noche.","quedan":"Gana **Ada**. Es lo que dice `git blame`: de quién es cada línea del documento **final**. De las 43 que escribió Bruno quedan seis.","dias":"Gana **Ada** otra vez: siete días distintos. Los demás, uno. O eso parece.","leer":"Los diez de Carla son retoques de una tarde, y dos se anulan entre sí. El de **Dani**, que no ganaba en nada, corrige la cuenta: sin él, el trabajo estaba mal. Y estuvo con Ada el día de los datos."}}
```

Cada medida tiene un ganador, y ninguna ha visto a Dani. Su cambio vale más que la página de Bruno, y para saberlo **hay que leerlo**.

Hay otra razón para no contar. En cuanto digas «miraré los *commits*», tendrás muchos *commits*. Lo que se mide se hincha, y deja de medir.

### 2 · Para qué sí

Para tres cosas, y las tres son conversaciones:

- **A mitad del trabajo.** Un vistazo a la historia te dice qué grupo no ha empezado. Todavía estás a tiempo.
- **Al corregir.** «Enséñame el cambio del que estás más contento, y cuéntame por qué». Quien lo ha hecho sabe contestar.
- **Cuando hay un conflicto.** «Yo lo hice todo». Se abre la historia, se mira entre todos, y casi siempre basta.

Díselo el primer día: qué vas a mirar, y que no vas a contar. Y enséñales a firmar juntos. Si dos trabajan en una pantalla, en la última línea del mensaje va `Co-authored-by:` con el nombre y el correo del otro. GitHub se lo apunta a los dos.

### 3 · Cómo lo montas

Hay cuatro montajes razonables. Pulsa lo que necesites y mira cuál aguanta.

```{anywidget} ../widgets/elige.mjs
{"titulo":"¿Qué montaje te sirve?","etiqueta":"3 · Pide y mira","idea":"No mide nada: aplica las reglas de GitHub y de Git. Cuando un montaje no cumple algo, dice por qué.",
"pide":{"ver":"Que los compañeros no lo vean","red":"Que no esté en Internet","linea":"Comentar línea a línea en la web","comp":"Que se compruebe solo","cambio":"Cambiar el enunciado a mitad","cuenta":"Que no haga falta una cuenta"},
"formas":[
{"nombre":"Uno para toda la clase","como":"Un repositorio privado. Cada grupo, en su rama o en su carpeta.","no":{"ver":"todos ven las ramas de todos","cuenta":"cada uno necesita la suya"},"si":{"linea":"en el *pull request* de cada grupo","cambio":"está en `main`, y lo traen con un `pull`"}},
{"nombre":"Una copia del tuyo","como":"Tu enunciado, público. Cada uno hace su *fork* y te envía un *pull request*.","no":{"ver":"la copia de algo público es pública","red":"cualquiera la encuentra","cuenta":"cada uno necesita la suya"},"si":{"comp":"en el *pull request*. A quien colabora por primera vez se lo tienes que aprobar","cambio":"en su copia, *Sync fork*"}},
{"nombre":"Uno privado para cada uno","como":"Salen todos de una plantilla tuya. Solo lo veis tú y quien lo hace.","no":{"cambio":"nace con una historia nueva, que no tiene nada en común con la tuya","cuenta":"cada uno necesita la suya"},"si":{"comp":"en privado gasta minutos de Actions, capítulo 11"}},
{"nombre":"Git sin GitHub","como":"Trabajan en su ordenador y entregan un archivo por donde siempre.","no":{"linea":"no hay web donde comentar. Escribes en el archivo y se lo devuelves","comp":"las ejecutas tú, en tu ordenador"},"si":{"cambio":"les mandas otro archivo, y lo traen con un `pull`"}}],
"notas":["Los cuatro sirven para algo. Empieza por lo que **no puedes ceder**.","Queda uno.","# te sirven. Quédate con el que sepas explicar en cinco minutos.","Ninguno lo cumple todo. Algo tienes que ceder, y es mejor saberlo ahora que en noviembre."]}
```

Fíjate en dos parejas. «Que no haga falta una cuenta» y «comentar en la web» no van juntas. Y si cada uno tiene el suyo en privado, el enunciado se cambia mal. **Pruébalo tú primero** con un repositorio de mentira.

:::{note} Con fecha: 25 de diciembre de 2026
**GitHub Classroom ya no existe.** Era la herramienta de GitHub que repartía un repositorio a cada alumno. Se retiró el 28 de agosto de 2026. Las cuentas y los repositorios que se crearon con ella siguen ahí. ([El anuncio](https://github.com/orgs/community/discussions/205975).)

Muchas guías, y alguna página de la documentación de GitHub, todavía te mandan a ella. GitHub nombra dos alternativas: **Classroom 50**, gratuita y abierta, y **Codio**, de pago. No las hemos probado. Lo que hay en este capítulo funciona solo con Git y con GitHub.

Si das clase, puedes pedir gratis el plan *Team* para tu organización. ([GitHub Education para docentes](https://docs.github.com/en/education/about-github-education/github-education-for-teachers/about-github-education-for-teachers).)
:::

### 4 · Entregar sin cuenta

Es el cuarto montaje, y casi nadie lo conoce. Git sabe meter **un repositorio entero, con su historia, en un solo archivo**:

```text
$ git bundle create ada.bundle main
```

Ada lo entrega como entregaría un PDF. Tú lo abres con la orden de siempre:

```text
$ git clone -b main ada.bundle ada
$ cd ada
$ git log --oneline
```

Y ahí está la historia, con todos los cambios. Puedes escribir tus correcciones, hacer un *commit* y devolverle otro archivo. Ella lo trae con `git pull vuelta.bundle main`.

No hay web, ni cuentas, ni datos de nadie en otro sitio. Para empezar con un grupo de quince años, basta y sobra.

### 5 · Las cuentas, la edad y los datos

:::{note} Con fecha: 25 de diciembre de 2026
- **GitHub pide 13 años**, y cumplir la ley de tu país si pide más. ([Condiciones](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service).)
- **En España**, un menor puede dar por sí mismo permiso para que se traten sus datos desde los **14**. Por debajo, lo dan sus padres o tutores. (Ley Orgánica 3/2018, [artículo 7](https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673#a7).) Un proyecto de ley quería subirlo a 16, y [caducó el 6 de octubre de 2026](https://www.congreso.es/es/proyectos-de-ley?p_p_id=iniciativas&p_p_lifecycle=0&p_p_state=normal&p_p_mode=view&_iniciativas_mode=mostrarDetalle&_iniciativas_legislatura=XV&_iniciativas_id=121%2F000052) al disolverse las Cortes.
- **El centro responde** de proteger los datos de sus alumnos cuando publica algo en Internet. (La misma ley, [artículo 92](https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673#a9-4).)

Esto no es un consejo legal. **Antes de pedir a nadie que se abra una cuenta, habla con tu centro.**
:::

Lo que sí depende de ti:

- **Privado**, mientras no haya una razón para lo contrario. Se puede abrir después. Al revés, quien lo haya copiado se lo queda.
- Que el nombre de usuario **no sea nombre, apellidos y colegio**.
- Que escondan el correo. Está en el capítulo 20, y se hace en un minuto.
- **Las notas, nunca en el repositorio.** Ni en un comentario. Los comentarios son sobre el trabajo.
- Que quien no quiera cuenta tenga otra manera de entregar. El apartado 4.

### 6 · Corregir donde está la frase

Lo mejor que tiene GitHub para dar clase es del capítulo 9: comentar **una línea**, y proponer cómo quedaría.

Hay un problema. Para comentar hace falta un *pull request*, y si trabajan directamente en `main` no hay ninguno. El arreglo es una rama que se queda quieta en el primer *commit*:

```bash
git branch inicio "$(git rev-list --max-parents=0 HEAD)"
git push origin inicio
gh pr create --base inicio --head main --title "Correcciones" --body ""
```

Sale un *pull request* con **todo lo que vino después del primer commit**. Crece solo con cada envío, y ahí comentas. No se une nunca: está para hablar.

Y tres costumbres que cambian cómo se recibe:

- Una pregunta antes que una corrección: «¿de dónde sale el 39?».
- Pocos comentarios. Con cuarenta, no se lee ninguno.
- **Uno, por lo menos, en algo que esté bien.** Y que diga por qué.

### 7 · Que lo mecánico se corrija solo

Un flujo de Actions puede mirar lo que no necesita criterio: que el programa funcione, que la cuenta dé 195, que no falte un apartado. El alumno se entera en un minuto, y no el jueves. Tú te quedas con lo interesante.

Dos avisos.

**La comprobación está en su repositorio, así que puede cambiarla.** Es la entrega B del capítulo 16. Al corregir, compárala con la tuya:

```text
$ git fetch https://github.com/mi-clase/tortillas main
$ git diff FETCH_HEAD HEAD -- comprueba.py .github
-assert patatas == 195
+assert patatas
```

Si no sale nada, no la ha tocado. Da igual que las dos historias no tengan nada en común: `diff` compara archivos.

**Y una cruz roja no es una nota.** Dice que falta algo, no lo que ha aprendido.

### 8 · ¿Y si lo ha hecho una IA?

La historia ayuda, menos de lo que parece. Un trabajo que aparece entero en un *commit*, la última noche, pide una conversación. También puede ser de alguien que escribe en papel, o que no sabía que tenía que guardar antes.

Al revés tampoco prueba nada. Un agente puede dejar *commits* pequeños y bien explicados. Y las fechas se pueden escribir a mano: lo verás en el capítulo 20.

**La historia no acusa ni absuelve. Sirve para preguntar.** Quien ha hecho el trabajo puede explicar un cambio suyo elegido por ti. Si lo ha hecho con una IA y sabe explicarlo, la pregunta ya es otra: qué le habías dejado usar. Eso se dice el primer día, en el README del enunciado.

### 9 · Probarlo en tu ordenador

| Quieres | Escribes |
|---|---|
| Cuántos *commits* tiene cada uno | `git shortlog -sn --no-merges` |
| Leer los de una persona | `git log --author=Dani -p` |
| De quién es cada línea | `git blame trabajo.md` |
| Lo que ha pasado esta semana | `git log --since="1 week ago"` |
| Entregar un repositorio en un archivo | `git bundle create ada.bundle main` |

::::{div}
:class: afondo
### 10 · Veinticinco repositorios de una vez

Es el tercer montaje, a mano. Hace falta una organización, un repositorio marcado como plantilla en *Settings*, *Template repository*, y un archivo con los usuarios, uno por línea:

```bash
for usuario in $(cat alumnos.txt); do
  gh repo create "mi-clase/tortillas-$usuario" --private --template mi-clase/tortillas
  gh api -X PUT "repos/mi-clase/tortillas-$usuario/collaborators/$usuario" -f permission=push
done
```

A cada uno le llega una invitación, y entra **solo en el suyo**. Mejor así que metiéndolos en la organización: quien no es miembro no ve nada más.

No lo hemos ejecutado, porque crea repositorios de verdad. Está escrito con la documentación de [`gh repo create`](https://cli.github.com/manual/gh_repo_create) y de [los colaboradores](https://docs.github.com/en/rest/collaborators/collaborators). **Pruébalo con un usuario antes que con veinticinco.**

El enunciado cambia en marzo, y ya no comparten historia. Lo más limpio es decirlo en un *issue* en cada uno, con el mismo bucle y `gh issue create`.

### 11 · Una persona, dos nombres

Ada trabaja en el instituto y en casa. En cada ordenador puso el nombre a su manera:

```text
$ git shortlog -sne
     3  Ada <ada@example.com>
     2  ada soler <ada.casa@example.com>
     1  Bruno <bruno@example.com>
```

No hace falta tocar la historia. Con un archivo `.mailmap` en la raíz, que dice quién es quién:

```text
Ada Soler <ada@example.com>
Ada Soler <ada@example.com> <ada.casa@example.com>
```

```text
$ git shortlog -sne
     5  Ada Soler <ada@example.com>
     1  Bruno <bruno@example.com>
```

Otra razón más para no poner notas contando: a quien trabaje en dos ordenadores le faltará la mitad.
::::

## Conexiones

- En estadística, una media resume muchos números en uno y pierde por el camino quién era quién. Contar *commits* es lo mismo. **Todo resumen esconde algo, y conviene saber qué.**
- En un problema de física, el resultado puede estar bien por casualidad. Por eso se corrige el desarrollo. Una historia es el desarrollo de un documento.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"ia","ruta":"/capitulos/aula","texto":"Qué pedir en clase cuando la respuesta la puede escribir una máquina."},
{"libro":"ia","ruta":"/capitulos/medir","texto":"Lo que se gana y lo que se pierde al resumir en un número."},
{"libro":"sql","ruta":"/capitulos/transacciones","texto":"Varios trabajando a la vez sobre lo mismo, sin pisarse."}
]}
```

## La grieta

Dani ha terminado el curso. Tiene ocho repositorios: el trabajo de la tortilla, unos ejercicios, tres pruebas a medias.

Alguien que no sabe quién es pulsa en su nombre. Tiene dos minutos.

¿Qué ve?

## Ejercicios

1. **¿Qué medida lo ve?** Commits, líneas escritas, líneas que quedan, días, o ninguna:
   - a) Alguien que pega un texto muy largo de golpe
   - b) Alguien que trabaja un rato cada tarde
   - c) Alguien que en una reunión convence al grupo de cambiar de método
   - d) Alguien que parte cada cambio en diez

2. **Elige el montaje.**
   - a) Alumnos de trece años. El centro no quiere cuentas
   - b) Un trabajo en grupo en el que quieres que se ayuden entre grupos
   - c) Una práctica individual que se corrige sola, con treinta alumnos

3. **¿Qué le escribes?** En el trabajo de un alumno pone «Hacen falta 38 tortillas», sin explicar de dónde sale. Escribe el comentario. Una frase.

4. **Bruno protesta.** «He escrito más que nadie, está en la historia». ¿Qué le enseñas? ¿Qué le preguntas?

5. **Díselo el primer día.** Escribe las tres frases que pondrías en el README del enunciado sobre la historia: qué vas a mirar, qué no, y qué se puede usar.

6. **¿Verdadero o falso?**
   - a) `git blame` dice quién ha trabajado más.
   - b) Un *fork* de un repositorio público se puede hacer privado.
   - c) Si la comprobación está en verde, el trabajo está bien.
   - d) Se puede entregar una historia de Git sin tener cuenta en ningún sitio.

::::{div}
:class: afondo
7. **La plantilla cambia.** Has repartido veinticinco repositorios desde una plantilla. Encuentras una errata en el enunciado. ¿Por qué no pueden traerla con un `pull`? Da dos maneras de resolverlo.

8. **Haz trampa tú.** Tienes un trabajo terminado y quieres que parezca hecho en un mes. ¿Cómo? ¿Qué pregunta te pillaría?
::::

## Solucionario

1. a) **Líneas escritas.** b) **Días.** c) **Ninguna**: no hay *commit* de una conversación, salvo que lo escriban. d) **Commits.** Las cuatro miden algo, y a c) solo se llega preguntando.
2. a) **Git sin GitHub**, con `git bundle`. b) **Uno para toda la clase**: que se vean es justo lo que buscas. c) **Uno privado para cada uno**, desde una plantilla, con Actions.
3. Algo como «¿De dónde sale el 38? Enséñame la cuenta». Con eso, él encuentra el fallo de Dani. Si escribes «son 39», lo has encontrado tú.
4. Que es verdad, y que de las 43 líneas quedan seis. Y le preguntas por qué: qué quería contar, y qué le dijo el grupo. Quizá nadie le explicó que la historia de la tortilla no hacía falta. Eso también es información, y no es sobre Bruno.
5. Por ejemplo: «Leeré vuestra historia para saber cómo habéis trabajado. No contaré *commits* ni líneas. Podéis usar una IA para revisar el texto, y tenéis que saber explicar cualquier cambio que os señale».
6. a) **Falso**: dice de quién es cada línea que queda. b) **Falso**: la copia de uno público es pública. c) **Falso**: está en verde lo que has preguntado. d) **Verdadero.**

::::{div}
:class: afondo
7. Porque el repositorio que sale de una plantilla nace con un primer *commit* suyo, sin ninguno en común con el tuyo. Git no sabe desde dónde comparar. Una manera: un *issue* en cada uno que lo cuente. Otra: que el enunciado **no esté en la plantilla**, solo un enlace a un repositorio tuyo que sí puedes cambiar.
8. Partes el trabajo en trozos y haces un *commit* de cada uno con `--date`. En `git log` queda perfecto. Te pillaría cualquier pregunta sobre el camino: «¿qué probaste antes de esto y no funcionó?». En una historia inventada **nadie se equivoca**.
::::
