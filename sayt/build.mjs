// node sayt/build.mjs  ->  public/index.html va public/ru/index.html
import fs from 'node:fs';
import { D, QS, ST, RU, HEAD } from './matn.mjs';
import * as R from '../src/render.js';
const at = p => new URL('../' + p, import.meta.url), rd = p => fs.readFileSync(at(p), 'utf8');
const H0 = rd('sayt/index.html'), J0 = rd('sayt/main.js'), C = JSON.parse(rd('src/defaults.json'));
const uzD = eval(J0.match(/^const D=(\[\[[\s\S]*?\]\]\]);/m)[1]);
const keys = Object.keys(RU).sort((a, b) => b.length - a.length), re = new RegExp(keys.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'g'), used = new Set();
const tr = s => s.replace(re, k => (used.add(k), RU[k]));
for (const l of ['uz', 'ru']) {
  const h = HEAD[l]; let html = H0, js = J0;
  if (l === 'ru') {
    const one = (r, v) => { if (!r.test(js)) throw Error('topilmadi ' + r); js = js.replace(r, () => v); };
    one(/^const D=\[\[[\s\S]*?\]\]\];/m, 'const D=' + JSON.stringify(D.ru) + ';'); one(/^const QS=\[.*?\];/m, 'const QS=' + JSON.stringify(QS.ru) + ';');
    one(/^const ST=\[\[.*?\]\];/m, 'const ST=' + JSON.stringify([0, 5, 4, 6, 7, -1].map((n, i) => [n, ST.ru[i]])) + ';');
    js = tr(js); html = tr(html).replace('<html lang="uz">', '<html lang="ru">');
  }
  const head = `<title>${h.t}</title>
<meta name="description" content="${h.d}">
<link rel="canonical" href="${h.u}">
<link rel="alternate" hreflang="uz" href="https://maksudoff.uz/"><link rel="alternate" hreflang="ru" href="https://maksudoff.uz/ru/"><link rel="alternate" hreflang="x-default" href="https://maksudoff.uz/">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Maksudoff"><meta property="og:locale" content="${h.o}"><meta property="og:title" content="${h.t}"><meta property="og:description" content="${h.d}"><meta property="og:url" content="${h.u}">
<meta property="og:image" content="https://maksudoff.uz/og.jpg?v=3"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="https://maksudoff.uz/og.jpg?v=3">
<meta name="theme-color" content="#EFDCD5">
<link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" type="image/svg+xml" href="/brand/favicon.svg"><link rel="icon" type="image/png" sizes="96x96" href="/brand/icon-96.png"><link rel="icon" type="image/png" sizes="192x192" href="/brand/icon-192.png"><link rel="apple-touch-icon" href="/brand/apple-touch-icon.png"><link rel="manifest" href="/site.webmanifest">
<script type="application/ld+json">${R.jsonLd(C, l)}</script>`;
  const list = l === 'ru' ? D.ru : uzD;
  const M = { HEAD: head, TIL: l === 'ru' ? '<a class="til" href="/" hreflang="uz" lang="uz" aria-label="O‘zbekcha">UZ</a>' : '<a class="til" href="/ru/" hreflang="ru" lang="ru" aria-label="Русская версия">RU</a>',
    ROYXAT: '<noscript><ul class="rx">' + list.map(e => `<li><b>${e[0]}</b> ${e[1]}</li>`).join('') + '</ul></noscript>', LOYIHA: R.projectsHtml(C, l), NARX: R.plansHtml(C, l), TARTIB: R.stepsHtml(C, l), SAVOL: R.faqHtml(C, l), JS: js };
  // JS eng oxirida, ichidagi $ belgilari buzilmasligi uchun funksiya bilan
  for (const k in M) { const m = k === 'JS' ? '/*JS*/' : `<!--${k}-->`; if (!html.includes(m)) throw Error('belgi yoq ' + m); html = html.split(m).join(M[k]); }
  html = html.replace(/(["'(=])img\//g, '$1/img/uy/').replace(/^\s*\/\*(?!JS).*?\*\/\s*$/gm, '');
  fs.writeFileSync(at(l === 'ru' ? 'public/ru/index.html' : 'public/index.html'), html); console.log(l, html.length);
  if (l === 'ru') { const miss = keys.filter(k => !used.has(k)); if (miss.length) console.log('ishlatilmadi:', miss); const left = html.replace(/<!--.*?-->/gs, '').match(/[^\n]{0,40}[oOgG]‘[^\n]{0,40}/g); if (left) console.log("o'zbekcha qoldi:", left.slice(0, 20)); }
}
