#!/usr/bin/env bash
# Lo que afirman el texto y el solucionario del capítulo 15, ejecutado. Uso:  bash en/comprobaciones/15.sh > en/comprobaciones/15.txt
. "$(dirname "$0")/../../comprobaciones/comun.sh"
corto(){ sed "s#$D#~#g"; }
base(){ nuevo; rm -rf "$D"/agent*; pon recipe.txt Tortilla "4 eggs" "5 potatoes" oil salt; pon .gitignore .env; c "First recipe"; }
echo "== 2 · tu cambio sin guardar no llega a la carpeta nueva"; base; pon recipe.txt Tortilla "6 eggs" "5 potatoes" oil salt; git worktree add -q ../agent -b agent/oil; sed -sn 2p recipe.txt ../agent/recipe.txt
echo "== 7 · en la segunda carpeta, .git es un archivo"; cat ../agent/.git | corto; test -f ../agent/.git && echo "es un archivo"
echo "== 7 · git worktree list"; git worktree list | corto
echo "== 7 · la misma rama no puede estar en las dos"; git switch agent/oil 2>&1 | corto
echo "== 7 · lo que no se guarda en Git no viaja"; echo "KEY=0000" > .env; git worktree add -q ../agent2 -b agent/other; ls -A ../agent2 | tr '\n' ' '; echo
echo "== 7 · lo apartado con stash se ve desde las dos"; git stash -q; git -C ../agent stash list; git stash pop -q
echo "== 7 · quitar una carpeta con cambios sin guardar"; echo pepper >> ../agent/recipe.txt; git worktree remove ../agent 2>&1 | corto
echo "== 8 · dos agents, la misma línea: choca al unir, no antes"; base; for n in one two; do git worktree add -q ../agent-$n -b agent/$n; done
(cd ../agent-one; pon recipe.txt Tortilla "4 eggs" "5 potatoes" "200 ml of oil" salt; git commit -qam "One"); (cd ../agent-two; pon recipe.txt Tortilla "4 eggs" "5 potatoes" "150 ml of oil" salt; git commit -qam "Two"); git merge -q agent/one; git merge agent/two 2>&1; git merge --abort
echo "== ej 5 · borrar la carpeta a mano"; rm -rf ../agent-one; git worktree list | corto; git worktree prune; git worktree list | corto
echo "== ej 7 · la carpeta se quita, la rama se queda"; git worktree remove ../agent-two; git branch
