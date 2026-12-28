// Lo que afirman en inglés el texto y las respuestas del capítulo 12 sobre direcciones (el de comprobaciones/12.mjs, con el visualizador traducido).
// Antes, python3 en/construye.py.   node en/comprobaciones/12.mjs > en/comprobaciones/12.txt
import { readFileSync } from "node:fs";
const s = readFileSync(new URL("../_obra/widgets/direccion.mjs", import.meta.url), "utf8"), limpia = eval(s.match(/const limpia = (.+);\n/)[1]);
const direccion = new Function("limpia", s.match(/export (function direccion[\s\S]+?)\nconst PONE/)[1] + "; return direccion;")(limpia);
console.log("ej 1:", direccion("bruno", "recipes", ""), direccion("bruno", "bruno.github.io", ""), direccion("bruno", "Notes-2027", "")); console.log("con dominio:", direccion("ada", "tortilla", "recipes.ada.com"));
const B = direccion("bruno", "recipes", ""); for (const x of ["soup.jpg", "/soup.jpg", "Soup.jpg", "/recipes/soup.jpg"]) console.log("ej 2:", x, "→", new URL(x, B).href);
