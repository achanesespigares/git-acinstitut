#!/usr/bin/env bash
# Lo que afirman el texto y el solucionario del capítulo 5, ejecutado. Uso:  bash en/comprobaciones/05.sh > en/comprobaciones/05.txt
. "$(dirname "$0")/../../comprobaciones/comun.sh"
prueba(){ git merge --no-edit other 2>&1 | grep -E "CONFLICT|Merge made" ; }                # une y dice solo si choca o no
echo "== 5 · dos líneas seguidas también chocan"; seguidas(){ nuevo; pon recipe.txt Tortilla "4 eggs" "5 potatoes" salt; c A; git switch -qc other; sed -i 's/5 potatoes/3 potatoes/' recipe.txt; c B; git switch -q main; sed -i 's/4 eggs/6 eggs/' recipe.txt; c C; hora; }
seguidas; prueba; cat recipe.txt
echo "== 5 · con una línea sin tocar en medio, no"; nuevo; pon recipe.txt Tortilla "4 eggs" milk "5 potatoes" salt; c A; git switch -qc other; sed -i 's/5 potatoes/3 potatoes/' recipe.txt; c B; git switch -q main; sed -i 's/4 eggs/6 eggs/' recipe.txt; c C; hora; prueba; cat recipe.txt
echo "== 8 · con la de antes a la vista"; seguidas; git -c merge.conflictStyle=zdiff3 merge other >/dev/null; cat recipe.txt
echo "== ej 1"; nuevo; pon dinner.txt "Christmas dinner" "at 8" "bring dessert"; c A; git switch -qc ana; sed -i "s/at 8/at Ana's place/" dinner.txt; c B; git switch -q main; sed -i 's/at 8/at 9/' dinner.txt; c C; git merge ana; cat dinner.txt
echo "== ej 2 · a archivos distintos"; nuevo; echo 1 > a; echo 1 > b; c A; git switch -qc other; echo 2 > b; c B; git switch -q main; echo 2 > a; c C; hora; prueba
echo "== ej 2 · b mismo archivo, líneas lejanas"; nuevo; pon f 1 2 3 4 5 6; c A; git switch -qc other; pon f 1 2 3 4 5 six; c B; git switch -q main; pon f one 2 3 4 5 6; c C; hora; prueba
echo "== ej 2 · c la misma línea, el mismo cambio"; nuevo; pon f 1 2 3; c A; git switch -qc other; pon f 1 two 3; c B; git switch -q main; pon f 1 two 3; c C; hora; prueba
echo "== ej 2 · d la misma línea, cambios distintos"; nuevo; pon f 1 2 3; c A; git switch -qc other; pon f 1 two 3; c B; git switch -q main; pon f 1 II 3; c C; hora; prueba
echo "== ej 3 · Git deja guardar las marcas"; git diff --check; hora; git commit -qam "Merged"; git show main:f; git status -s; grep -n '^<<<<<<<\|^=======\|^>>>>>>>' f
echo "== ej 6 b · a medio unir, la historia no ha cambiado"; seguidas; git rev-parse --short main; git merge -q other; git rev-parse --short main
echo "== ej 8 · uno borra y el another cambia"; nuevo; echo 1 > gazpacho.txt; echo 1 > another; c A; git switch -qc other; echo 2 > gazpacho.txt; c B; git switch -q main; git rm -q gazpacho.txt; c C; git merge other; git status; 
echo "== 8 · una foto no se puede mezclar"; nuevo; printf 'a\0b' > photo.png; c A; git switch -qc other; printf 'a\0c' > photo.png; c B; git switch -q main; printf 'a\0d' > photo.png; c C; git merge other; tr '\0' '-' < photo.png; echo; git restore --theirs photo.png; tr '\0' '-' < photo.png; echo; git add photo.png; hora; git commit --no-edit
