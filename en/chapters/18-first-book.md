---
title: "Publish your first book"
subtitle: When do notes start to become a book?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} What changes over the years
The tools and the menus in this part carry their date. **Last reviewed: December 25, 2026.**
:::

## Starting point

Ada keeps her recipes in a drawer. Loose sheets, a napkin, a photo of a notebook.

She can find them. Nobody else can.

One Sunday she puts them in order, adds a title at the front and binds them with a spiral. They're the same sheets. **But now they can be lent.**

## The question

You have that drawer too: class notes, exercises, scripts, programs with comments.

What do they need for someone else to be able to read them from start to finish, on their phone, without asking you anything?

## The idea

Not much, and almost none of it is writing:

| With the drawer | With your folder |
|---|---|
| The sheets | Text files, one per chapter |
| The spiral and the table of contents | One file, `myst.yml`: the title, the author and the order |
| The print shop | A program, **MyST**, that turns it into pages |
| The bookstore | GitHub Pages, chapter 12 |

You write just as in the README from chapter 7. The program provides the rest: the menu, the search box, the “next” button and the version for phones.

## Building it

### 1 · From a file to a book

You install the program once, and you prepare the folder once:

```bash
npm install -g mystmd      # or: pip install mystmd
cd recipes
git init -b main
myst init
myst start
```

`myst init` creates two files, `myst.yml` and `.gitignore`. The second one, only if the folder is already a Git repository: that's why `git init` goes first. `myst start` opens the book on your computer, at `http://localhost:3000`, and rebuilds it each time you save.

:::{tip} Predict
Press “Prediction” and go step by step. In the third stage Ada adds the croquettes last. Will they come out last?
:::

```{anywidget} ../widgets/libro.mjs
{"archivo":"datos/libro/18-libro.json","titulo":"A book that grows","etiqueta":"1 · Six stages","idea":"It's a real book, built six times. In green, what Ada adds. In red, what she removes.",
"fotos":["A page with the title Home recipes and one sentence. The menu only has the title.","The menu now has Home recipes and Tortilla.","The menu says Home recipes, Croquettes and Tortilla, in that order.","The menu says Home recipes, Tortilla and Croquettes, and at the top it says Home recipes.","The tortilla page, with a box, a formula, a table and a drawing.","The same page, with the name of Ada Soler and the license symbols."],
"preguntas":[null,{"pregunta":"Ada creates `tortilla.md` and touches nothing else. What happens to the menu?","opciones":{"no":"Nothing: you have to add it to the list","si":"The tortilla appears"},"acierto":"si"},{"pregunta":"Now she creates `croquettes.md`. In what order do they come out?","opciones":{"ult":"Tortilla and Croquettes","alf":"Croquettes and Tortilla"},"acierto":"alf"},null,null,null],
"notas":["A file with a title and one sentence. **It's already a book**, even if it has only one page.","One more file, one more page. The title in the menu is the first line of the recipe.","It puts them in order **by file name**. That's fine for a dictionary. For a book, hardly ever.","In `myst.yml`, the order Ada wants: the list is called `toc`, for *table of contents*. And while she's there, the title of the book.","A box, a formula, a table and a figure. They're four pieces of text, and they still read well without being converted.","Who made it and what can be done with it. Two lines, and they appear on **every** page."]}
```

Notice stage four. Ada hasn't touched any recipe. **She has decided on an order**, and that's what separates a book from a folder.

### 2 · What isn't on the list isn't in the book

The `toc` is in charge. That has two consequences:

- If you write a chapter and don't add it to the list, it doesn't come out. That's handy for drafts.
- If you list one that doesn't exist, MyST says so, `Table of contents entry does not exist`, and keeps going. The book comes out without it.

There's another way to set the order without a list: a number at the front, `01-tortilla.md`, `02-croquettes.md`. MyST uses it for ordering and then removes it from the address. It works until the day you want to slip a chapter in between 1 and 2.

### 3 · The failure nobody tells you about

Ada puts a link to the tortilla on the home page. She gets the file name wrong, with only one `l`:

```text
Start with the [tortilla](tortila.md).
```

She builds the book:

```text
$ myst build --html
📖 Built index.md
📖 Built tortilla.md
📖 Built croquettes.md
📚 Built 3 pages for project
```

Everything looks perfect. She publishes it, and the first person who clicks gets an error page.

The program has done its job: building. Nobody has asked it to look at the links. You have to ask:

```text
$ myst build --html --strict --check-links
🔗 Checked 1 link in index.md
📚 Built 3 pages for project
⛔️ index.md:5 Link for "tortila.md" did not resolve.
```

It gives the file and the line. And `--strict` makes the command **fail**, which is what Actions looks at to turn red.

:::{tip} Mirar y ver
Just because something builds doesn't mean it's right. It's the red X from chapter 11, and the green submissions from 16: **a check only tells you what you've asked it.**
:::

`--check-links` also looks at links to other sites. If someone else's site is down that day, it complains about yours. That's why it's good on your computer, before you push. In the workflow that publishes, think about it: do you want your book to wait for another site to get fixed?

### 4 · Publishing it

You've already done it, in pieces: the repository in chapter 7, the workflow in 11, Pages in 12. Here it is all together:

1. In the folder: `git add .` and `git commit -m "First version"`. (You already ran `git init` at the beginning.) The `.gitignore` that `myst init` created leaves out the built files.
2. `myst init --gh-pages`. It writes the workflow for you, in `.github/workflows/deploy.yml`. Save it with another commit.
3. On GitHub, create the empty repository and push. **With the free plan, public**: Pages requires it.
4. In *Settings*, *Pages*, under *Source*, choose *GitHub Actions*.

The first run may have failed, because Pages wasn't turned on yet. In *Actions*, *Re-run all jobs*. When it finishes, it's at `https://ada.github.io/recipes/`.

From then on, publishing is pushing:

```bash
git commit -am "Add the gazpacho"
git push
```

:::{note} As of December 25, 2026
Made with MyST **1.15.0**. Jupyter Book 2 is this same program under the hood, and with it the commands start with `jupyter book` instead of `myst`. ([Getting started](https://mystmd.org/guide/quickstart), [publishing on GitHub Pages](https://mystmd.org/guide/deployment-github-pages).) We've built Ada's book, and its workflow comes from `myst init --gh-pages`. We haven't published it: `ada.github.io/recipes` is an example.
:::

### 5 · Publish with one chapter

It's tempting to wait until it's complete. And then it never comes out.

One published chapter is worth more than ten in the drawer. You show it to someone, they tell you where they got lost, and the second one comes out better. The book you're reading came out that way: first one chapter, and then part by part.

Before you send the link, five minutes:

| What to check | Because |
|---|---|
| Open it **on a phone** | It's where people are going to open it |
| Click the links on the home page | It's the first thing people click |
| It should be clear **whose it is** and **what can be done** with it | Without a license, nobody can reuse it. Chapter 7 |
| Other people's photos and texts | Now you're the one publishing them |
| Where to write if there's a mistake | A link to the *issues*. Chapter 10 |

And a sixth, if you teach: there should be no student names, grades or email addresses. Not on the pages and not in the history. Chapter 14.

### 6 · Try it on your computer

| You want to | You type |
|---|---|
| See it while you write | `myst start` |
| Have it write the list, so that you can change it later | `myst init --write-toc` |
| Look at everything before you push | `myst build --html --strict --check-links` |
| Have GitHub publish it by itself | `myst init --gh-pages` |

::::{div}
:class: afondo
### 7 · The version you haven't changed

Look at this line from the workflow that MyST writes:

```yaml
        run: npm install -g mystmd
```

It installs **the latest version there is that day**. A year from now you fix a typo, push, and the book is built with a program that isn't the one you tested. It will almost always go well.

In this book there's a file, `package.json`, that says which one:

```json
  "dependencies": {
    "mystmd": "1.12.0"
  }
```

And in the workflow, `npm ci`, which installs exactly that one. If we want another, we change it, look at the whole book and make a commit. **That way, if something breaks, there's a commit to look at.**

It's the same as pinning an action by its identifier, chapter 14, and as citing a version and not a website, chapter 13.

### 8 · This book, on the inside

It's a repository like Ada's, and [it's open](https://github.com/achanesespigares/git-acinstitut). What it has on top of that:

| Folder | What for |
|---|---|
| `capitulos/` | One file per chapter |
| `widgets/` | The viewers |
| `historias/` and `datos/` | The Git commands you see, and what Git answered |
| `herramientas/` | The programs that run them |
| `comprobaciones/` | What the text claims, run chapter by chapter |

Before building it, the workflow runs `comprobar.py`. It looks at silly things: that every chapter on the list exists, that every viewer is in its place, that the links between chapters lead somewhere. They're precisely the things you've just seen MyST let through. It takes less than a second and, if something is missing, the site stays as it was.

**When something slips past you, don't settle for fixing it.** Add the check that would have seen it.

### 9 · A notebook, a document

- **A Jupyter notebook** is just another page. Put `calculation.ipynb` on the list, and you get the text, the code and whatever results it had saved.
- **A Word document**: `myst build tortilla.md --docx`. For PDF there's `--pdf`, and you need to have LaTeX or Typst installed.

All three come from the same text. You make corrections in one place.
::::

## Connections

- **Putting in order is teaching.** The recipes were the same in stage three and in stage four. It's the same in mathematics: the same theorems make different courses, and it's the order that decides which one.
- **Just because it compiles doesn't mean it works.** A program that gets past the compiler can get the calculation wrong. A book that builds can have a home page full of broken links.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"r","ruta":"/en/chapters/quarto-reports","texto":"The same journey with another program: from the analysis to a published report."},
{"libro":"python","ruta":"/en/chapters/testing-and-debugging","texto":"Asking the program what really matters to you."},
{"libro":"typescript","ruta":"/en/chapters/testing","texto":"Why a green test only answers what it asks."}
]}
```

## What is still missing

Ada's book was written by Ada. There's only one name in the history.

What if twenty-five people write it? You teach a class, you want to see **how** each one has worked, and at the end there has to be a grade.

## Exercises

1. **Which file do you touch?** Say which one, and what you write in it.
   - a) Changing the title of the book
   - b) Having the croquettes come first
   - c) Having the license appear on every page
   - d) Correcting the amount of salt in the tortilla

2. **It doesn't come out.** Bruno writes `gazpacho.md`, builds, and it doesn't appear in the menu. In `myst.yml` there's a `toc`. What has happened? What if there were no `toc`?

3. **Does it warn you or not?** With `myst build --html`, and nothing else:
   - a) The list names a chapter that doesn't exist
   - b) A link to another chapter has the name wrong
   - c) A figure points to an image that isn't there

4. **Put the steps in order** to publish a new book: choose *GitHub Actions* in *Pages* · first commit · `myst init` · push · `myst init --gh-pages`.

5. **Your drawer.** Choose some notes of yours. Write only the list: the title of the book and three chapters, in order. Why that order and not another?

6. **True or false?**
   - a) To publish the book you also have to upload what has been built.
   - b) If it builds without errors, the links are right.
   - c) You can publish a book with a single chapter.

::::{div}
:class: afondo
7. **The link to a draft.** Ada has `paella.md` in the folder and hasn't put it on the list. On the home page she writes `[the paella](paella.md)`. Try it with `--strict --check-links`. Does it warn you? Where does the link lead?

8. **A year later.** The workflow has `npm install -g mystmd`. You fix a typo and the site comes out different. The commit only changes one letter. What has changed? How would you have avoided it?
::::

## Answers

1. a) `myst.yml`, in `title`. b) `myst.yml`, in `toc`. c) `myst.yml`, in `license`. d) **`tortilla.md`**. What belongs to the book goes in one, and what belongs to the recipe in the other.
2. He hasn't added it to the list. Without `toc` it would have come out by itself, in its alphabetical place: between the croquettes and the tortilla.
3. a) **It warns you.** b) **It doesn't.** You need `--check-links`. c) **It warns you.** With `--strict`, on top of that, the command fails in c). Not in a): it prints the warning and publishes the book without that chapter. **You have to read what it answers**, not just see whether it's green.
4. `myst init`, first commit, `myst init --gh-pages`, push, choose *GitHub Actions*. The workflow can be written before or after the first commit. What matters is that it has been pushed and that *Pages* is turned on.
5. There's no one answer. If you can explain **why the second comes after the first**, you have a book. If it makes no difference, you have a collection, and that's fine too: then order it by name.
6. a) **False**: GitHub builds it, and `_build` is left out by `.gitignore`. b) **False**: it's section 3. c) **True**, and it's the best thing to do.

::::{div}
:class: afondo
7. **It doesn't.** The file exists, so for MyST the link is fine. But it isn't a page of the book: the link leads to the text file as it is, with its pound signs and its asterisks. And your draft, which you thought was put away, is published.
8. The program: a new version was installed that day. With the version pinned, `package.json` and `npm ci`, it would have come out the same. And the day you wanted to change it, there would be a commit that says so.
::::
