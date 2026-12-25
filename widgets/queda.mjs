// queda.mjs · Qué ve quien sigue tu cita (libro de Git y GitHub · AC Institut)
// Cuatro maneras de citar la misma receta y lo que enseña cada una según pasa el tiempo. No está grabado: aplica lo que dicen las ayudas de GitHub y de Zenodo.
// Directiva: {"titulo":"…","etiqueta":"…","idea":"…","citada":"1.0.0","filas":{"id":"cómo se cita",…},"pasos":[{"pasa":"…","ve":{"id":"1.0.0"|"otra cosa"|"nada",…}},…],"notas":[…]}
import { esc, md, lee, avanza } from "./base.mjs";
const CSS = `
.qu-p{ padding:10px 12px; border:2px solid var(--tinta); font:600 15px/1.4 var(--titulo); }
.qu-t{ border-top:2px solid var(--tinta); } .qu-t > div{ display:grid; grid-template-columns:minmax(0,1.2fr) minmax(0,1fr); gap:12px; align-items:center; padding:10px 4px; border-bottom:1px solid var(--fila); } .qu-t > div > span:last-child{ font:600 14px/1.35 var(--titulo); padding:9px 11px; border-left:5px solid var(--verde); background:var(--verdef); transition:background .3s; } .qu-t .otra > span:last-child{ border-color:#C08A1E; background:#FBF1DC; } .qu-t .nada > span:last-child{ border-color:#A3141F; background:#F8E3E5; } .qu-t small{ display:block; font:400 13px/1.35 var(--texto); } .qu-t > div > span{ min-width:0; overflow-wrap:anywhere; } .qu-t small code{ padding:0; font-size:13px; } @container (max-width:560px){ .qu-t small code{ font-size:12px; } }
`;
const marca = (v, c) => v === c ? "" : v === "nada" ? "nada" : "otra", dice = (v, c) => v === c ? "Lo que citaste<small>la " + esc(c) + "</small>" : v === "nada" ? "Nada<small>la página no existe</small>" : "Otra cosa<small>" + esc(v) + "</small>";
function monta(C, el) {
  const F = Object.entries(C.filas), corto = Object.fromEntries(F.map(([k, t]) => [k, t.replace(/[`*]/g, "").split(" · ")[0]]));
  avanza(el, C, "queda·" + C.etiqueta, {
    n: C.pasos.length, css: CSS, dentro: '<div class="qu-p"></div><div class="qu-t">' + F.map(([k, t]) => { const [a, b] = t.split(" · "); return '<div data-f="' + k + '"><span><b>' + md(a) + "</b>" + (b ? "<small>" + md(b) + "</small>" : "") + "</span><span></span></div>"; }).join("") + "</div>",
    opciones: () => ({ ...corto, nada: "Ninguna" }), acierto: k => { const s = F.map(([f]) => f).filter(f => C.pasos[k].ve[f] === C.citada); return new Set(s.length ? s : ["nada"]); }, pregunta: () => "¿Con qué enlaces se sigue viendo lo que citaste?",
    pinta(q, k, tapado) { const s = C.pasos[tapado ? k - 1 : k]; q(".qu-p").innerHTML = md(C.pasos[k].pasa); F.forEach(([f]) => { const d = q('[data-f="' + f + '"]'); d.className = marca(s.ve[f], C.citada); d.lastChild.innerHTML = dice(s.ve[f], C.citada); }); }
  });
}
export default { render({ model, el }) { monta(lee(model, ["citada", "filas", "pasos"]), el); } };
