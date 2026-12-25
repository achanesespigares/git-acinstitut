#!/usr/bin/env bash
# Lo que afirman el texto y el solucionario del capítulo 15, ejecutado. Uso:  bash comprobaciones/15.sh > comprobaciones/15.txt
. "$(dirname "$0")/comun.sh"
corto(){ sed "s#$D#~#g"; }
base(){ nuevo; rm -rf "$D"/agente*; pon receta.txt Tortilla "4 huevos" "5 patatas" aceite sal; pon .gitignore .env; c "Primera receta"; }
echo "== 2 · tu cambio sin guardar no llega a la carpeta nueva"; base; pon receta.txt Tortilla "6 huevos" "5 patatas" aceite sal; git worktree add -q ../agente -b agente/aceite; sed -sn 2p receta.txt ../agente/receta.txt
echo "== 7 · en la segunda carpeta, .git es un archivo"; cat ../agente/.git | corto; test -f ../agente/.git && echo "es un archivo"
echo "== 7 · git worktree list"; git worktree list | corto
echo "== 7 · la misma rama no puede estar en las dos"; git switch agente/aceite 2>&1 | corto
echo "== 7 · lo que no se guarda en Git no viaja"; echo "CLAVE=0000" > .env; git worktree add -q ../agente2 -b agente/otra; ls -A ../agente2 | tr '\n' ' '; echo
echo "== 7 · lo apartado con stash se ve desde las dos"; git stash -q; git -C ../agente stash list; git stash pop -q
echo "== 7 · quitar una carpeta con cambios sin guardar"; echo pimienta >> ../agente/receta.txt; git worktree remove ../agente 2>&1 | corto
echo "== 8 · dos agentes, la misma línea: choca al unir, no antes"; base; for n in uno dos; do git worktree add -q ../agente-$n -b agente/$n; done
(cd ../agente-uno; pon receta.txt Tortilla "4 huevos" "5 patatas" "200 ml de aceite" sal; git commit -qam "Uno"); (cd ../agente-dos; pon receta.txt Tortilla "4 huevos" "5 patatas" "150 ml de aceite" sal; git commit -qam "Dos"); git merge -q agente/uno; git merge agente/dos 2>&1; git merge --abort
echo "== ej 5 · borrar la carpeta a mano"; rm -rf ../agente-uno; git worktree list | corto; git worktree prune; git worktree list | corto
echo "== ej 7 · la carpeta se quita, la rama se queda"; git worktree remove ../agente-dos; git branch
