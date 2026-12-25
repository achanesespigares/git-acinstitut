// grupo.mjs · Un trabajo de cuatro personas, medido de cuatro maneras (libro de Git y GitHub · AC Institut)
// Los números los saca Git de un repositorio de verdad: herramientas/grupo.py.
// Directiva: {"archivo":"datos/clase/19-grupo.json","titulo":"…","etiqueta":"…","idea":"…","notas":{"commits":"…","mas":"…","quedan":"…","dias":"…","leer":"…"}}
import { esc, md, lee, trae, carga, marco } from "./base.mjs";
const CSS = `
.gr-f{ display:grid; grid-template-columns:4.2em minmax(0,1fr) 2.6em; gap:10px; align-items:center; padding:9px 12px; border-top:1px solid var(--fila); font:600 14.5px var(--titulo); } .gr-f:first-child{ border-top:0; } .gr-f i{ display:block; height:20px; background:var(--filete); transition:width .35s; min-width:2px; } .gr-f.va i{ background:var(--acento); } .gr-f b{ text-align:right; font:600 14.5px var(--mono); }
.gr-c{ min-height:10.4em; } .gr-n{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .gr-n{ min-height:7.6em; } }
.gr-p{ padding:9px 12px; border-top:1px solid var(--fila); } .gr-p:first-child{ border-top:0; } .gr-p h6{ margin:0 0 4px; font:700 14.5px var(--titulo); } .gr-p ul{ margin:0; padding:0; list-style:none; } .gr-p li{ margin:0; font-size:14.5px; line-height:1.6; color:var(--sub); } .gr-p li span{ display:inline-block; min-width:4.4em; font:500 12.5px var(--mono); color:var(--banda); } .gr-p em{ font-style:normal; color:var(--acento); font-weight:600; }
`;
const M = { commits: "Commits", mas: "Líneas escritas", quedan: "Líneas que quedan", dias: "Días", leer: "Leer los commits" };
function monta(D, C, el) {
  let m = "commits"; const q = marco(el, C, CSS, '<div class="mv-fila mv-tabs" role="group" aria-label="Qué se mide">' + Object.entries(M).map(([k, t]) => '<button type="button" class="mv-b" data-m="' + k + '">' + t + "</button>").join("") + '<button type="button" class="mv-b mv-proy" title="Pantalla completa, para clase">Proyectar</button></div><div class="mv-caja"><div class="mv-barra vino"><span class="gr-t"></span><span>el mismo trabajo</span></div><div class="gr-c"></div></div><p class="gr-n" aria-live="polite"></p>');
  function pinta() {
    el.querySelectorAll("[data-m]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.m === m))); q(".gr-t").textContent = M[m]; q(".gr-n").innerHTML = md(C.notas[m]);
    if (m === "leer") { q(".gr-c").innerHTML = D.personas.map(p => '<div class="gr-p"><h6>' + esc(p) + "</h6><ul>" + D.commits.filter(c => c.quien === p).map(c => "<li><span>día " + c.dia + "</span> " + esc(c.mensaje) + (c.con ? " <em>· con " + esc(c.con) + "</em>" : "") + "</li>").join("") + "</ul></div>").join(""); return; }
    const V = D.medidas[m], x = Math.max(...Object.values(V)); if (!q(".gr-f")) q(".gr-c").innerHTML = D.personas.map(p => '<div class="gr-f" data-p="' + esc(p) + '"><span>' + esc(p) + "</span><i></i><b></b></div>").join("");
    D.personas.forEach(p => { const f = q('[data-p="' + p + '"]'); f.classList.toggle("va", V[p] === x); f.querySelector("i").style.width = V[p] / x * 100 + "%"; f.querySelector("b").textContent = V[p]; });
  }
  el.querySelectorAll("[data-m]").forEach(b => b.addEventListener("click", () => { m = b.dataset.m; pinta(); })); pinta();
}
export default { render({ model, el }) { const C = lee(model, ["archivo"]); carga(el, trae(C.archivo), D => monta(D, C, el)); } };
