---
title: "GitHub in the classroom"
subtitle: Who has done what, and how do you grade it?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Starting point

The tortilla gets to the table. It's good.

Four people made it. One peeled the potatoes, another cut them, one noticed that there was no salt. Another showed up at the end and put it on the plate.

**You can't see any of that in the tortilla.**

## The question

A group project is that tortilla. They hand in a document, and there are four names on the cover.

In a repository there's the history: who wrote each line and when. Can you tell from it who has done the work? Can you base a grade on it?

## The idea

| In the kitchen | In a repository |
|---|---|
| The dish | The final document |
| A camera in the kitchen | The history: `git log`, `git blame` |
| Counting how many times each one opens the fridge | Counting *commits* |
| Asking “why did you do it this way?” | Reading a change with the person who made it |

The history is very useful. **What doesn't work is counting.** Let's see why.

## Building it

### 1 · Four people, one project

Ada, Bruno, Carla and Dani have to work out how many tortillas they need for the party. There's a repository and nineteen *commits*. We wrote them. Git worked out the numbers.

:::{tip} Predict
Before you touch anything: if you grade by who has the most *commits*, who gets the highest grade?
:::

```{anywidget} ../widgets/grupo.mjs
{"archivo":"datos/clase/19-grupo.json","titulo":"Who has worked the most?","etiqueta":"1 · The same project","idea":"Four ways of measuring the same thing. In burgundy, who wins in each one. Leave “Read the commits” for last.",
"notas":{"commits":"**Carla** wins, with ten. It's the first thing GitHub shows, and the first thing people look at.","mas":"**Bruno** wins, and by a lot. With a single *commit*, the day before handing it in, at eleven at night.","quedan":"**Ada** wins. It's what `git blame` says: who each line of the **final** document belongs to. Of the 43 that Bruno wrote, six remain.","dias":"**Ada** wins again: seven different days. The others have one. Or so it seems.","leer":"Carla's ten are small fixes from one afternoon, and two cancel each other out. The one by **Dani**, who wasn't winning at anything, corrects the math: without it, the project was wrong. And Dani was working with Ada the day they added the data."}}
```

Each measure has a winner, and none of them has seen Dani. Dani's change is worth more than Bruno's page, and to know that **you have to read it**.

There's another reason not to count. As soon as you say “I'll be looking at the *commits*”, you'll have lots of *commits*. What gets measured gets inflated, and stops measuring.

### 2 · What it is good for

For three things, and all three are conversations:

- **Halfway through the project.** A glance at the history tells you which group hasn't started. There's still time.
- **When you grade.** “Show me the change you're happiest with, and tell me why”. Whoever made it knows how to answer.
- **When there's a dispute.** “I did it all”. You open the history, you look at it together, and that's almost always enough.

Tell them on the first day: what you're going to look at, and that you're not going to count. And teach them to share the credit. If two of them work at one screen, the last line of the message is `Co-authored-by:` with the other one's name and email. GitHub credits both of them.

### 3 · How to set it up

There are four reasonable setups. Tap what you need and see which one holds up.

```{anywidget} ../widgets/elige.mjs
{"titulo":"Which setup works for you?","etiqueta":"3 · Ask and see","idea":"It doesn't measure anything: it applies the rules of GitHub and Git. When a setup doesn't give you something you need, it says why.",
"pide":{"ver":"Classmates can't see it","red":"It isn't on the internet","linea":"Comment line by line on the web","comp":"It gets checked by itself","cambio":"Change the assignment halfway","cuenta":"No account needed"},
"formas":[
{"nombre":"One for the whole class","como":"A private repository. Each group, on its own branch or in its own folder.","no":{"ver":"everyone sees everyone's branches","cuenta":"each of them needs their own"},"si":{"linea":"in each group's *pull request*","cambio":"it's in `main`, and they bring it over with a `pull`"}},
{"nombre":"A copy of yours","como":"Your assignment, public. Each student makes a *fork* and sends you a *pull request*.","no":{"ver":"a copy of something public is public","red":"anyone can find it","cuenta":"each of them needs their own"},"si":{"comp":"in the *pull request*. You have to approve it for first-time contributors","cambio":"in their copy, *Sync fork*"}},
{"nombre":"A private one for each student","como":"They all come from a template of yours. Only you and whoever is doing it can see it.","no":{"cambio":"it starts with a new history, which has nothing in common with yours","cuenta":"each of them needs their own"},"si":{"comp":"a private one uses up Actions minutes, chapter 11"}},
{"nombre":"Git without GitHub","como":"They work on their computer and hand in a file the usual way.","no":{"linea":"there's no website to comment on. You write in the file and send it back","comp":"you run the checks yourself, on your computer"},"si":{"cambio":"you send them another file, and they bring it over with a `pull`"}}],
"notas":["All four are good for something. Start with what **you can't give up**.","There's one left.","# will work for you. Go with the one you can explain in five minutes.","None of them meets everything. You have to give something up, and it's better to know now than in November."]}
```

Notice two pairs. “No account needed” and “comment on the web” don't go together. And if each student has their own in private, changing the assignment is awkward. **Try it yourself first** with a practice repository.

:::{note} As of December 25, 2026
**GitHub Classroom no longer exists.** It was GitHub's tool for giving each student a repository. It was retired on August 28, 2026. The accounts and the repositories created with it are still there. ([The announcement](https://github.com/orgs/community/discussions/205975).)

Many guides, and even a page or two of GitHub's documentation, still send you to it. GitHub names two alternatives: **Classroom 50**, free and open, and **Codio**, paid. We haven't tried them. What's in this chapter works with just Git and GitHub.

If you teach, you can ask for the *Team* plan for your organization, free of charge. ([GitHub Education for teachers](https://docs.github.com/en/education/about-github-education/github-education-for-teachers/about-github-education-for-teachers).)
:::

### 4 · Handing in without an account

It's the fourth setup, and hardly anyone knows about it. Git can put **a whole repository, with its history, in a single file**:

```text
$ git bundle create ada.bundle main
```

Ada hands it in the way she would hand in a PDF. You open it with the usual command:

```text
$ git clone -b main ada.bundle ada
$ cd ada
$ git log --oneline
```

And there's the history, with all the changes. You can write your corrections, make a *commit* and give her back another file. She brings it over with `git pull return.bundle main`.

There's no website, there are no accounts, and nobody's data ends up somewhere else. To get started with a group of fifteen-year-olds, it's more than enough.

### 5 · Accounts, age and data

:::{note} As of December 25, 2026
- **GitHub requires you to be at least 13**, and to comply with your country's law if it asks for more. ([Terms](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service).)
- **In Spain**, minors can give permission themselves for their data to be processed from the age of **14**. Below that, their parents or guardians give it. (Organic Law 3/2018, [article 7](https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673#a7), in Spanish.) A bill set out to raise it to 16, and [it lapsed on October 6, 2026](https://www.congreso.es/es/proyectos-de-ley?p_p_id=iniciativas&p_p_lifecycle=0&p_p_state=normal&p_p_mode=view&_iniciativas_mode=mostrarDetalle&_iniciativas_legislatura=XV&_iniciativas_id=121%2F000052) when the Spanish parliament was dissolved.
- **In Spain, the school is responsible** for protecting its students' data when it publishes something on the internet. (The same law, [article 92](https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673#a9-4).)

This isn't legal advice. **Before you ask anyone to open an account, talk to your school.**
:::

What does depend on you:

- **Private**, unless there's a reason for it not to be. You can open it up later. The other way around, whoever has copied it keeps it.
- The username **shouldn't be first name, last name and school**.
- They should hide their email address. It's in chapter 20, and it takes a minute.
- **Grades, never in the repository.** Not even in a comment. Comments are about the work.
- Anyone who doesn't want an account should have another way of handing in. Section 4.

### 6 · Correcting where the sentence is

The best thing GitHub has for teaching is from chapter 9: commenting on **one line**, and suggesting how it could read.

There's a problem. To comment you need a *pull request*, and if they work directly on `main` there isn't one. The fix is a branch that stays put at the first *commit*:

```bash
git branch start "$(git rev-list --max-parents=0 HEAD)"
git push origin start
gh pr create --base start --head main --title "Corrections" --body ""
```

You get a *pull request* with **everything that came after the first commit**. It grows by itself with each push, and that's where you comment. It never gets merged: it's there for talking.

And three habits that change how it's received:

- A question before a correction: “where does the 39 come from?”.
- Few comments. With forty, not a single one gets read.
- **At least one, on something that's right.** And it should say why.

### 7 · Letting the mechanical part get graded automatically

An Actions workflow can look at what doesn't take judgment: that the program works, that the math comes to 195, that no section is missing. The student finds out in a minute, and not on Thursday. You keep the interesting part.

Two warnings.

**The check is in their repository, so they can change it.** It's submission B from chapter 16. When you grade, compare it with yours:

```text
$ git fetch https://github.com/my-class/tortillas main
$ git diff FETCH_HEAD HEAD -- check.py .github
-assert potatoes == 195
+assert potatoes
```

If nothing comes out, they haven't touched it. It makes no difference that the two histories have nothing in common: `diff` compares files.

**And a red X isn't a grade.** It says that something is missing, not what they've learned.

### 8 · What if an AI did it?

The history helps, but less than you'd think. A project that appears whole in one *commit*, the night before it's due, calls for a conversation. It can also come from someone who writes on paper, or who didn't know they had to commit earlier.

The other way around doesn't prove anything either. An agent can leave small, well-explained *commits*. And the dates can be written by hand: you'll see it in chapter 20.

**The history doesn't accuse or acquit. It gives you something to ask about.** Whoever has done the work can explain a change of theirs that you've picked. If they've done it with an AI and can explain it, the question is a different one: what you had allowed them to use. You say that on the first day, in the README of the assignment.

### 9 · Try it on your computer

| You want | You type |
|---|---|
| How many *commits* each one has | `git shortlog -sn --no-merges` |
| To read one person's | `git log --author=Dani -p` |
| Who each line belongs to | `git blame project.md` |
| What has happened this week | `git log --since="1 week ago"` |
| To hand in a repository in one file | `git bundle create ada.bundle main` |

::::{div}
:class: afondo
### 10 · Twenty-five repositories in one go

It's the third setup, by hand. You need an organization, a repository marked as a template in *Settings*, *Template repository*, and a file with the usernames, one per line:

```bash
for user in $(cat students.txt); do
  gh repo create "my-class/tortillas-$user" --private --template my-class/tortillas
  gh api -X PUT "repos/my-class/tortillas-$user/collaborators/$user" -f permission=push
done
```

Each of them gets an invitation, and gets into **only their own**. That's better than putting them in the organization: whoever isn't a member doesn't see anything else.

We haven't run it, because it creates real repositories. It's written using the documentation for [`gh repo create`](https://cli.github.com/manual/gh_repo_create) and for [collaborators](https://docs.github.com/en/rest/collaborators/collaborators). **Try it with one user before you try it with twenty-five.**

The assignment changes in March, and they no longer share a history. The cleanest thing is to say so in an *issue* in each one, with the same loop and `gh issue create`.

### 11 · One person, two names

Ada works at school and at home. On each computer she typed her name a different way:

```text
$ git shortlog -sne
     3  Ada <ada@example.com>
     2  ada soler <ada.home@example.com>
     1  Bruno <bruno@example.com>
```

There's no need to touch the history. A `.mailmap` file at the root, which says who is who, is enough:

```text
Ada Soler <ada@example.com>
Ada Soler <ada@example.com> <ada.home@example.com>
```

```text
$ git shortlog -sne
     5  Ada Soler <ada@example.com>
     1  Bruno <bruno@example.com>
```

One more reason not to give grades by counting: anyone who works on two computers will be missing half.
::::

## Connections

- In statistics, a mean sums up many numbers in one and loses along the way who was who. Counting *commits* is the same. **Every summary hides something, and it's worth knowing what.**
- In a physics problem, the result can be right by chance. That's why you grade the steps. A history is the steps behind a document.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"ia","ruta":"/capitulos/aula","texto":"What to ask for in class when a machine can write the answer."},
{"libro":"ia","ruta":"/capitulos/medir","texto":"What you gain and what you lose when you sum things up in one number."},
{"libro":"sql","ruta":"/en/chapters/transactions","texto":"Several people working on the same thing at once, without stepping on each other."}
]}
```

## What is still missing

Dani has finished the school year. Dani has eight repositories: the tortilla project, some exercises, three half-finished experiments.

Someone who doesn't know who Dani is clicks on the name. They have two minutes.

What do they see?

## Exercises

1. **Which measure sees it?** Commits, lines written, lines that remain, days, or none:
   - a) Someone who pastes in a very long text in one go
   - b) Someone who works for a while every afternoon
   - c) Someone who in a meeting convinces the group to change methods
   - d) Someone who splits each change into ten

2. **Choose the setup.**
   - a) Thirteen-year-old students. The school doesn't want accounts
   - b) A group project in which you want the groups to help each other
   - c) An individual lab assignment that gets graded automatically, with thirty students

3. **What do you write?** A student's project says “We need 38 tortillas”, without explaining where it comes from. Write the comment. One sentence.

4. **Bruno complains.** “I've written more than anyone, it's in the history”. What do you show him? What do you ask him?

5. **Tell them on the first day.** Write the three sentences you'd put in the README of the assignment about the history: what you're going to look at, what you're not, and what they can use.

6. **True or false?**
   - a) `git blame` says who has worked the most.
   - b) A *fork* of a public repository can be made private.
   - c) If the check is green, the project is right.
   - d) You can hand in a Git history without having an account anywhere.

::::{div}
:class: afondo
7. **The template changes.** You've given out twenty-five repositories from a template. You find a typo in the assignment. Why can't they bring it over with a `pull`? Give two ways of solving it.

8. **Your turn to cheat.** You have a finished project and you want it to look as if it took a month. How? Which question would give you away?
::::

## Answers

1. a) **Lines written.** b) **Days.** c) **None**: there's no *commit* of a conversation, unless they write it down. d) **Commits.** All four measure something, and you only get to c) by asking.
2. a) **Git without GitHub**, with `git bundle`. b) **One for the whole class**: seeing each other's work is exactly what you're after. c) **A private one for each student**, from a template, with Actions.
3. Something like “Where does the 38 come from? Show me the math”. With that, the student finds the mistake that Dani found. If you write “it's 39”, you're the one who has found it.
4. That it's true, and that of the 43 lines, six remain. And you ask him why: what he was trying to say, and what the group told him. Maybe nobody explained to him that the history of the tortilla wasn't needed. That's information too, and it isn't about Bruno.
5. For example: “I'll read your history to find out how you've worked. I won't count *commits* or lines. You can use an AI to go over the text, and you have to be able to explain any change I point to”.
6. a) **False**: it says who each line that remains belongs to. b) **False**: the copy of a public one is public. c) **False**: the green only covers what you asked it to check. d) **True.**

::::{div}
:class: afondo
7. Because a repository that comes from a template starts with a first *commit* of its own, and has none in common with yours. Git doesn't know where to compare from. One way: an *issue* in each one that tells them. Another: the assignment **isn't in the template**, only a link to a repository of yours that you can change.
8. You split the project into pieces and make a *commit* of each one with `--date`. In `git log` it looks perfect. Any question about how you got there would give you away: “what did you try before this that didn't work?”. In an invented history **nobody makes mistakes**.
::::
