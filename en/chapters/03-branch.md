---
title: "A branch is a name"
subtitle: How much does it cost to try another version?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Starting point

You keep a diary. One page a day, and the pages already written are never touched.

To keep your place, you use a bookmark. It's a strip of cardboard with a name on it. There's nothing else written on it: it just marks a page.

One day you want to try a different ending without ruining yours. Do you photocopy the whole diary? No. You put **another bookmark on the same page** and keep writing from there.

## The question

You have a tortilla recipe saved with Git. You want to try it with onion, but without losing the usual one.

Without Git, many people copy the folder: `recipe_final`, `recipe_final_2`, `recipe_final_the_good_one`. And a week later they no longer know which is which.

What does Git copy when you create a branch?

## The idea

| The diary | In Git |
|---|---|
| A written page | A **commit**, the photo from [chapter 1](01-commit.md): it never changes |
| A bookmark with its name | A **branch**: a name that points to a commit |
| The bookmark you're holding | `HEAD`: it says which branch you're on |
| Writing a new page | `git commit`: the bookmark you're holding moves to the new page. The others stay where they were |

The word “branch” is misleading. It sounds like something big, with lots of commits inside. But it's just the strip of cardboard.

## Building it

### 1 · Another name on the same page

The history has two commits, and a single name: `main`.

:::{tip} Predict
After `git branch onion`, how many commits will there be? And how many recipes in your folder?
:::

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/03-rama-1.json","titulo":"A new name doesn't copy anything","etiqueta":"1 · git branch","idea":"Each dot is a commit. Each label is a name that points to one.",
"notas":[
"Two commits, and `main` points to the last one. It's also the name you're holding.",
"`git branch`, with nothing else, shows the names there are. The asterisk marks the one you're holding.",
"Now there are two names on the same commit. **Not one more commit, not one more file.** And you're still holding `main`.",
"The two names. The asterisk hasn't moved.",
"`git log` writes them next to the commit they point to. `HEAD -> main` means “you're holding `main`”."]}
```

That's why creating a branch is instant, even if the project takes up several gigabytes. Git doesn't copy the project: it writes down a name.

### 2 · The one you're holding is the one that moves forward

`git switch` changes the name you're holding. Then we change the recipe and commit.

:::{tip} Predict
When you commit, there are two names in the same place. Will both of them go to the new commit? Press “Prediction” and say so before each step.
:::

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/03-rama-2.json","titulo":"Only one moves","etiqueta":"2 · git switch","idea":"Watch two things: which label moves and what happens in your folder.",
"notas":[
"Two names on the same commit. You're holding `main`.",
"You've swapped bookmarks. The names haven't moved, and your folder hasn't changed: both names point to the same commit.",
"You add the onion with your editor. As far as Git is concerned, nothing has happened yet.",
"A commit appears, and `onion` goes with it because you were holding it. **`main` doesn't even notice.**",
"Look at your folder: **the onion has disappeared**. It hasn't been deleted. You've gone back to the page that `main` marks, and there was no onion on that page."]}
```

That last step is scary the first time. You switch branches and your files change in front of your eyes.

It's exactly what you asked for: `git switch` puts **the commit that name points to** in your folder. The onion is waiting for you in its own commit.

:::{note} Before you switch, commit
If you have uncommitted changes and Git would have to overwrite them, it won't let you switch branches. It tells you `Please commit your changes or stash them before you switch branches`: save them in a commit, or set them aside. You haven't lost anything.
:::

### 3 · And the history splits

You've gone back to `main`. And now you have another idea: six eggs instead of four.

:::{tip} Predict
The new commit will grow out of “More potatoes”, which already has one after it. Where would you draw it?
:::

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/03-rama-3.json","titulo":"Two paths from the same point","etiqueta":"3 · It splits","idea":"Here's the real “branch”. Look at where it grows from.",
"notas":[
"`onion` is one commit ahead. You're holding `main`.",
"You change the eggs in the editor.",
"The new commit comes after “More potatoes”, which is where `main` was. Now there are two paths leaving the same point.",
"The same drawing, made by Git in the terminal. You read it from the bottom up: the newest is on top.",
"And if you go back to `onion`, you have the other recipe: four eggs and onion."]}
```

Learn that command by heart. When you don't know where you are, `git log --oneline --graph --all` shows you the map.

`git branch` isn't what makes the split. **The commits** make it, when you write from the same point with two different names.

### 4 · You forgot to swap bookmarks

It's the most common mistake with branches, and it gives no warning.

:::{tip} Predict
You create the branch `no-salt`, take out the salt and commit. Where did the commit end up?
:::

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/03-rama-4.json","titulo":"The commit that went to main","etiqueta":"4 · The slip","idea":"First, the mistake. The last three steps are the fix: look at how many commits it takes.",
"notas":[
"You want to try the tortilla without salt, on a separate branch.",
"The name is in place. But look at which one you're holding.",
"You take out the salt.",
"The commit went with `main`. `no-salt` was left behind, just the opposite of what you wanted. Git said nothing, because as far as it's concerned there's no mistake.",
"Here you can see it: `HEAD -> main` is at the top, and `no-salt` is one commit behind.",
"`-f` puts a name wherever you say, even if it already existed. If you don't say where, the name comes to the commit you're on.",
"You swap bookmarks. Both names point to the same thing, so the folder doesn't change.",
"`main~1` reads as “the commit before `main`”. The name goes back to its place and everything is the way you wanted."]}
```

Fixing it didn't create or delete anything. There were two bookmarks on the wrong page and you moved them.

To keep this from happening, create the branch and switch to it in the same command, with `-c` for *create*:

```text
git switch -c no-salt
```

:::{warning} Only if you haven't shared it
Moving `main` backward is your own business as long as the history is only on your computer. If you've already pushed it to GitHub, other people may have that commit, and the fix is different. We'll see it in chapter 6.
:::

### 5 · Deleting a name

:::{tip} Predict
If you delete the branch `onion`, does the recipe with onion get deleted too?
:::

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/03-rama-5.json","titulo":"The name is deleted, not the commit","etiqueta":"5 · git branch -d","idea":"When a commit is left with no name leading to it, you'll see it with a dashed outline.",
"notas":[
"`onion` has a commit that isn't in `main`.",
"Git refuses: “the branch is not fully merged”. If you remove that name, nothing else knows the way to the recipe with onion.",
"With a capital `-D`, it obeys. But notice what it answers: it tells you **which commit it was pointing to**. The commit is still there, without a name.",
"`git log` no longer shows it. To see it you have to know its identifier.",
"You do know it, because Git told you when it deleted the branch. You give it a name again and here it is."]}
```

A commit without a name is a page without a bookmark in a thousand-page diary. It's there, but how do you find it?

Git keeps it for a few weeks just in case, and after that it may throw it away when it cleans up. In chapter 6 you'll see how to find it even if you didn't write down its number.

The lowercase `-d` is your safety net. Always use it, and save `-D` for when you're sure.

### 6 · Try it on your computer

Create a folder, write a recipe and repeat the histories in this chapter. If you don't want to use the terminal, the same names are everywhere:

| | In the terminal | In VS Code | On github.com |
|---|---|---|---|
| Which branch am I on? | `git branch` | The name at the bottom, in the status bar | The branch dropdown, next to the list of files |
| Create one | `git switch -c onion` | Click that name and choose *Create new branch…* | Open the dropdown, type the name and click *Create branch* |
| Switch | `git switch main` | Click that name and choose the branch | Choose it in the dropdown |

Two things will look different:

- **Your identifiers** won't be the ones in the book. They depend on who makes the commit and when, so every history has its own.
- **Your first branch may be called `master`.** That was the name for years, and Git will move to `main` in version 3.0. To have it now: `git config --global init.defaultBranch main`.

::::{div}
:class: afondo
### 7 · Holding no name at all

Sometimes you want to visit an old page. You can go to any commit, even if no name points to it, with `--detach`.

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/03-rama-6.json","titulo":"Just visiting, with no bookmark","etiqueta":"7 · In depth","idea":"Now `HEAD` doesn't point to a name, but to a commit.",
"notas":[
"You're holding `main`.",
"You go back to the first recipe. You aren't holding any name: `HEAD` points straight to the commit.",
"You try adding parsley.",
"The commit is created, but **no name moves forward with it**. Only `HEAD`.",
"When you leave, nothing is left pointing to it. Git warns you and gives you the command to save it.",
"Give it a name, and it won't get lost."]}
```

It's called a *detached HEAD*, and it sounds worse than it is. For looking around, it's perfect. If you're going to commit something, create a name first with `git switch -c`.

### 8 · Where the name is written

In the hidden `.git` folder. Today, each branch is a file with a single line: the full identifier of a commit.

```text
$ cat .git/refs/heads/main
c7b53d312cd0b3cc4091ea0f9e42c0d4edc51be6
$ cat .git/HEAD
ref: refs/heads/main
```

That's 41 characters. That's how much room a branch takes up.

But **don't get used to reading those files**. Git 3.0, announced for the spring of 2027, will store names another way in new projects, all together in a table. We've created a project with that format, and this is what you see:

```text
$ cat .git/HEAD
ref: refs/heads/.invalid
```

Ask Git, which answers the same in both cases:

```text
$ git symbolic-ref HEAD
refs/heads/main
$ git rev-parse --short main
0975178
```

What changes is where it's stored. The idea doesn't: a branch is still a name that points to a commit.
::::

## Connections

- In Python, `b = a` doesn't copy the list: it gives it another name. The same thing happens here, with a difference that gives you peace of mind. A list can be changed through any of its names; nobody can change a commit.
- In mathematics, this drawing is a **directed graph**: points and arrows. Each commit points to the previous one, and that's why, starting from a name, you can always get back to the beginning.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"python","ruta":"/en/chapters/lists-in-depth","texto":"Two names for the same list, and what happens when you copy it."},
{"libro":"c","ruta":"/en/chapters/pointers","texto":"A pointer is the same idea: it only stores where something else is."}
]}
```

## What is still missing

You have six eggs in `main` and onion in `onion`. Both ideas were good, and you want a tortilla with six eggs **and** onion.

Moving names isn't enough. No commit has both things.

You need a commit that comes from two places at once.

## Exercises

1. **Where is each one?** Draw the history after these commands. How many commits are there? What do `main` and `x` point to? (`A`, `B` and `C` are the messages of each commit.)

   ```text
   git commit -m "A"
   git branch x
   git commit -m "B"
   git switch x
   git commit -m "C"
   ```

2. **A single step.** Which command does the same as `git branch no-salt` followed by `git switch no-salt`?

3. **“Git deleted my onion!”** Yesterday a classmate made a commit on the `onion` branch. Today she opens `recipe.txt` and the onion isn't there. What do you ask her first? Which command does she type to see it?

4. **Reading the map.** `git log --oneline --graph --all` printed this:

   ```text
   * ae9b0f3 (main) Fix the table of contents
   | * 5471e37 (HEAD -> photos) Photos
   |/
   * b73f58e Table of contents
   * 41ccdb0 Cover
   ```

   Which branch are you on? Which commit do the two paths grow from? If you commit now, which one will it come after?

5. **It belonged on another branch.** You made the commit “New section” on `main`. You wanted it on a branch called `section`, which you haven't even created. You haven't shared it. Fix it with two commands.

6. **True or false?**
   - a) Creating a branch in a two-gigabyte project takes a good while.
   - b) When you commit, all the branches that pointed to that place move forward.
   - c) Two branches can point to the same commit.
   - d) When you delete a branch with `-D`, its commits disappear at that moment.

::::{div}
:class: afondo
7. **The empty answer.** `git branch --show-current` printed nothing. What happened? What would you do before committing a change?

8. **Counting backward.** In the map in exercise 4, which commits are `main~1`, `photos~1` and `main~2`? Are any two of them the same?
::::

## Answers

1. There are **three** commits. `B` and `C` both grow from `A`. `main` points to `B`, and `x` points to `C`:

   ```text
   * f8e6493 (HEAD -> x) C
   | * f313098 (main) B
   |/
   * c7b53d3 A
   ```

   The key is the third command. When you made `B`, you were holding `main`; `x` stayed at `A`.

2. `git switch -c no-salt`.
3. You ask her **which branch she's on**. Probably `main`, where there never was any onion. To see it: `git switch onion`.
4. You're on `photos`, which is the one with `HEAD ->`. The paths grow from `b73f58e`, “Table of contents”. The new commit will come after `5471e37`, “Photos”, because that's the one the branch you're holding points to.
5. First, a name for the commit you're on. Then `main` goes back one:

   ```text
   git switch -c section
   git branch -f main main~1
   ```

   In that order. While you're holding `main`, `git branch -f` refuses to move it.

6. a) **False.** It only writes down a name. b) **False.** The one you're holding moves forward. c) **True.** It's what happens every time you create one. d) **False.** They're left without a name, and Git keeps them for a few weeks.

::::{div}
:class: afondo
7. You aren't holding any branch: `HEAD` points straight to a commit. Before you commit anything, create a name with `git switch -c`.
8. `main~1` is `b73f58e`, “Table of contents”. So is `photos~1`: **they're the same one**, the point where the history splits. `main~2` is `41ccdb0`, “Cover”.
::::
