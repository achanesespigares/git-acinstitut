#!/usr/bin/env bash
# Lo que afirman el texto y el solucionario del capítulo 8, ejecutado. Uso:  bash comprobaciones/08.sh > comprobaciones/08.txt 2>&1
. "$(dirname "$0")/comun.sh"; H=$D/github.git; B=$D/bruno; sin(){ sed -e "s#$H#GITHUB#g" -e "s#$D#…#g"; }
dos(){ nuevo; pon receta.txt Tortilla "4 huevos" "5 patatas" sal; c "Más patatas"; rm -rf "$H" "$B"; git init -q --bare -b main "$H"; git remote add origin "$H"; git push -q -u origin main; git clone -q "$H" "$B"; }
suya(){ (cd "$B"; echo "1 cebolla" >> receta.txt; c "Con cebolla"; git push -q); }
echo "== 2 · mirar antes de traer"; dos; suya; git status -sb; git fetch -q; git status -sb; git log --oneline main..origin/main; git diff main origin/main | tail -5; echo "la carpeta, igual:"; tail -1 receta.txt
echo "== 2 · pull es fetch y merge"; git pull -q; tail -1 receta.txt; git status -sb
echo "== 3 · con pull.rebase=false, git pull basta"; dos; suya; sed -i 's/4 huevos/6 huevos/' receta.txt; c "Más huevos"; git push 2>&1 | sin | head -2; git config pull.rebase false; hora; git pull -q --no-edit && echo "ha unido"; git log --oneline | wc -l; git push -q && echo "ahora sí"
echo "== ejercicio 5 · dos por enviar y uno por traer"; dos; suya; echo a >> receta2.txt; c uno; echo b >> receta2.txt; c dos; git fetch -q; git status | sed -n 2,3p; git config pull.rebase false; hora; git pull -q --no-edit; git push -q; git status -sb
echo "== 4 · qué no viaja"; dos; git switch -qc fotos; echo foto > foto.txt; c "Fotos"; git switch -q main; echo x >> receta.txt; git stash -q; echo y >> receta.txt; git config core.editor nano; git push origin main 2>&1 | sin
git clone -q "$H" "$B-2"; cd "$B-2"; echo "ramas:"; git branch -a; echo "cajón: $(git stash list | wc -l) · reflog: $(git reflog | wc -l) línea · editor: $(git config --local core.editor || echo ninguno)"; tail -1 receta.txt
echo "== 9 · lo que guarda GitHub, y dónde está origin/main"; cd "$D/r"; ls "$H" | tr '\n' ' '; echo; git rev-parse --short origin/main; cut -c1-7 .git/refs/remotes/origin/main
echo "== clonar trae la historia entera"; git -C "$B" log --oneline; git -C "$B" rev-list --count HEAD
echo "== ejercicio 7 · la resta de conjuntos"; dos; suya; echo a > e.txt; c E; echo b > f.txt; c F; git fetch -q; echo "tuyos y no de GitHub: $(git rev-list --count origin/main..main) · de GitHub y no tuyos: $(git rev-list --count main..origin/main)"
