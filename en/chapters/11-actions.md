---
title: "Actions: let GitHub do it"
subtitle: Who checks when nobody remembers to?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Starting point

There's a list on the kitchen door: “oven off, fridge closed, lights”. It works until the day someone's in a hurry, which is exactly the day you need it.

A sensor on the fridge is never in a hurry. If the door is left open, it beeps. Always.

## The question

Ada looks at several things before she merges a proposal. Among them, that the recipe gives the amounts and that the links lead somewhere.

How do you make sure they get looked at **every time**, including Thursday, when she's in a hurry?

## The idea

*GitHub Actions* is a sentence: **when this happens, do that**.

| The fridge sensor | On GitHub |
|---|---|
| When the door is left open | The **event**: a *push*, a *pull request*, a time of day |
| The device that watches it | A computer that GitHub turns on for you: the ***runner*** |
| It looks and beeps | The **steps** |
| The green or red light | The result, next to the commit |
| The device's instructions | A file in your repository: the ***workflow*** |

The computer arrives **empty and new** each time. It does the steps, says how it went and disappears.

## Building it

### 1 · First, a program that can say “wrong”

GitHub knows nothing about tortillas. You write the check yourself, and it can be any program. This one looks at whether each ingredient says how much and whether each link leads to a file that exists:

```{literalinclude} ../programs/check.py
:language: python
```

You try it on your computer first. With a good recipe:

```text
$ python3 check.py amounts
All good
$ echo $?
0
```

And with a line that just says “onion”:

```text
$ python3 check.py amounts
recipe.txt, line 4: “onion” doesn't say how much
$ echo $?
1
```

That number is what matters. **Every program ends with one: 0 means “fine”, and anything else, “wrong”.** `echo $?` shows the one from the last program.

GitHub doesn't read the message. It looks at the number. If it's 0, green. If not, red.

### 2 · The file that asks for it

It goes in a folder with a fixed name, `.github/workflows/`. You can call the file whatever you like, as long as it ends in `.yml`:

```{literalinclude} ../programs/check.yml
:language: yaml
```

From top to bottom:

| | What it says |
|---|---|
| `on` | **When.** Whenever something reaches `main`, and with every *pull request* |
| `permissions` | What it can touch. Here, only read |
| `jobs` | The jobs. This one is called `recipe` |
| `runs-on` | On which computer. `ubuntu-latest` is a Linux computer |
| `steps` | **The steps, in order** |
| `uses` | A step someone else has already written |
| `run` | A command, as in your terminal |

In YAML, indentation is what counts, and it's made with spaces. One level more or less changes what each line belongs to.

There's another trap. If the command has a colon and a space, as in `echo "Done: all good"`, YAML thinks something else is starting and gives an error. You write `run: |` and put the command on the line below, indented. That way there's also room for several.

`actions/checkout` almost always goes first. The computer is empty, and that step does the `git clone`.

:::{tip} Predict
Bruno suggests “onion”, without saying how much. Of the three steps, how many succeed? Press “Prediction” and make your guess for each one.
:::

```{anywidget} ../widgets/accion.mjs
{"archivo":"datos/acciones/11-receta.json","titulo":"Three steps, in order","etiqueta":"2 · Green or red","idea":"In burgundy, the file. In black, what the computer does with it. The steps were really run, by one of the book's programs, which does the same as GitHub's.",
"variantes":[
{"nombre":"Bruno's onion","ejecucion":1,"notas":[
"Bruno opens the *pull request*. That's on the `on` list, so GitHub turns on a computer.",
"`checkout` clones the repository. **Without this step, the folder would be empty.**",
"The program ends with a 1. **The step fails.** The message says which line to look at.",
"The links don't get looked at. When a step fails, the ones after it aren't done, and the whole job ends up red."]},
{"nombre":"Bruno fixes it","ejecucion":2,"notas":[
"Bruno pushes another commit to the same branch. The *pull request* updates itself, and the workflow **starts again from scratch**.",
"Another empty computer, and the `clone` once more.",
"“1 onion”. Now it ends with a 0.",
"All green. Ada can read the proposal without looking at those things: they've already been looked at."]},
{"nombre":"Ada's photo","ejecucion":3,"notas":[
"Ada renames a file. She hasn't touched the recipe.",
"The `clone`. Look at the list: `photo.txt` is no longer there.",
"The amounts are fine.",
"The README linked to the photo. Nobody would have noticed until someone clicked. **This is what it's for.**"]}]}
```

On github.com you'll see it in two places. Next to each commit, a green check mark or a red X. And in the *Actions* tab, every run with everything it printed.

If it comes out red, don't guess. Click the X, open the step that failed and **read the last few lines**.

### 3 · When it starts

The `on` line is half the workflow. If it's wrong, either the workflow never notices anything or it does the same job twice.

:::{tip} Predict
With our file, does it start when Bruno pushes a commit to his branch and hasn't opened the *pull request* yet?
:::

```{anywidget} ../widgets/cuando.mjs
{"titulo":"Eight things that happen in a week","etiqueta":"3 · on","idea":"Choose what the file says and tap each thing. It isn't recorded: it applies the rules in GitHub's documentation."}
```

- **It doesn't start with just the branch.** It isn't anyone else's business yet. It starts when the proposal is opened, and then with every commit that's added to it.
- **Without naming the branch, it runs twice.** The same commit counts as a *push* and as a *pull request*. That's why we write `branches: [main]`.
- **When you merge, it starts again.** Merging is pushing a commit to `main`. It's a good thing: between the last check and the merge, `main` may have changed.

### 4 · So that nobody can merge while it's red

For now, the red X is only a warning. The merge button is still there.

To make it count, you set a rule: in *Settings*, *Rules*, *Rulesets*, *New ruleset*, *New branch ruleset*. It should apply to the default branch, be set to *Active*, and have two boxes checked: *Require a pull request before merging* and *Require status checks to pass*. In the second one you choose the check by its name: `recipe`, the name of the job.

From then on, if it's red, nobody merges. Not even Ada, unless she keeps an exception for herself.

:::{note} As of December 25, 2026
In a public repository, these rules are free. In a private one you need a paid plan.
:::

### 5 · What it costs

:::{note} As of December 25, 2026
- **Public repository:** free, with GitHub's standard computers.
- **Private repository:** the free plan includes $12 a month. A minute of Linux costs $0.006, so that's about 2,000 minutes. Windows and macOS use it up faster.
- If it runs out and you haven't added a card, **it stops**. You don't get a bill.
- `ubuntu-latest` changes over time. The day this was written, in this book's workflow it was Ubuntu 26.04.
:::

Each job is rounded up to the next minute. Ours takes a few seconds and counts as one. That's why, in a private repository, what costs the most is repeating things for no reason.

### 6 · Try it on your computer

| | In the terminal | In VS Code | On github.com |
|---|---|---|---|
| Create the workflow | Write `.github/workflows/check.yml` and make a commit | The same. The *GitHub Actions* extension warns you about errors | *Actions*, *New workflow* |
| See how it's going | `gh run watch` | The extension's view | *Actions* |
| Read the failure | `gh run view --log-failed` | Click the step | Click the step |
| Repeat it | `gh run rerun` | From the same view | *Re-run jobs* |

This book uses it. Before it's published, a program checks that no viewer, no data and no link between chapters is missing. Every run is out in the open, in [the *Actions* tab of its repository](https://github.com/achanesespigares/git-acinstitut/actions).

::::{div}
:class: afondo
### 7 · At a set time

Some things go bad on their own. A link to another website works today and a year from now it doesn't. Nobody has touched anything, so no *push* is going to find out. You check it every so often:

```yaml
on:
  schedule:
    - cron: '37 7 * * 1'
      timezone: Europe/Madrid
```

The five slots are minute, hour, day of the month, month and day of the week. The asterisk is “all of them”. Here: at 7:37, on Mondays.

- **Without `timezone`, the time is universal time (UTC).** In Spain, that's one or two hours behind the clock on the wall.
- **It isn't an alarm clock.** If GitHub is busy, it runs late or gets skipped. On the hour there's a longer line: that's why it says 37.
- **It turns itself off** in a public repository if 60 days go by with no activity.

### 8 · In several places at once

“It works on my computer” isn't a test. With `matrix` the same job is done in every combination:

```yaml
jobs:
  recipe:
    strategy:
      matrix:
        system: [ubuntu-latest, windows-latest, macos-latest]
        python: ['3.12', '3.13', '3.14']
    runs-on: ${{ matrix.system }}
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-python@v7
        with:
          python-version: ${{ matrix.python }}
      - run: python check.py amounts
```

That's 3 × 3 = **9 jobs**, on nine computers and at the same time. What goes between `${{ }}` is filled in by GitHub in each one.

The cost gets multiplied too. Add a list of four and you have 36. In a private repository, think twice.

### 9 · Permissions

GitHub gives each job a key to your repository, `GITHUB_TOKEN`, which expires when the job finishes. `permissions` says what it opens:

```yaml
permissions:
  contents: read
```

As soon as you write that line, **whatever you don't name is left without permission**. Always put it in, even if the workflow works without it. If a step has something bad inside, it will only be able to do what you've allowed. Chapter 14 tells the whole story.
::::

## Connections

- In Python, `assert` stops the program when something doesn't hold. A workflow is an `assert` for the whole project.
- In mathematics, checking a solution is usually easier than finding it. Here too: Bruno thinks up the recipe and the machine checks whether it meets the conditions.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"python","ruta":"/en/chapters/testing-and-debugging","texto":"Writing tests: what will later run by itself."},
{"libro":"rust","ruta":"/en/chapters/testing","texto":"Tests, inside the language itself."},
{"libro":"sql","ruta":"/en/chapters/constraints","texto":"Rules the database won't let you break, however much of a hurry you're in."}
]}
```

## What is still missing

Ada's recipes are checked. And nobody reads them, because you have to go into a repository, find the file and know what you're looking at.

Her grandmother wants a web page. With an address, and that's it.

GitHub's computer can do anything you ask of it in a step. What if one of the steps were to **publish**?

## Exercises

1. **Translate.** Say in plain English, in one sentence like “when… do…”, what this workflow does:

   ```yaml
   on:
     pull_request:
   jobs:
     notes:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v7
         - run: python3 links.py
   ```

2. **The empty folder.** Someone removes the line `uses: actions/checkout@v7`. What will the next step print?

3. **Green or red?** Each step ends with the number given. What color is the job, and which steps are done?
   - a) 0, 0, 0
   - b) 0, 2, 0
   - c) 1, 0, 0

4. **The one that always says yes.** A program prints “THERE ARE 14 ERRORS” on the screen, and the workflow comes out green. Why? How do you fix it?

5. **How many times?** With `on: [push, pull_request]`, Bruno has a *pull request* open and pushes three times to his branch. How many runs are there? And with our file?

6. **True or false?**
   - a) The workflow is kept in GitHub's settings.
   - b) What one run installs is still there for the next.
   - c) A red X prevents merging.
   - d) If step 2 fails, step 3 isn't done.

::::{div}
:class: afondo
7. **Write the `cron`.** a) Every day at 6:15. b) On the 1st of every month at 9:20. c) On Fridays at 14:05, Madrid time: which line do you have to add?

8. **The matrix, by the numbers.** Two systems, three versions of Python and two languages. Each job takes 4 minutes, and they're all Linux. How many jobs are there? How much does each run cost in a private repository, at $0.006 a minute?
::::

## Answers

1. When someone opens a proposal or adds commits to it, turn on a Linux computer, clone the repository and run `links.py`.
2. That it **can't find `check.py`**. The program is in the repository, and the repository isn't on that computer.
3. a) **Green**, all three are done. b) **Red**: two are done, and the third isn't. c) **Red**: only the first one is done.
4. Because the program **ends with a 0**. GitHub doesn't read what it prints. It has to end with another number when there are errors: in Python, `sys.exit(1)`.
5. **Six**: each push counts twice. With ours, **three**.
6. a) **False.** It's a file in the repository, with its history. b) **False.** The computer is new each time. c) **False**, unless you set the rule from section 4. d) **True.**

::::{div}
:class: afondo
7. a) `15 6 * * *`. b) `20 9 1 * *`. c) `5 14 * * 5`, and below it `timezone: Europe/Madrid`.
8. 2 × 3 × 2 = **12 jobs**. That's 12 × 4 = 48 minutes, and 48 × 0.006 = **$0.288**. With $12 a month, about 41 runs.
::::
