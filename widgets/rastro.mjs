// rastro.mjs · Busca un texto en toda la historia (libro de Git y GitHub · AC Institut)
// Mira en lo que guarda cada commit de una historia grabada (datos/historias/*.json): lo mismo que haría quien clone el repositorio.
// Directiva: {"archivo":"datos/historias/14-secreto-1.json","titulo":"…","etiqueta":"…","idea":"…","busca":["0000",…]}
import { esc, md, lee, marco, trae, carga, lineas } from "./base.mjs";
const CSS = `
.ra-i{ font:500 16px/1.3 var(--mono); padding:10px 12px; border:2px solid var(--tinta); border-radius:0; background:#fff; color:var(--tinta); width:min(100%,18em); }
.ra-g{ display:grid; gap:12px; } .ra-c{ border:2px solid var(--fila); padding:9px 12px 11px; } .ra-c.si{ border-color:#A3141F; } .ra-c h6{ margin:0 0 4px; font:600 14px/1.35 var(--titulo); display:flex; gap:8px; flex-wrap:wrap; align-items:baseline; } .ra-c h6 code{ background:var(--fondo); } .ra-c h6 span{ margin-left:auto; font:600 12.5px/1.3 var(--titulo); color:var(--banda); } .ra-c.si h6 span{ color:#A3141F; } .ra-c pre{ margin:0; padding:0; border:0; background:none; font:500 13.5px/1.65 var(--mono); color:var(--sub); white-space:pre-wrap; overflow-wrap:anywhere; } .ra-c pre b{ color:var(--banda); font-weight:600; } .ra-c mark{ background:#F6CDD1; color:var(--tinta); padding:1px 2px; } .ra-c.ahora{ background:var(--fondo); }
`;
function monta(D, C, el) {
  const K = [...D.commits].reverse(), fin = D.pasos[D.pasos.length - 1].archivos;
  const q = marco(el, C, CSS, '<div class="mv-fila"><input class="ra-i" spellcheck="false" autocapitalize="off" aria-label="Qué buscas"><span class="mv-fila mv-tabs">' + C.busca.map(b => '<button type="button" class="mv-b" data-b="' + esc(b) + '">' + esc(b) + '</button>').join("") + '</span></div><p class="mv-narr" aria-live="polite"></p><div class="ra-g"></div>'), i = q(".ra-i");
  function ve() { const t = i.value.trim().toLowerCase(), tiene = a => t && Object.values(a).some(x => x.toLowerCase().includes(t)), pinta = l => { if (!t) return esc(l); let s = "", r = l; for (let p; (p = r.toLowerCase().indexOf(t)) >= 0;) { s += esc(r.slice(0, p)) + "<mark>" + esc(r.slice(p, p + t.length)) + "</mark>"; r = r.slice(p + t.length); } return s + esc(r); };
    const caja = (tit, a, cls) => '<div class="ra-c' + cls + (tiene(a) ? " si" : "") + '"><h6>' + tit + "<span>" + (!t ? "" : tiene(a) ? "Está aquí" : "No está") + "</span></h6><pre>" + Object.entries(a).map(([n, x]) => "<b>" + esc(n) + "</b>  " + lineas(x).map(pinta).join(" · ")).join("\n") + "</pre></div>";
    const h = K.map(c => [c, Object.fromEntries(Object.entries(c.archivos).map(([n, x]) => [n, x.texto]))]), n = h.filter(([, a]) => tiene(a)).length;
    q(".ra-g").innerHTML = caja("Tu carpeta, ahora", fin, " ahora") + h.map(([c, a]) => caja("<code>" + c.id + "</code> " + esc(c.mensaje), a, "")).join("");
    q(".mv-narr").innerHTML = md(!t ? "Escribe algo y míralo en todos los commits." : (tiene(fin) ? "En tu carpeta: **sí está**. " : "En tu carpeta: **no está**. ") + "En la historia: " + (n ? "**está en " + n + (n === 1 ? " commit" : " commits") + "**." : "tampoco.")); el.querySelectorAll("[data-b]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.b === i.value))); }
  i.addEventListener("input", ve); el.querySelectorAll("[data-b]").forEach(b => b.addEventListener("click", () => { i.value = b.dataset.b; ve(); })); i.value = C.busca[0]; ve();
}
export default { render({ model, el }) { const C = lee(model, ["archivo", "busca"]); carga(el, trae(C.archivo), D => monta(D, C, el)); } };
