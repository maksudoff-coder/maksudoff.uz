// Saqlangan (yoki boshlang'ich) kontentdan bosh sahifa bo'limlarini yasaydi. sayt/build.mjs ham, worker.js ham shu funksiyalarni ishlatadi.
export const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const raw = (o, l) => String((l === 'ru' ? (o?.ru || o?.uz) : o?.uz) || '');
const typo = (s, l) => l === 'ru' ? s : s.replace(/([OoGg])'/g, '$1‘').replace(/'/g, '’');
const tx = (o, l) => esc(typo(raw(o, l), l));
const host = u => { try { return new URL(u).host.replace(/^www\./, ''); } catch { return u; } };
const MOCK_IMG = { math: '/img/projects/mathclub.webp', tut: '/img/projects/maksudova.webp' };
const open = (c = '') => `<article class="blk${c}"><div class="bd"></div><div class="cn">`, close = '</div></article>';

export function projectsHtml(c, l) {
  return c.projects.map((p, i) => {
    const img = p.img || MOCK_IMG[p.mock] || '', wide = i === 0 || (i === c.projects.length - 1 && i % 2 === 1);
    return open(wide ? ' wd' : '') + (img ? `<div class="sc"><img src="${esc(img)}" alt="${tx(p.title, l)}" loading="lazy" width="1400" height="875"></div>` : '')
      + `<div class="tt"><h3>${tx(p.title, l)}</h3><p>${tx(p.desc, l)}</p>`
      + (p.url ? `<a class="bt ${i ? 'lt' : 'dk'}" href="${esc(p.url)}" target="_blank" rel="noopener">${esc(host(p.url))}</a>` : (raw(p.note, l) ? `<p class="iz">${tx(p.note, l)}</p>` : '')) + '</div>' + close;
  }).join('\n');
}

export function plansHtml(c, l) {
  return c.plans.map(p => open() + `<h3>${tx(p.name, l)}</h3><p class="nm">${esc(p.price)} <small>${l === 'ru' ? 'сум и выше' : 'so‘mdan'}</small></p><p class="du">${tx(p.time, l)}</p><ul>${p.features.map(f => `<li>${tx(f, l)}</li>`).join('')}</ul><a class="bt lt" href="#yoz" data-plan="${tx(p.name, l)}">${l === 'ru' ? 'Выбрать' : 'Tanlash'}</a>` + close).join('\n')
    + '\n' + open(' wd') + (l === 'ru'
      ? '<div><h3>Мобильное приложение, бот, CRM, платформа, автоматизация, AI, видео</h3><p>Цена по договорённости. Напишите, что нужно, оценим объём и назовём сумму.</p></div><p><b>Первым 3 клиентам скидка 30%.</b><br>Ежемесячной платы за хостинг нет.</p>'
      : '<div><h3>Mobil ilova, bot, CRM, platforma, avtomatlashtirish, AI, video</h3><p>Narxi kelishiladi. Nima kerakligini yozing, hajmini ko‘rib aytamiz.</p></div><p><b>Birinchi 3 ta mijozga 30% chegirma.</b><br>Hosting uchun oylik to‘lov yo‘q.</p>') + close;
}

export const stepsHtml = (c, l) => c.steps.map(s => `<li><h3>${tx(s.title, l)}</h3><p>${tx(s.desc, l)}</p></li>`).join('');
export const faqHtml = (c, l) => c.faq.map(f => `<details name="savol"><summary>${tx(f.q, l)}</summary><p>${tx(f.a, l)}</p></details>`).join('');

export function jsonLd(c, l) {
  const data = [
    { '@context': 'https://schema.org', '@type': 'ProfessionalService', name: 'Maksudoff', url: l === 'ru' ? 'https://maksudoff.uz/ru/' : 'https://maksudoff.uz/',
      image: 'https://maksudoff.uz/og.jpg', logo: 'https://maksudoff.uz/brand/icon-512.png',
      description: l === 'ru' ? 'Сайты, интернет-магазины, мобильные приложения, веб-платформы, CRM, Telegram-боты, автоматизация и AI-помощники для бизнеса.' : 'Biznes uchun saytlar, onlayn do‘konlar, mobil ilovalar, platformalar, CRM, Telegram botlar, avtomatlashtirish va AI yordamchilar.',
      email: 'info@maksudoff.uz', telephone: '+998939625556', priceRange: "2 500 000 – 10 000 000+ so'm",
      address: { '@type': 'PostalAddress', addressLocality: 'Toshkent', addressCountry: 'UZ' }, areaServed: 'UZ',
      sameAs: ['https://t.me/maksudoff', 'https://instagram.com/maksudoff.uz', 'https://t.me/maksudoff_uz'] },
    { '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: c.faq.map(f => ({ '@type': 'Question', name: raw(f.q, l), acceptedAnswer: { '@type': 'Answer', text: raw(f.a, l) } })) },
  ];
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

// Admin saqlagan kontentni tayyor sahifaga qo'yish
export function rewrite(res, c, l) {
  const put = f => ({ element(el) { el.setInnerContent(f(c, l), { html: true }); } });
  return new HTMLRewriter()
    .on('#k-loyiha', put(projectsHtml)).on('#k-narx', put(plansHtml)).on('#k-tartib', put(stepsHtml)).on('#k-savol', put(faqHtml))
    .on('script[type="application/ld+json"]', put(jsonLd)).transform(res);
}
