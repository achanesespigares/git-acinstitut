// web.cjs · recorre la web inglesa entera a dos anchos: abre cada página, lleva cada visualizador hasta el final (también con
// «Prediction»), pulsa todos sus botones y busca errores, desbordes y español en pantalla. Con la web servida en /en:
//     node en/comprobaciones/web.cjs [http://localhost:8123/en] [carpeta para las fotos]
const { chromium } = require('playwright');
const fs = require('fs');
const BASE = process.argv[2] || 'http://localhost:8123/en', FOTOS = process.argv[3];
const ES = /\b(el|la|los|las|una|unos|que|para|con|por|está|este|esta|más|como|cuando|línea|fila|paso|pasos|vuelta|siguiente|todavía|nuevo|cambia|valor|también|del|se|su|sus|función|programa|página|rama|receta|guardar|dice|cuánto|huevos|patatas|aceite|pulsa|toca|cocina|carpeta|archivo|nada|sin|hace|tú|dilo)\b/gi;
(async () => {
  const b = await chromium.launch(); let mal = 0;
  for (const ancho of [1280, 390]) {
    const ctx = await b.newContext({ viewport: { width: ancho, height: 900 }, deviceScaleFactor: 1 });
    const p = await ctx.newPage(), errores = [];
    p.on('pageerror', e => errores.push('pageerror: ' + e.message.slice(0, 160)));
    p.on('console', m => { if (m.type() === 'error' && !/https:\/\/|Failed to load resource/.test(m.text())) errores.push('console: ' + m.text().slice(0, 160)); });
    p.on('response', r => { if (r.status() >= 400 && r.url().includes('localhost')) errores.push(r.status() + ' ' + r.url()); });
    const paginas = ['', ...fs.readdirSync(__dirname + '/../chapters').filter(f => f.endsWith('.md')).sort().map(f => 'chapters/' + f.replace(/^\d+-|\.md$/g, ''))];
    for (const u of paginas) {
      errores.length = 0;
      await p.goto(BASE + '/' + u, { waitUntil: 'load' }); await p.waitForTimeout(900);
      const alto = await p.evaluate(() => document.body.scrollHeight);                 // para que carguen todos
      for (let y = 0; y < alto; y += 700) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(25); }
      await p.waitForTimeout(500);
      const cajas = p.locator('.mv, .gg'), n = await cajas.count(), textos = new Set(); let pasos = 0, botones = 0, falla = '';
      for (let i = 0; i < n; i++) {
        const r = await cajas.nth(i).evaluate(async caja => {
          const t = new Set(), mira = () => { caja.innerText.split('\n').forEach(x => t.add(x)); caja.querySelectorAll('[title],[aria-label],[placeholder],[alt]').forEach(e => ['title', 'aria-label', 'placeholder', 'alt'].forEach(a => e.getAttribute(a) && t.add(e.getAttribute(a)))); };
          const q = s => caja.querySelector(s), vis = e => e && !e.disabled && e.offsetParent !== null, pausa = ms => new Promise(f => setTimeout(f, ms));
          let k = 0, bo = 0, fin = true, ancha = 0; const mide = () => { ancha = Math.max(ancha, caja.scrollWidth - caja.clientWidth); };
          const acaba = async () => { const s = () => q('.mv-sigue, .gg-sigue'); if (!s()) return; let j = 0; while (vis(s()) && j < 80) { s().click(); j++; mira(); mide(); } k += j; fin = fin && !vis(s()); };
          mira(); mide(); await acaba();
          const pred = q('.mv-pred, .gg-pred');
          if (vis(pred)) { pred.click(); mira(); let j = 0; while (vis(q('.mv-sigue, .gg-sigue')) && j < 160) { const o = q('[data-o]:not([disabled])'); if (vis(o)) { o.click(); mira(); } q('.mv-sigue, .gg-sigue').click(); mira(); mide(); j++; await pausa(0); } k += j; pred.click(); }
          const clave = e => e.className.split(' ').filter(c => !/va|on|sel/.test(c))[0] + JSON.stringify(e.dataset) + (Object.keys(e.dataset).length ? '' : e.textContent), hechos = new Set();
          for (let v = 0; v < 120; v++) {                                              // cada botón, una vez; al pulsar pueden salir otros
            const e = [...caja.querySelectorAll('button, input[type=checkbox], input[type=radio], [role=button], [data-i], [data-c]')].find(e => vis(e) && !/proy/.test(e.className) && !hechos.has(clave(e)));
            if (!e) break; hechos.add(clave(e)); e.click(); bo++; await pausa(5); mira(); mide();
            if (e.dataset.v !== undefined) { await acaba(); }
          }
          for (const s of caja.querySelectorAll('select')) for (const o of s.options) { s.value = o.value; s.dispatchEvent(new Event('input', { bubbles: true })); s.dispatchEvent(new Event('change', { bubbles: true })); bo++; mira(); mide(); }
          const rotas = [...caja.querySelectorAll('img')].filter(x => x.complete && !x.naturalWidth).length;
          return { k, bo, fin, t: [...t], ancha, rotas, vacia: caja.innerText.trim().length < 40, tit: (q('.mv-tit, .gg-tit') || {}).textContent };
        });
        pasos += r.k; botones += r.bo; r.t.forEach(x => textos.add(x));
        if (!r.fin) falla += ` «${r.tit}» no llega al final`; if (r.ancha > 1) falla += ` «${r.tit}» se sale ${r.ancha} px`;
        if (r.rotas) falla += ` «${r.tit}» ${r.rotas} imágenes rotas`; if (r.vacia) falla += ` visor ${i + 1} vacío`;
      }
      const esperados = u && fs.existsSync(__dirname + '/../chapters') ? (fs.readFileSync(__dirname + '/../chapters/' + fs.readdirSync(__dirname + '/../chapters').find(f => f.replace(/^\d+-|\.md$/g, '') === u.slice(9)), 'utf8').match(/^```\{anywidget\}/gm) || []).length : 1;
      const todos = await p.evaluate(() => [...document.querySelectorAll('*')].filter(e => e.shadowRoot && e.shadowRoot.textContent.trim().length > 40).length);
      if (todos < esperados) falla += ` ${todos} visualizadores de ${esperados}`;
      const desborde = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      const cuerpo = await p.evaluate(() => { let t = document.body.innerText; document.querySelectorAll('*').forEach(e => { if (e.shadowRoot) e.shadowRoot.querySelectorAll('*').forEach(x => { if (!/STYLE/.test(x.tagName) && !x.children.length) t += '\n' + x.textContent; }); }); return t; });
      cuerpo.split('\n').forEach(x => textos.add(x));
      const esp = [...textos].filter(x => (x.match(ES) || []).length >= 2 || /[¿¡«»]/.test(x)).slice(0, 8);
      const e = [...new Set(errores)].slice(0, 3).join(' | '); if (desborde > 0 || falla || e) mal++;
      if (FOTOS) await p.screenshot({ path: `${FOTOS}/${ancho}-${u.replace(/\W/g, '-') || 'index'}.png`, fullPage: true });
      console.log(ancho, u || '(portada)', '· visualizadores', todos, '· pasos', pasos, '· botones', botones, desborde > 0 ? 'DESBORDA ' + desborde : '', falla, e, esp.length ? '\n    ES? ' + esp.map(x => x.slice(0, 160)).join('\n    ES? ') : '');
    }
    await ctx.close();
  }
  await b.close(); console.log(mal ? mal + ' páginas con problemas' : 'Todo bien'); process.exit(mal ? 1 : 0);
})();
