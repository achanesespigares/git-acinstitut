---
title: "Pull request: suggesting and reviewing"
subtitle: How do you change something without imposing it?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Starting point

The club's recipe book is in the kitchen, and nobody writes in it directly.

If you want to change a recipe, you leave a loose sheet inside: “I suggest taking this out and putting this in”. Someone reads it and writes in the margin, in pencil: “what about half the salt?”. You correct it.

When it's right, it gets copied into the book.

## The question

Bruno wants to put in bell pepper, and Ada isn't so sure.

How can he show her **exactly** what he would change, talk it over and settle it before touching `main`?

## The idea

A *pull request* is **a request to merge a branch, with a conversation next to it**.

| The recipe book | On GitHub |
|---|---|
| The loose sheet | A branch, with its commits |
| “I suggest changing this” | The *pull request* |
| The pencil notes | The review |
| Copying it into the book | Merging the branch into `main` |

Git doesn't know what a *pull request* is. It's a GitHub thing. Underneath there's what you already know: a branch, a push and a merge.

## Building it

### 1 · From the branch to the proposal

:::{tip} Predict
Bruno opens the *pull request* and Ada asks him for a change. To send it to her, does he have to open another one?
:::

```{anywidget} ../widgets/viaje.mjs
{"archivo":"datos/viajes/09-pr-1.json","titulo":"A proposal that grows","etiqueta":"1 · Opening and correcting","idea":"Watch `main`, in all three places: it doesn't move at any point.",
"notas":[
"All three have the same.",
"First of all, a branch. `pepper` starts where `main` is.",
"The change, in his folder.",
"A commit on `pepper`.",
"He pushes **the branch**, not `main`. GitHub now has two names.",
"This is done on the website. No commit has changed: there's just a request, with the number 1.",
"Ada has read it and asks for half a bell pepper. The conversation stays written next to the change.",
"Bruno corrects it on the same branch.",
"Another commit. For the moment, only he has it.",
"**The *pull request* updates itself.** What it proposes is the branch, and the branch has moved forward."]}
```

On github.com, after you push a new branch, a yellow notice appears with the button *Compare & pull request*. You choose where it's going (`base: main`) and where it comes from (`compare: pepper`), write a title and an explanation, and *Create Pull Request*.

If it isn't ready yet and you only want to show it, open it as a *Draft*. A draft can't be merged by accident.

### 2 · An explanation people are grateful for

The reviewer wasn't inside your head. With three lines you save them half an hour:

```text
What changes:  half a green pepper, with the onion.
Why:           we tried it on Sunday and people liked it more.
What to check: I don't know if it needs to fry for longer.
```

And one thing at a time. A twenty-line change gets read. A two-thousand-line one gets approved without reading.

### 3 · Reviewing

Now it's your turn. Another *pull request*, another recipe. It has three problems.

:::{tip} Predict
First read what the author says. Then tap the lines where you would leave a comment, and check.
:::

```{anywidget} ../widgets/revisa.mjs
{"archivo":"datos/historias/09-revisa.json","titulo":"Find all three","etiqueta":"3 · Files changed","idea":"In red, what's taken out. In green, what's put in. With no color, what stays the same.",
"pr":"For six, with bell pepper","dice":"Scales the recipe up for 6 people, with 6 eggs, and adds a bell pepper.",
"mirar":{"-salt":"The explanation says nothing about taking out the salt. Is it an oversight?","+Fry for 200 minutes":"Two hundred minutes is more than three hours. There's an extra zero, and it wasn't mentioned either."," 5 potatoes":"The hardest one, because **it hasn't changed**. If there are more people and more eggs, why the same potatoes? A change can also be wrong because of what it's missing."},
"bien":{"-Serves 4":"It's what the explanation says.","+Serves 6":"It's what the explanation says.","-4 eggs":"It's what the explanation says.","+6 eggs":"It's what the explanation says.","+1 bell pepper":"It's what the explanation says.","-Fry for 20 minutes":"The odd thing is the line that replaces it."}}
```

The three questions you've just answered always work:

1. **Does it do what it says?**
2. **Does it do something it doesn't say?**
3. **Is anything missing?**

On the website, the tab is *Files changed*. Hover over a line and a blue **+** appears, so you can comment on it. *Start a review* gathers your comments, and at the end you send them all at once with one of these three answers:

| | It means |
|---|---|
| *Comment* | Here are my notes, without deciding |
| *Approve* | Fine by me, go ahead |
| *Request changes* | This has to be fixed first |

Talk about the change and not about the person. “The salt is missing here” works better than “you forgot the salt”.

### 4 · Merging, deleting and catching up

Approved. Someone presses the button.

:::{tip} Predict
Ada merges the *pull request* on the website. Who has the bell pepper in their `main`: Ada, Bruno, both or neither?
:::

```{anywidget} ../widgets/viaje.mjs
{"archivo":"datos/viajes/09-pr-2.json","titulo":"What's left to do","etiqueta":"4 · Merge pull request","idea":"Merging on the website only changes the column in the middle.",
"notas":[
"The *pull request* is approved. The bell pepper is only on `pepper`.",
"A merge commit, **made on GitHub**. Ada pressed the button, and nothing has changed on her computer.",
"The branch has done its job, and GitHub offers to delete it. The commits stay: you can get to them from `main`.",
"Ada pulls the change. Now she does have the bell pepper.",
"Bruno goes back to `main`, and the bell pepper disappears from his folder. That's normal: his `main` is the old one.",
"And when he pulls, it comes back. `--prune` also forgets the names that are no longer on GitHub, like `origin/pepper`.",
"He deletes his branch. All clean for the next one."]}
```

The last three steps are often forgotten. If after merging you keep working on the old branch, the next *pull request* will come out tangled.

### 5 · Three ways of merging

The arrow on the button hides two more options. The recipe that comes out is the same. What changes is the history that's left.

:::{tip} Predict
The *pull request* has two commits. How many will be added to `main` with each option?
:::

```{anywidget} ../widgets/grafo.mjs
{"variantes":[
{"nombre":"Create a merge commit","archivo":"datos/historias/09-une-1.json","notas":[
"`pepper` has two commits. Meanwhile, `main` has gone up to six eggs.",
"**Three more**: the two from `pepper` and the one that merges them. You can see where everything came from.",
"The branch gets deleted without complaint: you can get to its commits from `main`."]},
{"nombre":"Squash and merge","archivo":"datos/historias/09-une-2.json","notas":[
"`pepper` has two commits. Meanwhile, `main` has gone up to six eggs.",
"To *squash* is to flatten. It puts all the changes together and leaves them staged, with no commit yet.",
"**Just one**, with the title of the *pull request* and its number. Whoever reads the history won't see the back and forth.",
"Git doesn't want to delete the branch: as far as it's concerned, those two commits **aren't in `main`**. It's right. What's there is another one, with the same changes. Here you do need `-D`."]},
{"nombre":"Rebase and merge","archivo":"datos/historias/09-une-3.json","notas":[
"`pepper` has two commits. Meanwhile, `main` has gone up to six eggs.",
"**Two**, copied one by one after “More eggs”. Same message, another identifier. A single line.",
"Git won't delete the branch here either: the originals aren't in `main`."]}],
"titulo":"The same recipe, three histories","etiqueta":"5 · The merge button","idea":"Here the commands do what GitHub does when you press each option. Compare the three tabs."}
```

| | Works well when… |
|---|---|
| *Create a merge commit* | The commits on the branch tell something you want to keep |
| *Squash and merge* | The branch is a single idea, with commits like “now it works” |
| *Rebase and merge* | The commits are carefully made and you want a straight line |

In a project, it's easiest to choose one and stick with it.

### 6 · When the project isn't yours

You can't push a branch to a repository you haven't been invited to. But you can make a suggestion.

*Fork* makes **your copy on GitHub**, with your name in front. You can push to that one. The steps are:

1. *Fork*, at the top right.
2. You clone **your** copy, make a branch and push it.
3. You open the *pull request* from your copy to the original.
4. Whoever runs the original project reads it and decides.

For a typo you don't even need to clone. You go into the file, press the pencil and then *Fork this repository*. GitHub sets up the copy and the branch for you.

Your copy doesn't find out by itself about changes in the original. The *Sync fork* button brings it up to date.

### 7 · Try it on your computer

| | In the terminal | In VS Code | On github.com |
|---|---|---|---|
| Open | `gh pr create` | *Create Pull Request*, with the *GitHub Pull Requests* extension | *Compare & pull request* |
| See the change | `git diff main...pepper` | The same extension | *Files changed* |
| Review | `gh pr review --approve` | The same extension | *Start a review* and *Submit review* |
| Merge | `gh pr merge` | The same extension | *Merge pull request* |
| Copy someone else's project | `gh repo fork` | | *Fork* |

The three dots in `main...pepper` matter: they show **what the branch has done** since it separated. With two, you'd also see what `main` has changed, in reverse, as if `pepper` were removing it.

If GitHub tells you there are conflicts, you fix them on your computer: on your branch, you bring in `main`, decide as in chapter 5 and push again.

::::{div}
:class: afondo
### 8 · Trying it before you approve it

Reading a change isn't running it. You can bring someone else's *pull request* to your computer:

```text
gh pr checkout 1
```

Without `gh`, every *pull request* has its own name on GitHub, and you can ask for it:

```text
git fetch origin pull/1/head:trial
git switch trial
```

You try it and go back to `main`. In chapter 11, GitHub will run the tests every time, without anyone having to remember.

### 9 · So that nobody writes directly to `main`

For now it's a habit. You can turn it into a rule: in *Settings*, *Rulesets*, *New ruleset*, you create a set of rules for `main` and check:

- *Require a pull request before merging*: this is the only door into `main`.
- *Block force pushes*, which is already checked: goodbye to the `--force` from chapter 8.

The rule applies to you too, unless you put yourself on the list of exceptions. In public repositories it's free. In private ones you need a paid plan.

Does it make sense if you work alone? Sometimes. GitHub doesn't let you approve your own *pull requests*, but it does let you merge them, and the time that goes by between opening it and merging it is when you see the typo.
::::

## Connections

- In science, a paper goes through **peer review** before it's published. It's the same thing: someone who didn't write it reads it, asks questions and requests changes.
- When you go over someone else's proof you ask the same three questions: whether it proves what it says, whether it uses something it hasn't mentioned and whether a case is missing.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"python","ruta":"/en/chapters/testing-and-debugging","texto":"Tests: the reviewer that never gets tired."},
{"libro":"rust","ruta":"/en/chapters/borrow-checker","texto":"A compiler that checks every borrow before it lets you through."}
]}
```

## What is still missing

The bell pepper is in the recipe now. But where did the idea come from? Bruno brought it up one Sunday, in conversation.

There's also a photo missing. And the salt appears twice in the list. All of that is in somebody's head.

Where do you write down what's left to do?

## Exercises

1. **Put them in order.** Put these in order: merge, make a branch, review, push the branch, delete the branch, make commits, open the *pull request*.

2. **Where is it?** Bruno has opened a *pull request* with the `photos` branch. Ada hasn't merged it yet and hasn't run any `fetch`. In which places are the commits from `photos`: on Ada's computer, on GitHub or on Bruno's?

3. **Three questions.** The explanation says: “Fix the date of the meeting”. This is the change. What would you comment on?

   ```text
   -The meeting is on Monday the 11th.
   +The meeting is on Tuesday the 11th.
   -Bring the report on Monday.
    It will be in room 3.
   ```

4. **How many commits?** A branch has five commits, and `main` has moved forward in the meantime. How many are added to `main` with each of the three ways of merging?

5. **Another way to say it.** Rewrite this comment so that it helps: “This is awful, did you even test it?”

6. **True or false?**
   - a) Opening a *pull request* changes `main`.
   - b) If you push another commit to the branch, the *pull request* gets updated.
   - c) When you merge on the website, your `main` gets updated on your computer.
   - d) You can suggest a change in a project you haven't been invited to.

::::{div}
:class: afondo
7. **The branch that won't retire.** You merge `pepper` with *Squash and merge*. You keep making commits on `pepper` and open another *pull request*. Why do the old commits show up too? What should you have done?

8. **Two or three dots.** `pepper` adds the bell pepper. In `main`, meanwhile, the four eggs have become six. What does `git diff main...pepper` show? And `git diff main..pepper`?
::::

## Answers

1. Make a branch, make commits, push the branch, open the *pull request*, review, merge and delete the branch.
2. On **GitHub** and on **Bruno's** computer. Ada can read them on the website, but they aren't on her computer.
3. That it takes out the line about the report and doesn't mention it: is it on purpose? And that “Monday the 11th” and “Tuesday the 11th” can't both be true: did the day of the week change, or the number too?
4. With a *merge commit*, **six**: the five and the merge commit. With *squash*, **one**. With *rebase*, **five**.
5. There are many good answers. For example: “With the list empty, I get an error on line 12. Does it happen to you too?”. It says what, where and how to reproduce it.
6. a) **False.** It only suggests it. b) **True.** c) **False.** You have to run `git pull`. d) **True**, from a *fork*.

::::{div}
:class: afondo
7. Because in `main` there's a new commit with the same changes, but the originals aren't there. As far as Git is concerned, `pepper` still has commits that `main` doesn't have, and they may even conflict with their own changes. You should have deleted the branch and started another one from `main`.
8. With three, only the bell pepper: what `pepper` did. With two, it compares the two versions as they are, and it looks as if `pepper` took out the six eggs to put in four.
::::
