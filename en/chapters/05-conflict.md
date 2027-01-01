---
title: "Resolving a conflict"
subtitle: Who decides when two people change the same thing?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Starting point

Dinner was at eight. Ana, who's organizing it, changes it to nine. Bruno, without knowing, changes it to ten.

What time is dinner? No rule knows. Not the latest change, not the average.

Someone has to call Ana and Bruno, and ask.

## The question

You've merged two branches and Git has answered `CONFLICT`. It sounds like you've broken something.

What has happened to your files? And what's expected of you?

## The idea

| The dinner | In Git |
|---|---|
| Two different times for the same dinner | Two different changes to the **same line** |
| “Call them and ask” | Git **stops** and shows you both versions |
| The time you agree on | What you write in the file |

**A conflict isn't an error. It's a question.** Git has merged everything it could decide on its own, and leaves you what it couldn't.

## Building it

### 1 · The line nobody can decide

The same rule as in chapter 4, with the recipe that was left hanging at the end of it.

:::{tip} Predict
On which of these four lines is Git going to stop?
:::

```{anywidget} ../widgets/union.mjs
{"ramas":["main","onion"],
"antes":["Tortilla","4 eggs","5 potatoes","salt"],
"una":["Tortilla","4 eggs","6 potatoes","salt"],
"otra":["Tortilla","4 eggs","3 potatoes and 1 onion","salt"],
"titulo":"This is where Git stops","etiqueta":"1 · The clash","idea":"Three sheets. Go line by line, as in chapter 4."}
```

### 2 · How it asks

Git writes both versions **inside the file**, separated by three markers:

```text
Tortilla
4 eggs
<<<<<<< HEAD
6 potatoes
=======
3 potatoes and 1 onion
>>>>>>> onion
salt
```

It reads like this:

| | |
|---|---|
| From `<<<<<<<` to `=======` | What's on **your** branch, the one you're holding (`HEAD`) |
| From `=======` to `>>>>>>>` | What comes from the **other one**, with its name |
| Outside the markers | Already decided. Don't touch it |

They're ordinary lines of text, put inside your file. If you open it with any editor, you'll see them.

### 3 · Answering

There are three steps: write the answer, stage it and commit.

:::{tip} Predict
After you resolve it in the editor, how do you tell Git that it's done?
:::

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/05-choque-1.json","titulo":"From the question to the commit","etiqueta":"3 · Resolving","idea":"Look at your folder after each command, and at when the commit appears.",
"notas":[
"Six potatoes in `main`. Three and an onion on the other branch.",
"Git stops. In the history **nothing has changed**: not one new commit, not one name moved. The question is in your folder.",
"`git status` tells you which files are waiting for an answer, and the two ways out you have: continue or give up.",
"You decide: four potatoes and an onion. It isn't either of the two versions, and that's fine. **You also delete the three markers.**",
"Here `git add` means “this one is resolved”.",
"And the commit completes the merge. It has two commits before it.",
"The drawing is the same as for a merge with no questions."]}
```

What you write can be yours, the other person's, both or something new. Git has no opinion. It only wants the file to end up **the way it should be**.

:::{warning} Git doesn't check that you've deleted the markers
If you run `git add` and leave a `=======` lying around, it saves it as is. Before you stage, type `git diff --check`: it tells you which lines still have markers.
:::

### 4 · Not now

You've merged in a hurry, seven questions come up and you have to leave. You don't have to answer them today.

:::{tip} Predict
If you give up halfway, what does your folder look like?
:::

```{anywidget} ../widgets/grafo.mjs
{"archivo":"datos/historias/05-choque-2.json","titulo":"As if you'd never tried","etiqueta":"4 · git merge --abort","idea":"The emergency exit.",
"notas":[
"Just before merging.",
"The question.",
"Everything as it was before you typed `git merge`. The two branches are still there, for when you have time."]}
```

Knowing this command exists takes away the fear of merging. **Try it with no strings attached.**

### 5 · Sometimes it asks about lines that don't clash

One person changes the eggs, and the other changes the potatoes. They're different lines, but one comes right after the other:

:::{tip} Predict
Will they merge on their own?
:::

```text
Tortilla
<<<<<<< HEAD
6 eggs
5 potatoes
=======
4 eggs
3 potatoes
>>>>>>> other
salt
```

No. Git compares **chunks of consecutive lines**, and here both people touched the same chunk. It would rather ask one question too many than one too few.

The answer is to take what's new from each side: six eggs and three potatoes. With a single untouched line in between, Git would have merged it without asking.

In text this happens a lot, because a whole paragraph is usually **a single line**. If you're writing a book, try putting each sentence on its own line. You'll have far fewer conflicts.

### 6 · Getting it to ask you less

- **Short branches.** A two-day branch clashes less than a two-month one.
- **Bring `main` into your branch often**, as in chapter 4. Five small questions are better than one huge one.
- **Don't change what you don't have to.** If you reorder the whole file while fixing a typo, you'll clash with anyone who has written in it.
- **Talk to each other.** “I'm on chapter 3 today” prevents more conflicts than any command.

### 7 · Try it on your computer

| | In the terminal | In VS Code | On github.com |
|---|---|---|---|
| What's left to resolve? | `git status` | The *Source Control* view, under *Merge Changes* | The *pull request* tells you |
| Answer | You edit the file and delete the markers | Above each clash: *Accept Current Change*, *Accept Incoming Change* or *Accept Both Changes*. Or you write it yourself | *Resolve conflicts*, edit and *Mark as resolved* |
| It's done | `git add recipe.txt` and `git commit` | The **+**, and *Commit* | *Commit merge* |
| Give up | `git merge --abort` | *Git: Abort Merge* | Close the page |

In VS Code, *Current* is your branch and *Incoming* is the one coming in. And be careful with *Accept Both Changes*: it puts one version under the other, and it's hardly ever what you want without touching it up.

On the website you can only resolve simple clashes, the ones between lines. For the rest, use your computer.

::::{div}
:class: afondo
### 8 · Seeing the original sheet too

The usual markers show two sheets, and you already know that two aren't enough. There's a style that adds the third:

```text
git config --global merge.conflictStyle zdiff3
```

With the example from section 5, you get this:

```text
<<<<<<< HEAD
6 eggs
5 potatoes
||||||| bf77f67
4 eggs
5 potatoes
=======
4 eggs
3 potatoes
>>>>>>> other
```

In the middle, between `|||||||` and `=======`, is what it said **before**. Now you can see at a glance who touched what. It's one line of configuration, and there's no going back: once you get used to it, you don't want the other one.

### 9 · Photos and documents

Git can't mix two versions of an image, or write markers inside it:

```text
warning: Cannot merge binary files: photo.png (HEAD vs. other)
CONFLICT (content): Merge conflict in photo.png
```

It leaves yours in the folder, and you have to choose one of the two, whole. To take the other one: `git restore --theirs photo.png`. Then `git add` and `git commit`, as usual.

The same goes for a Word document or a PDF. It's one of the reasons to write in plain text if you're going to work with other people.
::::

## Connections

- Rust doesn't let two parts of a program change the same piece of data at once: the compiler refuses. Git does let you, each of you in your own copy, and asks when you put them together.
- It's the same underlying problem as in a shared document, or a spreadsheet with two people in it. What changes is **when** it gets decided: at every keystroke, or whenever you like.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"rust","ruta":"/en/chapters/borrowing","texto":"Lots of visitors or one renovation: why two can't write at once."},
{"libro":"rust","ruta":"/en/chapters/threads","texto":"Two cooks and a single pot."}
]}
```

## What is still missing

You've merged, answered in a hurry and committed. The next day you notice: you chose the wrong version.

The commit is already made, and commits can't be changed.

Can you undo something that can't be changed?

## Exercises

1. **Reading the markers.** You've typed `git merge ana` and your file looks like this:

   ```text
   Christmas dinner
   <<<<<<< HEAD
   at 9
   =======
   at Ana's place
   >>>>>>> ana
   bring dessert
   ```

   It used to say “at 8”. What did you change? What did the other branch change? What would you write in the file?

2. **Does it ask or not?** Two branches change…
   - a) different files.
   - b) the first and the last line of a six-line file.
   - c) the same line, and both put exactly the same thing.
   - d) the same line, and each puts something different.

3. **A `=======` on the website.** The published page shows a line of equals signs and two versions of the same paragraph. What happened? Why didn't Git warn anyone?

4. **I've made a mess.** You're halfway through resolving, you've deleted something you shouldn't have and you want to start over. Which command do you type?

5. **In what order?** Put these in order: `git commit` · edit the file · `git merge onion` · `git add recipe.txt` · `git switch main`.

6. **True or false?**
   - a) If there's a conflict, someone has done something wrong.
   - b) Until you answer, the history stays as it was.
   - c) You have to choose one of the two versions.
   - d) Merging often makes conflicts smaller.

::::{div}
:class: afondo
7. **With all three sheets.** What did each branch do? What do you write?

   ```text
   <<<<<<< HEAD
   The museum opens at 10 and has 20 rooms.
   ||||||| bf77f67
   The museum opens at 10 and has 18 rooms.
   =======
   The museum opens at 10, Tuesday to Sunday, and has 18 rooms.
   >>>>>>> hours
   ```

8. **One deletes it and the other improves it.** In `main` you've deleted `gazpacho.txt`, and on the other branch someone has changed it. What do you think Git does when you merge?
::::

## Answers

1. You changed the time, from 8 to 9. The other branch replaced that same line with the place. Both things are probably right: “at 9, at Ana's place”. It's an answer that **wasn't in either of the two**. And it's worth asking whether Ana meant to remove the time.
2. a) It **doesn't** ask. b) **No**: there are untouched lines in between. c) **No**: both say the same. d) **Yes.**
3. Someone resolved the conflict without deleting the markers and committed it. To Git they're ordinary text: `git add` told it that this was resolved, and it believed it. `git diff --check` would have caught it.
4. `git merge --abort`, and start again with `git merge`.
5. `git switch main`, `git merge onion`, edit the file, `git add recipe.txt`, `git commit`.
6. a) **False.** Two people worked on the same thing, that's all. b) **True.** There's no new commit and no name moves. c) **False.** You can write something else. d) **True.**

::::{div}
:class: afondo
7. `main` changed the number of rooms, from 18 to 20. `hours` added the days. Both stay: “The museum opens at 10, Tuesday to Sunday, and has 20 rooms.”
8. It asks. It answers `CONFLICT (modify/delete)`: one side changed it and the other deleted it. And it leaves the file in your folder. If you want it, `git add gazpacho.txt`. If not, `git rm gazpacho.txt`. And then, the commit.
::::
