---
title: "Merging two branches"
subtitle: How do you put two versions together without overwriting either one?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Starting point

Two friends correct the same recipe, each on their own photocopy. When they finish, you want to write out a clean copy with both.

One photocopy says “pepper”. The other one doesn't.

Did one of them add it, or did the other cross it out? With the two photocopies in front of you, **there's no way to know**. You need the third sheet: the original.

With that, it's easy. If the original said pepper, someone crossed it out.

## The question

In `main` there are six eggs. In `onion` there's onion, and four eggs.

You want a recipe with both ideas. How does Git know that it has to take the eggs from one side and the onion from the other?

## The idea

| The photocopies | In Git |
|---|---|
| The original sheet | The **last commit the two branches share** |
| What each friend did | The difference between the original and each branch |
| The clean copy | A new commit, which **comes from two places** |

The rule fits on one line: **if only one side changed, that side wins**. If both changed the same thing in different ways, Git asks. That's what chapter 5 is about.

## Building it

### 1 · When all it takes is moving forward

Let's start with the easiest case. You made `onion`, you like it, and nothing has happened in `main` in the meantime.

:::{tip} Predict
For `main` to have the onion, do you need a new commit?
:::

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/04-unir-1.json","titulo":"One name catches up with the other","etiqueta":"1 · git merge","idea":"You're on `main`, and you want to bring in what's in `onion`.",
"notas":[
"`onion` is one commit ahead. You're holding `main`.",
"No commit has appeared: `main` has moved forward to where `onion` was. Git calls it a *fast-forward*.",
"The branch has done its job. This time `-d` doesn't complain, because you can get to that commit from `main` too."]}
```

You read it as “merge `onion` **into the branch I'm on**”. First you switch to the branch that should receive it, and then you merge.

### 2 · The commit that comes from two places

This time there really is something on both sides.

:::{tip} Predict
`main` has a commit that `onion` doesn't have, and the other way around. Is it enough for `main` to move forward?
:::

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/04-unir-2.json","titulo":"It splits and closes again","etiqueta":"2 · A merge commit","idea":"Look at the lines that reach the last dot, and look at your folder.",
"notas":[
"Two paths leaving “More potatoes”. On one side, six eggs; on the other, onion.",
"A new commit, and **two lines reach it**. In the folder there are the six eggs and the onion. `--no-edit` accepts the message Git suggests.",
"The same drawing, in the terminal. The two paths join up again at the top.",
"You can delete the name: the commits from `onion` are still in the history, because you can get to them from `main`."]}
```

On the back of that photo it says that it comes after **two** commits. That's the only special thing about it. Otherwise, it's a commit like any other, with its whole folder.

`main` moved, because you were holding it. `onion` stays where it was.

### 3 · Line by line

So how did Git decide? Do it yourself, with a slightly longer recipe.

:::{tip} Predict
Press “Prediction” and decide each line before you see it. Always look at the “Before” column first.
:::

```{anywidget} ../widgets/union.mjs
{"ramas":["main","onion"],
"antes":["Tortilla","4 eggs","milk","5 potatoes","oil","pepper","cook","coarse salt"],
"una":["Tortilla","6 eggs","milk","5 potatoes","oil","cook","salt"],
"otra":["Tortilla","4 eggs","milk","5 potatoes","1 onion","oil","pepper","cook","salt"],
"titulo":"Three sheets and a clean copy","etiqueta":"3 · Who wins","idea":"In green, what has changed compared with the earlier sheet."}
```

The whole trick is in the pepper line. Without the first column, you wouldn't know whether to put it in or take it out.

That's why it's called a **three-way merge**. Copying one file over another isn't merging: it's keeping one of the two.

### 4 · Who merges whom?

You could have done it the other way around: switch to `onion` and bring in what's in `main`.

:::{tip} Predict
Will the resulting recipe be different? And which name will move?
:::

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/04-unir-3.json","titulo":"The same recipe, another name","etiqueta":"4 · The other way around","idea":"Compare it with section 2: the folder, and which label moves forward.",
"notas":[
"Now you're holding `onion`.",
"The recipe is the same: six eggs and onion. But the one that moved forward is `onion`.",
"When you go back to `main`, there's no onion. **`main` hasn't noticed a thing.**"]}
```

This is very useful when you've been on a branch for days. You bring in what's new in `main`, check that everything works together, and you do it **without touching `main`**. If something breaks, it breaks on your branch.

### 5 · A merge without conflicts isn't always a good merge

Git merges lines. It doesn't understand what they say.

An example with two Python files. In `main`, someone renames a function: `total` is now called `add_up`. On another branch, meanwhile, you write a new file that uses `total`.

Each branch works on its own. You merge them:

```text
$ git merge --no-edit discount
Merge made by the 'ort' strategy.
 register.py | 3 +++
 1 file changed, 3 insertions(+)
$ python3 register.py
ImportError: cannot import name 'total' from 'sums'
```

Not a single warning, and the program won't start. As far as Git was concerned there was nothing to ask: the changes were in different files.

The same thing happens with text. One person takes the salt off the list, the other adds “put the salt in at the end”, and the merge comes out clean and absurd.

**After merging, check.** Run the tests, or read the result. In chapter 11, GitHub will do it for you.

### 6 · Try it on your computer

| | In the terminal | In VS Code | On github.com |
|---|---|---|---|
| Bring `onion` into `main` | `git switch main` and then `git merge onion` | Switch to `main`. In the command palette, *Git: Merge…* and choose `onion` | With a *pull request* (chapter 9) |
| See the drawing | `git log --oneline --graph --all` | The *Graph* section | |
| Delete the merged branch | `git branch -d onion` | *Git: Delete Branch* | *Delete branch* |

If an editor opens when you merge, with some text already written, don't panic: it's the commit message. Save, close, and that's it. To have it open in VS Code: `git config --global core.editor "code --wait"`.

::::{div}
:class: afondo
### 7 · The other way: making the commits again

Some people prefer a history in a straight line. That's what `git rebase` is for: it takes your commits and **makes them again** on top of the ones on the other branch.

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/04-unir-4.json","titulo":"The same change, another commit","etiqueta":"7 · In depth","idea":"Look at the identifiers of the two “With onion” commits.",
"notas":[
"You're on `onion`, and `main` has the six eggs.",
"A commit has appeared with the same message and the same change, but **after “More eggs”**. It's a different one: it has another identifier. The old one is left without a name.",
"A single line, as if you had started after the six eggs.",
"You go back to `main`.",
"And since `onion` is right ahead of it, moving forward is enough."]}
```

The folder you end up with is the same as when you merge. What changes is the history: it's easier to read, but it no longer tells what happened.

The rule that saves you trouble: **don't `rebase` commits you've already shared**. Other people have the old ones, and they'll end up with both.

### 8 · And which one is the original sheet?

The last commit you can get to from both branches. Git works it out every time, following the lines back, and you can ask it:

```text
$ git merge-base main onion
d67fb89e2de1b6929e09fc65e8f8112da2340eed
```

After merging, that point changes: now it's the last commit from `onion` that you brought in. If you keep working on both branches and merge again, Git starts from there, and it doesn't ask you again about what has already been settled.
::::

## Connections

- With a Python set, `a | b` puts two sets together without any doubt: nothing has been “removed”, because a set has no “before”. Merging branches is harder for exactly that reason.
- In mathematics, the drawing is no longer a tree. A commit can have two before it, and even so you can never go around and come back to the same point. It's called a **directed acyclic graph**.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"python","ruta":"/en/chapters/tuples-and-sets","texto":"Joining, intersecting and subtracting sets."},
{"libro":"python","ruta":"/en/chapters/testing-and-debugging","texto":"Tests that run on their own, to check things after merging."}
]}
```

## What is still missing

In `main`, the five potatoes are now six. In `onion`, the five potatoes are now three and an onion.

The same line, changed on both sides. The original sheet says “5 potatoes”, and that doesn't help: both of them crossed it out.

Who wins?

## Exercises

1. **Does it move forward, create something or do nothing?** You're on `main` and you type `git merge x`. Say what happens in each case:
   - a) `x` has one more commit, and nothing new has happened in `main`.
   - b) `x` has a commit that `main` doesn't have, and `main` has another one that `x` doesn't have.
   - c) `main` has one more commit, and nothing new has happened in `x`.

2. **Which one moves?** You're holding `photos` and you type `git merge main`. Which name moves?

3. **The shopping list.** Do the merge yourself:

   | Before | `main` | `bruno` |
   |---|---|---|
   | bread | milk | bread |
   | milk | eggs | milk |
   | eggs | rice | eggs |
   | rice | | rice |
   | | | coffee |

4. **Only two sheets.** One version of a document has a paragraph that the other one doesn't have. A friend says, “let's leave it in, just in case”. What do they need to know? When would they be wrong?

5. **Clean merge, broken program.** Give an example of your own, with a program or a document, where two changes get merged without a question and the result is wrong.

6. **True or false?**
   - a) When you merge `onion` into `main`, the `onion` branch disappears.
   - b) A merge commit has two commits before it.
   - c) If Git doesn't ask anything, the result is right.
   - d) Bringing `main` into your branch doesn't change `main`.

::::{div}
:class: afondo
7. **Why another identifier?** The change in “With onion” is the same before and after the `rebase`. Why isn't it called the same?

8. **The original sheet.** In this drawing, which is the last commit that `main` and `photos` share?

   ```text
   * ae9b0f3 (main) Fix the table of contents
   | * 5471e37 (HEAD -> photos) Photos
   |/
   * b73f58e Table of contents
   * 41ccdb0 Cover
   ```
::::

## Answers

1. a) **It moves forward**: `main` goes to the commit `x` is on, and nothing is created. b) **It creates** a commit with two before it. c) **Nothing.** Git answers `Already up to date`: `main` already has everything there is in `x`.
2. `photos`, which is the one you're holding.
3. Milk, eggs, rice and coffee. `main` took out the bread, and `bruno` added the coffee.
4. They need to know whether the paragraph **was there before**. If it was, someone took it out on purpose, and leaving it in undoes their work.
5. Many answers work. For example: in a notice, one person changes “the meeting is on Monday” to “on Tuesday”, and another adds at the end “bring the report that same Monday”.
6. a) **False.** The name is still there until you delete it. b) **True.** c) **False.** It means there weren't two changes in the same place. d) **True.** Only the name you're holding moves forward.

::::{div}
:class: afondo
7. Because the commit has written on it which one it comes after, and now it comes after a different one. Besides, the files aren't the same: in the new photo there are six eggs.
8. `b73f58e`, “Table of contents”. It's the point where they separate.
::::
