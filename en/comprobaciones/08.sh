#!/usr/bin/env bash
# Lo que afirman el texto y el solucionario del capítulo 8, ejecutado. Uso:  bash en/comprobaciones/08.sh > en/comprobaciones/08.txt 2>&1
. "$(dirname "$0")/../../comprobaciones/comun.sh"; H=$D/github.git; B=$D/bruno; sin(){ sed -e "s#$H#GITHUB#g" -e "s#$D#…#g"; }
dos(){ nuevo; pon recipe.txt Tortilla "4 eggs" "5 potatoes" salt; c "More potatoes"; rm -rf "$H" "$B"; git init -q --bare -b main "$H"; git remote add origin "$H"; git push -q -u origin main; git clone -q "$H" "$B"; }
suya(){ (cd "$B"; echo "1 onion" >> recipe.txt; c "With onion"; git push -q); }
echo "== 2 · mirar antes de traer"; dos; suya; git status -sb; git fetch -q; git status -sb; git log --oneline main..origin/main; git diff main origin/main | tail -5; echo "la carpeta, igual:"; tail -1 recipe.txt
echo "== 2 · pull es fetch y merge"; git pull -q; tail -1 recipe.txt; git status -sb
echo "== 3 · con pull.rebase=false, git pull basta"; dos; suya; sed -i 's/4 eggs/6 eggs/' recipe.txt; c "More eggs"; git push 2>&1 | sin | head -2; git config pull.rebase false; hora; git pull -q --no-edit && echo "ha unido"; git log --oneline | wc -l; git push -q && echo "ahora sí"
echo "== ejercicio 5 · dos por enviar y uno por traer"; dos; suya; echo a >> recipe2.txt; c one; echo b >> recipe2.txt; c two; git fetch -q; git status | sed -n 2,3p; git config pull.rebase false; hora; git pull -q --no-edit; git push -q; git status -sb
echo "== 4 · qué no viaja"; dos; git switch -qc photos; echo photo > photo.txt; c "Photos"; git switch -q main; echo x >> recipe.txt; git stash -q; echo y >> recipe.txt; git config core.editor nano; git push origin main 2>&1 | sin
git clone -q "$H" "$B-2"; cd "$B-2"; echo "ramas:"; git branch -a; echo "cajón: $(git stash list | wc -l) · reflog: $(git reflog | wc -l) línea · editor: $(git config --local core.editor || echo ninguno)"; tail -1 recipe.txt
echo "== 9 · lo que guarda GitHub, y dónde está origin/main"; cd "$D/r"; ls "$H" | tr '\n' ' '; echo; git rev-parse --short origin/main; cut -c1-7 .git/refs/remotes/origin/main
echo "== clonar trae la historia entera"; git -C "$B" log --oneline; git -C "$B" rev-list --count HEAD
echo "== ejercicio 7 · la resta de conjuntos"; dos; suya; echo a > e.txt; c E; echo b > f.txt; c F; git fetch -q; echo "tuyos y no de GitHub: $(git rev-list --count origin/main..main) · de GitHub y no tuyos: $(git rev-list --count main..origin/main)"
