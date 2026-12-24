#!/usr/bin/env bash
# Lo que afirman el texto y el solucionario del capítulo 2, ejecutado. Uso:  bash comprobaciones/02.sh > comprobaciones/02.txt
. "$(dirname "$0")/comun.sh"
echo "== 6 · -am no mete los archivos nuevos"; nuevo; echo a > receta.txt; c A; echo b >> receta.txt; echo nuevo > gazpacho.txt; hora; git commit -am "Todo"; git status -s
echo "== 7 · .gitignore"; nuevo; pon .gitignore claves.txt __pycache__/ '*.log'; echo x > claves.txt; mkdir __pycache__; echo x > __pycache__/a.pyc; echo x > error.log; echo y > receta.txt; git status -s; git add claves.txt 2>&1
echo "== 7 · si ya estaba guardado, .gitignore no lo quita"; nuevo; echo x > claves.txt; c A; echo claves.txt > .gitignore; echo z >> claves.txt; git status -s; git rm --cached claves.txt; git status -s; ls claves.txt; c B; git show main~1:claves.txt
echo "== 9 · a trozos"; nuevo; pon receta.txt Tortilla "4 huevos" leche "5 patatas" aceite cuajar servir sal; c A; pon receta.txt Tortilla "6 huevos" leche "5 patatas" aceite cuajar servir "sal gorda"; printf 's\ny\nn\n' | git add -p; echo; git status -s; echo "-- preparado"; git diff --staged -U0; echo "-- sin preparar"; git diff -U0
echo "== 9 · la lista entera"; nuevo; echo a > a; echo b > b; c A; echo aa > a; git ls-files -s; git add a; git ls-files -s
echo "== ej 1"; nuevo; echo a > a.txt; echo b > b.txt; c A; echo 1 >> a.txt; git add a.txt; echo 1 >> b.txt; git status -s; hora; git commit -m x; git status -s
echo "== ej 2"; nuevo; for f in indice portada fotos; do echo $f > $f.md; done; c A; echo 1 >> indice.md; git add indice.md; echo 1 >> portada.md; echo 1 >> fotos.md; git add fotos.md; echo 2 >> fotos.md; echo n > notas.txt; git status -s; hora; git commit -qm x; git show --stat --format=; git show main:fotos.md; git status -s
echo "== ej 3 · corregido después de git add"; nuevo; echo "Bienbenidos" > web.txt; git add web.txt; echo "Bienvenidos" > web.txt; hora; git commit -qm "Portada"; git show main:web.txt; git status -s; hora; git commit -qam "Corrige Bienvenidos"; git show main:web.txt
echo "== ej 6 b · después del commit, lo preparado es igual que el último commit"; git ls-files -s; git ls-tree main; git diff --staged | wc -c
echo "== ej 8 · git diff no enseña un archivo nuevo ni lo ya preparado"; echo n > nuevo.txt; echo 2 >> web.txt; git add web.txt; git diff | wc -c; git status -s
