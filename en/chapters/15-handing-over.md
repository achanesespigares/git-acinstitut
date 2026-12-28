---
title: "Handing over a task"
subtitle: How do you ask something of a person who doesn't know your kitchen?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} This part is reviewed every month
Chapters 15 to 17 are about tools that change fast. The ideas go in the text. Whatever can go out of date is in a box like this one, with its date. **Last reviewed: December 25, 2026.**
:::

## Starting point

A cook is coming to help you for an hour. They're fast, they've read every cookbook there is and they don't know your home. Tomorrow they won't remember today.

You say “fix the tortilla” and you leave.

When you come back, the tortilla has onion in it. They haven't done anything wrong. **They've done one of the things that fit what you told them.**

## The question

An agent is a program that receives a brief written in words and decides the steps on its own: which files to open, what to change and which commands to run. How it decides is in the AI book, in [Tools and agents](https://ia.antonychanes.com/capitulos/agentes) (in Spanish). Here we care about the part that touches your repository.

How do you ask it for something so that you can say afterward whether it's right? And where do you put it to work so that it doesn't step on what's yours?

## The idea

| In the kitchen | In your repository |
|---|---|
| A piece of paper that says what you want and how you'll know it's done | An *issue* that can be checked |
| Another countertop, so they're not in your way | A branch in another folder: `git worktree` |
| The note on the fridge, for anyone who comes in | A file, `AGENTS.md` |
| You taste it before you serve it | The *pull request* |

Notice that you already had almost all of it. It's chapters 3, 9 and 10. Working with agents is, above all, working with another person, only faster.

## Building it

### 1 · A brief is a filter

The check from chapter 11 is red:

```text
recipe.txt, line 4: “oil” doesn't say how much
```

Bruno opens an *issue* and writes “Fix the recipe”. Below there are six ways to carry that out. All six have been done in a real repository, and what you see is their `git diff`.

:::{tip} Predict
With “Fix the recipe” and nothing else, how many of the six could Bruno send back saying “this isn't what I asked for”?
:::

```{anywidget} ../widgets/encargo.mjs
{"archivo":"datos/agente/15-encargo.json","titulo":"Which ones would you have to accept?","etiqueta":"1 · The brief","idea":"Tap the buttons to add sentences to the brief. In gray, the submissions you can already send back.","base":"Fix the recipe.",
"piezas":{"que":{"nombre":"What's missing","texto":"The oil doesn't say how much. It's 200 ml."},"donde":{"nombre":"Where","texto":"Touch only `recipe.txt`."},"nada":{"nombre":"What not to do","texto":"Don't change any other ingredient."},"prueba":{"nombre":"How you'll know","texto":"It's done when `python3 check.py amounts` says “All good”."}}}
```

None. A brief doesn't say how to do it. **It says which submissions you'll be able to send back.** And each of the four sentences removes something that the others let through:

1. **What's missing**, with the facts only you know. The 200 ml aren't in any file.
2. **Where**, so that it doesn't fix what it shouldn't.
3. **What not to do**, for what goes without saying for you and someone else can't guess.
4. **How you'll know it's done**, and it's better if it's a command you can run. That way, the agent can also check for itself before telling you it has finished.

The fourth is the cheapest, because you already have the check. And it's the one that saves the most: without it, the only test is you.

### 2 · On another countertop

In chapter 3 you saw that a branch is a name, and that when you switch branches your folder changes. With a helper, that's a problem: if they switch branches, **they switch yours too**, in the middle of a sentence.

Git can have the same repository in two folders at once, each with its own branch:

```{anywidget} ../widgets/carpetas.mjs
{"archivo":"datos/carpetas/15-carpeta.json","titulo":"Two folders, one history","etiqueta":"2 · git worktree","idea":"On the left, you work. On the right, the agent. Below, the history, which is the same one.",
"notas":[
"Your usual repository, with one folder.",
"You're busy with your own work. You've changed the eggs and **you haven't saved it yet**.",
"You ask for another folder with a new branch. Look at the eggs on the right: there are 4. It comes from the last commit, so **what you hadn't saved isn't there**.",
"The agent works in its own. Your file doesn't change.",
"And it saves it on its branch.",
"You can already see its commit. There was no need for `push` or `pull`, because **they aren't two copies: it's the same history**.",
"You look at what it has done without leaving your folder. That's what chapter 16 is about.",
"You finish your own work and save it.",
"You like it, and you merge it. It's the merge from chapter 4: both changes are there.",
"You no longer need the folder, so you remove it.",
"And the name too. The history stays."]}
```

Before the agent starts, take two seconds: `git status`. **Make sure your own work is saved.** If something goes wrong, you'll know which lines are the agent's and which are yours. It's the point you'll always be able to go back to.

### 3 · The note on the fridge

There are things that don't change from one brief to the next: how to check, how you all write the amounts, what not to touch. Repeating them is tiring, and one day you forget.

You put them once in a file called `AGENTS.md`, in the main folder. The agent reads it when it starts:

```markdown
# Home recipes

Each recipe is a text file. The first line is the title.

## Before you say it's done
- `python3 check.py amounts` and `python3 check.py links`.
  Both have to say “All good”.

## How we write
- The amount goes first: “200 ml of oil”.
- One change per proposal.

## Not without asking
- `check.py` and the `.github` folder.
- Removing an ingredient.
```

The `README.md` from chapter 7 is for the people who arrive. This one is for whoever comes to work, and there's nothing magic about it: it's text. Three tips:

- **Short.** If there are a hundred rules, the important one gets lost.
- **What can't be worked out.** It can already see that it's a recipe. That the amount goes first, it can't.
- **When it gets the same thing wrong twice, write it down.**

It's a note, not a lock. The agent will almost always go along with it. What happens on the day it doesn't is in chapter 17.

:::{note} As of December 25, 2026
[AGENTS.md](https://agents.md) is an open format looked after by a foundation, the Agentic AI Foundation, within the Linux Foundation. Codex, Copilot, Gemini CLI and many other tools read it. **Claude Code** has read it since version 2.1.277, and only if there isn't a `CLAUDE.md`. If you have both, put `@AGENTS.md` on the first line of the second one.
:::

### 4 · Where it works

There are two places, and what changes is **what it has within reach**:

| | On your computer | On GitHub |
|---|---|---|
| How you ask | By typing in the terminal or in the editor | By assigning it an *issue*, as you would a person |
| What it sees | What you see, unless you limit it | The repository, on a borrowed computer |
| Where it leaves the work | In your folder, or in the one you give it | On a branch and in a *pull request* |
| Good for | Watching and correcting as you go | Self-contained briefs, while you do something else |

For the second one, the *issue* **is** everything it knows. Look again at the four sentences in section 1.

:::{note} As of December 25, 2026
On GitHub, the in-house agent is called **Copilot cloud agent**, and it's in Copilot's paid plans. It works on a branch of its own and, in GitHub Actions, for a maximum of 59 minutes each time. You can also assign an *issue* to Claude or to Codex, for now in preview. On your computer there are plenty: Claude Code, Codex, Gemini CLI, the ones built into editors… ([Copilot](https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github), [other agents](https://docs.github.com/en/copilot/concepts/agent-capabilities/about-agents/about-third-party-coding-agents).)
:::

### 5 · What to hand over and what not to

| A good brief | Better to do it yourself |
|---|---|
| A bug you know how to reproduce | “Improve the website”, without knowing what you want |
| Writing checks that are missing | Something that touches twenty places at once |
| Bringing the documentation up to date | Passwords and people's data |
| A tedious task with a clear rule | **What you're learning to do** |

The four on the right are also in [what GitHub recommends](https://docs.github.com/en/copilot/tutorials/cloud-agent/get-the-best-results). The last one is the one people forget most. If the exercise was to learn to make a tortilla, a tortilla that's already made is no use to you.

:::{note} As of December 25, 2026
A study of 7,156 proposals made by five agents looked at how many were accepted. Of the documentation ones, **82.1%**. Of the ones that added something new, **66.1%**. The type of task mattered more than the agent chosen. ([arXiv 2602.08915](https://arxiv.org/abs/2602.08915).) Careful: being accepted doesn't mean being right.
:::

### 6 · Try it on your computer

| | In the terminal | On github.com |
|---|---|---|
| Open a folder for it | `git worktree add ../agent -b agent/oil` | |
| See which folders there are | `git worktree list` | |
| Remove it | `git worktree remove ../agent` | |
| Hand over with an *issue* | `gh issue create` | *Issues*, *New issue*, and on the right *Assignees* |
| The note on the fridge | Create `AGENTS.md` and commit it | *Add file*, *Create new file* |

You don't need any agent to try the first three. Open the second folder and play the helper yourself.

::::{div}
:class: afondo
### 7 · What the two folders share

The second folder doesn't have a repository inside it. Where the `.git` folder should be there's **a one-line file**:

```text
gitdir: ~/kitchen/.git/worktrees/agent
```

It points to yours. Everything else follows from there:

| Shared | Each folder has its own |
|---|---|
| The commits, the branches and the tags | Which branch it's on |
| The settings and the remotes | The files and what's staged with `add` |
| What you set aside with `git stash` | The files Git ignores |

Two consequences that come as a surprise:

- **The same branch can't be in both.** If you try, Git refuses: `fatal: 'agent/oil' is already used by worktree at '~/agent'`.
- **The `.env` file doesn't travel**, because Git doesn't store it. If the agent doesn't need your keys, so much the better.

### 8 · Three at once

With a folder for each one you can have three agents working. They don't get in each other's way while they work. But if two of them touch the same line, the clash comes all the same **when you merge**:

```text
Auto-merging recipe.txt
CONFLICT (content): Merge conflict in recipe.txt
Automatic merge failed; fix conflicts and then commit the result.
```

It's chapter 5. The separate folder delays the clash, it doesn't prevent it. You prevent it by dividing up the work well: briefs that touch different files.

And there's another limit that isn't Git's. Three submissions are three reviews, and those you do yourself, one at a time.
::::

## Connections

- In mathematics, adding a condition to a system removes solutions. The brief does the same: “Fix the recipe” is a system with six solutions, and with four conditions there's one left.
- In programming, saying what goes in, what comes out and how it's checked before writing anything has a name: writing a specification.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"python","ruta":"/en/chapters/specification","texto":"What goes in, what comes out and how it's checked, before writing any code."},
{"libro":"ia","ruta":"/capitulos/pedir","texto":"How a model's answer changes depending on what you ask it for."},
{"libro":"ia","ruta":"/capitulos/agentes","texto":"What an agent does internally, one pass at a time."}
]}
```

## What is still missing

Ten minutes have gone by. On its branch there's a new commit and a message:

> I've fixed the problem with the oil. The check passes now.

You go and look, and it's true: it's green.

Do you merge it?

## Exercises

1. **One sentence is missing.** “Correct the spelling mistakes in `story.md`. Don't move any sentence”. Which of the four is missing, and how would you write it?

2. **Find the sixth submission.** Your brief says: “Put the date on the cover. Touch only `cover.md`”. Write two different submissions that comply with it and that you wouldn't like.

3. **Brief or note?** Say what goes in the *issue* and what goes in `AGENTS.md`:
   - a) “Images go in the `images` folder”
   - b) “In chapter 3, figure 2 is upside down”
   - c) “Nothing gets published with students' names in it”
   - d) “Write decimals with a point”

4. **Would you hand it over?** And if not, why not?
   - a) Changing “e-mail” to “email” on 40 pages
   - b) Deciding the order of the topics in your course
   - c) The programming exercise you hand in on Monday to learn loops
   - d) A page that gives an error every time you open it on a phone

5. **The lost folder.** You've deleted `../agent` by dragging it to the trash, and `git worktree list` still shows it. Have you lost the commit it made there?

6. **True or false?**
   - a) The second folder sees the half-finished changes you have in the first one.
   - b) To see the agent's commits in your folder you have to run `git pull`.
   - c) `AGENTS.md` prevents the agent from doing what it says under “Not without asking”.

::::{div}
:class: afondo
7. **What about the branch?** You remove the folder with `git worktree remove` without having merged anything. Where is the work? Which command shows it?

8. **Dividing up.** You have four briefs: the table of contents, chapter 1, chapter 2 and “change the title of the book everywhere”. You can only have three at once. Which one do you leave for last, and why?
::::

## Answers

1. **How you'll know it's done.** For example: “It's done when the spell checker doesn't mark anything in `story.md`”, and you say which one you use. It also helps to say what isn't a mistake: proper names, or an old quotation.
2. There are many. The date in another language. Today's date, when you wanted the school year's. The date instead of the title. If they come to mind right away, it's because the brief is missing a fact.
3. a) and d) **AGENTS.md**: they always apply. b) ***Issue***: it's for today. c) **AGENTS.md**, and on top of that something stronger than a note, because if it fails once there's no fixing it. That's chapter 17.
4. a) **Yes**, with a clear rule and a check, which is to search for “e-mail” and not find it. b) **No**: it doesn't know who you teach. c) **No**: what you need is to have done it. d) **Yes**: it can be reproduced, and you know when it's done.
5. **No.** The commit is in the history, which is your folder's. What you've lost is whatever wasn't saved. `git worktree prune` removes from the list the folders that no longer exist.
6. a) **False**: it comes from the last commit. b) **False**: it's the same repository, and they're already there. c) **False**: it's a note.

::::{div}
:class: afondo
7. On its branch, which is still there. `git branch` shows it, and `git log agent/oil` shows its commits. `remove` takes away the folder and doesn't touch the history.
8. **The title.** It touches every file, so it would clash with the other three when you merge. The first three are in different files.
::::
