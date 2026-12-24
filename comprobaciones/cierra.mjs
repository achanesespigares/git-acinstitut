// La regla del capítulo 10 con los ejemplos de docs.github.com y los del texto. Uso:  node comprobaciones/cierra.mjs
import { cierra } from "../widgets/cierra.mjs";
const T = { "Closes #10": "#10", "Fixes octo-org/octo-repo#100": "octo-org/octo-repo#100", "Resolves #10, resolves #123, resolves octo-org/octo-repo#100": "#10 #123 octo-org/octo-repo#100", "Closes: #10": "#10", "CLOSES #10": "#10", "CLOSES: #10": "#10",
  "close #1 closed #2 fix #3 fixes #4 fixed #5 resolve #6 resolved #7": "#1 #2 #3 #4 #5 #6 #7", "Fixes #3, #5": "#3", "Fixes #3, fixes #5": "#3 #5", "Cierra #3": "", "Arregla lo del #3": "", "Prefixes #4": "", "Como dijimos en el #3": "" };
let mal = 0; for (const [t, e] of Object.entries(T)) { const r = cierra(t).join(" "), ok = r === e; mal += !ok; console.log(ok ? "bien" : "MAL ", "·", t, "→", r || "ninguno"); } process.exit(mal ? 1 : 0);
