const T0 = Date.now();
const f = document.getElementById('lead');
if (f) f.addEventListener('submit', async (e) => {
  e.preventDefault();
  const m = document.getElementById('msg'), b = f.querySelector('button'), d = Object.fromEntries(new FormData(f));
  const badName = d.name.trim().length < 2, badTel = d.phone.replace(/\D/g, '').length < 9;
  f.name.setAttribute('aria-invalid', badName); f.phone.setAttribute('aria-invalid', badTel);
  if (badName || badTel) { m.className = 'msg wide bad'; m.textContent = badName ? 'Ismingizni yozing.' : "Telefon raqamini to'liq yozing, masalan 90 123 45 67."; (badName ? f.name : f.phone).focus(); return; }
  b.disabled = true; m.className = 'msg wide'; m.textContent = 'Yuborilyapti...';
  try {
    const r = await fetch('/api/lead', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name: d.name, phone: d.phone, msg: `Kurs: ${d.course}. Qulay vaqt: ${d.time}.`, ctx: 'Demo sayt: Prime Time (primetime)', ms: Date.now() - T0 }) });
    if (!r.ok) throw 0;
    m.className = 'msg wide good'; m.textContent = "Rahmat, arizangiz qabul qilindi. Tez orada bog'lanamiz."; f.reset();
  } catch { m.className = 'msg wide bad'; m.textContent = "Ariza yuborilmadi. Iltimos, telefon qiling."; }
  b.disabled = false;
});
const q = document.getElementById('quiz');
if (q) {
  const Q = JSON.parse(q.dataset.q); let i = 0, ok = 0;
  const el = (t, c, x) => { const n = document.createElement(t); if (c) n.className = c; if (x) n.textContent = x; return n; };
  const show = (focus) => {
    q.replaceChildren();
    if (i === Q.length) {
      const h = el('h3', '', `${Q.length} ta savoldan ${ok} tasiga to'g'ri javob berdingiz`); h.tabIndex = -1;
      const p = el('p', 'lead', ok < 3 ? "Noldan boshlaydigan guruh sizga to'g'ri keladi." : ok < 5 ? "Asosi bor. Bilimni tartibga solib, 1C amaliyotiga o'tish mumkin." : "Nazariyani yaxshi bilasiz, endi 1C dasturida ko'proq mashq kerak.");
      const a = el('div', 'acts'), j = el('a', 'btn', 'Kursga yozilish'), r = el('button', 'btn quiet', 'Qayta ishlash'); j.href = '#yozilish'; r.type = 'button'; r.onclick = () => { i = ok = 0; show(1); };
      a.append(j, r); q.append(h, p, a); h.focus(); return;
    }
    const [t, o] = Q[i], h = el('h3', '', t), w = el('div', 'opts'); h.tabIndex = -1;
    const order = o.map((_, n) => n); for (let k = order.length - 1; k > 0; k--) { const z = Math.floor(Math.random() * (k + 1)); [order[k], order[z]] = [order[z], order[k]]; }
    order.forEach((n) => { const b = el('button', 'opt', o[n]); b.type = 'button'; b.dataset.n = n; b.onclick = () => {
      w.querySelectorAll('button').forEach((c) => { c.disabled = true; if (c.dataset.n === '0') c.classList.add('y'); }); if (n) b.classList.add('x'); else ok++;
      setTimeout(() => { i++; show(1); }, 1100); }; w.append(b); });
    q.append(el('p', '', `${i + 1}-savol, jami ${Q.length} ta`), h, w); if (focus) h.focus();
  };
  show();
}
