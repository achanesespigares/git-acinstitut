#!/usr/bin/env bash
# Lo que afirman el texto y el solucionario del capítulo 5, ejecutado. Uso:  bash comprobaciones/05.sh > comprobaciones/05.txt
. "$(dirname "$0")/comun.sh"
prueba(){ git merge --no-edit otra 2>&1 | grep -E "CONFLICT|Merge made" ; }                # une y dice solo si choca o no
echo "== 5 · dos líneas seguidas también chocan"; seguidas(){ nuevo; pon receta.txt Tortilla "4 huevos" "5 patatas" sal; c A; git switch -qc otra; sed -i 's/5 patatas/3 patatas/' receta.txt; c B; git switch -q main; sed -i 's/4 huevos/6 huevos/' receta.txt; c C; hora; }
seguidas; prueba; cat receta.txt
echo "== 5 · con una línea sin tocar en medio, no"; nuevo; pon receta.txt Tortilla "4 huevos" leche "5 patatas" sal; c A; git switch -qc otra; sed -i 's/5 patatas/3 patatas/' receta.txt; c B; git switch -q main; sed -i 's/4 huevos/6 huevos/' receta.txt; c C; hora; prueba; cat receta.txt
echo "== 8 · con la de antes a la vista"; seguidas; git -c merge.conflictStyle=zdiff3 merge otra >/dev/null; cat receta.txt
echo "== ej 1"; nuevo; pon cena.txt "Cena de Navidad" "a las 8" "traed postre"; c A; git switch -qc ana; sed -i 's/a las 8/en casa de Ana/' cena.txt; c B; git switch -q main; sed -i 's/a las 8/a las 9/' cena.txt; c C; git merge ana; cat cena.txt
echo "== ej 2 · a archivos distintos"; nuevo; echo 1 > a; echo 1 > b; c A; git switch -qc otra; echo 2 > b; c B; git switch -q main; echo 2 > a; c C; hora; prueba
echo "== ej 2 · b mismo archivo, líneas lejanas"; nuevo; pon f 1 2 3 4 5 6; c A; git switch -qc otra; pon f 1 2 3 4 5 seis; c B; git switch -q main; pon f uno 2 3 4 5 6; c C; hora; prueba
echo "== ej 2 · c la misma línea, el mismo cambio"; nuevo; pon f 1 2 3; c A; git switch -qc otra; pon f 1 dos 3; c B; git switch -q main; pon f 1 dos 3; c C; hora; prueba
echo "== ej 2 · d la misma línea, cambios distintos"; nuevo; pon f 1 2 3; c A; git switch -qc otra; pon f 1 dos 3; c B; git switch -q main; pon f 1 II 3; c C; hora; prueba
echo "== ej 3 · Git deja guardar las marcas"; git diff --check; hora; git commit -qam "Unido"; git show main:f; git status -s; grep -n '^<<<<<<<\|^=======\|^>>>>>>>' f
echo "== ej 6 b · a medio unir, la historia no ha cambiado"; seguidas; git rev-parse --short main; git merge -q otra; git rev-parse --short main
echo "== ej 8 · uno borra y el otro cambia"; nuevo; echo 1 > gazpacho.txt; echo 1 > otro; c A; git switch -qc otra; echo 2 > gazpacho.txt; c B; git switch -q main; git rm -q gazpacho.txt; c C; git merge otra; git status; 
echo "== 8 · una foto no se puede mezclar"; nuevo; printf 'a\0b' > foto.png; c A; git switch -qc otra; printf 'a\0c' > foto.png; c B; git switch -q main; printf 'a\0d' > foto.png; c C; git merge otra; tr '\0' '-' < foto.png; echo; git restore --theirs foto.png; tr '\0' '-' < foto.png; echo; git add foto.png; hora; git commit --no-edit
