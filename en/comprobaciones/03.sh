#!/usr/bin/env bash
# Lo que afirman el texto y el solucionario del capítulo 3, ejecutado. Uso:  bash en/comprobaciones/03.sh > en/comprobaciones/03.txt
# GIT=/ruta/a/git para probar otra versión.
set -u; G=${GIT:-git}; D=$(mktemp -d); trap 'rm -rf "$D"' EXIT
export HOME=$D GIT_CONFIG_NOSYSTEM=1 GIT_CONFIG_GLOBAL=/dev/null LC_ALL=C.UTF-8 TZ=Europe/Madrid GIT_AUTHOR_NAME=Ada GIT_AUTHOR_EMAIL=ada@example.com GIT_COMMITTER_NAME=Ada GIT_COMMITTER_EMAIL=ada@example.com
n=0; nuevo(){ cd "$D"; rm -rf "$D/r"; $G init -q -b main "$@" "$D/r"; cd "$D/r"; n=0; }
c(){ n=$((n+1)); export GIT_AUTHOR_DATE="2027-01-11T0$n:00:00+01:00" GIT_COMMITTER_DATE="2027-01-11T0$n:00:00+01:00"; echo "$1" >> notes.txt; $G add notes.txt; $G commit -qm "$1"; }
g(){ $G log --oneline --graph --all --decorate; }

echo "== 1 · cuántos commits y dónde está cada nombre"; nuevo; c A; $G branch x; c B; $G switch -q x; c C; g
echo "== 2 · un solo paso"; nuevo; c A; $G switch -c no-salt 2>&1; $G branch
echo "== 4 · leer el dibujo"; nuevo; c "Cover"; c "Table of contents"; $G switch -qc photos; c "Photos"; $G switch -q main; c "Fix the table of contents"; $G switch -q photos; g
echo "== 8 · contar hacia atrás"; for r in main~1 photos~1 main~2 photos~2; do echo "$r = $($G log -1 --format='%h %s' $r)"; done
echo "== 5 · commit en main que iba en otra rama"; nuevo; c A; c B; c "New section"; $G switch -qc section; $G branch -f main main~1; g
echo "== 5 · con la rama en la mano no se puede mover"; $G branch -f section main 2>&1 | sed "s|$D|…|"
echo "== 6c · dos nombres, un commit"; nuevo; c A; $G branch other; $G rev-parse --short main; $G rev-parse --short other
echo "== 6a · lo que ocupa una rama"; wc -c < .git/refs/heads/other
echo "== 7 · sin rama"; $G switch -q --detach main; echo "[$($G branch --show-current)]"; $G status | head -1; cat .git/HEAD
echo "== cambiar de rama con cambios que chocan"; nuevo; c A; $G switch -qc other; c B; echo encima >> notes.txt; $G switch main 2>&1
echo "== apartado 7 · como en Git 3.0 (hace falta 2.45 o posterior)"; cd "$D"; o=--ref-storage-format=reftable; $G init -q $o "$D/z" 2>/dev/null || o=--ref-format=reftable
nuevo $o --object-format=sha256; c A; cat .git/HEAD .git/refs/heads; echo; $G symbolic-ref HEAD; $G rev-parse main; $G rev-parse --short main
