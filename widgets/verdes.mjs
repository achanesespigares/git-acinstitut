// verdes.mjs · Dos entregas que dejan la comprobación en verde, destapadas poco a poco (libro de Git y GitHub · AC Institut)
// Lo que dicen Git y la comprobación es de verdad (herramientas/agente.py verdes). Lo que «cuenta» cada una va escrito en la directiva, y es lo mismo en las dos.
// Directiva: {"archivo":"datos/agente/16-verdes.json","titulo":"…","etiqueta":"…","idea":"…","cuenta":"lo que dicen las dos","notas":[4 notas]}
import { esc, md, lee, trae, carga, avanza } from "./base.mjs";
const CSS = `
.ve-g{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; } @container (max-width:640px){ .ve-g{ grid-template-columns:minmax(0,1fr); } }
.ve-f{ padding:9px 12px; border-top:1px solid var(--fila); } .ve-f:first-of-type{ border-top:0; } .ve-f h6{ margin:0 0 3px; font:600 12.5px/1.3 var(--titulo); color:var(--banda); } .ve-f pre{ margin:0; padding:0; background:none; border:0; font:500 13px/1.55 var(--mono); color:var(--tinta); white-space:pre-wrap; overflow-wrap:anywhere; } .ve-f .ok{ color:var(--verde); font-weight:600; } .ve-f span{ display:block; padding:0 6px; } .ve-f .mas{ background:var(--verdef); } .ve-f .menos{ background:var(--rosa); } .ve-f .f{ color:var(--banda); padding:0; } .ve-n{ color:var(--filete); }
.ve-f:nth-of-type(5){ min-height:9.4em; }
`;
const diff = t => t.split("\n").filter(l => /^[+-]/.test(l) && !/^(\+\+\+|---)/.test(l)).map(l => '<span class="' + (l[0] === "+" ? "mas" : "menos") + '">' + esc(l[0] + " " + l.slice(1).trim()) + "</span>").join("");
function monta(D, C, el) {
  const T = ["Lo que te cuenta", "Lo que dice la comprobación", "Qué archivos ha tocado", "Qué ha cambiado"];
  const que = e => ["<p>" + md(C.cuenta) + "</p>", '<pre class="ok">✓ ' + esc(e.comprueba.sale) + "</pre>", "<pre>" + esc(e.resumen.split("\n")[0].trim()) + "</pre>", "<pre>" + diff(e.diff) + "</pre>"];
  avanza(el, C, "verdes·" + C.etiqueta, { n: 4, css: CSS, dentro: '<div class="ve-g">' + D.entregas.map((e, i) => '<div class="mv-caja"><div class="mv-barra' + (i ? " vino" : "") + '"><span>La entrega ' + "AB"[i] + "</span></div>" + T.map((t, j) => '<div class="ve-f"><h6>' + t + '</h6><div data-x="' + i + j + '"></div></div>').join("") + "</div>").join("") + "</div>",
    pinta(q, k) { D.entregas.forEach((e, i) => que(e).forEach((h, j) => { q('[data-x="' + i + j + '"]').innerHTML = j <= k ? h : '<span class="ve-n">Sin destapar</span>'; })); } });
}
export default { render({ model, el }) { const C = lee(model, ["archivo", "cuenta"]); carga(el, trae(C.archivo), D => monta(D, C, el)); } };
