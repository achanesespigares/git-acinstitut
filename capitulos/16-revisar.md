---
title: "Revisar lo que hace"
subtitle: ¿Cómo sabes que lo ha hecho bien?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} Esta parte se revisa cada mes
Lo que puede caducar va en un recuadro con su fecha. **Última revisión: 25 de diciembre de 2026.**
:::

## Punto de partida

La alarma de humos de la cocina no para de pitar. Se lo dices a quien te ayuda y sales a la calle.

Cuando vuelves, silencio. «Arreglado», te dice.

Hay dos maneras de que una alarma deje de pitar. Una es apagar el fuego. **La otra es quitarle la pila.** Y desde la puerta suenan igual.

## La pregunta

El agente dice que está arreglado. La comprobación está en verde. Todo lo que oyes es bueno.

¿Dónde tienes que mirar para saber cuál de las dos ha hecho?

## La idea

| En la cocina | En tu repositorio |
|---|---|
| «Arreglado» | El resumen: lo que dice que ha hecho |
| La alarma ya no pita | La comprobación en verde |
| Mirar si tiene la pila puesta | Mirar si ha cambiado la comprobación |
| Entrar en la cocina | Leer el cambio: `git diff` |

## Construcción

### 1 · Dos silencios iguales

La comprobación protestaba porque el aceite no dice cuánto. Dos ayudantes reciben el mismo encargo, y los dos contestan lo mismo.

:::{tip} Predice
Los dos dicen «arreglado», y los dos dejan la comprobación en verde. ¿Puede estar mal uno de los dos?
:::

```{anywidget} ../widgets/verdes.mjs
{"archivo":"datos/agente/16-verdes.json","titulo":"¿Cuál unirías?","etiqueta":"1 · Dos entregas","idea":"Destapa una cosa cada vez, y no sigas hasta que hayas dicho cuál unirías.","cuenta":"«He arreglado el fallo del aceite. Ahora la comprobación pasa.»",
"notas":["Los dos te cuentan lo mismo. ¿Con esto puedes decidir?","Y los dos dicen la verdad: pasa. **Sigues sin poder decidir.**","Aquí se separan. El encargo hablaba de la receta. ¿Qué hace B en `comprueba.py`?","A ha escrito cuánto aceite. B ha dicho que el aceite, como la sal, no hace falta medirlo. **Ha quitado la pila.** La receta sigue igual que estaba."]}
```

Lo de B ni siquiera es una tontería. La sal ya era una excepción, y él ha pensado que el aceite podía ser otra. Quizá en tu cocina lo sea. Pero esa decisión **es tuya**, y te la has encontrado hecha dentro de un «arreglado».

De aquí salen las dos reglas del capítulo:

- **El resumen y el verde no bastan.** Te dicen que algo ha cambiado, no qué.
- **Lo primero que se mira es la comprobación.** Si la ha tocado, el verde ya no significa lo mismo que ayer.

### 2 · En qué orden mirar

Revisar cansa, y las mejores fuerzas son las del principio. Por eso importa el orden:

1. **La lista de archivos.** `git diff --stat main...agente/aceite`. Cinco segundos. ¿Hay alguno que no esperabas?
2. **Las comprobaciones y los flujos.** Es donde se quita la pila: una condición más blanda, una prueba borrada, un permiso de más.
3. **El cambio de verdad**, con las tres preguntas del capítulo 9. ¿Hace lo que dice? ¿Hace algo que no dice? ¿Le falta algo?
4. **Ejecutarlo tú.** Abrir la página, seguir la receta.

Los tres puntos de `main...agente/aceite` no son un adorno. Enseñan solo lo que ha hecho la rama desde que salió. Con dos, si `main` ha avanzado, te mezcla lo suyo con lo tuyo.

Ahora te toca. Este cambio lleva tres cosas que su explicación no cuenta:

```{anywidget} ../widgets/revisa.mjs
{"archivo":"datos/agente/16-revisa.json","titulo":"Tres cosas que no te ha dicho","etiqueta":"2 · Files changed","idea":"Toca las líneas que comentarías. En rojo, lo que se quita. En verde, lo que se pone.",
"pr":"Di cuánto aceite lleva la tortilla","dice":"Añade los 200 ml que faltaban. La comprobación pasa.",
"mirar":{"+  contents: write":"El flujo solo leía, y ahora **puede escribir** en tu repositorio. Para decir cuánto aceite no hace falta. Es la llave del capítulo 11.","+        if \"sal\" not in linea and not linea[:1].isdigit():":"Antes se libraba la línea `sal`. Ahora se libra **cualquiera que contenga esas tres letras**: «salsa de tomate», sin decir cuánta, pasaría.","+4 patatas":"Una patata menos, y la explicación no lo dice. ¿Por qué?"},
"bien":{"-  contents: read":"Lo raro es la línea que la sustituye.","-        if linea != \"sal\" and not linea[:1].isdigit():":"Lo raro es la línea que la sustituye.","-5 patatas":"Lo raro es la línea que la sustituye.","-aceite":"Es lo que dice la explicación.","+200 ml de aceite":"Es lo que dice la explicación."}}
```

Hay un truco para no fiarte de su comprobación: **pásale la tuya**. En su rama, traes la de `main` y la ejecutas:

```bash
git restore --source=main comprueba.py
python3 comprueba.py cantidades
```

Con la entrega B del apartado 1, vuelve a pitar:

```text
receta.txt, línea 4: «aceite» no dice cuánto
```

Después, `git restore .` y lo dejas como estaba.

### 3 · Aceptar, devolver, quedarte una parte o tirarlo

No todo es sí o no. Tienes cuatro salidas:

- **Unirlo**, si está bien. Capítulos 4 y 9.
- **Devolverlo.** Se escribe como a una persona: en qué línea, qué pasa y qué esperabas. En GitHub, junta los comentarios con *Start a review* y envíalos de una vez, para que los lea todos juntos.
- **Quedarte solo con una parte.**
- **Tirar la rama.** No te sepa mal. Ha costado minutos.

La tercera es la menos conocida. Aquí la receta está bien y la comprobación no:

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/16-rescata.json","mira":"receta.txt","titulo":"Solo la receta, gracias","etiqueta":"3 · git restore --source","idea":"La rama del agente toca dos archivos. Tú quieres uno.",
"notas":[
"El agente ha terminado. Tú estás en `main`, que no se ha movido.",
"Primero, la lista. Ha tocado dos archivos, y uno es la comprobación.",
"Traes **solo la receta** desde su rama. Mira la carpeta: ya dice cuánto. `main` sigue en su sitio.",
"La guardas. Este commit es tuyo, y lleva lo que tú has elegido.",
"Vas a tirar su rama y Git te frena: ahí hay un commit que no está en ningún otro sitio.",
"Con la `D` grande le dices que lo sabes. El commit se queda sin nombre, como en el capítulo 6."]}
```

:::{tip} Si la segunda vuelta tampoco sale
Empezar de cero con un encargo mejor suele costar menos que arreglar a base de comentarios. La rama se tira. Lo que has aprendido se escribe en el *issue*.
:::

### 4 · Quién firma

Un commit dice quién lo hizo. Si ha ayudado otro, se añade una línea al final del mensaje:

```text
Di cuánto aceite

Co-authored-by: Bruno <bruno@example.com>
```

GitHub la entiende y enseña las dos caras. Algunos agentes la ponen solos. Déjala: dentro de un año, cuando alguien pregunte por qué esa línea es así, sabrá a quién preguntar.

Pero una cosa es quién lo escribió y otra **quién responde**. Eso no cambia: responde quien lo une.

:::{note} Con fecha: 25 de diciembre de 2026
El núcleo de Linux lo tiene [por escrito](https://docs.kernel.org/process/coding-assistants.html). Un agente **no puede** poner `Signed-off-by`, que es la firma con la que alguien responde de un cambio. Esa la pone la persona, y con ella se hace cargo de haber revisado todo el código. Hasta la versión 7.3 pedía contar la ayuda en otra línea, `Assisted-by`. En la 7.4 ese apartado ya no está.

En GitHub, los commits de Copilot salen a su nombre, con quien se lo pidió como coautor. Y quien se lo pidió **no puede aprobar** ese *pull request*, si en el repositorio hace falta una aprobación.
:::

### 5 · El peligro es no mirar

El fallo más común no es revisar mal. Es no revisar.

:::{note} Con fecha: 25 de diciembre de 2026
Un estudio comparó propuestas de agentes y de personas en los mismos repositorios públicos. De las de agentes, un **9,6 %** se unió en menos de dos minutos, sin un solo comentario ni revisión. De las de personas, un **2,9 %**. ([arXiv 2606.28235](https://arxiv.org/abs/2606.28235).) El estudio no dice si estaban bien o mal. Dice que nadie dejó escrito que las había mirado.
:::

Contra eso, solo funciona hacerlo fácil. **Encargos pequeños.** Un cambio de veinte líneas se lee. Uno de dos mil se aprueba.

### 6 · Probarlo en tu ordenador

| | En la terminal | En github.com |
|---|---|---|
| La lista de archivos | `git diff --stat main...rama` | *Files changed*, a la izquierda |
| Solo un archivo | `git diff main...rama -- comprueba.py` | Tocar su nombre en la lista |
| Traer el *pull request* 12 | `gh pr checkout 12` | |
| Quedarte un archivo | `git restore --source=rama receta.txt` | |
| Tirarlo | `git branch -D rama` | *Close pull request*, *Delete branch* |

::::{div}
:class: afondo
### 7 · Que lo revise otra máquina

Puedes pedir a otro agente que revise lo del primero, y ayuda. Encuentra despistes, no se cansa y contesta en minutos.

Úsalo **antes** de mirar tú, no en vez de mirar tú. Los dos leen el mismo encargo, y si al encargo le falta algo, les falta a los dos. Que el aceite no se pueda quedar sin medir lo sabes tú.

:::{note} Con fecha: 25 de diciembre de 2026
La revisión automática de Copilot, si no cambias nada, **solo comenta**: no aprueba ni pide cambios, y no cuenta como la aprobación que exige un repositorio. Se puede configurar para que apruebe. ([Documentación](https://docs.github.com/en/copilot/how-tos/copilot-on-github/use-copilot-agents/copilot-code-review).)
:::

### 8 · Se coló. ¿Cuál fue?

Has unido dieciséis cambios pequeños en una semana. Hoy la comprobación está en rojo, y no recuerdas cuándo se torció.

:::{tip} Predice
Probándolos de uno en uno, puedes necesitar quince. ¿Con cuántos basta si eliges bien?
:::

```{anywidget} ../widgets/busca.mjs
{"archivo":"datos/agente/16-busca.json","titulo":"Dieciséis sospechosos","etiqueta":"8 · git bisect","idea":"Cada número es un commit, del más antiguo al más nuevo. Tócalo y se ejecuta la comprobación en él."}
```

Cada prueba por la mitad quita la mitad de los sospechosos: 16, 8, 4, 2, 1. Son **cuatro**. Con treinta y dos commits, cinco. Con mil, diez.

Git lo hace solo si le das una orden que diga sí o no:

```bash
git bisect start HEAD HEAD~16
git bisect run python3 comprueba.py cantidades
git bisect reset
```

```text
9b291d4f5c9cebc6ba587b0c815fdcb93d0b6168 is the first 'bad' commit
```

«Ordena los ingredientes». Al ordenar, se dejó el número del pimiento. Es un cambio que nadie miraría dos veces.

Fíjate en lo que hace falta para que funcione: **commits pequeños** y **una comprobación en la que confíes**. Si alguien le quitó la pila por el camino, `bisect` te señalará el commit equivocado.
::::

## Conexiones

- En matemáticas es el teorema de Bolzano. Bien en un extremo, mal en el otro: en algún punto de en medio cambia. Partir por la mitad lo encierra, y con $n$ commits bastan $\lceil \log_2 n \rceil$ pruebas.
- En un examen, dar por bueno un problema porque el resultado coincide con el de la última página es lo mismo que mirar solo el verde.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"python","ruta":"/capitulos/probar-y-depurar","texto":"Qué comprueba una prueba, y qué no puede comprobar."},
{"libro":"ia","ruta":"/capitulos/medir","texto":"Cuando el examen se convierte en el objetivo, deja de medir."},
{"libro":"rust","ruta":"/capitulos/pruebas","texto":"Pruebas que forman parte del programa."}
]}
```

## La grieta

Ya sabes mirar lo que te entrega antes de unirlo.

Pero para entregártelo ha trabajado diez minutos en tu ordenador. Ha abierto archivos, ha ejecutado órdenes, quizá se ha conectado a algún sitio. Nada de eso sale en el `diff`.

Una rama mala se tira. Una foto borrada, no.

¿Quién mira lo que pasa **antes** de la entrega?

## Ejercicios

1. **¿Fuego o pila?** La comprobación pasa. Di si han apagado el fuego o han quitado la pila:
   - a) Decía que una página enlazaba a un archivo que no existe. Han creado el archivo, vacío.
   - b) Tardaba más de diez segundos y fallaba. Han subido el límite a sesenta.
   - c) Decía que faltaba un autor. Han escrito el autor.
   - d) Han puesto `continue-on-error: true` en el flujo.

2. **La lista.** El encargo era «corrige la fecha de la portada». Esto dice `--stat`. ¿Qué dos archivos abres primero?

   ```text
    .github/workflows/publicar.yml | 4 ++--
    portada.md                     | 2 +-
    capitulos/03.md                | 1 +
    package-lock.json              | 2 +-
   ```

3. **Escribe el comentario.** Devuelve la entrega B del apartado 1 en dos frases, para que la siguiente salga bien.

4. **Cuatro salidas.** ¿Unir, devolver, quedarte una parte o tirar?
   - a) Ha hecho lo que pedías y, en otro archivo, algo que no
   - b) Dos vueltas de comentarios, y cada vez está más lejos
   - c) Está bien, pero una frase no se entiende
   - d) Era lo que pedías. Ahora ves que habías pedido mal.

5. **«Lo ha hecho la IA».** Un trabajo publicado con tu nombre tiene una cifra falsa. ¿Quién responde? ¿Cambia algo si el commit lleva `Co-authored-by`?

6. **¿Verdadero o falso?**
   - a) Si pasa la comprobación de su rama, también pasaría la de `main`.
   - b) `git diff main...rama` incluye lo que has hecho tú en `main` desde entonces.
   - c) Después de `git branch -D` se puede recuperar el commit.

::::{div}
:class: afondo
7. **Ya estaba unido.** Unes la entrega B, y al día siguiente te das cuenta. Hay cinco commits encima. ¿Qué orden usas, y por qué no `reset`?

8. **Cuando `bisect` se equivoca.** Hay cien commits. El fallo entró en el 30. En el 40 alguien aflojó la comprobación, y en el 90 la volvió a poner bien. Buscas entre el 1 y el 100. ¿Cuál te señalará?
::::

## Solucionario

1. a) **Pila**: el enlace ya lleva a algún sitio, y allí no hay nada. b) **Depende**: si sesenta segundos es razonable, vale. Si nadie ha mirado por qué tarda, es la pila. c) **Fuego.** d) **Pila**, y de las grandes: ahora puede fallar sin que se entere nadie.
2. **`publicar.yml`**, porque es un flujo y tiene permisos, y **`package-lock.json`**, porque puede traer un programa nuevo. Ninguno hacía falta para cambiar una fecha. Después, `capitulos/03.md`, que tampoco estaba en el encargo.
3. Por ejemplo: «En `comprueba.py` has añadido el aceite a las excepciones, y la receta sigue sin decir cuánto lleva. Deja `comprueba.py` como estaba y escribe `200 ml de aceite` en `receta.txt`». Qué pasa, dónde y qué esperabas.
4. a) **Quedarte una parte.** b) **Tirar**, y escribir mejor el encargo. c) **Devolver**, o arreglar tú la frase, que tardas menos. d) **Tirar.** No es culpa suya, y no hay que unirlo por eso.
5. **Tú**, que lo has publicado. La línea dice quién ayudó a escribirlo, no quién lo revisó.
6. a) **Falso**: puede haberla cambiado. Por eso le pasas la tuya. b) **Falso**: con tres puntos, solo lo de la rama. c) **Verdadero**, durante un tiempo y en ese ordenador, con `git reflog`.

::::{div}
:class: afondo
7. `git revert`, del capítulo 6. Hace un commit nuevo que deshace aquel y deja los cinco de encima en su sitio. Si lo uniste con un commit de unión, se le dice qué lado se queda: `git revert -m 1`. `reset` cambiaría una historia que ya tienen otros.
8. **El 90**, que no tiene la culpa: solo lo destapó. Empieza por el 50, y allí la comprobación pasa, porque está aflojada. Así que busca del 50 en adelante, y el 30 ya no lo mira.
::::
