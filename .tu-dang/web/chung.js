(() => {
const $ = (s, g = document) => g.querySelector(s), $$ = (s, g = document) => [...g.querySelectorAll(s)];
const dau = $('.dau'), mo = $('#momenu');
if (mo) mo.onclick = () => mo.setAttribute('aria-expanded', dau.classList.toggle('mo'));
addEventListener('keydown', e => { if (e.key === 'Escape' && dau?.classList.contains('mo')) mo.click(); });
// trinh chieu dau trang
const bia = $('.bia');
if (bia) {
  const a = $$('article', bia), nut = $('[data-dung]', bia); let i = 0, chay = !matchMedia('(prefers-reduced-motion:reduce)').matches, h;
  const di = d => { a[i].classList.remove('on'); i = (i + d + a.length) % a.length; a[i].classList.add('on'); };
  const ve = () => { clearInterval(h); if (chay) h = setInterval(di, 6500, 1); nut.setAttribute('aria-label', chay ? 'Dừng chạy hình' : 'Chạy hình tiếp'); nut.innerHTML = chay ? '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>' : '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4v16l13-8z"/></svg>'; };
  $$('[data-di]', bia).forEach(b => b.onclick = () => { di(+b.dataset.di); ve(); }); nut.onclick = () => { chay = !chay; ve(); }; ve();
}
// o tim o trang chu
const tim = $('.tim');
if (tim) {
  let loai = 'ban'; const f = $('form', tim), kieu = f.kieu;
  $$('.tab button', tim).forEach(b => b.onclick = () => { if (b.dataset.den) return void (location.href = b.dataset.den); loai = b.dataset.loai; $$('.tab button', tim).forEach(x => x.setAttribute('aria-pressed', x === b)); $$('[data-gia]', f).forEach(s => { s.hidden = s.dataset.gia !== loai; s.disabled = s.hidden; }); });
  f.onsubmit = e => { e.preventDefault(); const g = $('[data-gia]:not([hidden])', f).value, q = new URLSearchParams(); if (f.quan.value) q.set('quan', f.quan.value); if (g) q.set('gia', g); location.href = `/${kieu.value}${loai === 'ban' ? '' : 'chothue'}/` + (q + '' ? '?' + q : ''); };
}
// loc danh sach can
const loc = $('#loc');
if (loc) {
  const can = $$('.luoi .can'), q = new URLSearchParams(location.search), het = $('#khongco'), dem = $('#dem');
  const chay = () => { const g = (loc.gia.value || '0-9999').split('-').map(Number); let n = 0; can.forEach(c => { const d = c.dataset, ok = (!loc.quan?.value || d.quan === loc.quan.value) && +d.gia >= g[0] && +d.gia < g[1]; c.hidden = !ok; n += ok; }); if (dem) dem.textContent = n + ' căn'; if (het) het.hidden = n > 0; };
  ['quan', 'gia'].forEach(k => { const o = loc[k]; if (o && q.get(k) && [...o.options].some(x => x.value === q.get(k))) o.value = q.get(k); else if (o && q.get(k) && k === 'quan') { o.add(new Option($('#tenquan')?.dataset[q.get(k)] || q.get(k), q.get(k))); o.value = q.get(k); } });
  loc.onchange = chay; chay();
}
// trang chu: bung them can hot, moi lan 12 can
const hn = $('#hotnua'), th = $('#themhot');
if (hn) th.onclick = () => { const c = [...hn.content.children].slice(0, 12), dau = c[0]; $('#hot').append(...c); dau?.focus(); if (!hn.content.children.length) th.parentNode.remove(); };
// soan tin nhan gui Zalo
const lh = $('#soan');
if (lh) {
  const tin = () => [`Chào Tuấn Hào, tôi là ${lh.ten.value.trim() || '...'}.`, `Tôi cần: ${lh.can.value}.`, lh.noi.value.trim() && `Khu vực: ${lh.noi.value.trim()}.`, lh.sdt.value.trim() && `SĐT của tôi: ${lh.sdt.value.trim()}.`, lh.them.value.trim()].filter(Boolean).join('\n');
  const q = location.hash.slice(1); if (q === 'kygui') lh.can.value = 'Ký gửi bán nhà'; else if (q === 'chothue') lh.can.value = 'Ký gửi cho thuê nhà';
  lh.onsubmit = async e => { e.preventDefault(); const t = tin(), ra = $('#ketsoan'); $('#ketsoan textarea').value = t; ra.hidden = false; let ok = true; try { await navigator.clipboard.writeText(t); } catch { ok = false; } $('#ketsoan p').textContent = ok ? 'Đã chép sẵn nội dung. Bấm "Mở Zalo" rồi dán vào ô chat và gửi.' : 'Bạn chép nội dung dưới đây, bấm "Mở Zalo" rồi dán vào ô chat.'; $('#ketsoan [data-sms]').href = 'sms:0899507868?&body=' + encodeURIComponent(t); ra.scrollIntoView({block: 'nearest'}); };
}
})();
