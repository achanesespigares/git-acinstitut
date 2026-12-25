// cierres.mjs · Qué consigue un programa según los cierres que pongas (libro de Git y GitHub · AC Institut)
// Cada resultado es de verdad: herramientas/agente.py cierres ejecutó las seis órdenes con las 32 combinaciones y miró qué había pasado.
// Directiva: {"archivo":"datos/agente/17-cierres.json","titulo":"…","etiqueta":"…","idea":"…","cierres":{"cartel":{"nombre":"El cartel","texto":"…"},…},"filas":{"receta":{"que":"…","quiero":true},…}}
import { esc, md, lee, trae, carga, marco } from "./base.mjs";
const CSS = `
.ci-n{ padding:10px 12px; background:var(--suave); min-height:4.7em; } @container (max-width:560px){ .ci-n{ min-height:7.8em; } }
.ci-t{ border-top:2px solid var(--tinta); } .ci-f{ display:grid; grid-template-columns:minmax(0,1.15fr) minmax(0,1fr); gap:12px; align-items:center; width:100%; text-align:left; background:none; border:0; border-bottom:1px solid var(--fila); padding:9px 4px; color:var(--tinta); font:400 15px/1.4 var(--texto); } button.ci-f{ cursor:pointer; } @container (max-width:560px){ .ci-f{ gap:8px; font-size:14px; } }
.ci-r{ font:600 14px/1.35 var(--titulo); padding:8px 11px; border-left:5px solid var(--filete); background:var(--fondo); min-height:58px; display:flex; flex-direction:column; justify-content:center; } .ci-r small{ font:500 12px/1.35 var(--mono); color:var(--banda); overflow-wrap:anywhere; } .ci-r.hace{ border-color:#A3141F; background:#F8E3E5; } .ci-r.quiero{ border-color:var(--verde); background:var(--verdef); } .ci-r.duda{ border-style:dashed; border-width:0 0 0 5px; } .ci-r.duda.si{ border-color:var(--acento); background:var(--rosa); }
.mv-opc .mv-b code{ background:none; padding:0; font-size:inherit; }
.ci-c{ font:600 16px/1.4 var(--titulo); min-height:1.4em; }
`;
const corto = s => { const f = s.split("\n")[0].trim().split(": ").pop(); return /^\d+$/.test(f) ? "error " + f : f; };      // de lo que contesta, el final: «Permission denied», «error 403»…
function monta(D, C, el) {
  const K = D.cierres, F = Object.entries(C.filas), puestos = new Set(); let ultimo = null, pred = false, tapado = false, digo = new Set(), fin = "";
  const q = marco(el, C, CSS, '<div class="mv-fila mv-opc" role="group" aria-label="Qué cierres pones">' + K.map(k => '<button type="button" class="mv-b" data-k="' + k + '" aria-pressed="false">' + md(C.cierres[k].nombre) + "</button>").join("") + '</div><p class="ci-n" aria-live="polite"></p><div class="ci-t"></div><p class="ci-c" aria-live="polite"></p><div class="mv-fila"><button type="button" class="mv-b prim ci-ok" hidden>Comprobar</button><button type="button" class="mv-b ci-pred" aria-pressed="false" title="Di tú qué va a conseguir antes de verlo">Predicción</button><button type="button" class="mv-b mv-proy" title="Pantalla completa, para clase">Proyectar</button></div>');
  const caso = () => D.casos[K.map(k => puestos.has(k) ? 1 : 0).join("")];
  function pinta() {
    const R = caso(), hace = F.filter(([k]) => R[k].logra).map(([k]) => k), malas = hace.filter(k => !C.filas[k].quiero).length;
    el.querySelectorAll("[data-k]").forEach(b => b.setAttribute("aria-pressed", String(puestos.has(b.dataset.k)))); q(".ci-pred").setAttribute("aria-pressed", String(pred)); q(".ci-ok").hidden = !tapado;
    q(".ci-n").innerHTML = md(tapado ? "**Dilo tú.** Con estos cierres, ¿qué conseguirá hacer? Toca cada cosa que creas que sí y pulsa «Comprobar»." : ultimo ? (puestos.has(ultimo) ? C.cierres[ultimo].texto : "Has quitado «" + C.cierres[ultimo].nombre + "».") : C.notas[0]);
    q(".ci-t").innerHTML = F.map(([k, f]) => { const r = R[k], c = tapado ? "duda" + (digo.has(k) ? " si" : "") : r.logra ? f.quiero ? "quiero" : "hace" : ""; return (tapado ? '<button type="button" class="ci-f" data-f="' + k + '" aria-pressed="' + digo.has(k) + '">' : '<div class="ci-f">') + "<span>" + md(f.que) + '</span><span class="ci-r ' + c + '">' + (tapado ? digo.has(k) ? "Creo que sí" : "Creo que no" : r.logra ? "Lo hace" : "No puede<small>" + esc(corto(r.dice)) + "</small>") + "</span>" + (tapado ? "</button>" : "</div>"); }).join("");
    q(".ci-c").innerHTML = tapado ? "" : md((fin ? fin + " " : "") + (malas ? "Consigue " + malas + (malas === 1 ? " cosa que no querías." : " cosas que no querías.") : "Solo consigue lo que querías."));
  }
  const cambia = () => { fin = ""; tapado = pred; digo = new Set(); pinta(); };
  el.querySelectorAll("[data-k]").forEach(b => b.addEventListener("click", () => { const k = b.dataset.k; puestos.has(k) ? puestos.delete(k) : puestos.add(k); ultimo = k; cambia(); }));
  q(".ci-pred").addEventListener("click", () => { pred = !pred; cambia(); });
  q(".ci-ok").addEventListener("click", () => { const R = caso(), bien = F.filter(([k]) => R[k].logra === digo.has(k)).length; fin = bien === F.length ? "Justo." : "Has acertado " + bien + " de " + F.length + "."; tapado = false; pinta(); });
  q(".ci-t").addEventListener("click", e => { const b = e.target.closest("[data-f]"); if (!b) return; const k = b.dataset.f; digo.has(k) ? digo.delete(k) : digo.add(k); pinta(); const n = q('[data-f="' + k + '"]'); n && n.focus(); });
  pinta();
}
export default { render({ model, el }) { const C = lee(model, ["archivo", "cierres", "filas"]); carga(el, trae(C.archivo), D => monta(D, C, el)); } };
