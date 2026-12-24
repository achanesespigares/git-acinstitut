// base.mjs · Lo que comparten los visualizadores del libro de Git (AC Institut): el estilo, los textos y el avance paso a paso.
// MyST solo copia los visualizadores que se citan en los capítulos: este lo copia .github/workflows/publicar.yml.
export const ESTILOS = `
.mv{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --banda:#666; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111; --verde:#1E6B52; --verdef:#E3F1EB; --rosa:#F1DFE3;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.mv *{ box-sizing:border-box; } .mv p{ margin:0; }
.mv-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .mv-tit{ font:700 18px/1.2 var(--titulo); } .mv-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.mv-idea{ color:var(--sub); max-width:72ch; } .mv code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; }
.mv-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.mv-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:10px 15px; min-height:40px; cursor:pointer; } .mv-b:hover{ background:var(--suave); } .mv :focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.mv-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .mv-b.prim:hover{ background:var(--oscuro); } .mv-b:disabled{ opacity:.35; cursor:default; } .mv-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .mv-opc .mv-b, .mv-tabs .mv-b{ border-radius:6px; font-size:13.5px; }
.mv-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.mv-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .mv-narr{ min-height:7.6em; } }
.mv-opc{ display:flex; flex-wrap:wrap; gap:8px; } .mv-opc[hidden]{ display:none; }
.mv-caja{ border:2px solid var(--tinta); background:#fff; min-width:0; } .mv-barra{ background:var(--tinta); color:#fff; padding:7px 12px; font:600 13px/1.25 var(--titulo); display:flex; justify-content:space-between; gap:8px; } .mv-barra.vino{ background:var(--acento); } .mv-barra span:last-child:not(:first-child){ font-weight:500; text-align:right; }
.mv-ord{ margin:0; padding:6px 0; font:400 13.5px/1.75 var(--mono); background:var(--fondo); overflow-x:auto; border:0; border-radius:0; } .mv-ord > span{ display:block; white-space:pre; padding:0 12px; min-width:max-content; } .mv-ord .va{ background:color-mix(in srgb,var(--acento) 20%,#fff); box-shadow:inset 4px 0 0 var(--acento); } .mv-ord .luego{ color:var(--banda); } .mv-ord em{ font:italic 400 14px/1.5 var(--texto); }
.mv-sale{ border-top:2px solid var(--tinta); padding:8px 12px 10px; } .mv-sale h6{ margin:0 0 2px; font:600 12.5px/1.3 var(--titulo); color:var(--banda); } .mv-sale pre{ margin:0; padding:0; background:none; border:0; font:500 13px/1.55 var(--mono); color:var(--tinta); white-space:pre-wrap; overflow-wrap:anywhere; min-height:4.7em; } .mv-sale pre.mal{ color:#A3141F; } .mv-sale pre.nada{ font:400 14px/1.5 var(--texto); color:var(--banda); }
.mv:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .mv:fullscreen .mv-tit{ font-size:26px; } .mv:fullscreen .mv-ord, .mv:fullscreen .mv-sale pre{ font-size:19px; }
@media (prefers-reduced-motion:reduce){ .mv *{ transition:none !important; animation:none !important; } }
`;
export const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
export const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*([^*\s][^*]*)\*/g, "<em>$1</em>");
export const lineas = t => (t || "").split("\n").slice(0, -1);
// Las líneas de b comparadas con las de a (subsecuencia común más larga): "" igual, "menos" solo en a, "mas" solo en b
export function compara(a, b) {
  const T = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0)), sal = [];
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) T[i][j] = a[i] === b[j] ? T[i + 1][j + 1] + 1 : Math.max(T[i + 1][j], T[i][j + 1]);
  let i = 0, j = 0;
  while (i < a.length || j < b.length) if (i < a.length && j < b.length && a[i] === b[j]) { sal.push(["", b[j]]); i++; j++; } else if (i < a.length && (j === b.length || T[i + 1][j] >= T[i][j + 1])) sal.push(["menos", a[i++]]); else sal.push(["mas", b[j++]]);
  return sal;
}
export const ordenes = (P, k) => P.map((p, i) => p.tipo === "inicio" ? "" : '<span class="' + (i === k ? "va" : i > k ? "luego" : "") + '">' + (p.tipo === "editar" ? "<em>✎ cambias " + esc(p.archivo) + " en el editor</em>" : "$ " + esc(p.orden)) + "</span>").join("");
export function contesta(pre, s, tapado) { const t = tapado ? "" : s.sale || ""; pre.className = !t ? "nada" : s.mal ? "mal" : ""; pre.textContent = t || (tapado ? "…" : s.tipo === "orden" ? "Nada. En Git suele ser buena señal." : ""); }

const MEMO = new Map(), DATOS = new Map();
export async function trae(f) { if (!DATOS.has(f)) DATOS.set(f, fetch(new URL("../" + f, import.meta.url)).then(r => { if (!r.ok) throw new Error(f + ": " + r.status); return r.json(); })); try { return await DATOS.get(f); } catch (e) { DATOS.delete(f); throw e; } }
export function lee(model, nombres) { return Object.fromEntries([...nombres, "titulo", "etiqueta", "idea", "notas"].map(n => [n, model.get(n)])); }
export function marco(el, C, css, dentro, botones = "") {
  el.innerHTML = "<style>" + ESTILOS + css + '</style><div class="mv" tabindex="-1"><div class="mv-cab"><span class="mv-tit">' + esc(C.titulo || "") + '</span><span class="mv-etq">' + esc(C.etiqueta || "") + '</span></div><p class="mv-idea">' + md(C.idea || "") + "</p>" + dentro + "</div>";
  const raiz = el.querySelector(".mv"), proy = el.querySelector(".mv-proy");
  if (proy) if (!document.fullscreenEnabled || !raiz.requestFullscreen) proy.remove();
  else proy.addEventListener("click", () => { document.fullscreenElement || (raiz.getRootNode() || {}).fullscreenElement ? document.exitFullscreen() : raiz.requestFullscreen().then(() => raiz.focus()).catch(() => {}); });
  return s => el.querySelector(s);
}
// Un visualizador que avanza: n pasos, pinta(q, k, tapado). Con «Predicción», opciones(k) → {id: texto} y acierto(k) → Set (o null si en ese paso no se pregunta)
export function avanza(el, C, clave, { n, css, antes = "", dentro, pinta, opciones, acierto, pregunta, nota, palabra = "Paso" }) {
  const q = marco(el, C, css, antes + '<div class="mv-fila"><button type="button" class="mv-b mv-atras" aria-label="Paso anterior">◀</button><button type="button" class="mv-b prim mv-sigue">Paso ▶</button>' + (opciones ? '<button type="button" class="mv-b mv-pred" aria-pressed="false" title="Di tú qué va a pasar antes de verlo">Predicción</button>' : "") + '<button type="button" class="mv-b mv-proy" title="Pantalla completa, para clase">Proyectar</button><span class="mv-cuenta"></span></div><p class="mv-narr" aria-live="polite"></p><div class="mv-opc" role="group" aria-label="Qué va a pasar" hidden></div>' + dentro);
  let { k, pred } = MEMO.get(clave) || { k: 0, pred: false }, tapado = false, intento = null; k = Math.min(k, n - 1);
  const todas = k => opciones(k);
  function ve() {
    let t = nota ? nota(k) : (C.notas || [])[k] || "";
    if (tapado) t = "**Dilo tú.** " + pregunta(k);
    else if (intento) { const c = acierto(k), O = todas(k), falta = [...c].filter(x => !intento.has(x)), sobra = [...intento].filter(x => !c.has(x)), f = l => l.map(x => "«" + O[x] + "»").join(", "); t = (falta.length + sobra.length ? "**Casi.** " + (falta.length ? "Faltaba " + f(falta) + ". " : "") + (sobra.length ? "Sobraba " + f(sobra) + ". " : "") : "**Justo.** ") + t; }
    q(".mv-narr").innerHTML = md(t); const o = q(".mv-opc"); o.hidden = !tapado;
    if (tapado) o.innerHTML = Object.entries(todas(k)).map(([x, y]) => '<button type="button" class="mv-b" data-o="' + esc(x) + '" aria-pressed="' + intento.has(x) + '">' + esc(y) + "</button>").join("");
    pinta(q, k, tapado); q(".mv-cuenta").textContent = palabra + " " + (k + 1) + " de " + n; q(".mv-atras").disabled = k === 0; q(".mv-sigue").textContent = tapado ? "Comprobar" : "Paso ▶"; q(".mv-sigue").disabled = !tapado && k === n - 1;
    if (q(".mv-pred")) q(".mv-pred").setAttribute("aria-pressed", String(pred)); MEMO.set(clave, { k, pred });
  }
  const tapa = () => { tapado = !!(pred && k > 0 && acierto(k)); intento = tapado ? new Set() : null; };
  q(".mv-sigue").addEventListener("click", () => { if (tapado) tapado = false; else if (k < n - 1) { k++; tapa(); } ve(); });
  q(".mv-atras").addEventListener("click", () => { if (k) k--; tapado = false; intento = null; ve(); });
  if (opciones) { q(".mv-pred").addEventListener("click", () => { pred = !pred; if (!pred) { if (tapado) k--; tapado = false; intento = null; } else if (k === n - 1) k = 0; ve(); });
    q(".mv-opc").addEventListener("click", e => { const b = e.target.closest("[data-o]"); if (!b) return; const x = b.dataset.o; if (intento.has(x)) intento.delete(x); else { if (x === "nada") intento.clear(); else intento.delete("nada"); intento.add(x); } el.querySelectorAll("[data-o]").forEach(m => m.setAttribute("aria-pressed", String(intento.has(m.dataset.o)))); }); }
  q(".mv").addEventListener("keydown", e => { if (e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA/.test(e.target.tagName)) return; if (e.key === "ArrowRight") { e.preventDefault(); q(".mv-sigue").click(); } if (e.key === "ArrowLeft") { e.preventDefault(); q(".mv-atras").click(); } });
  ve(); return { q, va: x => { k = x; tapado = false; intento = null; ve(); } };
}
export function carga(el, promesa, monta) { el.textContent = "Cargando el visualizador…"; promesa.then(monta).catch(e => { el.textContent = "No se ha podido cargar el visualizador: " + e.message; }); }
