// cuadro.mjs · ¿Este commit pinta un cuadro verde en tu perfil? (libro de Git y GitHub · AC Institut)
// No está grabado: aplica las reglas de la documentación de GitHub sobre las contribuciones.
// Directiva: {"titulo":"…","etiqueta":"…","idea":"…","reglas":[{"si":"el botón cuando cuenta","no":"el botón cuando no","porque":"por qué no se ve"}],"notas":["se ve","no se ve"]}
import { esc, md, lee, marco } from "./base.mjs";
const CSS = `
.cu-s{ display:grid; grid-template-columns:repeat(7,1fr); gap:5px; max-width:300px; padding:14px 12px 4px; } .cu-s i{ aspect-ratio:1; border-radius:4px; background:#EBEDF0; border:1px solid #DADDE1; } .cu-s i.hoy{ outline:2px solid var(--tinta); outline-offset:2px; } .cu-s i.ve{ background:#2DA44E; border-color:#1F7F3A; }
.cu-p{ padding:6px 12px 12px; } .cu-p ul{ margin:4px 0 0; padding-left:1.2em; } .cu-p li{ margin:2px 0; }
.cu-f{ display:flex; flex-direction:column; gap:8px; } .cu-f .mv-fila .mv-b{ border-radius:6px; font-size:13.5px; } .cu-c{ min-height:13em; } @container (max-width:560px){ .cu-c{ min-height:19em; } }
`;
function monta(C, el) {
  const S = C.reglas.map(() => 0), q = marco(el, C, CSS, '<div class="cu-f">' + C.reglas.map((r, i) => '<div class="mv-fila" role="group">' + [r.si, r.no].map((t, j) => '<button type="button" class="mv-b" data-r="' + i + '" data-j="' + j + '">' + esc(t) + "</button>").join("") + "</div>").join("") + '</div><div class="mv-caja"><div class="mv-barra vino"><span>Tu semana, desde fuera</span><span>hoy, el último</span></div><div class="cu-c"><div class="cu-s" role="img">' + "<i></i>".repeat(6) + '<i class="hoy"></i></div><div class="cu-p" aria-live="polite"></div></div></div>');
  function pinta() {
    const F = C.reglas.filter((r, i) => S[i]); q(".hoy").classList.toggle("ve", !F.length); q(".cu-s").setAttribute("aria-label", F.length ? "El cuadro de hoy está vacío" : "El cuadro de hoy está verde");
    q(".cu-p").innerHTML = md(C.notas[F.length ? 1 : 0]) + (F.length ? "<ul>" + F.map(r => "<li>" + md(r.porque) + "</li>").join("") + "</ul>" : ""); el.querySelectorAll("[data-r]").forEach(b => b.setAttribute("aria-pressed", String(S[b.dataset.r] === +b.dataset.j)));
  }
  el.querySelectorAll("[data-r]").forEach(b => b.addEventListener("click", () => { S[b.dataset.r] = +b.dataset.j; pinta(); })); pinta();
}
export default { render({ model, el }) { monta(lee(model, ["reglas"]), el); } };
