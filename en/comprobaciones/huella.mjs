// Los identificadores que calcula widgets/huella.mjs, sin tocar nada, tienen que ser los que dio Git.   node en/comprobaciones/huella.mjs
import { readFileSync, readdirSync } from "node:fs"; import { cadena } from "../_obra/widgets/huella.mjs";
let mal = 0, n = 0;
for (const f of readdirSync("en/datos/historias").filter(f => f.endsWith(".json"))) {
  const D = JSON.parse(readFileSync("en/datos/historias/" + f)), S = D.commits;
  if (!S.every((c, i) => c.padres.length === (i ? 1 : 0) && (!i || c.padres[0] === S[i - 1].id))) continue;   // solo las historias en fila
  const ids = await cadena(S.map(c => ({ ...c, autor: "Ada", mensaje: c.crudo.slice(c.crudo.indexOf("\n\n") + 2) }))), ok = ids.every((x, i) => x === S[i].id); n += S.length; if (!ok) { mal++; console.log("MAL", f, ids); }
}
console.log(n + " identificadores calculados; " + (mal ? mal + " historias mal" : "todos coinciden con los de Git")); process.exit(mal);
