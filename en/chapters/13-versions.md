---
title: "Versions and DOI: this one, and no other"
subtitle: How do you point to something that never stops changing?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Starting point

“It's on page 84”. You go to 84 and it isn't there.

Nobody lied to you. They have the third edition and you have the first. That's why books say, in small print, **which edition they are**.

## The question

Ada's website always shows the latest. The judges read four eggs on Monday, and six on Thursday.

How does Ada say “the one I'm entering is **this one**”? And how does someone find it ten years from now, when maybe not even the repository exists anymore?

## The idea

A branch is a name that **moves**. A tag is a name that **stays**.

| In books | In Git and GitHub |
|---|---|
| The manuscript, which keeps changing | The `main` branch |
| “First edition” | A ***tag***: `v1.0.0` |
| The edition, with its cover and its foreword | A ***release***: the tag, with an explanation |
| The copy in the library | The copy in **Zenodo**, with its **DOI** |

The first two belong to Git. The *release* belongs to GitHub. The DOI comes from outside, and it's what you put in a bibliography.

## Building it

### 1 · A name that doesn't move

Back to the drawing from chapter 3. A new commit takes along the name of the branch you're holding. That doesn't happen with a tag.

:::{tip} Predict
Ada adds the tag, changes the eggs and makes another commit. Where will `main` be? And `v1.0.0`?
:::

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/13-version-1.json","titulo":"The one I entered in the contest","etiqueta":"1 · git tag","idea":"In burgundy, the branch. In black, the tag. Look at which of the two moves.",
"notas":[
"Two commits. The recipe is ready for the contest.",
"A tag appears on the commit you're on. **Not one more commit, not one more file.** It's a name.",
"Ada keeps improving the recipe.",
"`main` moves forward with the new commit. **The tag stays where it was.**",
"`git log` writes it next to its commit: `tag: v1.0.0`.",
"Four eggs: what the judges read on Monday. You can read it without going anywhere.",
"And this is how the whole recipe comes back to your folder. You aren't holding any branch: you're just here to look.",
"Back to the latest."]}
```

To tag an earlier commit, you say which one: `git tag v0.9.0 main~1`.

**Tags don't travel by themselves.** `git push` sends the branch and leaves them behind. You have to name them:

```bash
git push origin v1.0.0
```

### 2 · Which number comes next

You could call them `good`, `good2` and `really-good`. A number says more, if everyone understands the same thing by it.

The most widely used agreement is called **semantic versioning**. It's three numbers, and each one warns you about something:

| | Goes up when… | People who already used it… |
|---|---|---|
| **2**.0.0 | you **break** something | have to look at what has changed |
| 1.**5**.0 | you **add** something | can keep going as before |
| 1.4.**3** | you **fix** something | can update without thinking |

When one goes up, the ones to its right go back to zero.

:::{tip} Predict
Check two changes of different kinds. Which of the two decides?
:::

```{anywidget} ../widgets/numero.mjs
{"titulo":"The next version","etiqueta":"2 · Break, add, fix","idea":"Check what has changed, choose the number and publish it. Then keep going from there.","version":"1.4.2",
"cambios":[["Fixes a typo: it said “3 egg”","corrige"],["Adds how to make it in the oven. What was there stays the same","anade"],["Adds a photo of each step","anade"],["Changes the servings: it was for four and now it's for six","rompe"],["Removes the section on the sauce, which other recipes linked to","rompe"]]}
```

They aren't decimals. After **1.9.0** comes **1.10.0**, which is later. You compare them number by number, from left to right.

The first number doesn't measure the work. A version with a year of effort that doesn't break anything is a 1.5.0. And as long as it starts with **0**, it's warning you that anything can still change.

The same agreement works for a book. For a typo, the third one goes up. For a new chapter, the second one. If the exercises are renumbered and earlier references no longer work, the first one.

### 3 · The *release*: the tag, explained

`v2.0.0` doesn't explain anything. On GitHub, *Releases*, *Draft a new release*: you choose the tag, give it a title and write **what changes for the person who uses it**.

```text
Tortilla 2.0.0

It now serves six. If you were making it for four, use 1.4.2.

- Six eggs instead of four.
- New: how to make it in the oven.
- Fixed the typo in step 3.
```

The *Generate release notes* button makes a draft with the *pull requests* merged since the previous one. It's a good starting point, but people don't much care about the number of each one. Rewrite it.

GitHub automatically adds two compressed files with the whole project just as it was. You can also upload the PDF, or whatever you need.

### 4 · Making sure people know how to cite you

Someone wants to cite the recipe and doesn't know how. You tell them with a file, `CITATION.cff`, at the root of the repository:

```{literalinclude} ../programs/CITATION.cff
:language: yaml
```

GitHub reads it and puts a link on the right, *Cite this repository*. When you click it, it gives you the citation ready to copy:

```text
García, A. (2027). Ada's Tortilla (Version 1.0.0) [Computer software]. https://github.com/ada/tortilla
```

It also gives it in BibTeX, which is what LaTeX and Zotero ask for.

Change `version` and `date-released` **before** you add the tag. If you do it afterward, version 1.0.0 will say it's a different one.

This book [has its own](https://github.com/achanesespigares/git-acinstitut/blob/main/CITATION.cff), with its version and its date.

### 5 · A DOI: for ten years from now

A link to GitHub works as long as the repository exists, isn't renamed and nobody touches the tag. For a bibliography, that isn't much.

A **DOI** is a permanent identifier, like the one on a scientific paper. You get it from **Zenodo**, a free and open research archive run by CERN. It keeps **a copy of its own**.

You connect it once:

1. Go to [zenodo.org](https://zenodo.org) and sign in with your GitHub account.
2. In your profile, *GitHub*. Find the repository and turn the switch *On*. It has to be public.
3. Go back to GitHub and publish a **new** *release*. The ones that were already there aren't copied.

Within a few minutes, Zenodo has saved the project and gives you **two DOIs**:

| | Points to | For |
|---|---|---|
| The one for the version | 1.0.0, always | Saying **exactly what you used** |
| The one for all of them | Whichever is the latest | Recommending the project in general |

:::{tip} Predict
You've cited 1.0.0 in four ways. Things keep happening. At each step, which links still show what you cited?
:::

```{anywidget} ../widgets/queda.mjs
{"titulo":"Your citation, over time","etiqueta":"5 · What you can still see","idea":"The same recipe, cited in four ways. It isn't recorded: it applies what the GitHub and Zenodo help pages say.",
"citada":"1.0.0",
"filas":{"rep":"The repository · `github.com/ada/tortilla`","etq":"The tag · `…/tortilla/tree/v1.0.0`","ver":"The version's DOI · the one for 1.0.0","con":"The DOI for all of them · the general one"},
"pasos":[
{"pasa":"Ada publishes 1.0.0, with a copy in Zenodo. You cite it in a paper.","ve":{"rep":"1.0.0","etq":"1.0.0","ver":"1.0.0","con":"1.0.0"}},
{"pasa":"Ada changes the eggs in `main`.","ve":{"rep":"whatever is in `main` today","etq":"1.0.0","ver":"1.0.0","con":"1.0.0"}},
{"pasa":"Ada publishes 1.1.0, also with a copy in Zenodo.","ve":{"rep":"whatever is in `main` today","etq":"1.0.0","ver":"1.0.0","con":"1.1.0, which is the latest"}},
{"pasa":"Ada gets mixed up and moves the tag `v1.0.0` to another commit.","ve":{"rep":"whatever is in `main` today","etq":"what's in the other commit","ver":"1.0.0","con":"1.1.0, which is the latest"}},
{"pasa":"Ada deletes the repository.","ve":{"rep":"nothing","etq":"nothing","ver":"1.0.0","con":"1.1.0, which is the latest"}}],
"notas":[
"On the first day, all four lead to the same place. That's why it's hard to see the difference.",
"The link to the repository shows the latest. It's the judges' argument.",
"The general DOI jumps to the new one. There's nothing wrong with that: it's what it promises.",
"A tag doesn't move by itself, but **it can be moved**. Anyone who opens your link will see something else, and nobody warns them.",
"**Only the version's DOI is left** showing what you read. Zenodo has a copy of its own."]}
```

:::{warning} Publishing on Zenodo is serious
You have 30 days to delete something you've published. After that, it only gets deleted for a good reason, such as a problem with rights or with personal data. Look carefully at what's in the repository **before** the first *release*.
:::

### 6 · Try it on your computer

| | In the terminal | In VS Code | On github.com |
|---|---|---|---|
| Add a tag | `git tag v1.0.0` | *Git: Create Tag* | When you make the *release* |
| See the ones there are | `git tag` | | *Tags* |
| Push it | `git push origin v1.0.0` | *Git: Push Tags* | |
| Make the *release* | `gh release create v1.0.0` | | *Releases*, *Draft a new release* |
| Compare two | `git diff v1.0.0 v2.0.0` | | Add `/compare/v1.0.0...v2.0.0` to the address |

To try out Zenodo without leaving a trace there's a practice copy, [sandbox.zenodo.org](https://sandbox.zenodo.org). Its DOIs don't count, and that's the whole point.

::::{div}
:class: afondo
### 7 · A tag that says who and when

The earlier one is a bare name. With `-a` it also saves **who added it, when and why**. Those are the ones to use for publishing.

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/13-version-2.json","titulo":"Which version am I on?","etiqueta":"7 · git describe","idea":"These tags are annotated. `git describe` looks for the nearest one going back.",
"notas":[
"1.0.0 is one commit behind `main`.",
"It reads like this: “**1.0.0**, and **1** more commit. I'm on `bd5845c`”. The `g` stands for Git.",
"Ada publishes the one she has in front of her.",
"Now it's exactly on a version, and there's no need to say any more.",
"Who, when and with what message. Then the commit it points to.",
"Two versions compared. **This is where the *release* notes come from.**"]}
```

`git describe` only looks at annotated tags. To make it count the others, `git describe --tags`.

Many programs write it in their “About” box. If someone reports a bug in `v1.0.0-1-gbd5845c`, you know exactly which code they had.

### 8 · So that nobody moves it

In step 4 of the viewer about your citation, Ada moved a tag by accident. In a repository's settings you can turn on ***Immutable releases***. From then on, for each *release* you publish, the tag can't be moved or deleted, and the attached files can't be changed. The title and the notes can.

It's best to prepare the *release* as a draft, with all its files, and publish it then. After that, nothing more can be added.

### 9 · What Zenodo reads from your repository

- It takes the title, the authors and the license from `CITATION.cff`. If there's also a `.zenodo.json`, **it only looks at that one**.
- Put your ORCID in `CITATION.cff`, below your name: `orcid: "https://orcid.org/…"`. That way the publication is linked to you, and not to someone with the same name.
- The DOI isn't known until it's published. That's why 1.0.0 can't have its own written in it. You add it afterward, in the README, and there it's best to use the general one.
- If what you're publishing is a book and not a program, `preferred-citation`, inside the same file, lets you say how you want it cited: `type: book`, with its publisher and its year. That works for GitHub. You tell Zenodo in `.zenodo.json`, because the `type` in `CITATION.cff` only distinguishes programs and data. This book has both.
::::

## Connections

- In Python, `pip install` downloads the version of a package that you tell it to. Those numbers almost always follow the same agreement, and that's why you can update the third one without fear, and the first one only after reading what has changed.
- In mathematics, a theorem that has been proved doesn't change. A book that explains it does. You cite the theorem by its name, but to cite the page you have to give the edition.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"r","ruta":"/en/chapters/penguin-project","texto":"A whole analysis that someone else can repeat."},
{"libro":"python","ruta":"/en/chapters/modules","texto":"Using what someone else has written, and in which version."}
]}
```

## What is still missing

A tag can be moved. Ada did it by accident, and nothing serious happened.

But in chapter 11 you wrote `uses: actions/checkout@v7`. That `v7` is **someone else's** tag. Every time the workflow starts, a computer with access to your repository goes to see what's there and runs it.

What if someone moves it **on purpose**?

## Exercises

1. **Does it move?** You're on `main`, which has the tag `v1.0.0`. You make three commits. How many commits are there between the two?

2. **Which number comes next?** A set of class notes is at **2.3.1**. Say the next one in each case, always starting from 2.3.1:
   - a) A formula that had been copied wrong is corrected.
   - b) A unit is added at the end.
   - c) The order of the units is changed, and 4 becomes 2.
   - d) A unit is added and six typos are corrected.

3. **Put these in order** from the oldest to the newest: 1.10.0, 1.9.3, 1.9.12, 2.0.0, 1.2.0.

4. **It doesn't show up.** You've run `git tag v1.0.0` and `git push`. It isn't on GitHub. What's missing?

5. **Which link do you use?**
   - a) In a paper, so that your calculation can be repeated.
   - b) On a poster: “download the class notes here”.
   - c) In an email to a colleague: “look at what I changed in the last version”.

6. **True or false?**
   - a) Deleting a tag deletes the commit it points to.
   - b) Zenodo only keeps a link to your repository.
   - c) 1.0.0 can have less work in it than 0.9.0.

::::{div}
:class: afondo
7. **Translate.** `git describe` answers `v2.1.0-4-g9c1e0aa`. What does it mean?

8. **The version that contradicts itself.** Someone downloads *release* 1.2.0, and inside it `CITATION.cff` says `version: 1.1.0`. What happened? Can you fix it by moving the tag?
::::

## Answers

1. **Three.** `main` moves forward with each one, and the tag stays.
2. a) **2.3.2.** b) **2.4.0.** c) **3.0.0**: “see unit 4” no longer leads to the same place. d) **2.4.0**: the biggest change decides.
3. 1.2.0, 1.9.3, 1.9.12, 1.10.0, 2.0.0.
4. Pushing the tag: `git push origin v1.0.0`.
5. a) The **DOI of the version** you used. b) The **website**, or the *releases* page: whoever downloads it wants the latest. c) The page that compares the two: `/compare/v1.1.0...v1.2.0`.
6. a) **False.** A name gets removed. b) **False.** It keeps a copy of the files. c) **True.** The number is about what changes for the person who uses it, not about the effort.

::::{div}
:class: afondo
7. That you're **four commits after** 2.1.0, on the one that starts with `9c1e0aa`.
8. The number was changed after tagging, or it wasn't changed at all. Moving the tag would mislead anyone who has already downloaded it. The honest thing is to **publish 1.2.1** with the right number in it.
::::
