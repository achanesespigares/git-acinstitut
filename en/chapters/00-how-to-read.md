---
title: How to read this book
subtitle: What you need and what you're going to see
---

## Who it's for

For you, if you write something that changes every day: programs, notes, a book, a website. You don't need to know how to program.

Hardly any of the examples contain code. They use a recipe for tortilla, because the history of a four-line file fits in your head all at once. (In Spain, a tortilla is a potato omelet: nothing to do with the flatbread.) What happens to the recipe is what happens to a project with a thousand files.

## Git and GitHub aren't the same thing

**Git** is a program. It lives on your computer, keeps the history of a folder and works without the internet.

**GitHub** is a website. It keeps copies of those histories so that other people can see them and work on them.

This book goes in that order: first, the history on your computer. Then, sharing it.

## What you need

- **Git**, which is free: [git-scm.com/downloads](https://git-scm.com/downloads). To find out whether you already have it, open a terminal and type `git --version`.
- **A text editor.** Here we'll use VS Code, which has buttons for almost everything in this book.
- **A GitHub account**, but only from part II on.

You can read everything without touching the terminal. At the end of each chapter there's a table with the same thing done with buttons. The names of the buttons are the ones you'll see on the screen.

## The viewers

Each one shows a history, command by command:

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/03-rama-2.json","titulo":"A history, step by step","etiqueta":"Try it","idea":"You don't have to understand it yet: it comes from chapter 3. Just look at how it works.",
"notas":[
"At the top, the history: each dot is one time you saved. Below it, the terminal and your folder. Press “Step”.",
"The terminal highlights the command that has just run, and below it you see **what Git answered**.",
"This step isn't a command: it's a change you make in the editor. In green, the new line.",
"The “Prediction” button asks you what's going to happen before showing you. It's the best way to use this book.",
"And “Present” fills the whole screen, for class. You can also move forward with the arrow keys."]}
```

They don't make anything up. We ran every command with Git 2.98 and saved what it did and what it answered. That's what you see.

In part II there are two people and GitHub. There, GitHub is a folder on our own computer that does the same job as a server, and Git answers just the same. What only exists on the website, like reviews and boards, follows GitHub's documentation from December 2026. Buttons move around from time to time: if you can't find one, search for its name.

## The two routes

Anything that isn't essential is marked **In depth**. This switch hides it, and the book still makes sense:

```{anywidget} ../widgets/rutas.mjs
{}
```
