#!/usr/bin/env bash
# Lo que afirman el texto y el solucionario del capítulo 17, ejecutado. Uso:  bash comprobaciones/17.sh > comprobaciones/17.txt
# (los cierres del visualizador los comprueba herramientas/agente.py cierres --comprobar)
. "$(dirname "$0")/comun.sh"
base(){ nuevo; pon receta.txt Tortilla "4 huevos" sal; c "Primera receta"; rm -rf "$D/hub.git"; git init -q --bare -b main "$D/hub.git"; git remote add origin "$D/hub.git"; git push -q -u origin main; }
echo "== 7 · un hook que no deja enviar a main"; base; mkdir ganchos; cat > ganchos/pre-push <<'H'
#!/bin/sh
while read de id a otro; do
  [ "$a" = refs/heads/main ] && echo "A main, con un pull request" && exit 1
done
exit 0
H
chmod +x ganchos/pre-push; git config core.hooksPath ganchos; pon receta.txt Tortilla "6 huevos" sal; c "Dos huevos más"; git push 2>&1 | sed "s#$D#~#g"
echo "== 7 · a otra rama, sí"; git switch -qc mas-huevos; git push -q origin mas-huevos && echo "enviada"; git switch -q main
echo "== 7 · y se salta con dos palabras"; git push -q --no-verify && echo "enviado a main"; git ls-remote origin main | cut -c1-7; git rev-parse --short HEAD
echo "== 7 · los hooks no viajan al clonar"; base; printf '#!/bin/sh\nexit 1\n' > .git/hooks/pre-commit; chmod +x .git/hooks/pre-commit; git clone -q "$D/hub.git" "$D/copia"; ls "$D/copia/.git/hooks" | grep -v sample | wc -l; rm -rf "$D/copia"
echo "== 8 · una regla que mira cómo empieza la orden"; for o in "git push origin main" "git -C . push origin main" "git log"; do case "$o" in "git push "*) echo "no    $o";; *) echo "pasa  $o";; esac; done
