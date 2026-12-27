#!/usr/bin/env bash
# Lo que afirman el texto y el solucionario del capítulo 20, ejecutado. Uso:  bash en/comprobaciones/20.sh > en/comprobaciones/20.txt
. "$(dirname "$0")/../../comprobaciones/comun.sh"
echo "== 4 · la fecha es un texto"; nuevo; pon hello.txt hello; git add .; GIT_AUTHOR_DATE= GIT_COMMITTER_DATE="1995-06-01T10:00:00+02:00" git commit -qm "My first program" --date="1995-06-01T10:00:00+02:00"; git log --format="%ad · %s" --date=short
echo "== 5 · el correo viaja en cada commit"; git log -1 --format="%an <%ae>"
echo "== 5 · otro correo, a partir de ahora"; env -u GIT_AUTHOR_EMAIL -u GIT_COMMITTER_EMAIL -u GIT_AUTHOR_NAME -u GIT_COMMITTER_NAME bash -c 'git config user.name Ada; git config user.email 1234567+ada@users.noreply.github.com; echo bye >> hello.txt; git commit -qam "A change"; git log --format="%ae"'
