---
title: "Your profile as a store window"
subtitle: What does someone who drops in for two minutes see?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Starting point

At the back of a bakery there's a kitchen. Sacks, flour on the floor, a tray that came out wrong, three tries at a new bread.

In the window there are three loaves and the name.

Nobody is fooling anybody. **The kitchen is for working, and the window is for people walking by.**

## The question

Dani has eight repositories. They're Dani's kitchen, and that's fine.

But Dani's name is a link. The people who click it are someone who offers internships, a teacher, someone who has seen one of Dani's comments. They don't know Dani and they have two minutes. What do they come away with?

## The idea

| The bakery | Your GitHub profile |
|---|---|
| The sign over the door | Your name, a sentence and a link |
| The three loaves at the front | The **pinned** repositories. There's room for six |
| The little card on each loaf | The description and the README of each one |
| The lights being on | The green squares |
| The kitchen | Everything else. It's still open to anyone who wants to go in |

You don't have to make anything new. You have to **choose** what goes in front.

## Building it

### 1 · Choose three

Whoever comes in brings four questions, even if they don't say them. You answer with what you've pinned.

:::{tip} Predict
With three spots you can answer all four. With which ones?
:::

```{anywidget} ../widgets/escaparate.mjs
{"titulo":"Dani's window","etiqueta":"1 · Three spots","idea":"Tap a repository to pin it. Each one says which questions it answers. On GitHub there's room for six: here you get three.","sitios":3,
"preguntas":{"hace":"What can they do?","acaba":"Do they finish what they start?","explica":"Can they explain it?","equipo":"Do they work with others?"},
"repos":[
{"nombre":"python-exercises","que":"","dice":{},"pega":"forty files, and nothing says what they are. There's work in it, and you can't see it."},
{"nombre":"party-tortillas","que":"How many tortillas it takes for 120 people. A project by four of us","dice":{"equipo":"With three others. Found a mistake in the math and said so nicely"}},
{"nombre":"test1","que":"","dice":{},"pega":"it's empty."},
{"nombre":"potato-counter","que":"Tell it how many people are coming and it makes your shopping list. In Python, with tests","dice":{"hace":"Programs in Python, and checks the results"}},
{"nombre":"vscode","que":"Visual Studio Code","dice":{},"pega":"it's a copy of a very well-known program, and nothing has been changed."},
{"nombre":"recipes","que":"A recipe book you can read on your phone","dice":{"acaba":"There's a website, it opens and it's complete","explica":"You can follow it without knowing anything"}},
{"nombre":"final-test-2","que":"","dice":{},"pega":"there's no telling what the test was for."},
{"nombre":"physics-notes","que":"Class notes with drawings. The second half is missing","dice":{"explica":"The drawings help"}}],
"notas":["If you don't pin anything, GitHub puts up the ones it calls *popular*. It doesn't know which ones are yours.","There are still questions without an answer.","**All four, with three repositories.** The other five are still there."]}
```

Of the eight, four don't say anything. Not because they're bad: `python-exercises` is two months of work. **It's that nobody has said what's in them.** With a sentence and a README, it would say something.

:::{note} As of December 25, 2026
GitHub's guide to looking for a job recommends pinning **three to five** projects, and warns that recruiters usually look at them for a couple of minutes. ([The guide](https://docs.github.com/en/account-and-profile/tutorials/using-your-github-profile-to-enhance-your-resume).) You pin them from your profile, in *Customize your pins*.
:::

### 2 · The little card

For each of the three, ten minutes:

| What | Where | An example |
|---|---|---|
| A sentence that tells what it is | In the repository, the gear next to *About* | “Tell it how many people are coming and it makes your shopping list” |
| The link to whatever can be opened | In the same place, *Website* | The website from chapter 12 |
| The first three lines of the README | `README.md` | What it is, who it's for, how to use it |
| An image | In the README | What you see when you use it |

The sentence tells **what it does for the reader**. “Final Python project” is about you. “Tell it how many people are coming and it makes your shopping list” is about what it does.

And whatever you no longer touch, mark it: *Settings*, *Archive this repository*. It can still be read, and it stops looking abandoned.

### 3 · A README for you

There's a special repository. If it has **the same name as your username**, is public and has a `README.md`, it appears at the top of your profile. Dani, who on GitHub is `dani-counts`, creates `dani-counts/dani-counts`:

```markdown
# Hi, I'm Dani

I like math that people can follow.

**Start here:** [How many tortillas for 120 people?](https://github.com/…)
A project by four of us. I found the mistake: 30 out of every 100 isn't 30.

Right now I'm learning to make websites.
```

Four things: who, what you like, **where to start** and what you're working on. Everything else is almost always too much: the thirty logos, the counters, the badges. Whoever has two minutes spends them there instead of on your work.

### 4 · The green squares

Below that there's a year in little squares. Each day you've done something turns green, and the more you've done, the darker it gets. It's addictive, and it has its rules.

```{anywidget} ../widgets/cuadro.mjs
{"titulo":"Does it color a square?","etiqueta":"4 · A commit from today","idea":"It isn't recorded: it applies the rules in GitHub's documentation. Change one thing at a time.",
"reglas":[{"si":"With an email address that's on your account","no":"With a different one","porque":"GitHub doesn't know it's you. Add that address to your account and **it will show up**, even if the commit is old."},{"si":"On the default branch","no":"On another branch","porque":"Only the default one and `gh-pages` count. When you merge it, it will count."},{"si":"In a repository of yours","no":"In a fork","porque":"In a copy it doesn't count. If you propose the change and it gets merged into the original, it does."},{"si":"Public","no":"Private","porque":"It counts, and only you can see it. You can choose to have the private ones shown. Other people will see that there was something that day, not what."}],
"notas":["**It shows.** And it doesn't say whether it was a comma or a chapter.","**It doesn't show.** The commit is there, and Git stores it all the same. Only the square is missing:"]}
```

It's the explanation for almost every “I've been working and nothing shows up”. It can take up to a day. ([The rules](https://docs.github.com/en/account-and-profile/reference/profile-contributions-reference).)

And two reasons not to look at them too much.

**A square has no weight.** It's chapter 19: counting isn't reading. An afternoon of thinking doesn't color anything.

**And the date is written by whoever makes the commit.** Look:

```text
$ git commit -m "My first program" --date="1995-06-01T10:00:00"
$ git log --format="%ad · %s" --date=short
1995-06-01 · My first program
```

In 1995 Git didn't exist. GitHub uses that date to color the square, so a whole year in green can be done in an afternoon. Don't do it. But remember it when you look at someone else's, or at a student's. What does have a date you don't write yourself is a *release*, a *pull request* or a DOI.

Resting on Sundays leaves gaps. They're good gaps.

### 5 · What you show without meaning to

Each *commit* has your email address written inside. On the page of a *commit*, add `.patch` to the end of the address and there it is, for anyone.

You can fix it in a minute:

1. In *Settings*, *Emails*, check *Keep my email addresses private*. GitHub gives you another one, something like `1234567+dani-counts@users.noreply.github.com`.
2. Also check *Block command line pushes that expose my email*. If you forget step 3, it stops you.
3. Tell Git:

```bash
git config --global user.email "1234567+dani-counts@users.noreply.github.com"
```

The squares still show up, because GitHub knows that address is yours. **It works from now on.** Earlier *commits* already have the other one, and changing them means rewriting history. Chapter 14.

While you're at it, look at the rest with a stranger's eyes:

- Do you need your last name there? And your city, and your school? **If you're a minor, no.** One sentence and a good repository say more.
- Is there anything about other people? Classmates' names, photos, email addresses.
- Is there still a key in the history? Chapter 14.

### 6 · Three windows

| If you are | Put in front | What you don't need |
|---|---|---|
| A student | A program people can use, a group project, something published | The exercises from the course, one by one |
| A teacher | A book or some class notes that open on a phone, an assignment that someone else can reuse | Your students' repositories. **Those aren't for showing** |
| A researcher | The code for a paper, with its DOI and how to repeat it | Fifteen folders called `analysis-v3` |

In all three it's the same question: **what can a visitor do with it?** Use it, read it, repeat it. If they can do something, they come back.

### 7 · Try it

| Look at | How |
|---|---|
| What a stranger sees | Your profile in a private window, without being signed in |
| What people understand in two minutes | Show it to someone, with a timer, and have them tell you what you do |
| Which email address your *commits* have on them | `git log -1 --format="%an <%ae>"` |
| Whether there are broken links | Click them on your phone |

::::{div}
:class: afondo
### 8 · Your page

If the repository is called `username.github.io`, what you publish with Pages appears at the root: `https://dani-counts.github.io/`. The others go under it, `…/recipes/`. It's chapter 12.

It's good for what doesn't fit in a profile: taking your time to tell the story of a project, bringing together what's in several places. And it can have your domain. With one of your own, the day you change tools **the address is still yours**.

### 9 · If you publish research

- **ORCID** is a number for a person, like the DOI for a paper. It tells apart the three A. Garcías in your department. In your GitHub profile settings you can connect it, and it shows up as verified.
- **`CITATION.cff`** in each repository you want people to cite, and a version on Zenodo. Chapter 13.
- Pin the code for the paper, and in the description put its title. It's what people will look for when they've just read it.
::::

## The book in twenty sentences

| | |
|---|---|
| [1](01-commit.md) | A *commit* is a photo of the whole folder, not a list of changes. |
| [2](02-areas.md) | You stage what you want to save, and you save only that. |
| [3](03-branch.md) | A branch is a name. It costs nothing. |
| [4](04-merging.md) | To merge two versions you need a third: the last one they had in common. |
| [5](05-conflict.md) | A conflict isn't an error. It's a question only you can answer. |
| [6](06-undoing.md) | What you've saved almost always comes back. What you haven't, almost never. |
| [7](07-readme.md) | The README is the first thing people read, and sometimes the only thing. |
| [8](08-push-and-pull.md) | Only what you've saved travels, and only when you say so. |
| [9](09-pull-request.md) | A *pull request* proposes. It doesn't impose. |
| [10](10-issues.md) | What's missing gets written down where others can see it. |
| [11](11-actions.md) | If something always gets checked the same way, let a workflow check it. |
| [12](12-pages.md) | Pages shows a folder at an address. Nothing more. |
| [13](13-versions.md) | A website shows the latest version. A DOI shows this one and no other. |
| [14](14-secrets.md) | A key that has gotten out gets changed. Deleting it isn't enough. |
| [15](15-handing-over.md) | What isn't in the brief, you can't complain about. |
| [16](16-reviewing.md) | Just because it's green doesn't mean it's right. |
| [17](17-permissions.md) | A sign isn't a lock. |
| [18](18-first-book.md) | A book is a folder with an order. |
| [19](19-classroom.md) | You read the history. You don't count it. |
| [20](20-profile.md) | Put three finished things in front. |

## Connections

- In a well-written math problem, the result has a box around it and the steps are underneath, for anyone who wants to see it. A profile is just that.
- A table of contents chooses. An inventory puts in everything. **Whoever arrives needs a table of contents.**

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"ia","ruta":"/capitulos/documentos","texto":"What others can find in what you've published."},
{"libro":"r","ruta":"/en/chapters/quarto-reports","texto":"An analysis that anyone can open and repeat."},
{"libro":"python","ruta":"/en/chapters/specification","texto":"Saying what something does, in one sentence, for someone who didn't write it."}
]}
```

## The last thing still missing

We started with a photo of the table and four things written on the back: who, when, what happened and which photo it comes after.

Everything that has come since follows from there. A branch is a name for a photo. Merging is looking at three. A *pull request* is showing yours before you put them on the pile. Publishing is letting others see them.

There's one thing left that no tool decides for you, and it's the only one that matters: **what you're going to cook**.

## Exercises

1. **Pinned or not?** Say whether you'd put it in front, and what it's missing.
   - a) A program that works, without a README
   - b) A published website, with its description
   - c) A *fork* of a famous project, without changes
   - d) A *fork* in which you fixed a bug, and they accepted it

2. **The sentence.** Rewrite these descriptions so that they tell what it does for the reader:
   - a) “Technology project, year 2”
   - b) “My first Python project!!!”
   - c) “Class notes repository”

3. **Why doesn't it show up?** Ada has worked all week and there isn't a single green square. Give three possible reasons and how to look into each one.

4. **A stranger's eyes.** Open your profile in a private window, for two minutes, with a timer. Write down what you'd know about yourself. What would you change first?

5. **A year in green.** Someone shows you a profile without a single gap. What do you know about that person? What would you look at?

6. **True or false?**
   - a) A *commit* that doesn't color a square has been lost.
   - b) If you hide your email address, it also disappears from old *commits*.
   - c) What isn't pinned can't be found.
   - d) To have a README on your profile you need a repository with your username.

::::{div}
:class: afondo
7. **Two computers.** At home, Bruno's *commits* color squares. At school, they don't. He pushes them to the same repository and to the same branch. What's going on? Give two ways of fixing it, and say which one also fixes the earlier ones.

8. **The proof.** You need to show that a paper of yours was done on March 3. Why is the date of the *commit* no use? What would you use instead?
::::

## Answers

1. a) **Yes**, as soon as it has a README: right now it doesn't say anything. b) **Yes.** c) **No**: there's nothing of yours in it. d) **Yes**, and in the description say what you fixed. It shows that you work with others better than almost anything else.
2. For example: a) “A lamp that turns itself on at nightfall. Plans and program”. b) “It makes your shopping list from the week's menu”. c) “High school physics, year 2, in twenty drawings”. If you don't know what the project does, you can't write it. **That's an answer too.**
3. The email isn't from her account: `git log -1 --format="%ae"`. She's working on a branch she hasn't merged yet: `git branch`. It's in a *fork*, or in a private repository: it says so next to the name. Or she hasn't pushed anything: `git status`.
4. There's no one answer. What's missing most often is **where to start**.
5. That they've done something every day, or that they wrote it one afternoon. About how they work, nothing. I'd look at a pinned repository and read a change.
6. a) **False**: it's in the history. b) **False**: it works from now on. c) **False**: it's in the *Repositories* tab. d) **True.**

::::{div}
:class: afondo
7. At school, Git has a different email address. One way: change `user.email` on that computer. It fixes the ones from now on. The other: add that address to his GitHub account. **It also fixes the earlier ones**, because the graph gets redrawn. If the address belongs to the school, it's better to ask first.
8. Because whoever makes the *commit* writes it. You need something with a date that **someone else** puts on it: a DOI from Zenodo, a *release*, a *pull request*, an email that was sent. The less the one keeping it depends on you, the better.
::::
