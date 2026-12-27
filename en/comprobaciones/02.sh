#!/usr/bin/env bash
# Lo que afirman el texto y el solucionario del capítulo 2, ejecutado. Uso:  bash en/comprobaciones/02.sh > en/comprobaciones/02.txt
. "$(dirname "$0")/../../comprobaciones/comun.sh"
echo "== 6 · -am no mete los archivos nuevos"; nuevo; echo a > recipe.txt; c A; echo b >> recipe.txt; echo new > gazpacho.txt; hora; git commit -am "Everything"; git status -s
echo "== 7 · .gitignore"; nuevo; pon .gitignore passwords.txt __pycache__/ '*.log'; echo x > passwords.txt; mkdir __pycache__; echo x > __pycache__/a.pyc; echo x > error.log; echo y > recipe.txt; git status -s; git add passwords.txt 2>&1
echo "== 7 · si ya estaba guardado, .gitignore no lo quita"; nuevo; echo x > passwords.txt; c A; echo passwords.txt > .gitignore; echo z >> passwords.txt; git status -s; git rm --cached passwords.txt; git status -s; ls passwords.txt; c B; git show main~1:passwords.txt
echo "== 9 · a trozos"; nuevo; pon recipe.txt Tortilla "4 eggs" milk "5 potatoes" oil cook serve salt; c A; pon recipe.txt Tortilla "6 eggs" milk "5 potatoes" oil cook serve "coarse salt"; printf 's\ny\nn\n' | git add -p; echo; git status -s; echo "-- preparado"; git diff --staged -U0; echo "-- sin preparar"; git diff -U0
echo "== 9 · la lista entera"; nuevo; echo a > a; echo b > b; c A; echo aa > a; git ls-files -s; git add a; git ls-files -s
echo "== ej 1"; nuevo; echo a > a.txt; echo b > b.txt; c A; echo 1 >> a.txt; git add a.txt; echo 1 >> b.txt; git status -s; hora; git commit -m x; git status -s
echo "== ej 2"; nuevo; for f in contents cover photos; do echo $f > $f.md; done; c A; echo 1 >> contents.md; git add contents.md; echo 1 >> cover.md; echo 1 >> photos.md; git add photos.md; echo 2 >> photos.md; echo n > notes.txt; git status -s; hora; git commit -qm x; git show --stat --format=; git show main:photos.md; git status -s
echo "== ej 3 · corregido después de git add"; nuevo; echo "Welcom" > web.txt; git add web.txt; echo "Welcome" > web.txt; hora; git commit -qm "Cover"; git show main:web.txt; git status -s; hora; git commit -qam "Fix Welcome"; git show main:web.txt
echo "== ej 6 b · después del commit, lo preparado es igual que el último commit"; git ls-files -s; git ls-tree main; git diff --staged | wc -c
echo "== ej 8 · git diff no enseña un archivo nuevo ni lo ya preparado"; echo n > new.txt; echo 2 >> web.txt; git add web.txt; git diff | wc -c; git status -s
