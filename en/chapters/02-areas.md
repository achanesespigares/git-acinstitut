---
title: "The three areas"
subtitle: Why do you have to stage before you commit?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Starting point

A pastry shop has a kitchen, a display case and an album with photos of the display case.

In the kitchen there's a bit of everything: flour on the floor, a half-made cake, three test cakes. Nobody takes photos in there.

When something is ready, you put **a copy** in the display case. And when the display case looks the way you want, you take the photo.

After the photo, the display case stays as it is. Tomorrow you'll change one cake, and the rest will still be the same.

## The question

You've changed two recipes in the same morning. They're two separate things, and you want two commits.

A commit is a photo of the whole folder. How do you get one thing into the photo and not the other?

## The idea

| The pastry shop | In Git |
|---|---|
| The kitchen, where you work | **Your folder** |
| The display case | **What's staged**. Git calls it the *staging area*, or the *index* |
| The photo of the display case | **The commit** |
| Putting a copy in the display case | `git add` |
| Taking the photo | `git commit` |

The photo **isn't of your folder**. It's of the display case. That's the whole answer.

## Building it

### 1 · One change that goes through all three

`git status` is the command you're going to use the most. It doesn't change anything: it tells you which area each thing is in.

:::{tip} Predict
After `git add`, how many areas will have five potatoes?
:::

```{anywidget} ../widgets/zonas.mjs
{"archivo":"datos/historias/02-zonas-1.json","titulo":"From left to right","etiqueta":"1 · status, add, commit","idea":"The three areas at once. A colored border marks the one that has just changed.",
"notas":[
"You've just made a commit. All three areas say the same thing.",
"Five potatoes, but only in your folder.",
"`git status` puts it into words: “changes not staged”. And it tells you the command for staging them.",
"A copy goes into the display case. The history still has three.",
"Now it says “changes to be committed”.",
"The photo. The three areas are the same again. Notice: **the display case hasn't been emptied**.",
"“Nothing to commit, working tree clean”. It's the sentence you want to read before you go home."]}
```

### 2 · Two changes, two commits

Here's the answer to this morning's question.

:::{tip} Predict
You've changed both recipes and you stage only the tortilla. When you commit, what happens to the garlic in the gazpacho? Is it lost?
:::

```{anywidget} ../widgets/zonas.mjs
{"archivo":"datos/historias/02-zonas-2.json","titulo":"First one thing, then the other","etiqueta":"2 · Separating","idea":"`git status -s` is the short version: two letters per file.",
"notas":[
"You've touched both recipes.",
"Two columns of letters. The **second** one is your folder: there's an `M`, for “modified”, next to both files.",
"Only the tortilla goes into the display case.",
"The tortilla's `M` has moved to the **first** column, the one for what's staged. The gazpacho's is still in the second.",
"In the photo you see the tortilla changed and the gazpacho as it was. The garlic **is still in your folder**, waiting.",
"Now it's the gazpacho's turn.",
"Two things, two commits. If one day you want to take out the garlic, you won't have to touch the eggs."]}
```

Learn to read those two letters at a glance:

| First letter: the display case | Second letter: your folder | What it means |
|---|---|---|
| | `M` | Changed in your folder, not staged |
| `M` | | Staged: it will be in the photo |
| `M` | `M` | One version staged and a newer one in your folder |
| `?` | `?` | New file. Git doesn't know about it yet |

### 3 · Looking before you commit

`git diff` compares two areas. Which ones depends on how you ask.

:::{tip} Predict
You stage a change with `git add`. If you now type `git diff`, will that change show up?
:::

```{anywidget} ../widgets/zonas.mjs
{"archivo":"datos/historias/02-zonas-3.json","titulo":"Two different questions","etiqueta":"3 · git diff","idea":"At each step, look at which two areas are being compared.",
"notas":[
"Six eggs in your folder, not staged.",
"`git diff` compares **your folder with what's staged**. Here's the change.",
"You stage it.",
"And now `git diff` shows nothing. The change isn't lost: your folder and the display case are the same.",
"With `--staged` it compares **what's staged with the last commit**. It's the photo you're about to take."]}
```

Get used to looking at `git diff --staged` before every commit. It takes ten seconds, and it's where most slips get caught.

### 4 · What goes into the display case is a copy

This is the detail that confuses people most.

:::{tip} Predict
You stage the recipe with five potatoes. You change your mind, make it seven and commit. How many potatoes get saved?
:::

```{anywidget} ../widgets/zonas.mjs
{"archivo":"datos/historias/02-zonas-4.json","titulo":"The commit that saved the earlier version","etiqueta":"4 · The slip","idea":"Watch the area in the middle when you change the file for the second time.",
"notas":[
"All three areas are the same.",
"Five potatoes in your folder.",
"You stage that version.",
"You change it to seven. **The display case doesn't notice**: it has the earlier copy.",
"`MM`: there's something staged and, on top of that, something newer in your folder. That's the warning.",
"The message says seven, and in the photo there are **five**. Git saved what was in the display case.",
"The seven are still in your folder, not committed.",
"And `git diff` shows you. You need another `git add` and another commit."]}
```

`git add` doesn't mean “from now on, keep an eye on this file”. It means “**copy what's there right now**”. If you change the file afterward, you have to run it again.

### 5 · Putting things back

There's a command for going the other way: `git restore`, with or without `--staged`.

:::{tip} Predict
You've staged a change you didn't want. Which of the two commands can make you lose work?
:::

```{anywidget} ../widgets/zonas.mjs
{"archivo":"datos/historias/02-zonas-5.json","titulo":"From right to left","etiqueta":"5 · git restore","idea":"Now the copies go the other way: from the history to the display case, and from the display case to your folder.",
"notas":[
"Nine potatoes, staged by mistake.",
"With `--staged` it puts what's in the last commit back into the display case. **Your folder isn't touched**: the nine are still there.",
"Without `--staged` it overwrites your folder with what's in the display case. The nine potatoes are gone."]}
```

:::{warning} There's no way back from the second one
`git restore recipe.txt` erases changes that Git has never stored. Git can't give them back to you, because it doesn't have them. Before you type it, look at `git diff`: that's exactly what you're going to lose.
:::

### 6 · The shortcut, and what it leaves out

`git commit -am "message"` stages and commits in one go. It's handy when you've done just one thing.

But it only picks up the files Git **already knows about**. With one recipe changed and another just created, this happens:

```text
$ git commit -am "Everything"
[main b7a3298] Everything
 1 file changed, 1 insertion(+)
$ git status -s
?? gazpacho.txt
```

The gazpacho was left out, and Git gave no warning. New files have to be introduced once, with `git add`.

### 7 · What must never be in the photo

Passwords, temporary files, things that can be generated again. Write their names in a file called `.gitignore`, one per line:

```text
passwords.txt
__pycache__/
*.log
```

The `*` stands for any name. From then on, `git status` doesn't show them and `git add .` skips them.

:::{warning} Do it before, not after
`.gitignore` doesn't remove what's already in the history. If you've saved a password in a commit, it will still be in that commit even if you delete it later. Change the password. In chapter 14 we'll see how to avoid it.
:::

### 8 · Try it on your computer

| | In the terminal | In VS Code |
|---|---|---|
| Where do things stand? | `git status` | The *Source Control* view: *Changes* is your folder, and *Staged Changes* is the display case |
| Stage | `git add recipe.txt` | The **+** next to the file |
| Take out of the display case | `git restore --staged recipe.txt` | The **−** next to the file |
| Throw away a change | `git restore recipe.txt` | *Discard Changes* |
| See what has changed | `git diff` | Click the file |

On github.com there's no display case. You change a file, click *Commit changes…* and that's already a commit.

::::{div}
:class: afondo
### 9 · Half a file

What if the two things are in the same file? `git add -p` shows you the changes piece by piece and asks about each one.

In this recipe we've changed the eggs, at the top, and the salt, at the bottom. Git puts them together in one piece, and with `s` we ask it to split it:

```text
(1/1) Stage this hunk [y,n,q,a,d,s,e,p,P,?]? s
Split into 2 hunks.
```

Then it asks about each half. We say `y`, yes, to the eggs and `n`, no, to the salt. And this is the result:

```text
$ git status -s
MM recipe.txt
```

Six eggs in the display case, and the coarse salt waiting in your folder. In the display case there's now a recipe that **you've never had in your folder**. Check it before you commit it.

In VS Code it's easier: open the file, select the lines and choose *Stage Selected Ranges*.

### 10 · The display case has the whole list

We say “what's staged” as if it were only what has changed. But all the files are in there:

```text
$ git ls-files -s
100644 78981922613b2afb6025042ff6bd878ac1994e85 0	a
100644 61780798228d17af2d34fce4cfbdf35556832472 0	b
```

Each name, with the identifier of its content. It's the list for the next photo, and that's why a commit is so fast: the content has been stored since the `git add`, and all that's left is to sign the list.
::::

## Connections

- In Python, what you write to a file may not be on the disk until you close it. There, too, there's an in-between area, between what you do and what gets kept.
- Staging is editing. Whoever reviews your work will read your commits one by one, and will be glad that each one is about a single thing.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"python","ruta":"/en/chapters/files","texto":"Opening, writing and closing: when it's really saved."},
{"libro":"mojo","ruta":"/capitulos/copias","texto":"The difference between having a copy and having the original."}
]}
```

## What is still missing

You want to try the tortilla with onion. You don't know if you'll like it, and you don't want to ruin the usual one.

A single row of photos is no use: each one comes after the one before.

Do you make a copy of the folder?

## Exercises

1. **What's in the photo?** You change `a.txt` and stage it. Then you change `b.txt`. What does `git status -s` print? If you commit now, what gets saved?

2. **Reading the letters.** `git status -s` printed this:

   ```text
   MM photos.md
   M  contents.md
    M cover.md
   ?? notes.txt
   ```

   If you commit now, which changes go in? And which ones are left out?

3. **“But I fixed it”.** A classmate writes “Welcom” in `web.txt`, runs `git add`, sees the typo, fixes it, saves the file and commits. In the history it says “Welcom”. What happened? How do they fix it?

4. **The exact command.** What do you type to see…
   - a) what you've changed and haven't staged yet?
   - b) what's going into the next commit?

5. **Separating.** You've changed `chapter.md` and `figure.svg`, which go together, and a typo in `README.md`. Write the commands that turn this into two commits.

6. **True or false?**
   - a) `git add` saves the change in the history.
   - b) After a commit, the display case is left empty.
   - c) `git restore --staged recipe.txt` erases the changes in your folder.
   - d) `git commit -am` leaves out new files.

::::{div}
:class: afondo
7. **A version that never existed.** With `git add -p` you've staged half the changes to a program. In your folder, the program works. Can you be sure the commit works?

8. **Silence.** You've changed things, `git diff` shows nothing and you haven't committed anything. Give two possible reasons.
::::

## Answers

1. You get this, with the `M` for `a.txt` in the first column and the one for `b.txt` in the second:

   ```text
   M  a.txt
    M b.txt
   ```

   Only the change to `a.txt` gets saved. The one to `b.txt` stays in your folder.
2. `contents.md` goes in, and so does the version of `photos.md` that was staged. What's left out: the last thing you changed in `photos.md`, everything in `cover.md`, and `notes.txt`, which is new.
3. The copy with the typo went into the display case, and the fix stayed in the folder. They fix it with another commit: `git add web.txt` and `git commit -m "Fix Welcome"`.
4. a) `git diff`. b) `git diff --staged`.
5. For example:

   ```text
   git add chapter.md figure.svg
   git commit -m "Add the figure for the chapter"
   git add README.md
   git commit -m "Fix a typo in the README"
   ```

6. a) **False.** It puts it in the display case. It gets into the history with the commit. b) **False.** It stays the same as the photo. c) **False.** It does that without `--staged`. d) **True.**

::::{div}
:class: afondo
7. **No.** The commit has a mix you haven't tested. You can set the rest aside for a moment and test it: that's `git stash`, in chapter 6. With `git stash --keep-index`, only what's staged stays in your folder.
8. Either you've already staged everything, and you have to look with `--staged`; or what you did was create new files, which `git diff` doesn't show. `git status` settles it.
::::
