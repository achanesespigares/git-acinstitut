---
title: "The repository and its README"
subtitle: What does someone see when they arrive for the first time?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Starting point

In the kitchen of a shared apartment there's a recipe notebook. Someone new arrives and opens it.

If the first page says “Home recipes. The ones we've tested have a star. If you change something, write it down at the end”, they already know what to do.

If it says nothing, they close it.

## The question

You're going to take your project to GitHub. What should be in it, besides your files? And what should never go in?

## The idea

| The notebook | On GitHub |
|---|---|
| The whole notebook, cross-outs and all | The **repository**: your folder and all its history |
| The first page | The `README.md` file |
| “Feel free to copy them” | The `LICENSE` file |
| The house key, which you don't leave inside | What you list in `.gitignore` |

You already have the repository: it's what you made with `git init`. GitHub gives it an address, `github.com/ada/tortilla`, and shows what's in it.

## Building it

### 1 · Asking for the space

On github.com, the **+** at the top right and *New repository*. There isn't much to decide:

| | What you choose |
|---|---|
| The name | Short and with no spaces. It will be the end of the address |
| *Public* or *Private* | Public: anyone can see it. Private: only you and the people you invite |
| README, `.gitignore`, license | It depends on the question below |

**Public doesn't mean anyone can change it.** Anyone can see it and take a copy. For them to write in yours, you have to invite them: *Settings*, *Collaborators*, *Add people*.

:::{tip} Predict
You already have a project with three commits on your computer. Do you check the box so that GitHub makes the README for you?
:::

No. GitHub would do it with a commit of its own, and you'd have **two histories that start in different places**. In chapter 4 you saw that to merge you need a commit in common. Here there isn't one, and Git refuses:

```text
$ git pull --no-rebase origin main
fatal: refusing to merge unrelated histories
```

If you already have a history, ask for an **empty** repository. If you're starting from scratch, check whatever you like and bring it to your computer with `git clone`.

### 2 · Five questions

The person who arrives doesn't know you. They have five questions in mind, and not much patience.

:::{tip} Predict
Press “Prediction”. Each step adds a piece: say which question it answers.
:::

```{anywidget} ../widgets/leeme.mjs
{"titulo":"A README that grows","etiqueta":"2 · README.md","idea":"On the left, what you write. On the right, how it looks. At the top, the questions that already have an answer.",
"notas":[
"With no README, GitHub shows the list of files and nothing else. Whoever arrives has to guess.",
"A title and one sentence. With this, half the people already know whether they're staying.",
"What you need to have. Anyone who doesn't have an hour finds out **before** they start.",
"Three steps, and the first one leads to the right file. The link is short because the file is right there.",
"Where to say that something isn't working, and who answers. *Issues* come in chapter 10.",
"If you don't say it, the answer is no. You'll see why in section 5."]}
```

You don't need anything else. A fifteen-line README that answers all five is worth more than a two-hundred-line one that starts with the history of the project.

It's written in **Markdown**: ordinary text with a few marks.

| You write | You get |
|---|---|
| `# Title` and `## Section` | Headings |
| `**one hour**` | **one hour** |
| `- eggs` | An item in a list |
| `[recipe](recipe.txt)` | A link to a file in the same folder |
| `![The tortilla, golden](photo.jpg)` | A photo. What's in the brackets is read by anyone who can't see it |

### 3 · What doesn't get uploaded

In your folder there are things that aren't part of the project: a draft, the wifi password. You list them in a file called `.gitignore`, with the dot in front.

:::{tip} Predict
After you write the list, what will `git status` say about the draft and the password?
:::

```{anywidget} ../widgets/zonas.mjs
{"archivo":"datos/historias/07-ignora-1.json","titulo":"As if they weren't there","etiqueta":"3 · .gitignore","idea":"Look at the folder and the display case. In `*.tmp`, the asterisk means “anything”.",
"notas":[
"There are three files in your folder. Only the recipe is committed.",
"`??`: Git sees two files it doesn't know. With a `git add .`, both would go in.",
"Two lines: everything that ends in `.tmp`, and this one particular file.",
"**It has stopped seeing them.** They're still in your folder, and it no longer mentions them. The only new thing is the list itself.",
"`git add .` picks up everything except what's on the list.",
"The list is committed like any other file. That way it works for everyone on the project."]}
```

There are three kinds of things that almost always go in there:

| | Examples | Why |
|---|---|---|
| What can be made again | Generated `*.pdf` files, `_build/`, `node_modules/` | It takes up a lot of room and changes all the time |
| What belongs to your computer | `.DS_Store`, `Thumbs.db` | It's no use to anyone else |
| **What's secret** | Passwords, keys, `.env` | Whoever sees it can use it |

GitHub has ready-made lists for each language, at [github/gitignore](https://github.com/github/gitignore), and offers them to you when you create the repository.

### 4 · The one that was already inside

The password was saved in the first commit. You notice, and you add it to `.gitignore`.

:::{tip} Predict
You change the wifi password in that file. Will `git status` see it?
:::

```{anywidget} ../widgets/zonas.mjs
{"archivo":"datos/historias/07-ignora-2.json","titulo":"The list comes too late","etiqueta":"4 · git rm --cached","idea":"`.gitignore` already lists `wifi-password.txt`. But the file had been committed before.",
"notas":[
"The password is in all three areas, and also on the list of what not to upload.",
"You change the password.",
"**Yes, it does.** `.gitignore` only works for what Git doesn't know yet. It was already tracking this one.",
"`rm --cached` takes it out of the display case and leaves it in your folder.",
"The last commit no longer has it.",
"Now it works: Git says nothing about it.",
"But look at this: in the previous commit **the old password is still there**. Whoever has the history has it."]}
```

:::{warning} A password that has gotten out is no longer secret
Removing it from the last commit doesn't remove it from the history. If you've uploaded a password, the first thing is to **change it** wherever it's used. Cleaning up the history comes later, in chapter 14.
:::

One detail if you work with other people: the file isn't deleted for you, but for the others **it is**. When they bring in that commit, Git will see that it's gone and will remove it from their folder. Let them know first.

### 5 · Being able to see it doesn't mean being allowed to use it

You've made your project public. Someone wants to use a piece of it.

:::{tip} Predict
You haven't added any license. Can they?
:::

No. Without a license, ordinary copyright applies: it's yours, and nobody can copy it, distribute it or make something from it. On GitHub they can look at it and make a copy inside GitHub, and not much else.

If you want it to be used, say so with a `LICENSE` file. These are the most common ones, in short:

| License | What it says | What it's used for |
|---|---|---|
| MIT | Do whatever you want, and keep this notice | Programs |
| GPL-3.0 | Do whatever you want, and whatever you distribute that's based on this will be open too | Programs |
| CC BY 4.0 | Copy and change, saying who it's by | Texts, photos, class notes |
| CC BY-NC-ND 4.0 | Share it without changing it and without making money | This book |

The summary is just to give you an idea. What counts is the text of each one. At [choosealicense.com](https://choosealicense.com) they help you choose.

### 6 · Try it on your computer

| | In the terminal | In VS Code | On github.com |
|---|---|---|---|
| Create the repository | `gh repo create` | *Publish to GitHub*, in the command palette: it creates it and uploads your commits | **+**, *New repository* |
| Write the README | Any editor, and a commit | The same. With the preview button you can see how it turns out | The pencil, above the file |
| Not upload something | A line in `.gitignore` | The same | A ready-made list, when you create the repository |
| Take out something that was already in | `git rm --cached file` | | |

`gh` is GitHub's program for the terminal. You install it separately, from [cli.github.com](https://cli.github.com), and it does almost everything you can do on the website.

::::{div}
:class: afondo
### 7 · What GitHub adds to Markdown

Some marks work on GitHub and not everywhere else. These come in handy for notes and for class:

````markdown
- [x] Fry the potatoes
- [ ] Let the eggs set

> [!WARNING]
> The oil is hot.

The average grade is $\frac{a+b}{2}$.

```mermaid
graph LR;
    Potatoes-->Fry;
    Eggs-->Beat;
    Fry-->Set;
    Beat-->Set;
```
````

A list with checkboxes, a warning, a formula in LaTeX and a diagram drawn from text. The diagram is text like everything else: if you change an arrow, you can see the change in the commit.

They also work in *issues* and in *pull requests*.

### 8 · Why won't it listen to me?

A file doesn't show up and you don't know why. Ask which line is hiding it:

```text
$ git check-ignore -v notes/class.pdf
.gitignore:1:*.pdf	notes/class.pdf
```

Line 1 of `.gitignore`. To see everything that's being ignored, `git status --ignored`.

If a file matches several lines, **the last one decides**. That's why you can make an exception, with an exclamation mark in front:

```text
*.pdf
!syllabus.pdf
```

Every PDF except the syllabus. It has one limit: Git doesn't go looking inside a folder that's ignored as a whole, and exceptions don't work there.

And if something belongs only to your computer, like `.DS_Store`, you don't need to list it in every project. Put it once in `~/.config/git/ignore` and it works for all of them.
::::

## Connections

- In Python, the text in quotes right below `def` is a function's README: what it does, what it needs and what it returns. It answers the same questions.
- In mathematics, a problem tells you what you're given and what's being asked **before** you start. A project without a README is a solution without a problem.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"python","ruta":"/en/chapters/functions","texto":"The first line of a function: saying what it does."},
{"libro":"r","ruta":"/en/chapters/packages","texto":"A project made ready for someone else to use."}
]}
```

## What is still missing

The notebook has its first page, and GitHub has reserved an address for it.

But if you open it in the browser, there's nothing there. Your commits are still on your computer.

How do they get there? And how do you find out what other people have brought?

## Exercises

1. **What's missing?** This is the entire README of a project. Which of the five questions does it answer, and which ones doesn't it?

   ```text
   # grades.py

   python grades.py list.csv

   MIT License.
   ```

2. **Does it get uploaded or not?** It's a project with physics notes.
   - a) `unit1.md`
   - b) `unit1.pdf`, which is generated from `unit1.md`
   - c) `.env`, with the key for a service
   - d) `pendulum.png`, which appears in `unit1.md`
   - e) `.DS_Store`

3. **The patterns.** With this `.gitignore`, which of these files will Git see? `recipe.pdf`, `syllabus.pdf`, `drafts/idea.txt`, `notes/class.pdf`, `recipe.txt`.

   ```text
   *.pdf
   drafts/
   !syllabus.pdf
   ```

4. **Empty or with a README?** What would you check when you create the repository?
   - a) You haven't written anything yet.
   - b) You've been making commits on your computer for a month.

5. **True or false?**
   - a) Anyone can change the files in a public repository.
   - b) A public project with no license can be copied freely.
   - c) Listing a file in `.gitignore` deletes it from your folder.
   - d) `.gitignore` does nothing to a file that's already in a commit.

6. **Yours.** Choose a folder with something you haven't finished and write its README in ten lines or fewer. Then give it to someone who doesn't know the folder. What did they ask you?

::::{div}
:class: afondo
7. **The exception that doesn't work.** With these two lines, `drafts/good.txt` still doesn't show up. Why?

   ```text
   drafts/
   !drafts/good.txt
   ```

8. **The password.** Someone uploaded a password, ran `git rm --cached`, made a commit, and says it's fixed now. How do you show them it isn't?
::::

## Answers

1. It answers **where do I start** (the command) and **can I use it** (MIT). It doesn't say what it is, or whether it's for me (what does `list.csv` have to contain?), or who to ask.
2. a) **Yes.** b) **No**: it gets generated again. c) **Never.** d) **Yes**: without it, the notes are incomplete. e) **No.** It belongs to your computer.
3. `syllabus.pdf` and `recipe.txt`. The other two PDFs are caught by the first line, and the file with the idea is in the ignored folder.
4. a) With a README and, if you like, with a license and a `.gitignore`: then you clone it. b) **Empty**, with nothing checked. Otherwise there would be two histories without a commit in common.
5. a) **False.** They can see it and copy it; to write in it, they have to be invited. b) **False.** Not without a license. c) **False.** It's still there; Git acts as if it didn't see it. d) **True.** You have to take it out first with `git rm --cached`.
6. What they asked you is what's missing.

::::{div}
:class: afondo
7. Because the whole folder is ignored, and Git doesn't go looking inside. You fix it by ignoring the contents and not the folder: `drafts/*` and, below it, `!drafts/good.txt`.
8. `git log --oneline -- password.txt` shows the commits that touched it, and `git show` with the identifier of the first one shows the password. It has to be changed.
::::
