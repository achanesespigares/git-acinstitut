// tablero.mjs · Un tablero de GitHub Projects, suceso a suceso (libro de Git y GitHub · AC Institut)
// No es una grabación: sigue las reglas de la documentación de GitHub para un proyecto nuevo (docs.github.com, «Using the built-in automations» y
// «Linking a pull request to an issue», consultadas en diciembre de 2026). Los pasos y sus efectos van escritos en la directiva.
// Directiva: {"titulo":"…","etiqueta":"…","idea":"…","columnas":["Todo",…],"tarjetas":{"1":"título",…},"notas":[…],
//             "pasos":[{"pasa":"lo que hace alguien","mueve":{"3":"Done"},"cierra":[3]},…]}      (el primero, sin «pasa», es cómo empieza)
import { esc, md, lee, avanza } from "./base.mjs";
const CSS = `
.ta-pasa{ border:2px solid var(--tinta); padding:10px 14px; font:600 15px/1.4 var(--titulo); min-height:3.6em; display:flex; align-items:center; } .ta-pasa span{ display:block; } .ta-pasa code{ white-space:nowrap; }
.ta-tres{ display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:10px; align-items:stretch; } @container (max-width:560px){ .ta-tres{ gap:6px; } .ta-tres .mv-barra{ padding:7px 6px; font-size:12px; } }
.ta-col{ display:flex; flex-direction:column; } .ta-col > div:last-child{ padding:8px; display:flex; flex-direction:column; gap:8px; flex:1; min-height:var(--alto); background:var(--fondo); } @container (max-width:560px){ .ta-col > div:last-child{ padding:5px; } }
.ta-t{ background:#fff; border:1.5px solid var(--fila); border-radius:7px; padding:8px 10px; font:400 14px/1.35 var(--texto); min-height:82px; display:flex; flex-direction:column; gap:5px; } @container (max-width:560px){ .ta-t{ font-size:12.5px; padding:6px 7px; min-height:92px; } } .ta-t b{ font:600 12.5px/1.2 var(--mono); color:var(--banda); } .ta-t i{ margin-top:auto; font:600 12px/1.2 var(--titulo); color:var(--verde); } .ta-t.cerrado i{ color:var(--acento); } .ta-t.mueve{ border-color:var(--verde); box-shadow:0 0 0 3px var(--verdef); }
`;
function monta(C, el) {
  const T = C.tarjetas, ids = Object.keys(T), est = [{ donde: Object.fromEntries(ids.map(i => [i, (C.pasos[0].mueve || {})[i] || C.columnas[0]])), cerrado: new Set(), tocan: new Set() }];
  for (const p of C.pasos.slice(1)) { const a = est[est.length - 1]; est.push({ donde: { ...a.donde, ...(p.mueve || {}) }, cerrado: new Set([...a.cerrado, ...(p.cierra || []).map(String)]), tocan: new Set(Object.keys(p.mueve || {})) }); }
  const max = Math.max(...est.flatMap(e => C.columnas.map(c => ids.filter(i => e.donde[i] === c).length)));
  avanza(el, C, "tablero·" + C.etiqueta, { n: C.pasos.length, css: CSS,
    dentro: '<div class="ta-pasa"></div><div class="ta-tres" style="--alto:' + (max * 100 + 8) + 'px">' + C.columnas.map((c, i) => '<div class="mv-caja ta-col"><div class="mv-barra' + (i === 2 ? " vino" : "") + '"><span>' + esc(c) + '</span></div><div data-c="' + esc(c) + '"></div></div>').join("") + "</div>",
    opciones: () => ({ ...Object.fromEntries(ids.map(i => [i, "La #" + i])), nada: "Ninguna" }), acierto: k => est[k].tocan.size ? new Set(est[k].tocan) : new Set(["nada"]), pregunta: () => "¿Qué tarjetas cambian de columna?",
    pinta(q, k, tapado) { const e = est[tapado ? k - 1 : k]; q(".ta-pasa").innerHTML = "<span>" + (C.pasos[k].pasa ? md(C.pasos[k].pasa) : "Así empieza") + "</span>";
      for (const c of C.columnas) q('[data-c="' + c + '"]').innerHTML = ids.filter(i => e.donde[i] === c).map(i => '<div class="ta-t' + (e.cerrado.has(i) ? " cerrado" : "") + (!tapado && e.tocan.has(i) ? " mueve" : "") + '"><b>#' + i + "</b>" + esc(T[i]) + "<i>" + (e.cerrado.has(i) ? "Cerrado" : "Abierto") + "</i></div>").join(""); } });
}
export default { render({ model, el }) { monta(lee(model, ["columnas", "tarjetas", "pasos"]), el); } };
