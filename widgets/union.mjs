// union.mjs · Unir tres versiones línea a línea: la de antes y los dos cambios (libro de Git · AC Institut)
// La regla es la de Git: si solo ha cambiado un lado, gana ese; si han cambiado los dos y no dicen lo mismo, pregunta. (Git compara además trozos de líneas seguidas: capítulo 5.)
// comprobaciones/union.py une de verdad las versiones de cada capítulo y comprueba que Git hace lo mismo.
// Directiva: {"ramas":["main","cebolla"],"antes":["…"],"una":["…"],"otra":["…"],"titulo":"…","etiqueta":"…","idea":"…"}
import { esc, lee, avanza, compara } from "./base.mjs";
const CSS = `
.un-t{ display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); border:2px solid var(--tinta); } .un-t > *{ padding:7px 9px; border-bottom:1px solid var(--fila); min-width:0; overflow-wrap:break-word; font:500 14px/1.4 var(--mono); min-height:38px; } .un-t .c{ background:var(--tinta); color:#fff; font:600 13px/1.3 var(--titulo); border:0; min-height:0; } .un-t .c.r{ background:var(--acento); } @container (max-width:560px){ .un-t > *{ padding:7px 5px; font-size:12.5px; } .un-t .c{ font-size:12px; } }
.un-t .cam{ background:var(--verdef); } .un-t .cam.no{ text-decoration:line-through; } .un-t .va{ box-shadow:inset 0 3px 0 var(--acento), inset 0 -3px 0 var(--acento); } .un-t .choca{ background:#FBE3E3; color:#A3141F; font-weight:600; } .un-t .res{ background:var(--suave); } .un-t .nada{ color:var(--banda); font:400 13px/1.5 var(--texto); }
`;
// Para cada línea de antes, en qué se ha convertido en este lado; y qué líneas han aparecido detrás de ella
function lado(a, b) {
  const L = a.map(x => x), N = Array.from({ length: a.length + 1 }, () => []); let i = 0, hueco = [];
  for (const [t, x] of compara(a, b)) if (t === "") { i++; hueco = []; } else if (t === "menos") { L[i] = null; hueco.push(i++); } else if (hueco.length) L[hueco.shift()] = x; else N[i].push(x);
  return { L, N };
}
export function filas({ antes, una, otra }) {
  const A = lado(antes, una), B = lado(antes, otra), F = [];
  const mete = i => { const a = A.N[i], b = B.N[i]; if (!a.length && !b.length) return; if (a.length && b.length && a.join() !== b.join()) return F.push({ antes: null, una: a.join("\n"), otra: b.join("\n"), que: "choca" }); (a.length ? a : b).forEach(x => F.push({ antes: null, una: a.length ? x : null, otra: b.length ? x : null, res: x, que: a.length && b.length ? "igual" : a.length ? "una" : "otra", nueva: true })); };
  antes.forEach((x, i) => { mete(i); const a = A.L[i], b = B.L[i]; F.push({ antes: x, una: a, otra: b, ...(a === x && b === x ? { que: "nadie", res: x } : a === b ? { que: "igual", res: a } : b === x ? { que: "una", res: a } : a === x ? { que: "otra", res: b } : { que: "choca" }) }); });
  mete(antes.length); return F;
}
function monta(C, el) {
  const F = filas(C), [u, o] = C.ramas, gana = (f, r) => (f.antes === null ? "Antes no estaba. Solo la ha puesto `" + r + "`" : f.res === null ? "Antes estaba. Solo la ha quitado `" + r + "`" : "Antes, «" + f.antes + "». Solo la ha cambiado `" + r + "`") + ", así que **gana su cambio**" + (f.res === null ? ": la línea se va." : ": «" + f.res + "».");
  const O = { nadie: "Se queda como estaba", una: "Gana el cambio de " + u, otra: "Gana el cambio de " + o, igual: "Los dos dicen lo mismo", choca: "Git no puede decidir" };
  const nota = k => { if (!k) return "Tres listas. La primera es la del último commit que comparten las dos ramas. Avanza línea a línea y decide con ella delante."; const f = F[k - 1]; return { nadie: "Nadie ha tocado esta línea. Se queda.", igual: "Los dos han hecho el mismo cambio. No hay nada que decidir.", una: gana(f, u), otra: gana(f, o), choca: "Han cambiado los dos, y cada uno dice una cosa. **Git no puede saber cuál quieres, y pregunta.**" }[f.que]; };
  avanza(el, C, "union·" + C.titulo, {
    n: F.length + 1, css: CSS, nota, dentro: '<div class="un-t" role="table"></div>', opciones: () => O, acierto: k => new Set([F[k - 1].que]), pregunta: () => "Mira la línea marcada. ¿Qué hace Git con ella?",
    pinta(q, k, tapado) {
      const c = (x, f, va) => '<span class="' + (x !== f.antes ? "cam " : "") + (x === null && f.antes !== null ? "no " : "") + (va ? "va " : "") + (x === null && f.antes === null ? "nada" : "") + '">' + esc(x === null ? f.antes === null ? "" : f.antes : x) + "</span>";
      q(".un-t").innerHTML = '<span class="c">Antes</span><span class="c">' + esc(u) + '</span><span class="c">' + esc(o) + '</span><span class="c r">Unido</span>' + F.map((f, i) => { const va = i === k - 1, ya = i < k - 1 || va && !tapado; return '<span class="' + (va ? "va " : "") + (f.antes === null ? "nada" : "") + '">' + (f.antes === null ? "(no estaba)" : esc(f.antes)) + "</span>" + c(f.una, f, va) + c(f.otra, f, va) + '<span class="' + (va ? "va " : "") + (ya ? f.que === "choca" ? "choca" : "res" : "") + '">' + (ya ? f.que === "choca" ? "¿?" : f.res === null ? "" : esc(f.res) : "") + "</span>"; }).join("");
    }
  });
}
export default { render({ model, el }) { monta(lee(model, ["ramas", "antes", "una", "otra"]), el); } };
