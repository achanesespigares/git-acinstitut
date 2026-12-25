// cuando.mjs · Qué pone en marcha un flujo (libro de Git y GitHub · AC Institut)
// Aplica las reglas de docs.github.com («Events that trigger workflows», diciembre de 2026) a ocho cosas que pasan en un repositorio.
// Directiva: {"titulo":"…","etiqueta":"…","idea":"…"}
import { esc, md, lee, marco } from "./base.mjs";
const CSS = `
.cu-y{ margin:0; padding:10px 14px; font:500 14px/1.7 var(--mono); background:var(--fondo); border:0; border-radius:0; overflow-x:auto; white-space:pre; color:var(--tinta); }
.cu-l{ display:flex; flex-direction:column; border-top:1px solid var(--fila); } .cu-l button{ display:flex; justify-content:space-between; align-items:center; gap:12px; text-align:left; width:100%; min-height:46px; padding:8px 12px; border:0; border-bottom:1px solid var(--fila); background:#fff; color:var(--tinta); font:400 15px/1.4 var(--texto); cursor:pointer; } .cu-l button:hover{ background:var(--suave); }
.cu-l button > span:last-child{ flex:none; min-width:5.4em; text-align:center; font:600 13px/1.2 var(--titulo); border:1.5px dashed var(--filete); border-radius:999px; padding:6px 10px; color:var(--banda); } .cu-l .si > span:last-child{ background:var(--verde); border:1.5px solid var(--verde); color:#fff; } .cu-l .dos > span:last-child{ background:var(--acento); border:1.5px solid var(--acento); color:#fff; } .cu-l .nada > span:last-child{ border:1.5px solid var(--fila); color:var(--sub); }
`;
const CONF = [
  { n: "El nuestro", y: "on:\n  push:\n    branches: [main]\n  pull_request:", r: e => (e.push === "main") + !!e.pr },
  { n: "Sin decir la rama", y: "on: [push, pull_request]", r: e => !!e.push + !!e.pr },
  { n: "Cada lunes", y: "on:\n  schedule:\n    - cron: '37 7 * * 1'\n      timezone: Europe/Madrid", r: e => +!!e.hora },
  { n: "Con un botón", y: "on: workflow_dispatch", r: e => +!!e.boton }];
const PASA = [["Ada envía un commit a `main`", { push: "main" }], ["Bruno envía un commit a su rama `cebolla`, sin *pull request*", { push: "cebolla" }], ["Bruno abre un *pull request* de `cebolla` a `main`", { pr: 1 }], ["Bruno envía otro commit a `cebolla`, con el *pull request* abierto", { push: "cebolla", pr: 1 }], ["Ada pulsa «Merge pull request»", { push: "main" }], ["Es lunes, a las 7:37", { hora: 1 }], ["Ada pulsa «Run workflow»", { boton: 1 }], ["Alguien abre un *issue*", {}]];
const N = ["No", "Sí", "Dos veces"];
let cual = 0;
function monta(C, el) {
  const q = marco(el, C, CSS, '<div class="mv-fila mv-tabs" role="group" aria-label="Qué dice el archivo">' + CONF.map((c, i) => '<button type="button" class="mv-b" data-c="' + i + '">' + c.n + '</button>').join("") + '</div><pre class="cu-y"></pre><div class="cu-l">' + PASA.map(([t], i) => '<button type="button" data-p="' + i + '"><span>' + md(t) + "</span><span></span></button>").join("") + '</div><div class="mv-fila"><button type="button" class="mv-b cu-t">Verlas todas</button><span class="mv-cuenta" aria-live="polite"></span></div>');
  let vistas = new Set();
  function ve() { const c = CONF[cual]; q(".cu-y").textContent = c.y; el.querySelectorAll("[data-c]").forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.c === cual)));
    el.querySelectorAll("[data-p]").forEach(b => { const i = +b.dataset.p, v = vistas.has(i), r = c.r(PASA[i][1]); b.className = v ? ["nada", "si", "dos"][r] : ""; b.lastChild.textContent = v ? N[r] : "¿Arranca?"; });
    q(".cu-t").disabled = vistas.size === PASA.length; const t = PASA.reduce((s, [, e]) => s + c.r(e), 0); q(".mv-cuenta").textContent = vistas.size === PASA.length ? "En total, " + (t === 1 ? "una vez" : t + " veces") : ""; }
  el.querySelectorAll("[data-c]").forEach(b => b.addEventListener("click", () => { cual = +b.dataset.c; vistas = new Set(); ve(); }));
  el.querySelectorAll("[data-p]").forEach(b => b.addEventListener("click", () => { vistas.add(+b.dataset.p); ve(); })); q(".cu-t").addEventListener("click", () => { vistas = new Set(PASA.keys()); ve(); }); ve();
}
export default { render({ model, el }) { monta(lee(model, []), el); } };
