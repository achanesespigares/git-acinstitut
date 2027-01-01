---
title: "Issues and projects"
subtitle: Where do you write down what's left to do?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Starting point

There are three notes on the fridge door: “salt missing”, “take a photo”, “what about no egg?”.

Each note says one thing. When it's done, it comes off. And if someone asks what's left, nobody has to remember: you look at the refrigerator.

## The question

In a project there are always more ideas than time. Some come from other people, others occur to you on the bus, and others are problems someone has noticed.

Where do they go, so that they don't depend on your memory? And how do they come off when they're done, without anyone having to remember to take them down?

## The idea

| The fridge | On GitHub |
|---|---|
| A note | An ***issue***: a title, a number and a conversation |
| Taking the note down | **Closing it**. It isn't deleted: you can always read it |
| The fridge door | The *Issues* tab |
| The notes in columns: to do, half done, done | A ***project*** |

An *issue* is a matter to deal with. It can be a bug, an idea, a question or a task.

## Building it

### 1 · A note someone else can understand

“It doesn't work” is a note. It's also useless: what doesn't work, where, since when?

This one can be fixed by someone who doesn't know you:

```text
The salt appears twice in the list

Where:             recipe.txt, lines 4 and 9
What happens:      both say “salt”
What I expected:   that it would appear once
```

With a program, add **how to reproduce it**: what you did, step by step, until it failed. That's what helps the most.

You open it in *Issues*, *New issue*. A title that makes sense on its own, the text and *Submit new issue*.

:::{tip} Predict
The *pull request* about the bell pepper was #1. What number will the first *issue* have?
:::

**#2**. *Issues* and *pull requests* share the numbering. Writing `#2` in any comment makes a link, and there's no doubt about what it refers to.

### 2 · Sorting without overdoing it

To the right of each *issue* there are boxes for classifying it, and below its text, a button for splitting it up. With three or four notes you don't need them. With thirty, you do.

| | What it's for | Example |
|---|---|---|
| *Assignees* | Who takes care of it | Bruno |
| *Labels* | What kind it is | `bug`, `enhancement`, `question` |
| *Milestone* | When it's due | “February 14 dinner” |
| *Sub-issues* | Splitting something big | “The whole menu”, with one *issue* per dish |

There's a label for welcoming people: `good first issue`, something small and well explained for someone who's starting out.

What helps the most isn't classifying. It's **saying who**. A note that belongs to everyone belongs to no one.

### 3 · Closing by itself

The note is done and it's still on the fridge. It always happens.

GitHub takes it down for you if you tell it to in the *pull request* or in the commit. It works with nine words: `close`, `closes`, `closed`, `fix`, `fixes`, `fixed`, `resolve`, `resolves` and `resolved`. One of them and the number.

:::{tip} Predict
Try the examples. Before you look below, say which ones each of them closes.
:::

```{anywidget} ../widgets/cierra.mjs
{"titulo":"Which ones does it close?","etiqueta":"3 · Closes #4","idea":"Type what you would put in a *pull request*. It follows the rule that GitHub gives in its documentation.",
"ejemplos":["An eggless version. Closes #4","Closing #4","Fixes #2, #3","Fixes #2, fixes #3","As we said in #3"]}
```

Three things to know:

- **It has to be one of the nine.** “Closing #4” only makes a link.
- **Each number, with its own word.** “Fixes #2, #3” closes the first and mentions the second.
- **It closes when it reaches the default branch**, which is usually `main`. While the *pull request* is open, nothing happens.

### 4 · The board

A list says what's left. A board says **how it's going**. You make one in the *Projects* tab, and the cards are your *issues*: you don't have to copy them.

:::{tip} Predict
Press “Prediction”. At each step, say which cards change columns.
:::

```{anywidget} ../widgets/tablero.mjs
{"titulo":"A week in the kitchen","etiqueta":"4 · Projects","idea":"A project just created, with the settings untouched. This board isn't recorded: it follows the rules in GitHub's documentation.",
"columnas":["Todo","In Progress","Done"],
"tarjetas":{"2":"The salt appears twice","3":"A photo is missing","4":"An eggless version"},
"pasos":[{},
{"pasa":"Ada starts on #4 and drags the card.","mueve":{"4":"In Progress"}},
{"pasa":"Bruno opens *pull request* #5: “An eggless version. Closes #4”."},
{"pasa":"Ada reviews it and approves it."},
{"pasa":"Ada clicks “Merge pull request”.","mueve":{"4":"Done"},"cierra":[4]},
{"pasa":"Ada pushes a commit to `main`: “Remove the repeated salt. Fixes #2”.","mueve":{"2":"Done"},"cierra":[2]},
{"pasa":"Bruno merges a *pull request* that says “Closes #3” into the `summer` branch."},
{"pasa":"Ada takes the photo and closes #3 by hand.","mueve":{"3":"Done"},"cierra":[3]}],
"notas":[
"Three notes to do.",
"This move is made by hand: it says “I'm working on it”.",
"Nothing. The link is there now, but the card waits.",
"Nothing here either. Approved isn't merged.",
"**Two things in a row**: the *pull request* closes the *issue*, and the board moves what's closed to *Done*.",
"It works just as well in a commit message, if it reaches `main`.",
"Nothing. `summer` isn't the default branch, and there those words have no effect.",
"However it's closed, it ends up in *Done*."]}
```

A new project comes with that rule in place: whatever is closed or merged goes to *Done*. The rest you drag yourself, or turn on in *Workflows*.

The same project can be seen as a board, as a table or as a roadmap. They're the same *issues*, looked at another way.

:::{note} Being tested, as of December 2026
GitHub is giving *issues* a status of their own: *Backlog*, *Todo*, *In progress*, *In review*… Some change by themselves: when you open a *pull request* with “Closes #4”, #4 moves to *In review*. The board only follows it if you turn on *Sync with issue status*, in *Workflows*. It may change.
:::

### 5 · The whole path

With this you have all of part II on one line. This is how an idea travels, from the moment someone has it until it's in the recipe:

| | Where | Chapter |
|---|---|---|
| 1. It's written down: *issue* #4 | GitHub | 10 |
| 2. A branch is made | Your computer | 3 |
| 3. The change is made, in small commits | Your computer | 1 and 2 |
| 4. The branch is pushed | From your computer to GitHub | 8 |
| 5. It's proposed: *pull request* #5, “Closes #4” | GitHub | 9 |
| 6. It's reviewed and corrected | Both | 9 |
| 7. It's merged, and #4 closes by itself | GitHub | 9 and 10 |
| 8. It's pulled, and the branch is deleted | From GitHub to all the computers | 8 and 9 |

A year from now, someone will see an odd line in the recipe. `git blame` will tell them which commit wrote it. From the commit they'll go to the *pull request*, and from there to the *issue* that explained **why**.

You don't need all of it for everything. A typo of yours, in a project of yours, is one commit and on to the next thing.

### 6 · Try it on your computer

| | In the terminal | In VS Code | On github.com |
|---|---|---|---|
| Open one | `gh issue create` | *Create Issue*, with the *GitHub Pull Requests* extension | *Issues*, *New issue* |
| See the open ones | `gh issue list` | The extension's *Issues* view | *Issues* |
| Read one | `gh issue view 4` | | Click the title |
| Close it by hand | `gh issue close 4` | | *Close issue* |
| A board | | | *Projects*, *New project* |

::::{div}
:class: afondo
### 7 · A form for typos

If the people who write to you don't use GitHub every day, don't expect them to know how to write an *issue*. Give them a form. It's a file inside the repository, `.github/ISSUE_TEMPLATE/typo.yml`:

```{literalinclude} ../programs/typo.yml
:language: yaml
```

When someone presses *New issue*, “I found a typo” will appear, with its boxes. What they answer arrives as an ordinary *issue*, with its label already on. You have to create the label first, in *Issues*, *Labels*: if it doesn't exist, GitHub doesn't add it.

It works very well in class: students report the mistakes in the class notes, and no report gets lost. Forms are also being tested, and they may change.

### 8 · Searching among hundreds

The search box understands filters, and you can combine them:

| You type | You get |
|---|---|
| `is:open is:issue no:assignee` | The open ones that nobody has taken on |
| `is:issue label:bug` | The bugs |
| `is:open is:pr user-review-requested:@me` | What's waiting for **your** review |
| `is:issue is:closed egg` | What has already been said about the egg |

The last one is the one that saves the most time. Before you open an *issue*, check whether it has already been discussed.
::::

## Connections

- In Python, a program that fails shows the kind of error, the line and the path that led to it. A good *issue* is just that, written by a person.
- In mathematics, a small counterexample is worth more than “I don't think it always holds”. The steps to reproduce a bug are its counterexample.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"python","ruta":"/en/chapters/testing-and-debugging","texto":"Reducing a bug to the smallest case that reproduces it."},
{"libro":"sql","ruta":"/en/chapters/grouping","texto":"Counting and grouping cards, which is what a board does internally."}
]}
```

## What is still missing

Every time Ada merges something, she checks the same things: that the recipe can be read, that the links lead somewhere, that the amounts add up.

On Thursday she was in a hurry and didn't do it.

It's always the same thing, and always at the same moment. Couldn't GitHub do it?

That's what part III is about.

## Exercises

1. **Fix the note.** A student writes this *issue*: “Exercise 3 is wrong”. Which three things would you ask them? Write it properly yourself, making up what's missing.

2. **Which ones get closed?** *Pull requests* with these texts are merged into `main`:
   - a) `Resolves #7`
   - b) `Repaired #7`
   - c) `Fixes #7, #8 and #9`
   - d) `Closes #7. Closes #8.`
   - e) `Related to #7`

3. **Why is it still open?** The *pull request* says “Closes #12”, it's approved, and #12 is still open. Give two possible reasons.

4. ***Issue* or *pull request*?**
   - a) You've seen a typo and you don't know the right spelling.
   - b) You've seen a typo and you've corrected it.
   - c) You suggest changing the order of the chapters and want to know what people think.

5. **The numbering.** A new repository: two *issues* are opened, then a *pull request* and then another *issue*. What number does each one have?

6. **True or false?**
   - a) Closing an *issue* deletes it.
   - b) In a new project, when a *pull request* is approved, the card moves to *Done*.
   - c) The cards on a board are copies of the *issues*.
   - d) A commit can close an *issue*.

::::{div}
:class: afondo
7. **Your form.** Adapt the one in section 7 for something of yours: reading suggestions, questions from class, missing supplies. Which two questions would you make required?

8. **A filter.** Write the search for the open *issues*, with the label `question`, that Ada has taken on.
::::

## Answers

1. Which exercise (from which unit?), what it says and what they think it should say. For example: “Unit 2, exercise 3. The answer key says 12 and I get 14: I think the last term wasn't added”.
2. a) **#7**. b) **None**: “repaired” isn't one of the nine words. c) Only **#7**. d) **#7 and #8**. e) **None.**
3. It hasn't been merged yet: approving isn't enough. Or it wasn't going into the default branch.
4. a) ***Issue***: there's something to solve, and you don't have the solution. b) ***Pull request***: the solution comes with it. c) ***Issue***: first you talk about it.
5. The *issues*, **#1 and #2**. The *pull request*, **#3**. The last *issue*, **#4**.
6. a) **False.** It can be read and opened again. b) **False.** When it's merged or closed. c) **False.** They're the same ones: if you change one, it changes in both places. d) **True**, when it reaches the default branch.

::::{div}
:class: afondo
7. The two you couldn't do anything without: almost always, **where** and **what**. Make the rest optional, or people won't finish the form.
8. `is:open is:issue label:question assignee:ada`.
::::
