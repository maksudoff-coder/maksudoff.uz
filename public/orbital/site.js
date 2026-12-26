const F = document.getElementById('lead');
if (F) F.addEventListener('submit', (ev) => {
  ev.preventDefault();
  const m = document.getElementById('msg'), d = Object.fromEntries(new FormData(F));
  const bn = d.name.trim().length < 2, bt = d.phone.replace(/\D/g, '').length < 9;
  F.name.setAttribute('aria-invalid', bn); F.phone.setAttribute('aria-invalid', bt);
  if (bn || bt) { m.className = 'msg wide bad'; m.textContent = bn ? 'Ismingizni yozing.' : "Telefon raqamini to'liq yozing, masalan 90 123 45 67."; (bn ? F.name : F.phone).focus(); return; }
  // Namuna: ariza hech qayerga yuborilmaydi
  m.className = 'msg wide'; m.textContent = 'Bu namuna, ariza hech kimga ketmadi. Haqiqiy saytda markazning Telegramiga shunday xabar boradi:';
  let t = document.getElementById('tgm'); if (!t) { t = document.createElement('p'); t.id = 'tgm'; t.className = 'tgm wide'; F.append(t); }
  t.textContent = `Yangi ariza\n${d.name.trim()}\n${d.phone.trim()}\nKurs: ${d.course}\nQulay vaqt: ${d.time}`;
});
