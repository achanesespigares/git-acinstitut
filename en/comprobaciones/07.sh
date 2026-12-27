#!/usr/bin/env bash
# Lo que afirman el texto y el solucionario del capítulo 7, ejecutado. Uso:  bash en/comprobaciones/07.sh > en/comprobaciones/07.txt 2>&1
. "$(dirname "$0")/../../comprobaciones/comun.sh"; H=$D/github.git; W=$D/web
echo "== 1 · marcar el README en GitHub cuando ya tienes historia: dos principios distintos"
nuevo; pon recipe.txt Tortilla; c "First recipe"; git init -q --bare -b main "$H"; git clone -q "$H" "$W" 2>/dev/null; (cd "$W"; pon README.md "# tortilla"; c "Initial commit"; git push -q origin main)
git remote add origin "$H"; git push -u origin main 2>&1 | sed "s#$H#GITHUB#" | head -3; git pull --no-rebase origin main 2>&1 | tail -1
echo "== 3 y ejercicio 3 · qué dejan pasar los patrones"
nuevo; pon .gitignore '*.pdf' 'drafts/' '!syllabus.pdf'; mkdir -p drafts notes; touch recipe.pdf syllabus.pdf drafts/idea.txt notes/class.pdf recipe.txt
for f in recipe.pdf syllabus.pdf drafts/idea.txt notes/class.pdf recipe.txt; do git check-ignore -q "$f" && echo "$f: ignored" || echo "$f: visible"; done
echo "== 8 · por qué no me hace caso"; git check-ignore -v notes/class.pdf; git check-ignore -v syllabus.pdf; git status --short --ignored
echo "== 4 · .gitignore no afecta a lo que ya está dentro, y no borra nada"
nuevo; pon password.txt one; c "In"; pon .gitignore password.txt; c "List"; pon password.txt two; git status --short; git rm -q --cached password.txt; ls; c "Out"; pon password.txt three; git status --short; echo "(nada)"; git log --oneline -- password.txt; git show HEAD~2:password.txt
echo "   quien la recibe después: la clave está en la historia y no en la carpeta"; git clone -q . "$W-2"; ls -A "$W-2"; git -C "$W-2" show HEAD~2:password.txt
echo "   y a quien ya la tenía, al traer el cambio se le borra de la carpeta"; git clone -q . "$W-3"; git -C "$W-3" reset -q --hard HEAD~1; ls "$W-3"; git -C "$W-3" pull -q; ls "$W-3"; echo "(vacía)"
echo "== ejercicio 7 · la excepción dentro de una carpeta ignorada"; nuevo; mkdir drafts; touch drafts/good.txt drafts/bad.txt
pon .gitignore 'drafts/' '!drafts/good.txt'; echo "con drafts/:  $(git status --short -uall | tr '\n' ' ')"; pon .gitignore 'drafts/*' '!drafts/good.txt'; echo "con drafts/*: $(git status --short -uall | tr '\n' ' ')"
