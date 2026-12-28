#!/usr/bin/env bash
# Lo que afirma el capítulo 18 en inglés, con MyST 1.15.0.   MYST=/ruta/a/myst bash en/comprobaciones/18.sh > en/comprobaciones/18.txt
M=${MYST:-myst}; D=$(mktemp -d); trap 'rm -rf "$D"' EXIT; mkdir "$D/recipes"; cd "$D/recipes" || exit 1
b(){ timeout 120 setsid "$M" build --html "$@" > ../o.txt 2>&1 </dev/null; echo "sale con un $?"; grep -E "📖|⛔|📚" ../o.txt | grep -v "^  - " | sed 's/ in [0-9.]* m*s//' | sed "s#$D#~#g" | awk '!v[$0]++'; }
echo "== 1 · myst init solo escribe .gitignore dentro de un repositorio de Git"
for g in sin con; do mkdir "$D/$g"; cd "$D/$g"; [ $g = con ] && git init -qb main; timeout 40 setsid "$M" init >/dev/null 2>&1 </dev/null; echo "$g git init: $(ls -A | grep -v '^.git$' | tr '\n' ' ')"; done; cd "$D/recipes"
printf '# Home recipes\n\nThe ones we make on Sundays.\n' > index.md; printf '# Tortilla\n\nFour eggs.\n' > tortilla.md; printf '# Croquettes\n\nMakes thirty.\n' > croquettes.md; printf '# Gazpacho\n\nTomatoes.\n' > gazpacho.md
conf(){ printf 'version: 1\nproject:\n  title: Home recipes\n%ssite:\n  template: book-theme\n' "$1" > myst.yml; }
L=$'  toc:\n    - file: index.md\n    - file: tortilla.md\n    - file: croquettes.md\n'
echo "== ej 2 · sin toc, el gazpacho sale entre las croquetas y la tortilla"; conf ""; b
echo "== ej 2 · con toc y sin apuntarlo, no sale"; conf "$L"; b
echo "== ej 3a · la lista cita uno que no existe: avisa y sigue, también con --strict"; conf "$L"$'    - file: missing.md\n'; b --strict; conf "$L"
echo "== ej 3c · falta una imagen: avisa, y con --strict termina mal"; printf '\n```{figure} no.png\nA figure\n```\n' >> tortilla.md; b; b --strict; printf '# Tortilla\n\nFour eggs.\n' > tortilla.md
echo "== ej 7 · un enlace a un borrador: no avisa, y el borrador se publica tal cual"; printf '# Paella\n\n**Draft**\n' > paella.md; printf '\nWait for [the paella](paella.md).\n' >> index.md; b --strict --check-links; cat "$(find _build/html -name 'paella*.md')"
