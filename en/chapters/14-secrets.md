---
title: "Secrets and security"
subtitle: What do you do when a key gets out?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} The essentials are in the first five sections
From 7 on, everything is “In depth”. If you're following the core route, hold on to one sentence: **if a key gets out, you revoke it; deleting it isn't enough**.
:::

## Starting point

You move into a new apartment and post a photo with the keys in your hand. Someone warns you that a copy can be made from that photo.

You delete the photo. Can you relax?

Anyone who wanted it already has it. What lets you sleep isn't deleting the photo. **It's changing the lock.**

## The question

Many programs need a key: to publish, to read a database, to use an AI. And a repository is made to forget nothing and to be read by others.

Where do you put the key? And what do you do the day one slips in?

## The idea

| At home | In your repository |
|---|---|
| Deleting the photo | Removing the key in another commit. **The history keeps it** |
| Changing the lock | Revoking the key wherever they gave it to you, and asking for another |
| The locked drawer | GitHub's secrets, or a file that doesn't get uploaded |
| For the plumber, only the kitchen | Giving each program just the permissions it needs |

## Building it

### 1 · Deleting doesn't delete

Ada writes a program that turns on the oven, and saves the key next to it. A while later she notices, removes it and makes another commit.

:::{tip} Predict
The folder no longer has the key. Will Bruno, who has just cloned the repository, be able to read it?
:::

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/14-secreto-1.json","titulo":"The key to the oven","etiqueta":"1 · git log -S","idea":"Look at the folder, and then look at the history.",
"notas":[
"A recipe and nothing else.",
"Ada writes the key down in a file.",
"She stages it…",
"…and saves it in the history. **From here on, the key is in there.**",
"She notices and removes it.",
"Another commit. In the folder there isn't a trace.",
"Three commits. The one in the middle is still there, because a commit can't be changed.",
"`-S` looks for the commits where some text appears or disappears. Both of them: the one that put it in and the one that took it out.",
"And you can read all of it. **Bruno didn't need anything special**: the history comes with the `clone`."]}
```

It's just what a program that hunts for keys does, and there are programs watching everything that gets published on GitHub. Try it yourself:

```{anywidget} ../widgets/rastro.mjs
{"archivo":"datos/historias/14-secreto-1.json","titulo":"What a search finds","etiqueta":"1 · In the whole history","idea":"Type something. It searches the folder and what each commit stores.","busca":["0000","potatoes","key"]}
```

A `git commit --amend` doesn't help either if you had already pushed. The old commit is left without a name, but anyone who knows its identifier can open it on GitHub.

### 2 · What to do, and in what order

The day it happens, you'll be in a hurry to hide it. That comes last:

1. **Revoke it.** Go to wherever they gave it to you and press *Revoke* or *Delete*. From that moment on, the one that's out there doesn't open anything.
2. **Ask for another one** and put it in its place, which is section 3.
3. **See whether anyone has used it.** Almost every service has a log or a bill.
4. **Tell people.** If the key belongs to others too, they have to know today.
5. Clean up the history, only if you need to. With the key revoked, you almost never do.

:::{warning} It's a matter of minutes
GitHub warns that automated scanners find a published key **within minutes**. Don't wait until you have a moment.
:::

Number 5 changes if what got out **can't be revoked**: a class list, a phone number, an ID card number. There's no lock to change there, and you do have to clean up. It's in section 9.

:::{note} As of December 25, 2026
It happens a lot, and to people who know what they're doing. A company that measures it, GitGuardian, counted about **28.6 million** new keys in public repositories during 2025. And almost two out of every three found in 2022 still worked four years later. Nobody had revoked them. ([2026 report](https://www.gitguardian.com/state-of-secrets-sprawl-report-2026).)
:::

### 3 · Where to keep it

There's one rule: **the program knows what the key is called, and never what its value is**.

```python
import os

key = os.environ.get("OVEN_KEY")
print("Turning on the oven" if key else "OVEN_KEY is missing")
```

The value comes from outside, and it depends on where the program runs.

**On your computer**, in a `.env` file that doesn't get uploaded, and next to it another one that does:

| File | Inside | Does it get uploaded? |
|---|---|---|
| `.env` | `OVEN_KEY=` and the value | **No.** It's in `.gitignore` |
| `.env.example` | `OVEN_KEY=`, with nothing after it | Yes. It says what's needed |

Put `.env` in `.gitignore` **before** your next `git add`. Once Git is tracking the file, it's too late: it's what happened in chapter 7.

**In GitHub Actions**, in *Settings*, *Secrets and variables*, *Actions*, *New repository secret*. You type it once and nobody can read it again, not even you. The workflow asks for it by name:

```yaml
      - name: Turn on the oven
        run: python3 oven.py
        env:
          OVEN_KEY: ${{ secrets.OVEN_KEY }}
```

If it slips onto the screen, GitHub covers it up. In this book's log you can see that with the key GitHub gives each job:

```text
Run actions/checkout@v7
  repository: achanesespigares/git-acinstitut
  token: ***
```

It's a help, not a guarantee. It covers up the value exactly as it is. If the program prints it backward, or letter by letter, it doesn't recognize it.

### 4 · Letting something stop your hand

The best thing is for it never to get out. GitHub looks at what you push and, if it sees something shaped like a key, **it rejects the `push`** and tells you which line it's on. It's called *push protection*.

:::{note} As of December 25, 2026
On your account it's on by default, and it applies to everything you push to **public** repositories.
:::

:::{tip} Predict
Would it have stopped the oven key, `0000`?
:::

No. It recognizes the ones with a known shape, like those of the big services, which always start with the same letters. A password you made up is just any old text. **Just because the alarm doesn't go off doesn't mean everything is fine.**

If it stops you, don't look for a way around it. Remove the key from the commit, which hasn't left your computer yet, and push again.

### 5 · Your account is the key to them all

It's no use protecting the repository if someone can sign in as you.

- **A *passkey* or two-factor authentication.** In *Settings*, *Password and authentication*. And keep the recovery codes somewhere other than your computer.
- **Give each program its own *token*, not your usual one.** When you create it, choose *Fine-grained*: only the repositories it needs, only what it's going to do, and with an expiration date.
- **Look from time to time at who has permission.** In *Settings*, *Applications*, are the applications you once said yes to. Remove the ones you don't use.

### 6 · Try it on your computer

| | In the terminal | On github.com |
|---|---|---|
| Look for some text in the history | `git log -S "text" --all` | |
| See what you're about to commit | `git diff --staged` | |
| Add a secret | `gh secret set OVEN_KEY` | *Settings*, *Secrets and variables* |
| See which ones there are, without their value | `gh secret list` | The same place |
| Alerts about keys that were found | | *Security and quality* |

The second one is the cheapest of all. Ten seconds before each commit, and you'll hardly ever need anything in this chapter.

::::{div}
:class: afondo
### 7 · Someone else's tag

There was one question left from the previous chapter. You write `uses: someone/check@v1`, and `v1` is a name that person can move.

Here you're on the computer **of the person who made the action**:

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/14-etiqueta.json","titulo":"The same v1, something else inside","etiqueta":"7 · git tag -f","idea":"Not one letter of your workflow changes: it still says `@v1`.",
"notas":[
"The action you chose. You read what it did and it looked fine to you.",
"This is what your workflow runs when it asks for `v1`.",
"Someone gets into the author's account and adds a line.",
"A commit with a message that doesn't attract attention.",
"**They move the tag.** The `-f` stands for *force*.",
"Your workflow asks for `v1`, as always. It gets three lines.",
"If you ask for it by its identifier, on the other hand, **you always get the same thing**. That name comes from the content, and it can't be moved."]}
```

It isn't a made-up example. In March 2025 it happened to `tj-actions/changed-files`, which more than 23,000 repositories were using. Almost all of its tags were moved to a commit that printed the keys in the log. In a public repository, anyone can read that log.

You avoid it by asking for the commit and not the tag:

```yaml
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1  # v7
```

That's the commit `v7` led to the day this chapter was published. You don't have to take it on faith: GitHub prints it in every run, at the beginning of the log, in *Set up job*.

- With GitHub's own, which start with `actions/`, the tag is a reasonable risk. With a stranger's, ask for the commit.
- **Dependabot** opens a *pull request* when there's a new version, and changes the identifier for you.
- The best one is the one you don't use. If it's three lines of `run`, write them yourself.

:::{note} As of December 25, 2026
GitHub now recommends something more convenient: a file, `.github/workflows/actions.lock`, which notes the exact commit of each action and also of the ones they use internally. `gh actions-lock` writes it. With it, you can keep writing `@v7` in the workflow.
:::

### 8 · A stranger's text

This step greets every new *issue*. It looks harmless:

```yaml
      - run: |
          echo "New issue: ${{ github.event.issue.title }}"
```

GitHub **pastes the title inside the command** and then runs it. Someone opens an *issue* with this title:

```text
Salt missing"; echo "AND NOW I'M IN CHARGE
```

And the computer does two things, not one:

```text
New issue: Salt missing
AND NOW I'M IN CHARGE
```

Where it says `echo` there could be any command, with whatever permissions the workflow has. You fix it by passing the text through a variable. Then it's text and nothing else:

```yaml
      - run: |
          echo "New issue: $TITLE"
        env:
          TITLE: ${{ github.event.issue.title }}
```

The rule goes for titles, branch names, comments and anything written by someone else. **Never `${{ }}` with someone else's text inside a `run`.**

For the same reason, GitHub doesn't give your secrets to *pull requests* that come from a fork, and their `GITHUB_TOKEN` can only read. There's an event that gets around that protection, `pull_request_target`. If a guide tells you to use it “to make it work”, don't use it without understanding why.

### 9 · Really cleaning up the history

For what can't be revoked. You do it in a fresh clone, with a separate program, `git filter-repo`, which **rewrites** all the commits without that file:

```bash
git filter-repo --sensitive-data-removal --invert-paths --path key.txt
```

With Ada's history, and one more commit on top, this is what happens:

```text
before                         after
6476a21 More eggs              1e41515 More eggs
16edef7 Remove the key         b2cf7c4 First recipe
2568f93 Turn on the oven
b2cf7c4 First recipe
```

The two commits that were only about the key have disappeared. “More eggs” has **changed its identifier**, because now it comes after a different one. It's chapter 1: each commit has the name of the previous one inside it.

All the problems come from there:

- It has to be force-pushed, and **everyone** has to throw away their copy and clone again. If one person runs `git pull` in the old one, merges the two histories and then pushes, the data comes back.
- The old *pull requests* and the forks still have it.
- GitHub may keep showing the old commit to anyone who knows its identifier. To remove it completely you have to write to their support team.

That's why the order is the one in section 2. If it can be revoked, you revoke it, and leave the history alone.
::::

## Connections

- In mathematics, the security of RSA doesn't depend on nobody knowing how it works. The method is public, and the only secret thing is a number. It's the same here: everyone can see the code, and the key is kept apart.
- In SQL, mixing a user's text with the command is the same flaw as in section 8. It's called injection, and it's fixed the same way: the text on one side, and the command on the other.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"lean","ruta":"/en/chapters/rsa","texto":"Why a public method can keep a secret, proved."},
{"libro":"c","ruta":"/en/chapters/sanitizers","texto":"Programs that warn you about a flaw before someone else uses it."},
{"libro":"ia","ruta":"/capitulos/agentes","texto":"A stranger's text, when the one reading it is an AI."}
]}
```

## What is still missing

You already know how to let a program into the kitchen only, and only to turn on the oven.

Now imagine that whoever comes in doesn't always do the same thing. You say “fix the recipe”, and it decides which files to open, what to change and which commands to run. It works fast, almost always well, and it doesn't get tired.

Which keys do you give it? And how do you check what it has done?

That's what part IV is about.

## Exercises

1. **In what order?** You've uploaded a key to a public repository, and it's the key to a paid service. Put these in order: delete it from the file, ask for another one, revoke it, look at the bill.

2. **Can it be uploaded?**
   - a) `.env.example`, with the names and without the values
   - b) A Jupyter notebook in which one cell shows the key when it runs
   - c) The workflow that says `${{ secrets.OVEN_KEY }}`
   - d) A screenshot of your settings, for the README

3. **“That's it, I fixed it”.** Someone uploaded a key yesterday. Today they've made another commit that removes it, and the repository is private. What would you ask them?

4. **False peace of mind.** “I pushed the commit and GitHub didn't complain, so there aren't any keys in it”. What's wrong with that sentence?

5. **Revoke or clean up?** Say what you'd do with each thing that has gotten out:
   - a) The key to an API
   - b) An Excel file with the grades and the names of a class
   - c) The wifi password at home
   - d) A classmate's phone number

6. **True or false?**
   - a) If a repository has never been public, it doesn't matter what's in it.
   - b) An Actions secret can be read again from the settings.
   - c) `git log -S` finds text that's no longer in any file.

::::{div}
:class: afondo
7. **Which one has the problem?**
   - a) `run: echo "${{ github.event.pull_request.title }}"`
   - b) `run: echo "${{ github.sha }}"`
   - c) `run: git checkout ${{ github.head_ref }}`, which is the name of the proposer's branch

8. **A commit that changes its name.** With `filter-repo` you remove a file that was only in the **last** commit of a history of ten. How many identifiers change? What if it was only in the third one, and it was removed in the fourth?
::::

## Answers

1. **Revoke it**, ask for another one, look at the bill and delete it from the file. Do the first three the same afternoon. The last one is no longer urgent.
2. a) **Yes**, that's what it's for. b) **No**: the cell's result is saved inside the notebook. c) **Yes**: it only says the name. d) **Carefully**: look at it twice, because many get out that way.
3. **Whether they've revoked it.** Removing it in another commit doesn't remove it from the history, and a private repository is read by everyone who has access, now and later on.
4. Only the ones with a **known shape** are recognized. An ordinary password goes through without any warning.
5. a) **Revoke it.** b) **Clean it up**, and tell whoever needs to know at the school. c) **Change it**, which is revoking it. d) **Clean it up**, and tell them.
6. a) **False.** Tomorrow someone new comes in, or it's made public. b) **False.** It can only be replaced with another one. c) **True.**

::::{div}
:class: afondo
7. a) **Yes**: someone else writes the title. b) **No**: it's an identifier that Git calculates. c) **Yes**: someone else chooses the name of the branch too, and it can have a command inside.
8. If it was in the last one, **one** changes. If it was in the third, that one and **every one that comes after it** change: from the third to the tenth, eight. Some may even disappear, if they didn't do anything else.
::::
