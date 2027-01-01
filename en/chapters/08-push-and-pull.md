---
title: "Pushing and pulling"
subtitle: What travels, and when?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Starting point

Two sisters have the same photo album. Each one keeps hers at home, and there's a third one at their mother's.

When one of them takes a photo, she pastes it into her album. Their mother's doesn't change by itself: she has to take her a copy.

And the other sister won't have it until she drops by to pick it up.

## The question

Ada has just pushed “More eggs” to GitHub. Bruno, on his computer, types `git status`, and Git answers that he's up to date.

Is it lying?

## The idea

| The albums | In Git |
|---|---|
| Each sister's | Your copy, with **the whole history** |
| Their mother's | The repository on GitHub. Git calls it `origin` |
| Taking your photos there | `git push` |
| Picking up the new ones | `git fetch` |
| What you remember from your last visit | `origin/main` |

The last row is the hardest one. `origin/main` **isn't GitHub**: it's what you know about GitHub from the last time you talked to it.

And Git only talks to GitHub when you ask it to. Everything in part I works without the internet.

## Building it

### 1 · The first time

Ada has two commits. She has asked for an empty repository on GitHub, as in chapter 7. Bruno doesn't have anything yet.

:::{tip} Predict
When he clones, what will Bruno get: the files, or the whole history?
:::

```{anywidget} ../widgets/viaje.mjs
{"archivo":"datos/viajes/08-viaja-1.json","titulo":"Three copies","etiqueta":"1 · push and clone","idea":"Three columns, three places. Each row is a commit, and the circle says who has it.",
"notas":[
"Only Ada has the two commits. GitHub is empty.",
"Nothing has traveled. Ada has only written down an address, and named it `origin`.",
"**Now they've traveled.** GitHub has the two commits and a `main`. And on Ada's computer `origin/main` has appeared: what she knows about GitHub.",
"Bruno has **both commits**, the same names and the folder. He could already work without a connection."]}
```

You only write `-u` the first time. It makes a note that your `main` goes with the one on GitHub, and from then on `git push` is enough.

The first time you'll also be asked to sign in to your account. In the terminal, **your GitHub password doesn't work**: the browser opens, or you use a separate key. VS Code does it for you, and so does `gh auth login`. Keys come in chapter 14.

For Bruno to be able to push, Ada has to have invited him.

### 2 · Looking isn't pulling

Ada improves the recipe and pushes it. We're back to the question from the beginning.

:::{tip} Predict
Bruno types `git fetch`. Will the recipe in his folder change?
:::

```{anywidget} ../widgets/viaje.mjs
{"archivo":"datos/viajes/08-viaja-2.json","titulo":"What Bruno knows","etiqueta":"2 · fetch and merge","idea":"Keep your eye on Bruno's dashed label, `origin/main`.",
"notas":[
"All three have the same.",
"Ada changes the eggs in her folder.",
"A new commit, only on her computer. `main` has separated from `origin/main`: it has something GitHub doesn't have.",
"Pushed. GitHub already has it. **Bruno doesn't.**",
"Bruno asks, and Git says he's up to date. **It isn't lying**: it compares with `origin/main`, with what it knows. It hasn't called GitHub.",
"Now it has called. The commit has arrived, and `origin/main` has moved forward. But his `main` and **his folder are the same as before**.",
"The same question, another answer: he's one commit behind.",
"And he merges it into his own, as in chapter 4. Now he has the six eggs."]}
```

They're two different things: **finding out** and **merging**. `git pull` does both in a row. It's what you'll use almost always.

`fetch` is for when you want to look before touching anything:

```text
$ git fetch
$ git log --oneline main..origin/main
e68bdd8 More eggs
```

“What's in `origin/main` and not in `main`”. With `git diff main origin/main` you see the lines too.

### 3 · When GitHub says no

Ada pushes “More eggs”. Bruno, who doesn't know, makes “With onion” and pushes it.

:::{tip} Predict
What will GitHub do with Bruno's commit: accept it, merge it or reject it?
:::

```{anywidget} ../widgets/viaje.mjs
{"archivo":"datos/viajes/08-viaja-3.json","titulo":"First pull, then push","etiqueta":"3 · A rejected push","idea":"Bruno has a commit that GitHub doesn't have, and the other way around.",
"notas":[
"Two commits that grow from the same place. Bruno doesn't know anything about Ada's yet.",
"**Rejected.** To put `main` on “With onion”, GitHub would have to let go of “More eggs”. It doesn't, and nothing has been lost.",
"It has brought in Ada's commit, but it stops at the merge: there are two paths, and it wants to know how to join them.",
"`--no-rebase` means “with a merge commit”, as in chapter 4. Six eggs **and** onion.",
"Now what Bruno has contains what Ada has. GitHub only has to move forward, and it accepts.",
"And Ada receives it. All three have the same again."]}
```

The message is scary, but nothing is broken: that “no” is what keeps you from trampling on someone else's work. It's always fixed the same way: **pull, merge, push**.

To keep `git pull` from stopping to ask, tell it once and for all:

```text
git config --global pull.rebase false
```

If you've both changed the same line, there will be a conflict. It's the one from chapter 5, no more and no less.

### 4 · What doesn't travel

:::{tip} Predict
You have a `photos` branch, something set aside with `git stash` and an uncommitted change. You type `git push`, while on `main`. What reaches GitHub?
:::

None of that. A push carries **the commits on the branch you push, and its name**.

| It doesn't travel | What to do |
|---|---|
| What isn't in a commit | Make the commit |
| Your other branches | `git push -u origin photos`, each one with its own |
| The `git stash` drawer | It's yours alone |
| The *reflog* and your configuration | They're yours alone |

A file that's too big doesn't travel either. GitHub warns you above 50 MiB and rejects anything over 100.

“It's in Git” and “it's on GitHub” aren't the same thing. If your computer breaks, you'll have what you pushed, not what you committed.

### 5 · The habit

Almost all the trouble in this part comes from going for days without talking to GitHub. Three habits prevent it:

1. **When you start**, `git pull`.
2. While you work, small commits.
3. **When you finish**, `git push`.

That goes for working alone with two computers, too. The other computer is you, playing Bruno.

### 6 · Try it on your computer

| | In the terminal | In VS Code | On github.com |
|---|---|---|---|
| Copy a repository | `git clone` and the address | *Git: Clone* | The address is under the *Code* button |
| Push a branch for the first time | `git push -u origin main` | *Publish Branch* | |
| Push | `git push` | *Sync Changes*, which pulls first and then pushes | |
| Find out without touching anything | `git fetch` | *Fetch*, under the three dots in *Source Control* | |
| Bring in and merge | `git pull` | *Git: Pull* | |

VS Code puts two numbers at the bottom, next to the name of the branch: the commits you have to pull and the ones you have to push.

::::{div}
:class: afondo
### 7 · Pulling without a merge commit

In section 3 we ended up with a commit that only says “Merge branch 'main'”. If every `pull` leaves one, the history fills up with noise.

The other way is to make your commits again on top of the ones that have arrived, with `rebase`:

```{anywidget} ../widgets/viaje.mjs
{"archivo":"datos/viajes/08-viaja-4.json","titulo":"Yours, on top","etiqueta":"7 · In depth","idea":"There are two “With onion” commits. Look at the identifier and at who has each one.",
"notas":[
"The same situation as before.",
"Bruno's commit has been **made again** after “More eggs”. It's a different one, with another identifier. Nothing names the first one anymore.",
"A single line, and GitHub accepts it the first time."]}
```

This doesn't break the rule from chapter 4: **nobody else had** the commit that Bruno makes again. That's why he can. To make that the default, `git config --global pull.rebase true`.

### 8 · Forcing

`git push --force` tells GitHub: “put `main` where I say, no matter what falls off”. Ada tries it without knowing that Bruno has pushed something.

```{anywidget} ../widgets/viaje.mjs
{"archivo":"datos/viajes/08-viaja-5.json","titulo":"What falls off","etiqueta":"8 · In depth","idea":"Look at the row for “With onion”, which is Bruno's.",
"notas":[
"GitHub has “With onion”. Ada doesn't know: her `origin/main` is old.",
"`--force-with-lease` forces **only if GitHub is the way you think it is**. It isn't, and it refuses. `stale info` means that what you know is out of date.",
"Plain `--force` doesn't ask. “With onion” **has disappeared from GitHub**.",
"Bruno finds out. His commit is still on his computer, luckily.",
"And now he's the one who has to fix it."]}
```

Forcing makes sense on **your** branch, after an `--amend` or a `rebase`. Always use `--force-with-lease`. On `main`, never: in chapter 9 you'll see how to forbid it.

### 9 · And what's on GitHub?

The same as in your hidden `.git` folder, and nothing else. Nobody is working there, so there's no need for a folder with the loose files. The website takes them from the last commit to show them to you.

A repository like that is called *bare*, and you can make one yourself with `git init --bare`. In the viewers in this part, GitHub is one of those, on our computer. The commands and the answers are the real ones. The only thing missing is a few lines that GitHub's server adds and that start with `remote:`.

And `origin/main` is, once again, a name that points to a commit. On Ada's computer, it's written in `.git/refs/remotes/origin/main`.
::::

## Connections

- In mathematics, a push is a **set difference**: the commits you have minus the ones GitHub already has. That's why it's so fast, even if the history is enormous.
- In a shared document in the cloud there's a single copy, and everyone writes on top of it. In Git there are as many as there are people, and none of them is in charge. GitHub is simply the place where you've agreed to meet.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"python","ruta":"/en/chapters/tuples-and-sets","texto":"Subtracting sets: what you have and the other one doesn't."},
{"libro":"go","texto":"Sending something down a channel, and waiting for someone to pick it up.","ruta":"/en/chapters/channels"}
]}
```

## What is still missing

Ada and Bruno both push to `main`. It works as long as there are two of them and they trust each other.

But Bruno wants to put in bell pepper, and he isn't sure Ada will like it. If he pushes it, it's already in.

How do you suggest something without imposing it?

## Exercises

1. **Who has it?** Ada makes a commit and a `push`. Bruno runs `git fetch`, and nothing else. Is the commit on Bruno's computer? Has his folder changed?

2. **Up to date.** `git status` tells you that you're up to date with `origin/main`. Your classmate swears she pushed something an hour ago. Who's right? Which command settles it?

3. **Put them in order.** A push of yours has been rejected. Put these in order: push again, check that everything works, pull and merge.

4. **Does it reach GitHub?** You're on `main` and you type `git push`.
   - a) A commit you made yesterday on `main`.
   - b) A commit you made on the `photos` branch.
   - c) A file you've changed and haven't committed.
   - d) A file listed in `.gitignore`.

5. **Reading the answer.** What is Git telling you? Which two commands do you type?

   ```text
   Your branch and 'origin/main' have diverged,
   and have 2 and 1 different commits each, respectively.
   ```

6. **True or false?**
   - a) `git clone` brings only the latest version of the files.
   - b) `origin/main` changes by itself, when someone pushes something.
   - c) `git pull` is `git fetch` and `git merge`.
   - d) If GitHub rejects your push, you lose your commits.

::::{div}
:class: afondo
7. **Sets.** You have the commits {A, B, C, E, F}. GitHub has {A, B, C, D}. Which ones would a `push` have to send? Why does it get rejected?

8. **Can you force it?** You've run `git commit --amend` on a commit you had already pushed. In which of these cases do you force it, and with which option?
   - a) It's your `photos` branch, and nobody else uses it.
   - b) It's `main`, and there are four of you.
::::

## Answers

1. **Yes**, it's there: `fetch` brought it, and `origin/main` points to it. His folder **hasn't** changed, because his `main` is still where it was.
2. Both can be right. `git status` compares with the last thing it knows, without calling GitHub. `git fetch` settles it.
3. Pull and merge (`git pull`), check, and push. The one in the middle is the one people forget.
4. a) **Yes.** b) **No**: you have to push that branch. c) **No.** d) **No.**
5. You have two commits that GitHub doesn't have, and GitHub has one that you don't have. `git pull` and then `git push`.
6. a) **False.** It brings the whole history. b) **False.** It changes when you talk to GitHub: `fetch`, `pull` or `push`. c) **True**, unless you've asked for `rebase`. d) **False.** They're still on your computer, where they were.

::::{div}
:class: afondo
7. E and F, the difference. It gets rejected because D is on GitHub and not in your copy: if `main` moved to F, no name would lead to D.
8. a) Yes, with `--force-with-lease`. b) **No.** The other three already have the old commit. Leave the commit as it is and correct it with another one.
::::
