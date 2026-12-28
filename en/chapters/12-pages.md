---
title: "Pages: from files to a website"
subtitle: How does someone read it if they don't know what a repository is?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Starting point

People sitting at the table see the dish. They don't see the kitchen, or the peelings, or the recipe with oil stains.

The kitchen is necessary. But it isn't what you serve.

## The question

Your repository is the kitchen: files, history, drafts, conversations.

How do you get a dish out of there, a page anyone can open on their phone? And how do you make the dish change when the recipe changes?

## The idea

*GitHub Pages* takes **a folder of files and shows it at an address**. Nothing else.

| In the restaurant | On GitHub |
|---|---|
| The kitchen | The repository: what **you write** |
| Cooking | **Building** the website. Sometimes there's no need |
| The dish | The files that get published: HTML, images, styles |
| The table | The address: `https://ada.github.io/tortilla/` |

The files are delivered just as they are. There's no program of yours running at the other end: no database, no passwords, no shopping carts. For class notes, a book, a portfolio or some viewers, it's more than enough.

## Building it

### 1 · The smallest website

A file called `index.html`, in `main`:

```html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>Ada's Tortilla</title>
<h1>Tortilla</h1>
<p>Four eggs, five potatoes and salt.</p>
<img src="photo.jpg" alt="A tortilla fresh from the pan">
</html>
```

And three clicks. In *Settings*, *Pages*: under *Source*, *Deploy from a branch*. Below that, the branch `main` and the folder `/ (root)`. And *Save*.

It usually takes about a minute, and the page is at its address. Every time you push something to `main`, it updates itself.

`index.html` is the name that's looked for when someone asks for an address without saying which file. If it isn't there, GitHub tries `index.md` and `README.md`, and turns them into a page. So a repository with a good README **is almost a website already**.

### 2 · What address it gets

:::{tip} Predict
Ada's page says `src="/photo.jpg"`, with a slash in front. On her computer, with a local server (section 7), it shows up. What about once it's published?
:::

```{anywidget} ../widgets/direccion.mjs
{"titulo":"The address, and what hangs from it","etiqueta":"2 · username.github.io","idea":"Change the names to your own. Your own browser works out what's below.","usuario":"ada","repositorio":"tortilla"}
```

- **Every repository has its folder.** Ada can have a hundred websites, one per repository.
- **One is special.** If the repository has the same name as your address, `ada.github.io`, its website is at the root, with nothing after it. Try it. It's the place for your personal page.
- **The slash in front means “from the root”.** In `ada.github.io/tortilla/`, the root is `ada.github.io/`, and there's no photo there. Write the links **without the slash** and they'll work everywhere.

It's the most common problem: “it shows up on my computer but not on the internet”. The second most common is capital letters. To a server, `Photo.jpg` and `photo.jpg` are two files.

### 3 · When you have to cook

This book isn't written in HTML. It's made of Markdown files, like the ones in chapter 7, and a program turns them into pages. Someone has to run it every time.

You already know who. **Publishing is a workflow like the ones in chapter 11**, with two special steps at the end: saving the website and putting it in its place.

This is the real one. It's the publication of this book's Spanish edition on December 25, 2026, with the seconds each step took and what it printed. The comments, the names of the jobs and steps, and the book's own messages are translated here; everything else is as GitHub recorded it.

```{anywidget} ../widgets/accion.mjs
{"archivo":"datos/acciones/12-libro.json","titulo":"How this book was published","etiqueta":"3 · Build and publish","idea":"Two jobs, on two computers. The second one waits for the first.",
"variantes":[{"nombre":"","ejecucion":0,"notas":[
"A commit reaches `main`. You can also start it by hand: that's what `workflow_dispatch` adds.",
"The computer is empty. The repository is cloned.",
"The book's own check. If something is missing, the workflow stops **here**, and the website stays as it was.",
"You need Node, a program that runs JavaScript. It already came with the computer, so it takes no time.",
"MyST is installed. It's what turns the Markdown into pages.",
"**Cooking.** Out of 12 text files come 12 pages.",
"The viewers' data is copied next to the pages.",
"It asks GitHub how Pages is set up in this repository.",
"The website, in a package: 6.4 MB. **The first computer ends here and disappears**, with everything it had. Only the package is left.",
"Another computer takes the package and puts it at its address. It can't cook and doesn't need to. **From the commit, 49 seconds.**"]}]}
```

[That very run is on GitHub](https://github.com/achanesespigares/git-acinstitut/actions/runs/51692769495), with the complete log if you've signed in to your account.

To use a workflow of your own, in *Settings*, *Pages*, *Source*, you choose *GitHub Actions* instead of the branch.

### 4 · You fix things in the kitchen

What's published **isn't in your repository**. In this book's there isn't a single HTML page: they're made every time and not saved.

| This book, that day | What gets written | What gets published |
|---|---|---|
| Chapter 3 | 15 kB of Markdown | 177 kB of HTML |
| The book | 12 text files, plus the viewers and their data | 653 files, 22 MB |

A rule follows from that. If the website has a typo, you don't touch the website: **you correct the file and build it again**. Anything else lasts until the next *push*.

And an advantage. If the website breaks, yesterday's can be made again. Everything you need is in the history.

### 5 · With your own domain

`ada.github.io/tortilla` works. `recipes.ada.com` is easier to remember. You buy the domain separately, and it's set up in four steps:

1. **First, on GitHub.** *Settings*, *Pages*, *Custom domain*: `recipes.ada.com`, and *Save*.
2. **Then, where you bought the domain.** You add a record that says “GitHub takes care of this one”:

   | Type | Name | Points to |
   |---|---|---|
   | `CNAME` | `recipes` | `ada.github.io` |

3. **Wait.** It usually takes minutes, and it can take up to a day.
4. **Check *Enforce HTTPS*.** It's the padlock in the browser, and you don't pay for it.

The order matters. If you point the domain to GitHub and nobody has claimed it there, someone else can claim it.

This book's is done that way, and you can check it: `git.antonychanes.com` is a `CNAME` that points to `achanesespigares.github.io`. You **don't add the name of the repository** to the destination. GitHub knows which one it is from step 1.

### 6 · What you should know first

:::{warning} The website is public
Even if the repository is private, anyone can see its page. Don't publish class lists, grades or phone numbers. Not even if “nobody knows the address”.
:::

:::{note} As of December 25, 2026
- **Free** with public repositories. To publish from a private one you need a paid plan.
- The website can take up **1 GB**, and about 100 GB can be served per month.
- It isn't meant for stores or businesses. For a book, some class notes or a portfolio, it's fine.
:::

### 7 · Try it on your computer

| | In the terminal | In VS Code | On github.com |
|---|---|---|---|
| See it before you publish | `python3 -m http.server` and open `localhost:8000` | The *Live Preview* extension | |
| Turn it on | | | *Settings*, *Pages* |
| Publish | `git push` | *Sync Changes* | *Commit changes* |
| See whether it went well | `gh run watch` | | *Actions* |
| Open it | | | *Settings*, *Pages*, *Visit site* |

Look at it on your phone. And open it in a private window: that way you see what everyone else sees.

::::{div}
:class: afondo
### 8 · The workflow, for you to copy

This book's, without the parts that only this book needs. It publishes a folder called `web`:

```{literalinclude} ../programs/publish.yml
:language: yaml
```

Three things you can't see at first glance:

- **`needs: build`** makes the second job wait. Without that line both start at once, and there's nothing to publish.
- **`id-token: write`** lets the job prove who it is. `deploy-pages` asks for it, and without it, it fails.
- **`concurrency`** puts the publications in line. If you push two commits in a row, they don't trample on each other.

If your website has to be built, the steps go before `upload-pages-artifact`, and in `path` you put the folder where they leave the website.

### 9 · The program has to know where it's going to live

Many site generators write the links with the slash in front. It's the problem from section 2, on a grand scale: the page comes out with no styles and no images.

You fix it by telling them the folder. In MyST and Jupyter Book, with a variable before you build:

```yaml
      - run: npx myst build --html
        env:
          BASE_URL: /tortilla
```

With your own domain, the website goes back to the root and **you have to remove that line**. It's the first thing to look at when a website breaks on the very day it gets its new domain.

### 10 · So that nobody takes your domain

You delete the repository and forget about the `CNAME` record. Your domain still points to GitHub, and nobody has it there anymore. Whoever claims it will publish whatever they like **at your address**.

- When you take down a website, take down its record too.
- **Verify the domain** in your account settings, under *Pages*, *Add a domain*. GitHub gives you some text to add to the domain's records. From then on, only you can use it, along with everything that hangs from it: if you verify `ada.com`, `recipes.ada.com` is covered.
- Don't point “every name” to GitHub with `*.ada.com`. GitHub advises against it even when the domain is verified.
::::

## Connections

- In Python, the `.py` file is what gets saved, and what gets run is made again when it changes. It's the same here: the source is saved, and the rest is made from it.
- In mathematics, you can get a thousand cases out of one proof. Nobody saves the cases: they save the proof.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"r","ruta":"/en/chapters/quarto-reports","texto":"A report that gets made again from scratch when the data changes."},
{"libro":"python","ruta":"/en/chapters/how-python-works","texto":"From what you write to what gets run."}
]}
```

## What is still missing

Ada enters her page in a contest. On Monday one of the judges reads it: four eggs.

On Wednesday, Ada improves it: six eggs. The website updates itself, which is what we wanted.

On Thursday another judge reads it. **They argue, and they're both right.**

A website shows the latest. Sometimes you need to be able to say “this one, and no other”.

## Exercises

1. **Which address?** The username is `bruno`. Say what address each repository's website gets:
   - a) `recipes`
   - b) `bruno.github.io`
   - c) `Notes-2027`

2. **Does the photo show up?** The page is `https://bruno.github.io/recipes/`, and `soup.jpg` is next to `index.html`.
   - a) `src="soup.jpg"`
   - b) `src="/soup.jpg"`
   - c) `src="Soup.jpg"`
   - d) `src="/recipes/soup.jpg"`

3. **Is Pages any good for this?**
   - a) The notes for a course
   - b) A forum where people write
   - c) A viewer that does its calculations in the browser
   - d) Your students' grades, at an address that only they know

4. **The typo that comes back.** Someone corrects a spelling mistake directly in the published HTML. The next day, the mistake is there again. What happened?

5. **The domain that doesn't work.** The `CNAME` record says `bruno.github.io/recipes`. What's wrong?

6. **True or false?**
   - a) If the repository is private, so is the website.
   - b) If the build step fails, the website is left without a page.
   - c) There can be a website without `index.html`.

::::{div}
:class: afondo
7. **The order.** In this book's workflow, why does the check come before installing MyST and not at the end?

8. **A brand-new domain.** A website made with MyST worked at `ada.github.io/book`. They give it `book.ada.com` and it comes out with no styles. Which line shouldn't be there?
::::

## Answers

1. a) `https://bruno.github.io/recipes/`. b) `https://bruno.github.io/`. c) `https://bruno.github.io/Notes-2027/`.
2. a) **Yes.** b) **No**: it looks in `bruno.github.io/soup.jpg`. c) **No**: the capital letter makes it another file. d) **Yes**, but it will stop showing up if the repository is renamed or you give it a domain.
3. a) **Yes.** b) **No**: someone has to store what people write, and there's no program of yours there. c) **Yes**: the reader's browser does the work. d) **No, never.** It's public.
4. The website was built again from the original file, where the mistake still was. That's where you correct it.
5. The `/recipes` shouldn't be there. A `CNAME` points to a name, without folders: `bruno.github.io`.
6. a) **False.** b) **False.** Nothing new is published, and the earlier one stays. c) **True**: it tries `index.md` and `README.md`.

::::{div}
:class: afondo
7. Because it takes less than a second. If something is missing, it's better to know before you install and build. **What fails fast and cheap goes first.**
8. `BASE_URL: /book`. With your own domain, the website is at the root.
::::
