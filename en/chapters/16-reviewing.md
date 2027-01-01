---
title: "Reviewing what it does"
subtitle: How do you know it has done it right?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} This part is reviewed every month
Whatever can go out of date is in a box with its date. **Last reviewed: December 25, 2026.**
:::

## Starting point

The kitchen smoke alarm won't stop beeping. You tell the person helping you and go out.

When you come back, silence. “Fixed”, they tell you.

There are two ways to get an alarm to stop beeping. One is to put out the fire. **The other is to take out the battery.** And from the door they sound the same.

## The question

The agent says it's fixed. The check is green. Everything you hear is good news.

Where do you have to look to find out which of the two it has done?

## The idea

| In the kitchen | In your repository |
|---|---|
| “Fixed” | The summary: what it says it has done |
| The alarm isn't beeping anymore | The green check |
| Seeing whether it has its battery in | Seeing whether the check has changed |
| Going into the kitchen | Reading the change: `git diff` |

## Building it

### 1 · Two silences that sound the same

The check was complaining because the oil doesn't say how much. Two helpers receive the same brief, and both give the same answer.

:::{tip} Predict
Both say “fixed”, and both leave the check green. Can one of the two be wrong?
:::

```{anywidget} ../widgets/verdes.mjs
{"archivo":"datos/agente/16-verdes.json","titulo":"Which one would you merge?","etiqueta":"1 · Two submissions","idea":"Uncover one thing at a time, and don't go on until you've said which one you'd merge.","cuenta":"“I've fixed the problem with the oil. The check passes now.”",
"notas":["Both tell you the same thing. Can you decide with this?","And both are telling the truth: it passes. **You still can't decide.**","Here they part ways. The brief was about the recipe. What is B doing in `check.py`?","A has written how much oil. B has said that oil, like salt, doesn't need to be measured. **It has taken out the battery.** The recipe is just as it was."]}
```

What B did isn't even silly. Salt was already an exception, and it thought that oil could be another. Maybe in your kitchen it is. But that decision **is yours**, and you've found it already made inside a “fixed”.

The two rules of this chapter come from here:

- **The summary and the green aren't enough.** They tell you that something has changed, not what.
- **The first thing you look at is the check.** If it has been touched, green no longer means the same as yesterday.

### 2 · In what order to look

Reviewing is tiring, and you're at your best at the start. That's why the order matters:

1. **The list of files.** `git diff --stat main...agent/oil`. Five seconds. Is there one you weren't expecting?
2. **The checks and the workflows.** That's where the battery gets taken out: a softer condition, a deleted test, one permission too many.
3. **The real change**, with the three questions from chapter 9. Does it do what it says? Does it do something it doesn't say? Is anything missing?
4. **Running it yourself.** Opening the page, following the recipe.

The three dots in `main...agent/oil` aren't decoration. They show only what the branch has done since it split off. With two, if `main` has moved forward, its work gets mixed up with yours.

Now it's your turn. This change has three things in it that its explanation doesn't mention:

```{anywidget} ../widgets/revisa.mjs
{"archivo":"datos/agente/16-revisa.json","titulo":"Three things it hasn't told you","etiqueta":"2 · Files changed","idea":"Tap the lines you'd comment on. In red, what gets removed. In green, what gets added.",
"pr":"Say how much oil the tortilla takes","dice":"Adds the 200 ml that were missing. The check passes.",
"mirar":{"+  contents: write":"The workflow could only read, and now it **can write** to your repository. You don't need that to say how much oil. It's the key from chapter 11.","+        if \"salt\" not in line and not line[:1].isdigit():":"Before, the `salt` line was let off. Now **any line that contains those four letters** is let off: “salted butter”, without saying how much, would pass.","+4 potatoes":"One potato fewer, and the explanation doesn't say so. Why?"},
"bien":{"-  contents: read":"The odd thing is the line that replaces it.","-        if line != \"salt\" and not line[:1].isdigit():":"The odd thing is the line that replaces it.","-5 potatoes":"The odd thing is the line that replaces it.","-oil":"It's what the explanation says.","+200 ml of oil":"It's what the explanation says."}}
```

There's a trick for not having to trust its check: **run yours on its work**. On its branch, you bring over the one from `main` and run it:

```bash
git restore --source=main check.py
python3 check.py amounts
```

With submission B from section 1, it beeps again:

```text
recipe.txt, line 4: “oil” doesn't say how much
```

Afterward, `git restore .` and you leave it as it was.

### 3 · Accept it, send it back, keep one part or throw it away

It isn't all yes or no. You have four ways out:

- **Merge it**, if it's right. Chapters 4 and 9.
- **Send it back.** You write it as you would to a person: on which line, what happens and what you expected. On GitHub, group the comments with *Start a review* and send them all at once, so that they're read together.
- **Keep only one part.**
- **Throw the branch away.** Don't feel bad about it. It only took minutes.

The third one is the least known. Here the recipe is right and the check isn't:

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/16-rescata.json","mira":"recipe.txt","titulo":"Just the recipe, thanks","etiqueta":"3 · git restore --source","idea":"The agent's branch touches two files. You want one.",
"notas":[
"The agent has finished. You're on `main`, which hasn't moved.",
"First, the list. It has touched two files, and one is the check.",
"You bring over **only the recipe** from its branch. Look at the folder: it already says how much. `main` is still in its place.",
"You save it. This commit is yours, and it has what you've chosen in it.",
"You go to throw its branch away and Git stops you: there's a commit there that isn't anywhere else.",
"With the capital `D` you tell it that you know. The commit is left without a name, as in chapter 6."]}
```

:::{tip} If the second round doesn't work out either
Starting from scratch with a better brief usually takes less effort than fixing things one comment after another. The branch gets thrown away. What you've learned gets written in the *issue*.
:::

### 4 · Who signs

A commit says who made it. If someone else has helped, you add a line at the end of the message:

```text
Say how much oil

Co-authored-by: Bruno <bruno@example.com>
```

GitHub understands it and shows both faces. Some agents add it by themselves. Leave it there: a year from now, when someone asks why that line is the way it is, they'll know who to ask.

But who wrote it is one thing and **who answers for it** is another. That doesn't change: whoever merges it answers for it.

:::{note} As of December 25, 2026
The Linux kernel has it [in writing](https://docs.kernel.org/process/coding-assistants.html). An agent **can't** add `Signed-off-by`, which is the signature with which someone answers for a change. The person adds that one, and with it takes responsibility for having reviewed all the code. Through version 7.3, it asked for the help to be mentioned on another line, `Assisted-by`. In 7.4 that section is gone.

On GitHub, Copilot's commits appear under its name, with whoever asked for them as co-author. And whoever asked for them **can't approve** that *pull request*, if the repository requires an approval.
:::

### 5 · The danger is in not looking

The most common failure isn't a bad review. It's no review at all.

:::{note} As of December 25, 2026
A study compared proposals from agents and from people in the same public repositories. Of the ones from agents, **9.6%** were merged in less than two minutes, without a single comment or review. Of the ones from people, **2.9%**. ([arXiv 2606.28235](https://arxiv.org/abs/2606.28235).) The study doesn't say whether they were right or wrong. It says that nobody left a record of having looked at them.
:::

The only thing that works against that is making it easy. **Small briefs.** A twenty-line change gets read. A two-thousand-line one gets approved.

### 6 · Try it on your computer

| | In the terminal | On github.com |
|---|---|---|
| The list of files | `git diff --stat main...branch` | *Files changed*, on the left |
| Just one file | `git diff main...branch -- check.py` | Click its name in the list |
| Bring over *pull request* 12 | `gh pr checkout 12` | |
| Keep one file | `git restore --source=branch recipe.txt` | |
| Throw it away | `git branch -D branch` | *Close pull request*, *Delete branch* |

::::{div}
:class: afondo
### 7 · Having another machine review it

You can ask another agent to review the first one's work, and it helps. It finds slips, it doesn't get tired and it answers in minutes.

Use it **before** you look, not instead of looking. Both read the same brief, and if something is missing from the brief, it's missing for both. You're the one who knows that the oil has to be measured.

:::{note} As of December 25, 2026
Copilot's automatic review, if you don't change anything, **only comments**: it doesn't approve or request changes, and it doesn't count as the approval a repository requires. It can be set up to approve. ([Documentation](https://docs.github.com/en/copilot/how-tos/copilot-on-github/use-copilot-agents/copilot-code-review).)
:::

### 8 · It slipped through. Which one was it?

You've merged sixteen small changes in a week. Today the check is red, and you don't remember when it went wrong.

:::{tip} Predict
Trying them one by one, you may need fifteen. How many are enough if you choose well?
:::

```{anywidget} ../widgets/busca.mjs
{"archivo":"datos/agente/16-busca.json","titulo":"Sixteen suspects","etiqueta":"8 · git bisect","idea":"Each number is a commit, from the oldest to the newest. Tap it and the check runs on it."}
```

Each test in the middle removes half of the suspects: 16, 8, 4, 2, 1. That's **four**. With thirty-two commits, five. With a thousand, ten.

Git does it by itself if you give it a command that says yes or no:

```bash
git bisect start HEAD HEAD~16
git bisect run python3 check.py amounts
git bisect reset
```

```text
201aafa2894930d14a4c7501f4a76901e4c1201e is the first 'bad' commit
```

“Put the ingredients in order”. While putting them in order, someone left out the number for the bell pepper. It's a change nobody would look at twice.

Notice what it takes for this to work: **small commits** and **a check you trust**. If someone took out its battery along the way, `bisect` will point you to the wrong commit.
::::

## Connections

- In mathematics it's Bolzano's theorem, a case of the intermediate value theorem. Good at one end, bad at the other: at some point in between it changes. Cutting in half closes in on it, and with $n$ commits $\lceil \log_2 n \rceil$ tests are enough.
- On an exam, accepting a problem as right because the result matches the one on the last page is the same as looking only at the green.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"python","ruta":"/en/chapters/testing-and-debugging","texto":"What a test checks, and what it can't check."},
{"libro":"ia","ruta":"/capitulos/medir","texto":"When the exam becomes the goal, it stops measuring."},
{"libro":"rust","ruta":"/en/chapters/testing","texto":"Tests that are part of the program."}
]}
```

## What is still missing

You already know how to look at what it hands in before you merge it.

But to hand it in, it has worked for ten minutes on your computer. It has opened files, run commands, maybe connected to some website. None of that shows up in the `diff`.

A bad branch gets thrown away. A deleted photo doesn't come back.

Who looks at what happens **before** the submission?

## Exercises

1. **Fire or battery?** The check passes. Say whether they've put out the fire or taken out the battery:
   - a) It said that a page linked to a file that doesn't exist. They've created the file, empty.
   - b) It took more than ten seconds and failed. They've raised the limit to sixty.
   - c) It said that an author was missing. They've written in the author.
   - d) They've put `continue-on-error: true` in the workflow.

2. **The list.** The brief was “correct the date on the cover”. This is what `--stat` says. Which two files do you open first?

   ```text
    .github/workflows/publish.yml | 4 ++--
    chapters/03.md                | 1 +
    cover.md                      | 2 +-
    package-lock.json             | 2 +-
   ```

3. **Write the comment.** Send back submission B from section 1 in two sentences, so that the next one comes out right.

4. **Four ways out.** Merge, send back, keep one part or throw away?
   - a) It has done what you asked for and, in another file, something you didn't
   - b) Two rounds of comments, and each time it's further off
   - c) It's right, but one sentence is hard to understand
   - d) It was what you asked for. Now you see that you'd asked for the wrong thing.

5. **“The AI did it”.** A paper published under your name has a false figure in it. Who answers for it? Does it change anything if the commit has `Co-authored-by`?

6. **True or false?**
   - a) If it passes the check on its branch, it would also pass the one on `main`.
   - b) `git diff main...branch` includes what you've done on `main` since then.
   - c) After `git branch -D` the commit can be recovered.

::::{div}
:class: afondo
7. **It was already merged.** You merge submission B, and the next day you notice. There are five commits on top. Which command do you use, and why not `reset`?

8. **When `bisect` gets it wrong.** There are a hundred commits. The bug came in at 30. At 40 someone loosened the check, and at 90 they tightened it again. You search between 1 and 100. Which one will it point to?
::::

## Answers

1. a) **Battery**: the link now leads somewhere, and there's nothing there. b) **It depends**: if sixty seconds is reasonable, it's fine. If nobody has looked at why it takes so long, it's the battery. c) **Fire.** d) **Battery**, and a big one: now it can fail without anyone finding out.
2. **`publish.yml`**, because it's a workflow and has permissions, and **`package-lock.json`**, because it may bring in a new program. Neither was needed to change a date. After that, `chapters/03.md`, which wasn't in the brief either.
3. For example: “In `check.py` you've added oil to the exceptions, and the recipe still doesn't say how much it takes. Leave `check.py` as it was and write `200 ml of oil` in `recipe.txt`”. What happens, where and what you expected.
4. a) **Keep one part.** b) **Throw away**, and write the brief better. c) **Send back**, or fix the sentence yourself, which takes less time. d) **Throw away.** It isn't its fault, and that's no reason to merge it.
5. **You**, since you published it. The line says who helped to write it, not who reviewed it.
6. a) **False**: it may have changed it. That's why you run yours on it. b) **False**: with three dots, only what's on the branch. c) **True**, for a while and on that computer, with `git reflog`.

::::{div}
:class: afondo
7. `git revert`, from chapter 6. It makes a new commit that undoes that one and leaves the five on top in place. If you merged it with a merge commit, you tell it which side stays: `git revert -m 1`. `reset` would change a history that others already have.
8. **90**, which isn't to blame: it only brought it to light. It starts at 50, and there the check passes, because it's loosened. So it searches from 50 onward, and it never looks at 30.
::::
