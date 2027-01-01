---
title: "Undoing without fear"
subtitle: What can you get back, and what can't you?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Starting point

You don't tear pages out of an account book. If on Tuesday you wrote down €100 too much, on Thursday you write another line: “−€100, correction for Tuesday”.

Your own notebook is different. If nobody has read it, you cross things out, tear out the page and start again.

The difference isn't the mistake. It's **whether someone else already has that page**.

## The question

Commits can't be changed. And yet everyone makes mistakes: a typo in the message, a missing file, three commits that shouldn't be there.

How do you undo something that can't be changed? And when is it really lost?

## The idea

Three rules. They settle almost everything.

| | |
|---|---|
| **If it was in a commit, it almost always comes back** | Commits aren't deleted right away. What gets lost is the name that led to them |
| **If it was never committed, Git doesn't have it** | That's where work really gets lost |
| **If you've already shared it, don't tear out pages** | Add a commit that corrects it |

## Building it

### 1 · What do you want to undo?

Find your case here. Each command has its section.

| What happened | The command | Can you lose anything? |
|---|---|---|
| I changed a file and I don't like it | `git restore` (chapter 2) | **Yes**: those changes weren't committed |
| I staged something I shouldn't have | `git restore --staged` (chapter 2) | No |
| The last commit has a typo, or a file is missing | `git commit --amend` | No |
| A commit I've already shared is wrong | `git revert` | No |
| I want to remove my last commits, which nobody else has | `git reset` | It depends: section 4 |
| I think I've lost a commit | `git reflog` | |
| I want to set this aside for a moment | `git stash` | No |

### 2 · Fixing the last one

You've committed and, right after that, you see the typo: “More egs”.

:::{tip} Predict
To *amend* is to correct. Will the commit change, or will there be another one?
:::

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/06-deshacer-1.json","titulo":"Another commit in the same place","etiqueta":"2 · git commit --amend","idea":"Look at the identifiers and at what `main` points to.",
"notas":[
"A typo in the message of the last commit.",
"There's **another commit**, with the message spelled right and coming after the same one as before. `main` points to the new one. The one with the typo has been left without a name.",
"The history comes out clean. Nobody would guess there was an “egs”."]}
```

It also works when you've forgotten a file. You stage it with `git add` and type `git commit --amend --no-edit`: it goes into the last commit, with the same message.

Since it's really another commit, the usual rule applies: **only if you haven't shared it**.

### 3 · A commit that undoes another

Forty eggs. And you've already pushed it to GitHub, where everyone has seen it.

:::{tip} Predict
After `git revert`, how many commits will there be: one less, the same or one more?
:::

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/06-deshacer-2.json","titulo":"The correction line","etiqueta":"3 · git revert","idea":"As in the account book: the mistake stays, and below it goes what corrects it.",
"notas":[
"The last commit says forty eggs. Other people already have it.",
"**One more commit**, which does exactly the opposite. The recipe has four eggs again.",
"Both are in the history: the mistake and the correction. Anyone who already had the first one only has to receive the second."]}
```

It doesn't have to be the last one. You can undo a commit from a month ago, and what came after it stays. If another change touched the same lines, Git will ask you, as in chapter 5.

### 4 · Moving the name backward

With `git reset`, the name you're holding goes back to an earlier commit. What you decide is **what it does with the other two areas**.

:::{tip} Predict
It has three options, and all three remove the commit “More potatoes”. In which of them are the five potatoes still in your folder?
:::

```{anywidget} ../widgets/zonas.mjs
{"variantes":[
{"nombre":"--soft","archivo":"datos/historias/06-reset-soft.json","notas":[
"All three areas have five potatoes, which is what the last commit saved.",
"Only the history moves. The five potatoes are still in your folder **and staged**.",
"`M` in the first column: ready to commit again, some other way."]},
{"nombre":"--mixed","archivo":"datos/historias/06-reset-mixed.json","notas":[
"All three areas have five potatoes, which is what the last commit saved.",
"The history and the display case move. The five potatoes are still **in your folder**, not staged. It's what it does if you don't say anything.",
"`M` in the second column: changed, not staged."]},
{"nombre":"--hard","archivo":"datos/historias/06-reset-hard.json","notas":[
"All three areas have five potatoes, which is what the last commit saved.",
"All three areas go back. In your folder there are three potatoes.",
"Nothing to report: everything is as it was in the first recipe."]}],
"titulo":"Three levels of force","etiqueta":"4 · git reset","idea":"`main~1` is the commit before `main`. Compare the three tabs."}
```

| | The history | What's staged | Your folder |
|---|---|---|---|
| `--soft` | Goes back | Stays | Stays |
| `--mixed` | Goes back | Goes back | Stays |
| `--hard` | Goes back | Goes back | **Goes back** |

The first one is ideal for turning three small commits into one: you go back three with `--soft` and make a single commit.

:::{warning} Before a `--hard`, `git status`
It wipes out any uncommitted change to the files Git already knows about, without asking. The commit you remove can be recovered. What you were writing can't.
:::

### 5 · Finding what's lost

You've removed two commits with `--hard`. You needed one of them.

:::{tip} Predict
`git log` no longer shows them. Are they still somewhere?
:::

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/06-deshacer-3.json","titulo":"The diary of where you've been","etiqueta":"5 · git reflog","idea":"The dashed dots are commits that no name leads to.",
"notas":[
"Three commits, and `main` on the last one.",
"`main` has gone back to the first one. The other two have been left without a name, but **they're still there**.",
"`git log` starts from `main` and goes backward. It doesn't see what's ahead.",
"`git reflog` writes down **every place you've been**, with what you did. On the second line is the one you're looking for: `4369e42`, “With onion”.",
"You go back to that identifier, and it's all there."]}
```

The *reflog* is Git's best safety net, and hardly anyone knows about it. Any disaster with `reset`, `--amend`, `rebase` or a deleted branch is fixed the same way: you look for the line from before the disaster and go back to that commit.

If you don't want to move `main`, give it a name and take your time looking at it: `git branch rescue 4369e42`.

It has two limits. It's **only on your computer**: it doesn't travel to GitHub, and it doesn't come along when someone clones the project. And it isn't forever: by default, Git keeps for a month what has been left without a name.

### 6 · Setting this aside for a moment

You're halfway through adding the parsley. Someone asks you to fix the eggs right now.

You don't want a half-finished commit. You don't want to lose it either.

:::{tip} Predict
After `git stash`, what's in your folder?
:::

```{anywidget} ../widgets/zonas.mjs
{"archivo":"datos/historias/06-aparta.json","titulo":"Put away in a drawer","etiqueta":"6 · git stash","idea":"Watch the parsley appear and disappear in your folder.",
"notas":[
"The parsley, half done, only in your folder.",
"A clean folder, as in the last commit. The parsley is in a drawer.",
"You fix the eggs.",
"And you commit it, without any of the parsley slipping in.",
"`pop` takes what's in the drawer and puts it **on top of what's there now**: six eggs and the parsley, half done again."]}
```

It's for a little while. If you're going to leave it until next week, make a branch and a commit: they have a name and a message, and a drawer doesn't. `git stash list` tells you what you've left forgotten in there.

New files don't go into the drawer unless you ask, with `git stash -u`.

### 7 · What doesn't come back

No command in this chapter recovers what **never** went through Git. There are only a few ways to lose it, and it's worth knowing them:

- `git restore file`, which overwrites that file in your folder.
- `git reset --hard`, if you had uncommitted changes.
- `git clean -f`, which deletes the new files that Git doesn't know.
- Deleting the file by hand before you've committed it.

The defense is the same for all of them: **make small commits, and often**. On your branch, even if they aren't perfect. You'll put them together later. An ugly commit can be fixed; one that doesn't exist can't.

### 8 · Try it on your computer

| | In the terminal | In VS Code | On github.com |
|---|---|---|---|
| Fix the last one | `git commit --amend` | The arrow on the *Commit* button, then *Commit (Amend)* | |
| Remove the last one and keep what you wrote | `git reset --soft HEAD~1` | *Commit*, *Undo Last Commit* | |
| Undo one you've already shared | `git revert 4369e42` | | *Revert*, on the merged *pull request* |
| Set aside and get back | `git stash` and `git stash pop` | *Git: Stash* and *Git: Pop Latest Stash* | |
| Look for what's lost | `git reflog` | | |

`HEAD~1` is “the commit before the one I'm on”, whatever the branch. It's handier than typing its name.

::::{div}
:class: afondo
### 9 · The last rescue

There's something in between “I committed it” and “I never committed it”: what went through `git add` and never made it into a commit.

In chapter 1 you saw that the content is stored when you stage it. So it's there. But nothing points to it, not even the *reflog*.

```text
$ git add f
$ git reset --hard
$ git fsck --lost-found
dangling blob d00d71e461debf5c2319b17dd9cf27221078418d
$ git show d00d71e
A
B
C
good idea
```

`dangling` means hanging loose: a piece of content that nothing leads to. It comes out without a file name, because the name is in the tree and there was no tree. If there are many of them, you'll have to look at them one by one.

### 10 · Until when?

Git cleans up from time to time, with `git gc`. These are the time limits if you don't change them:

| | Time limit |
|---|---|
| *Reflog* lines for commits that a name still leads to | 90 days |
| *Reflog* lines for commits that no longer have a name | 30 days |
| Contents and commits that nothing points to, not even the *reflog* | 2 weeks |

A commit without a name lasts **at least** a month. If you need more time, give it a name: it's free.

The `git stash` drawer is a commit too, but what you take out of it isn't in the *reflog*: it can be gone two weeks after you set it aside. When you take it out, Git prints its identifier, `Dropped refs/stash@{0} (66922c5…)`. If you change your mind, `git stash apply 66922c5` gives it back to you.
::::

## Connections

- In Python, an object that no name leads to is thrown away as soon as possible. Git does the same with commits, but it waits a few weeks in case you think better of it.
- In mathematics, `git revert` is adding the **opposite**: you don't take away the +36, you add a −36. That's why you can undo what you undid: the opposite of the opposite is what was there before.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"c","ruta":"/en/chapters/malloc","texto":"Memory that nothing points to anymore: there's no reflog there."},
{"libro":"python","ruta":"/en/chapters/testing-and-debugging","texto":"Finding out why before you undo anything."}
]}
```

## What is still missing

You already know how to save, try things out, merge and undo. And all that history is in a hidden folder on **one** computer.

If the disk breaks, no *reflog* can help you. And if someone wants to give you a hand with the recipe, what do you do, email them the folder?

That's what part II is about.

## Exercises

1. **Which command?**
   - a) The message of the last commit has a typo, and you haven't pushed it.
   - b) A commit from last week, which the whole team already has, broke the home page.
   - c) You ran `git add .` and `draft.txt` slipped in.
   - d) Your last three commits are “test”, “another” and “now it works”, and you want them to be one.
   - e) You used `-D` to delete a branch you needed.

2. **Three levels of force.** The last commit added the line `C` to a file that had `A` and `B`. Which lines are in your folder and which lines are staged after `git reset --soft HEAD~1`, after `--mixed` and after `--hard`?

3. **One more or one less?** You have five commits. How many does `git log` show after…
   - a) `git revert --no-edit HEAD`?
   - b) `git reset HEAD~1`?
   - c) `git commit --amend --no-edit`?

4. **The rescue.** This is what `git reflog` says. You want to get back “With onion” without losing “With bell pepper”:

   ```text
   8299155 HEAD@{0}: commit: With bell pepper
   23d44ee HEAD@{1}: reset: moving to main~2
   0ca5d45 HEAD@{2}: commit: With onion
   8d3a45d HEAD@{3}: commit: More potatoes
   23d44ee HEAD@{4}: commit (initial): First recipe
   ```

   What happened? Which command do you type?

5. **Does it come back or not?** Someone runs `git reset --hard HEAD~1`. They had also written half a page and hadn't committed it. What can they recover, and what can't they?

6. **True or false?**
   - a) `git revert` deletes a commit from the history.
   - b) `git commit --amend` creates a new commit.
   - c) Your classmate's *reflog* is on GitHub.
   - d) A commit without a name can be recovered for a few weeks.

::::{div}
:class: afondo
7. **Staged and lost.** Why can you rescue something that went through `git add`, but not something you only saved in the editor?

8. **Undoing what you undid.** You run `git revert` on a commit and then `git revert` on that *revert*. How many commits have been added? What does the file look like?
::::

## Answers

1. a) `git commit --amend`. b) `git revert` with its identifier: it's already shared. c) `git restore --staged draft.txt`. d) `git reset --soft HEAD~3` and a `git commit` with a good message. e) `git reflog` to find its last commit and `git branch name identifier`.
2. With `--soft`: `A B C` in the folder and `A B C` staged. With `--mixed`: `A B C` in the folder and `A B` staged. With `--hard`: `A B` in both places.
3. a) **Six**: it adds one. b) **Four.** c) **Five**: it swaps the last one for another.
4. You had three commits, went back to the first one with a `reset` and made “With bell pepper” from there. `git branch rescue 0ca5d45` gives “With onion” a name, and `main` doesn't move. After that, the two branches can be merged.
5. The commit, **yes**: it's in the *reflog*. The half page, **no**: Git never had it. Their editor may have it. VS Code, for example, has its own history for each file, in *Timeline*.
6. a) **False.** It adds one that does the opposite. b) **True.** c) **False.** It's only on their computer. d) **True.** One month, unless you've changed it.

::::{div}
:class: afondo
7. Because `git add` stores the content in `.git` right then, even if there's no commit. The editor only writes in your folder.
8. **Two.** The file is as it was before you started undoing. Git even changes the message: the second one doesn't say `Revert "Revert "C""`, it says `Reapply "C"`.
::::
