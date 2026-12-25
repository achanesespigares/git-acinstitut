// revisa.mjs · Revisar un cambio: tocar las líneas que comentarías, y comprobar (libro de Git y GitHub · AC Institut)
// El cambio es la salida real de `git diff` de una historia grabada (datos/historias/*.json, o datos/agente/16-revisa.json si toca varios archivos).
// Directiva: {"archivo":"datos/historias/09-revisa.json","titulo":"…","etiqueta":"…","idea":"…","pr":"título del pull request","dice":"lo que explica su autor",
//             "mirar":{"-sal":"por qué hay que comentarla",…},"bien":{"+6 huevos":"por qué está bien",…}}
import { esc, md, lee, trae, carga, marco } from "./base.mjs";
const CSS = `
.re-pr{ border-left:4px solid var(--acento); padding:2px 0 2px 14px; } .re-pr b{ font:700 16px/1.3 var(--titulo); } .re-pr p{ margin-top:4px; }
.re-l{ display:block; width:100%; text-align:left; border:0; border-top:1px solid #0000; border-bottom:1px solid #0000; background:#fff; font:500 14px/1.5 var(--mono); color:var(--tinta); padding:7px 12px; min-height:36px; cursor:pointer; white-space:pre-wrap; overflow-wrap:anywhere; } .re-l:hover{ border-color:var(--filete); } .re-l.mas{ background:var(--verdef); } .re-l.menos{ background:var(--rosa); } .re-l[aria-pressed=true]{ box-shadow:inset 6px 0 0 var(--acento); font-weight:700; } .re-l:disabled{ cursor:default; border-color:#0000; }
.re-h{ padding:6px 12px; font:500 13px/1.4 var(--mono); color:var(--banda); background:var(--fondo); }
.re-v{ height:12px; } .re-f{ font-weight:700; color:var(--tinta); border-top:2px solid var(--tinta); } .re-f:first-child{ border-top:0; }
.re-n{ padding:8px 12px 10px 26px; font-size:14.5px; border-bottom:1px solid var(--fila); } .re-n b{ font-family:var(--titulo); font-weight:700; } .re-n.ok b{ color:var(--verde); } .re-n.no b{ color:#A3141F; }
.re-res{ font:600 15px/1.4 var(--titulo); min-height:1.4em; }
`;
function monta(D, C, el) {
  // Las líneas del cambio; las cabeceras (`@@` y, si hay varios archivos, su nombre) se enseñan y no se tocan
  const sale = D.pasos.find(p => (p.orden || "").startsWith("git diff")).sale.split("\n"), nombres = sale.filter(l => l.startsWith("+++ b/")).map(l => l.slice(6)), varios = nombres.length > 1, L = sale.filter(l => varios ? !/^(diff |index |--- )/.test(l) : !/^(diff |index |--- |\+\+\+ )/.test(l)), cab = l => l.startsWith("+++ b/") || l.startsWith("@@"), puesto = new Set(); let hecho = false;
  const q = marco(el, C, CSS, '<div class="re-pr"><b>' + esc(C.pr) + "</b><p>" + md(C.dice) + '</p></div><div class="mv-caja"><div class="mv-barra vino"><span>Files changed</span><span>' + (varios ? nombres.length + " archivos" : esc(nombres[0])) + '</span></div><div class="re-d"></div></div><div class="mv-fila"><button type="button" class="mv-b prim re-ok">Comprobar</button><button type="button" class="mv-b re-otra">Otra vez</button><button type="button" class="mv-b mv-proy" title="Pantalla completa, para clase">Proyectar</button></div><p class="re-res" aria-live="polite"></p>');
  function pinta() {
    q(".re-d").innerHTML = L.map((l, i) => { if (cab(l)) return '<div class="re-h' + (l[0] === "+" ? " re-f" : "") + '">' + esc(l[0] === "+" ? l.slice(6) : l) + "</div>"; if (!l.trim()) return '<div class="re-v"></div>'; const m = C.mirar[l], b = puesto.has(i), n = !hecho ? "" : m ? '<p class="re-n ' + (b ? "ok" : "no") + '"><b>' + (b ? "Bien visto. " : "Se te ha escapado. ") + "</b>" + md(m) + "</p>" : b ? '<p class="re-n"><b>Aquí no hacía falta. </b>' + md(C.bien[l] || "Esta línea no cambia.") + "</p>" : "";
      return '<button type="button" class="re-l ' + (l[0] === "+" ? "mas" : l[0] === "-" ? "menos" : "") + '" data-i="' + i + '" aria-pressed="' + b + '"' + (hecho ? " disabled" : "") + ">" + esc(l) + "</button>" + n; }).join("");
    const hay = L.filter(l => C.mirar[l]).length, vistos = L.filter((l, i) => C.mirar[l] && puesto.has(i)).length;
    q(".re-res").textContent = hecho ? "Has encontrado " + vistos + " de " + hay + "." : puesto.size ? "Comentas " + puesto.size + (puesto.size === 1 ? " línea." : " líneas.") : ""; q(".re-ok").disabled = hecho; q(".re-otra").disabled = !hecho && !puesto.size;
  }
  q(".re-d").addEventListener("click", e => { const b = e.target.closest("[data-i]"); if (!b || hecho) return; const i = +b.dataset.i; puesto.has(i) ? puesto.delete(i) : puesto.add(i); pinta(); const n = q('[data-i="' + i + '"]'); n && n.focus(); });
  q(".re-ok").addEventListener("click", () => { hecho = true; pinta(); }); q(".re-otra").addEventListener("click", () => { hecho = false; puesto.clear(); pinta(); });
  pinta();
}
export default { render({ model, el }) { const C = lee(model, ["archivo", "pr", "dice", "mirar", "bien"]); carga(el, trae(C.archivo), D => monta(D, C, el)); } };
