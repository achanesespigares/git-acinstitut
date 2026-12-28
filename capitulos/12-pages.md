---
title: "Pages: de archivos a una web"
subtitle: ¿Cómo lo lee alguien que no sabe qué es un repositorio?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

Quien se sienta a la mesa ve el plato. No ve la cocina, ni las peladuras, ni la receta con manchas de aceite.

La cocina hace falta. Pero no se sirve.

## La pregunta

Tu repositorio es la cocina: archivos, historia, borradores, conversaciones.

¿Cómo se saca de ahí un plato, una página que cualquiera abra en el móvil? ¿Y cómo se consigue que, cuando cambie la receta, cambie el plato?

## La idea

*GitHub Pages* coge **una carpeta de archivos y la enseña en una dirección**. Nada más.

| En el restaurante | En GitHub |
|---|---|
| La cocina | El repositorio: lo que **tú escribes** |
| Cocinar | **Construir** la web. A veces no hace falta |
| El plato | Los archivos que se publican: HTML, imágenes, estilos |
| La mesa | La dirección: `https://ada.github.io/tortilla/` |

Los archivos se entregan tal como están. No hay ningún programa tuyo funcionando al otro lado: ni base de datos, ni contraseñas, ni cestas de la compra. Para apuntes, un libro, un portafolio o unos visualizadores, sobra.

## Construcción

### 1 · La web más pequeña

Un archivo que se llame `index.html`, en `main`:

```html
<!doctype html>
<html lang="es">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>La tortilla de Ada</title>
<h1>Tortilla</h1>
<p>Cuatro huevos, cinco patatas y sal.</p>
<img src="foto.jpg" alt="Una tortilla recién hecha">
</html>
```

Y tres pulsaciones. En *Settings*, *Pages*: en *Source*, *Deploy from a branch*. Abajo, la rama `main` y la carpeta `/ (root)`. Y *Save*.

Suele ser cosa de un minuto, y la página está en su dirección. Cada vez que envíes algo a `main`, se actualiza sola.

`index.html` es el nombre que se busca cuando alguien pide una dirección sin decir qué archivo. Si no está, GitHub prueba con `index.md` y con `README.md`, y los convierte en página. Así que un repositorio con un buen README **ya casi es una web**.

### 2 · En qué dirección sale

:::{tip} Predice
La página de Ada pone `src="/foto.jpg"`, con una barra delante. La mira en su ordenador, con un servidor local (apartado 7), y se ve. ¿Y publicada?
:::

```{anywidget} ../widgets/direccion.mjs
{"titulo":"La dirección, y lo que cuelga de ella","etiqueta":"2 · usuario.github.io","idea":"Cambia los nombres por los tuyos. Lo de abajo lo resuelve tu propio navegador.","usuario":"ada","repositorio":"tortilla"}
```

- **Cada repositorio tiene su carpeta.** Ada puede tener cien webs, una por repositorio.
- **Uno es especial.** Si el repositorio se llama como tu dirección, `ada.github.io`, sale en la raíz, sin nada detrás. Pruébalo. Es el sitio de tu página personal.
- **La barra de delante quiere decir «desde la raíz».** En `ada.github.io/tortilla/`, la raíz es `ada.github.io/`, y ahí no hay ninguna foto. Escribe los enlaces **sin barra** y funcionarán en todas partes.

Es el fallo más común: «en mi ordenador se ve y en internet no». El segundo más común son las mayúsculas. Para un servidor, `Foto.jpg` y `foto.jpg` son dos archivos.

### 3 · Cuando hay que cocinar

Este libro no está escrito en HTML. Son archivos de Markdown, como los del capítulo 7, y un programa los convierte en páginas. Alguien tiene que ejecutarlo cada vez.

Ya sabes quién. **Publicar es un flujo como los del capítulo 11**, con dos pasos especiales al final: guardar la web y ponerla en su sitio.

Este es el de verdad. Es la publicación de este libro del 25 de diciembre de 2026, con los segundos que tardó cada paso y lo que escribió.

```{anywidget} ../widgets/accion.mjs
{"archivo":"datos/acciones/12-libro.json","titulo":"Así se publicó este libro","etiqueta":"3 · Construir y publicar","idea":"Dos trabajos, en dos ordenadores. El segundo espera al primero.",
"variantes":[{"nombre":"","ejecucion":0,"notas":[
"Llega un commit a `main`. También se puede lanzar a mano: es lo que añade `workflow_dispatch`.",
"El ordenador está vacío. Se clona el repositorio.",
"La comprobación del libro. Si algo falta, el flujo se para **aquí**, y la web se queda como estaba.",
"Hace falta Node, un programa para ejecutar JavaScript. Ya venía en el ordenador, así que no tarda nada.",
"Se instala MyST, el que convierte el Markdown.",
"**Cocinar.** De 12 archivos de texto salen 12 páginas.",
"Los datos de los visualizadores se copian al lado de las páginas.",
"Le pregunta a GitHub cómo está puesto Pages en este repositorio.",
"La web, en un paquete: 6,4 MB. **El primer ordenador acaba aquí y desaparece**, con todo lo que tenía. Solo queda el paquete.",
"Otro ordenador coge el paquete y lo pone en su dirección. No sabe cocinar ni le hace falta. **Desde el commit, 49 segundos.**"]}]}
```

[Esa misma ejecución está en GitHub](https://github.com/achanesespigares/git-acinstitut/actions/runs/51692769495), con el registro completo si has entrado en tu cuenta.

Para usar un flujo propio, en *Settings*, *Pages*, *Source*, se elige *GitHub Actions* en lugar de la rama.

### 4 · Se corrige en la cocina

Lo publicado **no está en tu repositorio**. En el de este libro no hay ni una página HTML: se hacen cada vez y no se guardan.

| Este libro, ese día | Lo que se escribe | Lo que se publica |
|---|---|---|
| El capítulo 3 | 15 kB de Markdown | 177 kB de HTML |
| El libro | 12 archivos de texto, más los visualizadores y sus datos | 653 archivos, 22 MB |

De ahí sale una regla. Si la web tiene una errata, no se toca la web: **se corrige el archivo y se vuelve a construir**. Lo contrario dura hasta el siguiente *push*.

Y una ventaja. Si la web se rompe, la de ayer se puede volver a hacer. Está en la historia todo lo que hace falta.

### 5 · Con tu propio dominio

`ada.github.io/tortilla` funciona. `recetas.ada.com` se recuerda mejor. El dominio se compra aparte, y se pone en cuatro pasos:

1. **Primero, en GitHub.** *Settings*, *Pages*, *Custom domain*: `recetas.ada.com`, y *Save*.
2. **Después, donde compraste el dominio.** Se añade un registro que dice «esto lo atiende GitHub»:

   | Tipo | Nombre | Apunta a |
   |---|---|---|
   | `CNAME` | `recetas` | `ada.github.io` |

3. **Espera.** Suele ser cosa de minutos, y puede tardar hasta un día.
4. **Marca *Enforce HTTPS*.** Es el candado del navegador, y no se paga.

El orden importa. Si apuntas el dominio a GitHub y allí nadie lo ha pedido, otra persona puede pedirlo.

El de este libro está hecho así, y lo puedes comprobar: `git.antonychanes.com` es un `CNAME` que apunta a `achanesespigares.github.io`. Al destino **no se le pone el nombre del repositorio**. GitHub sabe cuál es por el paso 1.

### 6 · Lo que hay que saber antes

:::{warning} La web es pública
Aunque el repositorio sea privado, su página la puede ver cualquiera. No publiques listas de alumnos, notas ni teléfonos. Tampoco si «nadie sabe la dirección».
:::

:::{note} Con fecha: 25 de diciembre de 2026
- **Gratis** con repositorios públicos. Para publicar desde uno privado hace falta un plan de pago.
- La web puede ocupar **1 GB**, y se pueden servir unos 100 GB al mes.
- No está pensado para tiendas ni para negocios. Un libro, unos apuntes o un portafolio, sí.
:::

### 7 · Probarlo en tu ordenador

| | En la terminal | En VS Code | En github.com |
|---|---|---|---|
| Verla antes de publicar | `python3 -m http.server` y abre `localhost:8000` | La extensión *Live Preview* | |
| Activarla | | | *Settings*, *Pages* |
| Publicar | `git push` | *Sync Changes* | *Commit changes* |
| Ver si ha ido bien | `gh run watch` | | *Actions* |
| Abrirla | | | *Settings*, *Pages*, *Visit site* |

Mírala en el móvil. Y ábrela en una ventana de incógnito: así ves lo que ven los demás.

::::{div}
:class: afondo
### 8 · El flujo, para copiarlo

El de este libro, sin lo que es solo suyo. Publica una carpeta que se llama `web`:

```{literalinclude} ../programas/publicar.yml
:language: yaml
```

Tres cosas que no se ven a simple vista:

- **`needs: construir`** hace esperar al segundo trabajo. Sin esa línea empiezan los dos a la vez, y no hay nada que publicar.
- **`id-token: write`** deja que el trabajo demuestre quién es. `deploy-pages` lo pide, y sin él falla.
- **`concurrency`** pone en fila las publicaciones. Si envías dos commits seguidos, no se pisan.

Si tu web se construye, los pasos van antes de `upload-pages-artifact`, y en `path` se pone la carpeta donde la deja.

### 9 · El programa tiene que saber dónde va a vivir

Muchos constructores de webs escriben los enlaces con la barra delante. Es el fallo del apartado 2, a lo grande: la página sale sin estilos ni imágenes.

Se arregla diciéndoles la carpeta. En MyST y Jupyter Book, con una variable antes de construir:

```yaml
      - run: npx myst build --html
        env:
          BASE_URL: /tortilla
```

Con dominio propio, la web vuelve a la raíz y **hay que quitarlo**. Es lo primero que hay que mirar cuando una web se rompe justo el día que estrena dominio.

### 10 · Que nadie te quite el dominio

Borras el repositorio y se te olvida el registro `CNAME`. Tu dominio sigue apuntando a GitHub, y allí ya no lo tiene nadie. Quien lo pida publicará lo que quiera **en tu dirección**.

- Al quitar una web, quita también su registro.
- **Verifica el dominio** en los ajustes de tu cuenta, en *Pages*, *Add a domain*. GitHub te da un texto para ponerlo en el dominio. Desde entonces, solo tú puedes usarlo, con todos los que cuelgan de él: verificando `ada.com` queda cubierto `recetas.ada.com`.
- No apuntes «todos los nombres» a GitHub con `*.ada.com`. GitHub lo desaconseja incluso con el dominio verificado.
::::

## Conexiones

- En Python, el archivo `.py` es lo que se guarda, y lo que se ejecuta se vuelve a hacer cuando cambia. Aquí igual: se guarda la fuente, y el resto se fabrica.
- En matemáticas, de una demostración se pueden sacar mil casos. Nadie guarda los casos: guarda la demostración.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"r","ruta":"/capitulos/informes-quarto","texto":"Un informe que se vuelve a hacer entero cuando cambian los datos."},
{"libro":"python","ruta":"/capitulos/como-funciona-python","texto":"De lo que escribes a lo que se ejecuta."}
]}
```

## La grieta

Ada manda su página a un concurso. El lunes la lee un miembro del jurado: cuatro huevos.

El miércoles, Ada la mejora: seis huevos. La web se actualiza sola, que es lo que queríamos.

El jueves la lee otro miembro del jurado. **Discuten, y los dos tienen razón.**

Una web enseña lo último. A veces hace falta poder decir «esta, y no otra».

## Ejercicios

1. **¿Qué dirección?** El usuario es `bruno`. Di dónde sale la web de cada repositorio:
   - a) `recetas`
   - b) `bruno.github.io`
   - c) `Apuntes-2027`

2. **¿Se ve la foto?** La página es `https://bruno.github.io/recetas/`, y `sopa.jpg` está al lado de `index.html`.
   - a) `src="sopa.jpg"`
   - b) `src="/sopa.jpg"`
   - c) `src="Sopa.jpg"`
   - d) `src="/recetas/sopa.jpg"`

3. **¿Sirve Pages?**
   - a) Los apuntes de un curso
   - b) Un foro donde la gente escribe
   - c) Un visualizador que calcula en el navegador
   - d) Las notas de tus alumnos, en una dirección que solo saben ellos

4. **La errata que vuelve.** Alguien corrige una falta directamente en el HTML publicado. Al día siguiente, la falta está otra vez. ¿Qué ha pasado?

5. **El dominio que no va.** En el registro `CNAME` pone `bruno.github.io/recetas`. ¿Qué está mal?

6. **¿Verdadero o falso?**
   - a) Si el repositorio es privado, la web también.
   - b) Si falla el paso de construir, la web se queda sin página.
   - c) Sin `index.html` puede haber web.

::::{div}
:class: afondo
7. **El orden.** En el flujo de este libro, ¿por qué la comprobación va antes de instalar MyST y no al final?

8. **Estrena dominio.** Una web hecha con MyST funcionaba en `ada.github.io/libro`. Le ponen `libro.ada.com` y sale sin estilos. ¿Qué línea sobra?
::::

## Solucionario

1. a) `https://bruno.github.io/recetas/`. b) `https://bruno.github.io/`. c) `https://bruno.github.io/Apuntes-2027/`.
2. a) **Sí.** b) **No**: busca en `bruno.github.io/sopa.jpg`. c) **No**: la mayúscula hace que sea otro archivo. d) **Sí**, pero dejará de verse si cambia el nombre del repositorio o le pones un dominio.
3. a) **Sí.** b) **No**: alguien tiene que guardar lo que escriben, y ahí no hay ningún programa tuyo. c) **Sí**: trabaja el navegador de quien lee. d) **No, nunca.** Es público.
4. Que la web se ha vuelto a construir desde el archivo original, donde la falta seguía. Se corrige allí.
5. Que sobra `/recetas`. Un `CNAME` apunta a un nombre, sin carpetas: `bruno.github.io`.
6. a) **Falso.** b) **Falso.** No se publica nada nuevo, y se queda la de antes. c) **Verdadero**: se prueba con `index.md` y con `README.md`.

::::{div}
:class: afondo
7. Porque tarda menos de un segundo. Si algo falta, mejor saberlo antes de instalar y construir. **Lo que falla pronto y barato va primero.**
8. `BASE_URL: /libro`. Con dominio propio, la web está en la raíz.
::::
