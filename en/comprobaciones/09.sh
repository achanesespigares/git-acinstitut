#!/usr/bin/env bash
# Lo que afirman el texto y el solucionario del capítulo 9, ejecutado. Uso:  bash en/comprobaciones/09.sh > en/comprobaciones/09.txt 2>&1
. "$(dirname "$0")/../../comprobaciones/comun.sh"
pr(){ nuevo; pon recipe.txt Tortilla "4 eggs" "5 potatoes" salt; c "Recipe"; git switch -qc pepper; echo "1 bell pepper" >> recipe.txt; c "With bell pepper"; sed -i 's/1 bell pepper/half a bell pepper/' recipe.txt; c "Just half"; git switch -q main; sed -i 's/4 eggs/6 eggs/' recipe.txt; c "More eggs"; }
echo "== 5 · la misma receta con las tres maneras, y cuántos commits enseña main"
pr; hora; git merge -q --no-ff -m "Merge pull request #1" pepper; echo "merge:  $(git rev-parse --short main:recipe.txt) · $(git rev-list --count main) commits · padres de la punta: $(git log -1 --format=%p | wc -w)"
pr; hora; git merge -q --squash pepper >/dev/null; git commit -qm "With bell pepper (#1)"; echo "squash: $(git rev-parse --short main:recipe.txt) · $(git rev-list --count main) commits · padres de la punta: $(git log -1 --format=%p | wc -w)"
pr; hora; git cherry-pick main..pepper >/dev/null 2>&1; echo "rebase: $(git rev-parse --short main:recipe.txt) · $(git rev-list --count main) commits · padres de la punta: $(git log -1 --format=%p | wc -w)"
echo "== 3 · main...rama: lo que ha hecho la rama desde que se separó, no lo que ha cambiado main"
pr; echo "tres puntos:"; git diff main...pepper | grep '^[-+][^-+]'; echo "dos puntos:"; git diff main..pepper | grep '^[-+][^-+]'
echo "== ejercicio 7 · seguir en la rama después de un squash: main no sabe que ya tiene esos commits"
pr; hora; git merge -q --squash pepper >/dev/null; git commit -qm "With bell pepper (#1)"; git log --oneline main..pepper; git switch -q pepper; sed -i 's/half a bell pepper/a quarter of a bell pepper/' recipe.txt; c "Less"; git switch -q main; hora; git merge --no-edit pepper 2>&1 | tail -2
