#!/usr/bin/env bash
# Lo que afirman el texto y el solucionario del capítulo 7, ejecutado. Uso:  bash comprobaciones/07.sh > comprobaciones/07.txt 2>&1
. "$(dirname "$0")/comun.sh"; H=$D/github.git; W=$D/web
echo "== 1 · marcar el README en GitHub cuando ya tienes historia: dos principios distintos"
nuevo; pon receta.txt Tortilla; c "Primera receta"; git init -q --bare -b main "$H"; git clone -q "$H" "$W" 2>/dev/null; (cd "$W"; pon README.md "# tortilla"; c "Initial commit"; git push -q origin main)
git remote add origin "$H"; git push -u origin main 2>&1 | sed "s#$H#GITHUB#" | head -3; git pull --no-rebase origin main 2>&1 | tail -1
echo "== 3 y ejercicio 3 · qué dejan pasar los patrones"
nuevo; pon .gitignore '*.pdf' 'borradores/' '!programa.pdf'; mkdir -p borradores notas; touch receta.pdf programa.pdf borradores/idea.txt notas/apuntes.pdf receta.txt
for f in receta.pdf programa.pdf borradores/idea.txt notas/apuntes.pdf receta.txt; do git check-ignore -q "$f" && echo "$f: ignorado" || echo "$f: se ve"; done
echo "== 8 · por qué no me hace caso"; git check-ignore -v notas/apuntes.pdf; git check-ignore -v programa.pdf; git status --short --ignored
echo "== 4 · .gitignore no afecta a lo que ya está dentro, y no borra nada"
nuevo; pon clave.txt uno; c "Dentro"; pon .gitignore clave.txt; c "Lista"; pon clave.txt dos; git status --short; git rm -q --cached clave.txt; ls; c "Fuera"; pon clave.txt tres; git status --short; echo "(nada)"; git log --oneline -- clave.txt; git show HEAD~2:clave.txt
echo "   quien la recibe después: la clave está en la historia y no en la carpeta"; git clone -q . "$W-2"; ls -A "$W-2"; git -C "$W-2" show HEAD~2:clave.txt
echo "   y a quien ya la tenía, al traer el cambio se le borra de la carpeta"; git clone -q . "$W-3"; git -C "$W-3" reset -q --hard HEAD~1; ls "$W-3"; git -C "$W-3" pull -q; ls "$W-3"; echo "(vacía)"
echo "== ejercicio 7 · la excepción dentro de una carpeta ignorada"; nuevo; mkdir borradores; touch borradores/bueno.txt borradores/malo.txt
pon .gitignore 'borradores/' '!borradores/bueno.txt'; echo "con borradores/:  $(git status --short -uall | tr '\n' ' ')"; pon .gitignore 'borradores/*' '!borradores/bueno.txt'; echo "con borradores/*: $(git status --short -uall | tr '\n' ' ')"
