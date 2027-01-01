---
title: "What a commit stores"
subtitle: The changes, or the whole folder?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Starting point

You're cooking, and every so often you take a photo of the table. The whole table, with everything that's on it.

On the back of each photo you write four things: who took it, when, what happened and **which photo it comes after**.

With that pile of photos you can see the table again as it was on any day. And if you put two photos side by side, you can see what changed, even if nobody wrote it down.

## The question

You have a recipe in a file. On Tuesday you change it, and on Thursday you want Monday's version back.

Saving in the editor doesn't help, because every time you save you overwrite what was there.

Git keeps the versions one after another. It calls each one a **commit**. What's inside a commit: what has changed, or everything?

## The idea

| The pile of photos | In Git |
|---|---|
| A photo of the whole table | A **commit**: all the files, just as they were |
| What's written on the back | Who, when, a message and the previous commit |
| The number of the photo | An **identifier**, such as `c7db921` |
| The pile | The **history**. It's in a hidden folder called `.git` |

## Building it

### 1 · The first photo

An empty folder and four lines of recipe.

:::{tip} Predict
After you type the recipe in the editor, does Git have it yet?
:::

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/01-commit-1.json","titulo":"From an empty folder to two commits","etiqueta":"1 · git init, add, commit","idea":"Each dot that appears at the top will be a saved photo.",
"notas":[
"`git init` has set up this folder to have a history. There are no photos yet.",
"You type the recipe in your editor and save it. It's in your folder, but **Git doesn't have it yet**.",
"`git add` says what you want to be in the photo. Chapter 2 is all about this.",
"`git commit` takes the photo. `-m` is the message, what gets written on the back. Git answers with the identifier: `c7db921`.",
"You change three potatoes to five. The earlier photo stays as it was.",
"Again: this is what I want in the photo.",
"The second photo. The line that joins them means “comes after”.",
"`git log` shows the pile, with the newest on top."]}
```

These are three steps you'll repeat all the time: **change, stage, commit**. Editor, `git add`, `git commit`.

### 2 · Every photo is complete

Now the folder has two recipes. In each commit we change only one.

:::{tip} Predict
In the third commit you only touched the tortilla. Will the gazpacho be in that photo?
:::

```{anywidget} ../widgets/ficha.mjs
{"archivo":"datos/historias/01-commit-2.json","titulo":"Four photos of the same folder","etiqueta":"2 · What's inside","idea":"Tap a commit to see the photo and what's written on the back.",
"notas":[
"The first photo. There's one file, and all its content is new.",
"You've added the gazpacho. **Both** are in the photo, including the tortilla, which you haven't touched.",
"Five potatoes. The tortilla has new content; the gazpacho has the same as before. And it's still there.",
"You go back to three potatoes. Git **already had** that content, from the first photo. It doesn't store anything new: it points to the same one."]}
```

A commit doesn't store “I changed three potatoes to five”. It stores the whole folder.

Doesn't that fill up the disk? No, because each piece of content is stored **only once**. If a file hasn't changed, the new photo points to the content that was already there.

### 3 · The number comes from what's in the photo

`c7db921` isn't a random number or a counter. Git calculates it from everything the commit contains: the files, the message, who, when and **the identifier of the previous one**.

:::{tip} Predict
If you change one letter in the first commit, how many of the four identifiers will change?
:::

```{anywidget} ../widgets/huella.mjs
{"archivo":"datos/historias/01-commit-2.json","fichero":"tortilla.txt","titulo":"Touch something old","etiqueta":"3 · The identifier","idea":"The identifiers are calculated right here as you type, with the same calculation Git does. Change the recipe, the message or who made it."}
```

That's why people say that **a commit can't be changed**. If you change something, what comes out is another commit, with another identifier. The first one is still what it was.

Two advantages come from that:

- If someone touches an old version, it shows, because its identifier is no longer the same.
- If two people have a commit with the same identifier, they have exactly the same thing. And all the history before it, too.

The full identifier has 40 characters. Git shows the first few, just enough not to confuse it with another one.

### 4 · What goes on the back

Six months from now, the message will be the only thing you read. Compare:

| Not like this | Like this |
|---|---|
| changes | Fix the total when there's a discount |
| fix | Add the photos for chapter 3 |
| final version 2 | Remove the salt from the recipe |

A good message completes this sentence: “This commit will…”. *This commit will* **fix the total when there's a discount**.

And how often should you commit? When you've finished **one thing** you can describe in a single sentence. If you need an “and”, maybe it's two commits.

### 5 · Looking back

With the identifier you can ask for any photo. `git show` shows it compared with the previous one:

```text
$ git show 187d2ec
commit 187d2ec58a55b5a5d78bf0f3f6d47697352d0479
Author: Ada <ada@example.com>
Date:   Mon Jan 11 02:00:00 2027 +0100

    More potatoes

diff --git a/recipe.txt b/recipe.txt
index a3a1cd5..5e02424 100644
--- a/recipe.txt
+++ b/recipe.txt
@@ -1,4 +1,4 @@
 Tortilla
 4 eggs
-3 potatoes
+5 potatoes
 salt
```

At the top, what's written on the back. Below, what changes: with `-`, what was there; with `+`, what's there now. The rest is there to help you find your way.

Notice that **that difference wasn't stored**. Git has just worked it out, by putting the two photos side by side. That's why you can compare any two, even if they're far apart: `git diff c7db921 187d2ec`.

### 6 · Try it on your computer

The first time, tell Git who you are. It's what it will write on the back of each photo:

```text
git config --global user.name "Your name"
git config --global user.email "you@example.com"
```

If you forget, it's no big deal. On some computers, Git refuses to commit and says `Please tell me who you are`. On others, it makes up a name and an email address from the computer's own, and lets you know.

| | In the terminal | In VS Code | On github.com |
|---|---|---|---|
| Start a history | `git init` | In the *Source Control* view, *Initialize Repository* | *New repository* (chapter 7) |
| Stage | `git add recipe.txt` | The **+** next to the file | Not needed |
| Commit | `git commit -m "More potatoes"` | Type the message and click *Commit* | Click the pencil, change the file and click *Commit changes…* |
| See the history | `git log --oneline` | In the same view, the *Graph* section | *Commits*, above the list of files |

When you try it, your identifiers will be different, even if you type the same recipe. You already know why: you aren't Ada, and it isn't the same time.

::::{div}
:class: afondo
### 7 · A commit on the inside

`git cat-file -p` shows what's stored, exactly as it is:

```text
$ git cat-file -p 187d2ec
tree fcaf1d1d824e5721c2c94ebcccbdaa9c47e7de2b
parent c7db92155cb5685b5387dd7bd22eba585d2d173f
author Ada <ada@example.com> 1799629200 +0100
committer Ada <ada@example.com> 1799629200 +0100

More potatoes
```

This is **the whole** commit. The time is in seconds since 1970. The files aren't here: there's a `tree`, which is the list of what's in the folder.

```text
$ git cat-file -p fcaf1d1
100644 blob 5e02424783d295b11a9557b113c890ab8c8959d6	recipe.txt
```

And the tree doesn't have the files either: it says what each one is called and which content goes with it. It calls the content a `blob`.

```text
$ git cat-file -p 5e02424
Tortilla
4 eggs
5 potatoes
salt
```

There are three kinds of pieces, each with its own identifier. The commit points to a tree; the tree points to contents. **The file's name isn't in the content, it's in the tree.** That's why two identical files are stored once, even if they have different names.

### 8 · The calculation, in Python

The identifier of a piece of content is calculated like this: you write `blob`, a space, how many bytes it takes up and a zero byte. You add the content after that. Then you run the whole thing through a function called SHA-1.

```python
import hashlib
print(hashlib.sha1(b"blob 5\0salt\n").hexdigest())
```

It gives `235f65205d2f97026ccb075a9e0dd6687ccb5e36`, the same thing `git hash-object` answers for a file that says `salt`. The viewer in section 3 does this calculation in your browser.

Git 3.0 will use another function in new projects, SHA-256, and its identifiers will have 64 characters. The idea doesn't change.

### 9 · What if a big file changes a hundred times?

Then there really are a hundred different pieces of content, and Git stores each one whole. At first.

We measured it with a 231 kB text file and 101 commits, changing one line in each:

| | Takes up |
|---|---|
| 101 copies of the file | 23 MB |
| Just saved by Git, which compresses each piece of content | 8.7 MiB |
| After tidying up, with `git gc` | 160 KiB |

When it tidies up, Git does look for similarities, and it stores some of them as “this one, but with this line changed”. It's a way to save room in the closet. When you ask it for a photo, it gives you the whole thing.
::::

## Connections

- In a Python dictionary you choose the key for each value. Git stores each piece of content under a key that **comes from the content itself**. That way there can't be two keys for the same thing.
- In mathematics, this is a function: each piece of content gets a number. It isn't one-to-one (injective), because there are infinitely many possible contents and a finite number of identifiers. But there are so many (2¹⁶⁰) that two ordinary files won't match by chance.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"c","ruta":"/en/chapters/hash-tables","texto":"A function that turns text into a number, to go straight to the right place."},
{"libro":"python","ruta":"/en/chapters/tuples-and-sets","texto":"A tuple can't be changed either. If you want another one, you make another one."}
]}
```

## What is still missing

You've been working on the project all morning. You've changed the tortilla and, while you were at it, fixed a typo in the gazpacho.

Those are two things, and you want two commits. But the photo is of the **whole** table.

How do you get only the tortilla into the first one?

## Exercises

1. **How many files are in the photo?** A folder has `a.txt` and `b.txt`, and you make a commit. Then you change only `a.txt` and make another one. How many files does the second commit have? How many pieces of content has Git had to store in total?

2. **Two names.** `x.txt` says `salt`. You create `y.txt`, which also says `salt`. How many pieces of content does Git store?

3. **Messages.** Which one would you write, and why? “website stuff”, “Change the contact phone number”, “change the phone number and fix the menu and the photos”.

4. **Reading the history.** `git log --oneline` printed this:

   ```text
   812859a Fix the table of contents
   2df11ae Add three photos
   2cd270b Table of contents
   39edd7f Cover
   ```

   Which commit is the oldest? What command do you type to see what was changed when the table of contents was fixed?

5. **Ada and Bruno.** Both of them create `x.txt` with the word `salt` and make a commit with the message “Salt”, at exactly the same time. Will their commits have the same identifier? What about the content of `x.txt`?

6. **True or false?**
   - a) A commit stores only the lines that have changed.
   - b) Saving in the editor already makes a commit.
   - c) If you change a commit's message, its identifier changes.
   - d) When you make the third commit, the first one is updated.

::::{div}
:class: afondo
7. **Why 5?** In section 8, `salt` has four letters, and the calculation says 5. What's missing?

8. **Touching the past.** A history has two commits, `c7db921` and `187d2ec`. Someone changes the message of the first one and makes the second one again, just as it was. Will the second one keep its identifier?
::::

## Answers

1. **Two**: the photo is of the whole folder. In total, **three** pieces of content: the one in `b.txt` and the two that `a.txt` has had.
2. **One.** The identifier comes from the content, and it's the same: `235f652`. Both names point there.
3. “Change the contact phone number”. It says what it does and it's a single thing. The first one doesn't say anything. The third one does, but with two “ands”: it's three commits.
4. The oldest is the one at the bottom, `39edd7f`, “Cover”. To see the fix: `git show 812859a`.
5. The commits **won't**: one says Ada and the other says Bruno. They come out as `8ecc55e` and `ff241ea`. The content **will**: `235f652` on both computers.
6. a) **False.** It stores the whole folder. b) **False.** Saving in the editor changes your folder; Git doesn't store anything until you ask it to. c) **True.** The message is part of the calculation. d) **False.** Commits never change.

::::{div}
:class: afondo
7. The line break at the end, which is also a byte. In the calculation it's the `\n`.
8. **No.** The second one has the identifier of the previous one written in it, and that's now a different one. When we tried it we got `bdf25a1` and `500ed4b`. It's what you saw in the viewer in section 3.
::::
