#!/usr/bin/env bash
# Lo que afirman el texto y el solucionario del capítulo 9, ejecutado. Uso:  bash comprobaciones/09.sh > comprobaciones/09.txt 2>&1
. "$(dirname "$0")/comun.sh"
pr(){ nuevo; pon receta.txt Tortilla "4 huevos" "5 patatas" sal; c "Receta"; git switch -qc verde; echo "1 pimiento" >> receta.txt; c "Con pimiento"; sed -i 's/1 pimiento/medio pimiento/' receta.txt; c "Solo medio"; git switch -q main; sed -i 's/4 huevos/6 huevos/' receta.txt; c "Más huevos"; }
echo "== 5 · la misma receta con las tres maneras, y cuántos commits enseña main"
pr; hora; git merge -q --no-ff -m "Merge pull request #1" verde; echo "merge:  $(git rev-parse --short main:receta.txt) · $(git rev-list --count main) commits · padres de la punta: $(git log -1 --format=%p | wc -w)"
pr; hora; git merge -q --squash verde >/dev/null; git commit -qm "Con pimiento (#1)"; echo "squash: $(git rev-parse --short main:receta.txt) · $(git rev-list --count main) commits · padres de la punta: $(git log -1 --format=%p | wc -w)"
pr; hora; git cherry-pick main..verde >/dev/null 2>&1; echo "rebase: $(git rev-parse --short main:receta.txt) · $(git rev-list --count main) commits · padres de la punta: $(git log -1 --format=%p | wc -w)"
echo "== 3 · main...rama: lo que ha hecho la rama desde que se separó, no lo que ha cambiado main"
pr; echo "tres puntos:"; git diff main...verde | grep '^[-+][^-+]'; echo "dos puntos:"; git diff main..verde | grep '^[-+][^-+]'
echo "== ejercicio 7 · seguir en la rama después de un squash: main no sabe que ya tiene esos commits"
pr; hora; git merge -q --squash verde >/dev/null; git commit -qm "Con pimiento (#1)"; git log --oneline main..verde; git switch -q verde; sed -i 's/medio pimiento/un cuarto de pimiento/' receta.txt; c "Menos"; git switch -q main; hora; git merge --no-edit verde 2>&1 | tail -2
