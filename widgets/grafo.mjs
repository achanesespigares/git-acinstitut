// grafo.mjs · La historia de Git, orden a orden (libro de Git y GitHub · AC Institut · anywidget para MyST / Jupyter Book 2)
// No imagina nada: enseña lo que hizo Git (datos/historias/*.json, los graba herramientas/graba.py ejecutando cada orden).
// Directiva: {"archivo":"datos/historias/03-rama-2.json","titulo":"…","etiqueta":"…","idea":"…",
//             "notas":["al empezar","después de la primera orden",…],"mira":"receta.txt"}      (mira: qué archivo se enseña, si hay varios)
// o, para comparar varias historias en pestañas: {"variantes":[{"nombre":"…","archivo":"…","notas":[…]},…], …}
const ESTILOS = `
.gg{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --banda:#666; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111; --verde:#1E6B52; --verdef:#E3F1EB;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.gg *{ box-sizing:border-box; } .gg p{ margin:0; }
.gg-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .gg-tit{ font:700 18px/1.2 var(--titulo); } .gg-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.gg-idea{ color:var(--sub); max-width:72ch; } .gg code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; }
.gg-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.gg-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:10px 15px; min-height:40px; cursor:pointer; } .gg-b:hover{ background:var(--suave); } .gg-b:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.gg-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .gg-b.prim:hover{ background:var(--oscuro); } .gg-b:disabled{ opacity:.35; cursor:default; } .gg-b[aria-pressed=true]{ background:var(--tinta); color:#fff; }
.gg-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.gg-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .gg-narr{ min-height:7.6em; } }
.gg-opc{ display:flex; flex-wrap:wrap; gap:8px; } .gg-opc .gg-b, .gg-tabs .gg-b{ border-radius:6px; font-size:13.5px; } .gg-opc[hidden]{ display:none; }
.gg-caja{ border:2px solid var(--tinta); background:#fff; min-width:0; } .gg-barra{ background:var(--tinta); color:#fff; padding:7px 12px; font:600 13px/1.25 var(--titulo); display:flex; justify-content:space-between; gap:8px; } .gg-barra.vino{ background:var(--acento); } .gg-barra span:last-child{ font-weight:500; text-align:right; } .gg-barra span:first-child{ white-space:nowrap; } .gg-barra .gg-ahora{ font:500 13px/1.25 var(--mono); }
.gg-dos{ display:grid; grid-template-columns:minmax(0,1.5fr) minmax(0,1fr); gap:12px; align-items:start; } @container (max-width:640px){ .gg-dos{ grid-template-columns:minmax(0,1fr); } .gg-dos > :last-child{ order:-1; } }
.gg-lienzo{ position:relative; margin:8px auto 0; } .gg-lienzo svg{ position:absolute; inset:0; width:100%; height:100%; overflow:visible; } .gg-lienzo line{ stroke:var(--filete); stroke-width:3; transition:opacity .35s; } .gg-lienzo line.suelta{ stroke-dasharray:3 6; }
.gg-c{ position:absolute; transition:opacity .35s; } .gg-c.aun, .gg-lienzo line.aun{ opacity:0; }
.gg-pto{ width:26px; height:26px; margin:-13px 0 0 -13px; border-radius:50%; background:var(--tinta); border:3px solid #fff; box-shadow:0 0 0 0 var(--acento); transition:box-shadow .35s, opacity .35s, background .35s; } .gg-pto.en{ box-shadow:0 0 0 3px var(--acento); } .gg-pto.suelto{ background:#fff; border:2.5px dashed var(--banda); }
.gg-txt{ transform:translateX(-50%); text-align:center; font:400 13px/16px var(--texto); height:50px; display:flex; flex-direction:column; } .gg-txt b{ font:600 12.5px/18px var(--mono); } .gg-txt.arriba{ justify-content:flex-end; } .gg-txt.suelto{ color:var(--banda); }
.gg-r{ position:absolute; transform:translateX(-50%); transition:left .5s, top .5s, opacity .35s, background .35s, color .35s; font:600 13.5px/1.15 var(--mono); height:38px; padding:0 9px; display:flex; flex-direction:column; align-items:center; justify-content:center; white-space:nowrap; border:2px solid var(--acento); background:#fff; color:var(--acento); border-radius:4px; } .gg-r i{ display:none; font:600 12px/1.1 var(--titulo); }
.gg-r.etq{ border-color:var(--tinta); color:var(--tinta); border-radius:4px 14px 14px 4px; padding-right:13px; } .gg-r.mano{ background:var(--acento); color:#fff; } .gg-r.mano i{ display:block; } .gg-r.aun{ opacity:0; }
.gg-ley{ padding:2px 12px 10px; font-size:13.5px; color:var(--banda); }
.gg-ord{ margin:0; padding:6px 0; font:400 13.5px/1.75 var(--mono); background:var(--fondo); overflow-x:auto; border:0; border-radius:0; } .gg-ord > span{ display:block; white-space:pre; padding:0 12px; min-width:max-content; } .gg-ord .va{ background:color-mix(in srgb,var(--acento) 20%,#fff); box-shadow:inset 4px 0 0 var(--acento); } .gg-ord .luego{ color:var(--banda); } .gg-ord em{ font:italic 400 14px/1.5 var(--texto); }
.gg-sale{ border-top:2px solid var(--tinta); padding:8px 12px 10px; } .gg-sale h6, .gg-arch h6{ margin:0 0 2px; font:600 12.5px/1.3 var(--titulo); color:var(--banda); } .gg-sale pre{ margin:0; padding:0; background:none; border:0; font:500 13px/1.55 var(--mono); color:var(--tinta); white-space:pre-wrap; overflow-wrap:anywhere; min-height:4.7em; } .gg-sale pre.mal{ color:#A3141F; } .gg-sale pre.nada{ font:400 14px/1.5 var(--texto); color:var(--banda); }
.gg-arch{ font:500 14px/1.9 var(--mono); padding:6px 0; } .gg-arch > span{ display:block; padding:0 12px; } .gg-arch .mas{ background:var(--verdef); box-shadow:inset 4px 0 0 var(--verde); } .gg-arch .marca{ color:#A3141F; font-weight:600; } .gg-arch .menos{ color:var(--banda); text-decoration:line-through; } .gg-pend{ border-top:1px solid var(--fila); padding:7px 12px; font-size:13.5px; color:var(--sub); min-height:36px; }
.gg:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .gg:fullscreen .gg-tit{ font-size:26px; } .gg:fullscreen .gg-ord, .gg:fullscreen .gg-arch, .gg:fullscreen .gg-sale pre{ font-size:19px; } .gg:fullscreen .gg-lienzo{ zoom:1.35; }
@media (prefers-reduced-motion:reduce){ .gg-lienzo *{ transition:none !important; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*([^*\s][^*]*)\*/g, "<em>$1</em>");
const OPC = { commit: "Aparece un commit", nombre: "Aparece un nombre", mueve: "Un nombre cambia de sitio", borra: "Desaparece un nombre", etiqueta: "Se pone una etiqueta", mano: "Cambia el nombre que llevas en la mano", archivos: "Cambian los archivos de la carpeta", nada: "No cambia nada" };
const MEMO = new Map(), DATOS = new Map();

// Lo que ha cambiado de un paso al siguiente
function cambios(a, b) {
  const c = new Set(), igual = (x, y) => JSON.stringify(x) === JSON.stringify(y);
  if (b.commits.length > a.commits.length) c.add("commit");
  for (const r in b.ramas) if (!(r in a.ramas)) c.add("nombre"); else if (a.ramas[r] !== b.ramas[r]) c.add("mueve");
  for (const r in a.ramas) if (!(r in b.ramas)) c.add("borra");
  if (!igual(a.etiquetas, b.etiquetas)) c.add("etiqueta");
  if (a.mano !== b.mano) c.add("mano");
  if (!igual(a.archivos, b.archivos)) c.add("archivos");
  if (!c.size) c.add("nada");
  return c;
}
// Las líneas de un archivo comparadas con las de antes (subsecuencia común más larga)
function compara(a, b) {
  const T = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0)), sal = [];
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) T[i][j] = a[i] === b[j] ? T[i + 1][j + 1] + 1 : Math.max(T[i + 1][j], T[i][j + 1]);
  let i = 0, j = 0;
  while (i < a.length || j < b.length) if (i < a.length && j < b.length && a[i] === b[j]) { sal.push(["", b[j]]); i++; j++; } else if (i < a.length && (j === b.length || T[i + 1][j] >= T[i][j + 1])) sal.push(["menos", a[i++]]); else sal.push(["mas", b[j++]]);
  return sal;
}

function monta(V, C, el, cual = 0) {
  const D = V[cual].D, clave = V[cual].archivo + "·" + C.etiqueta, notas = V[cual].notas || C.notas || [];
  const P = D.pasos, N = D.commits.length, piso = c => c.rama === "main" ? 0 : 1, pos = Object.fromEntries(D.commits.map((c, i) => [c.id, { x: (i + .5) / N * 100, piso: piso(c) }]));
  const NOMBRES = [...new Set(P.flatMap(p => Object.keys(p.ramas)))], ETQ = [...new Set(P.flatMap(p => Object.keys(p.etiquetas || {})))], ES = "etiqueta ", SUELTO = P.some(p => p.mano === null), HAY1 = D.commits.some(c => piso(c)), ALTO = 43, LM = Math.max(...D.commits.map(c => c.mensaje.length)), TX = N < 4 || LM < 16 ? 50 : LM < 20 ? 68 : LM < 26 ? 86 : 100;
  // En cada commit, los nombres en fila: primero el que se lleva en la mano
  const pila = p => { const m = {}; if (!p.en) return m; const en = (h, r) => (m[h] = m[h] || []).push(r); if (p.mano === null) en(p.en, "HEAD"); else en(p.ramas[p.mano], p.mano); for (const r of NOMBRES) if (r in p.ramas && r !== p.mano) en(p.ramas[r], r); for (const r of ETQ) if (r in (p.etiquetas || {})) en(p.etiquetas[r], ES + r); return m; };
  const alto = q => Math.max(0, ...P.flatMap(p => Object.entries(pila(p)).filter(([h]) => pos[h].piso === q).map(([, l]) => l.length)));
  const Y1 = alto(1) * ALTO + TX + 22, Y0 = HAY1 ? Y1 + 78 : 26, H = Y0 + TX + 20 + alto(0) * ALTO + 6, y = q => q ? Y1 : Y0;

  el.innerHTML = "<style>" + ESTILOS + '</style><div class="gg" tabindex="-1"><div class="gg-cab"><span class="gg-tit"></span><span class="gg-etq"></span></div><p class="gg-idea"></p>' + (V.length > 1 ? '<div class="gg-fila gg-tabs" role="group" aria-label="Qué historia">' + V.map((v, i) => '<button type="button" class="gg-b" data-v="' + i + '" aria-pressed="' + (i === cual) + '">' + esc(v.nombre) + "</button>").join("") + "</div>" : "") +
    '<div class="gg-fila"><button type="button" class="gg-b gg-atras" aria-label="Paso anterior">◀</button><button type="button" class="gg-b prim gg-sigue">Paso ▶</button><button type="button" class="gg-b gg-pred" aria-pressed="false" title="Di tú qué va a pasar antes de verlo">Predicción</button><button type="button" class="gg-b gg-proy" title="Pantalla completa, para clase">Proyectar</button><span class="gg-cuenta"></span></div>' +
    '<p class="gg-narr" aria-live="polite"></p><div class="gg-opc" role="group" aria-label="Qué va a pasar" hidden></div>' +
    '<div class="gg-caja"><div class="gg-barra vino"><span>La historia</span><span class="gg-ahora"></span></div><div class="gg-lienzo" role="img" style="height:' + H + "px;max-width:" + N * 170 + 'px"><svg aria-hidden="true">' +
    D.commits.flatMap(c => c.padres.map(q => '<line data-l="' + c.id + '" x1="' + pos[q].x + '%" y1="' + y(pos[q].piso) + '" x2="' + pos[c.id].x + '%" y2="' + y(pos[c.id].piso) + '"/>')).join("") + "</svg>" +
    D.commits.map(c => { const { x, piso: q } = pos[c.id]; return '<span class="gg-c gg-pto" data-p="' + c.id + '" style="left:' + x + "%;top:" + y(q) + 'px"></span><span class="gg-c gg-txt' + (q ? " arriba" : "") + '" data-t="' + c.id + '" style="width:min(100px,' + (100 / N).toFixed(2) + '%);padding:0 3px;left:' + x + "%;top:" + (q ? Y1 - TX - 17 : Y0 + 17) + "px;height:" + TX + 'px"><b>' + c.id + "</b><span>" + esc(c.mensaje) + "</span></span>"; }).join("") +
    [...NOMBRES, ...(SUELTO ? ["HEAD"] : [])].map(r => '<span class="gg-r aun" data-r="' + esc(r) + '"><i>' + (r === "HEAD" ? "sin rama" : "HEAD") + "</i>" + esc(r) + "</span>").join("") + ETQ.map(r => '<span class="gg-r etq aun" data-r="' + esc(ES + r) + '">' + esc(r) + "</span>").join("") + '</div><p class="gg-ley"></p></div>' +
    '<div class="gg-dos"><div class="gg-caja"><div class="gg-barra"><span>La terminal</span><span>Git ' + esc(D.git) + '</span></div><pre class="gg-ord" tabindex="0"></pre><div class="gg-sale"><h6>Lo que contesta</h6><pre></pre></div></div><div class="gg-caja"><div class="gg-barra"><span>Tu carpeta</span><span></span></div><div class="gg-arch"></div><p class="gg-pend"></p></div></div></div>';
  const q = s => el.querySelector(s), raiz = q(".gg");
  q(".gg-tit").textContent = C.titulo || ""; q(".gg-etq").textContent = C.etiqueta || ""; q(".gg-idea").innerHTML = md(C.idea || "");
  q(".gg-ley").innerHTML = "El tiempo va hacia la derecha. En vino, el nombre que llevas en la mano." + (ETQ.length ? " En negro, las etiquetas." : "") + (P.some(p => p.sinNombre.length) ? " A trazos, un commit al que no llega ningún nombre." : "");
  let { k, pred } = MEMO.get(clave) || { k: 0, pred: false }, tapado = false, intento = null;

  function historia(p) {
    const m = pila(p), hay = new Set(p.commits), suelto = new Set(p.sinNombre);
    el.querySelectorAll("[data-p]").forEach(n => { const h = n.dataset.p; n.className = "gg-c gg-pto" + (hay.has(h) ? "" : " aun") + (suelto.has(h) ? " suelto" : "") + (p.en === h ? " en" : ""); });
    el.querySelectorAll("[data-t]").forEach(n => { n.classList.toggle("aun", !hay.has(n.dataset.t)); n.classList.toggle("suelto", suelto.has(n.dataset.t)); });
    el.querySelectorAll("[data-l]").forEach(n => { n.classList.toggle("aun", !hay.has(n.dataset.l)); n.classList.toggle("suelta", suelto.has(n.dataset.l)); });
    el.querySelectorAll("[data-r]").forEach(n => {
      const r = n.dataset.r, h = Object.keys(m).find(x => m[x].includes(r)); n.classList.toggle("aun", !h); n.classList.toggle("mano", r === p.mano || r === "HEAD"); if (!h) return;
      const i = m[h].indexOf(r); const w = r.replace(ES, "").length * 4.1 + 13; n.style.left = "clamp(" + w + "px," + pos[h].x + "%,calc(100% - " + w + "px))"; n.style.top = (pos[h].piso ? Y1 - TX - 17 - ALTO * (i + 1) + 1 : Y0 + TX + 20 + ALTO * i) + "px";
    });
    q(".gg-lienzo").setAttribute("aria-label", D.commits.filter(c => hay.has(c.id)).map(c => "Commit " + c.id + ", «" + c.mensaje + "»" + (c.padres.length ? ", detrás de " + c.padres.join(" y ") : "") + (m[c.id] ? ". Nombres: " + m[c.id].map(r => r + (r === p.mano ? " (en la mano)" : "")).join(", ") : "")).join(". ") + ".");
  }
  function pinta() {
    const s = P[k], ve = tapado ? P[k - 1] : s, antes = P[Math.max(0, (tapado ? k - 1 : k) - 1)];
    let t = notas[k] || "";
    if (tapado) t = "**Dilo tú.** ¿Qué va a pasar con `" + s.orden + "`? Toca todo lo que creas y pulsa «Comprobar».";
    else if (intento) { const c = cambios(P[k - 1], s), falta = [...c].filter(x => !intento.has(x)), sobra = [...intento].filter(x => !c.has(x)), f = l => l.map(x => "«" + OPC[x] + "»").join(", "); t = (falta.length + sobra.length ? "**Casi.** " + (falta.length ? "Faltaba " + f(falta) + ". " : "") + (sobra.length ? "Sobraba " + f(sobra) + ". " : "") : "**Justo.** ") + t; }
    q(".gg-narr").innerHTML = md(t);
    const o = q(".gg-opc"); o.hidden = !tapado; if (tapado) o.innerHTML = Object.keys(OPC).filter(x => !["borra", "etiqueta"].includes(x) || P.some((p, i) => i && cambios(P[i - 1], p).has(x))).map(x => '<button type="button" class="gg-b" data-o="' + x + '" aria-pressed="' + intento.has(x) + '">' + OPC[x] + "</button>").join("");
    historia(ve); q(".gg-ahora").textContent = s.tipo === "orden" ? "$ " + s.orden : "";
    q(".gg-ord").innerHTML = P.map((p, i) => p.tipo === "inicio" ? "" : '<span class="' + (i === k ? "va" : i > k ? "luego" : "") + '">' + (p.tipo === "editar" ? "<em>✎ cambias " + esc(p.archivo) + " en el editor</em>" : "$ " + esc(p.orden)) + "</span>").join("");
    const pr = q(".gg-sale pre"), sale = tapado ? "" : s.sale; pr.className = !sale ? "nada" : s.mal ? "mal" : ""; pr.textContent = sale || (tapado ? "…" : s.tipo === "orden" ? "Nada. En Git suele ser buena señal." : "");
    const nom = C.mira in ve.archivos ? C.mira : Object.keys(ve.archivos)[0] || ""; q(".gg-dos .gg-caja:last-child .gg-barra span:last-child").textContent = nom;
    const lin = p => (p.archivos[nom] || "").split("\n").slice(0, -1); q(".gg-arch").innerHTML = compara(lin(antes), lin(ve)).map(([c, l]) => '<span class="' + c + (/^(<<<<<<<|=======|>>>>>>>)/.test(l) ? " marca" : "") + '">' + esc(l) + "</span>").join("") || '<span class="menos" style="text-decoration:none">Vacía</span>';
    q(".gg-pend").textContent = ve.uniendo ? ve.chocan.length ? "A medio unir: Git espera que decidas tú." : "Decidido. Falta el commit que une." : ve.pendiente ? "Has cambiado el archivo, pero la historia todavía no lo sabe." : "La historia lo tiene guardado.";
    q(".gg-cuenta").textContent = "Paso " + (k + 1) + " de " + P.length; q(".gg-atras").disabled = k === 0; q(".gg-sigue").textContent = tapado ? "Comprobar" : "Paso ▶"; q(".gg-sigue").disabled = !tapado && k === P.length - 1; q(".gg-pred").setAttribute("aria-pressed", String(pred));
    MEMO.set(clave, { k, pred });
  }
  const tapa = () => { tapado = pred && k > 0 && P[k].tipo === "orden"; intento = tapado ? new Set() : null; };
  q(".gg-sigue").addEventListener("click", () => { if (tapado) tapado = false; else if (k < P.length - 1) { k++; tapa(); } pinta(); });
  q(".gg-atras").addEventListener("click", () => { if (k) k--; tapado = false; intento = null; pinta(); });
  q(".gg-pred").addEventListener("click", () => { pred = !pred; if (!pred) { if (tapado) k--; tapado = false; intento = null; } else if (k === P.length - 1) k = 0; pinta(); });
  q(".gg-opc").addEventListener("click", e => { const b = e.target.closest("[data-o]"); if (!b) return; const x = b.dataset.o; if (intento.has(x)) intento.delete(x); else { if (x === "nada") intento.clear(); else intento.delete("nada"); intento.add(x); } el.querySelectorAll("[data-o]").forEach(n => n.setAttribute("aria-pressed", String(intento.has(n.dataset.o)))); });
  const proy = q(".gg-proy");
  if (!document.fullscreenEnabled || !raiz.requestFullscreen) proy.remove();
  else proy.addEventListener("click", () => { document.fullscreenElement || (raiz.getRootNode() || {}).fullscreenElement ? document.exitFullscreen() : raiz.requestFullscreen().then(() => raiz.focus()).catch(() => {}); });
  raiz.addEventListener("keydown", e => { if (e.ctrlKey || e.metaKey || e.altKey) return; if (e.key === "ArrowRight") { e.preventDefault(); q(".gg-sigue").click(); } if (e.key === "ArrowLeft") { e.preventDefault(); q(".gg-atras").click(); } });
  el.querySelectorAll("[data-v]").forEach(b => b.addEventListener("click", () => monta(V, C, el, +b.dataset.v)));
  pinta();
}
async function trae(f) { if (!DATOS.has(f)) DATOS.set(f, fetch(new URL("../" + f, import.meta.url)).then(r => { if (!r.ok) throw new Error(f + ": " + r.status); return r.json(); })); try { return await DATOS.get(f); } catch (e) { DATOS.delete(f); throw e; } }
function render({ model, el }) {
  const C = Object.fromEntries(["archivo", "variantes", "titulo", "etiqueta", "idea", "notas", "mira"].map(n => [n, model.get(n)]));
  el.textContent = "Cargando el visualizador…";
  Promise.all((C.variantes || [{ archivo: C.archivo }]).map(async v => ({ ...v, D: await trae(v.archivo) }))).then(V => monta(V, C, el)).catch(e => { el.textContent = "No se ha podido cargar el visualizador: " + e.message; });
}
export default { render };
