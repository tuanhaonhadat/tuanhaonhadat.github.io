(() => {
const $ = (s, g = document) => g.querySelector(s), $$ = (s, g = document) => [...g.querySelectorAll(s)];
const dau = $('.dau'), mo = $('#momenu');
if (mo && dau) mo.onclick = () => mo.setAttribute('aria-expanded', dau.classList.toggle('mo'));
addEventListener('keydown', e => { if (e.key === 'Escape' && dau?.classList.contains('mo')) mo?.click(); });
// trinh chieu dau trang
const bia = $('.bia');
if (bia) {
  const a = $$('article', bia), nut = $('[data-dung]', bia);
  if (a.length && nut) {
    let i = 0, chay = !matchMedia('(prefers-reduced-motion:reduce)').matches, h;
    const di = d => { a[i].classList.remove('on'); i = (i + d + a.length) % a.length; a[i].classList.add('on'); };
    const ve = () => {
      clearInterval(h);
      if (chay) h = setInterval(di, 6500, 1);
      nut.setAttribute('aria-label', chay ? 'Dừng chạy hình' : 'Chạy hình tiếp');
      nut.innerHTML = chay
        ? '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4v16l13-8z"/></svg>';
    };
    $$('[data-di]', bia).forEach(b => b.onclick = () => { di(+b.dataset.di); ve(); });
    nut.onclick = () => { chay = !chay; ve(); };
    ve();
  }
}
// o tim o trang chu
const tim = $('.tim');
if (tim) {
  let loai = 'ban';
  const f = $('form', tim), kieu = f?.kieu;
  if (f && kieu) {
    $$('.tab button', tim).forEach(b => b.onclick = () => {
      if (b.dataset.den) return void (location.href = b.dataset.den);
      loai = b.dataset.loai;
      $$('.tab button', tim).forEach(x => x.setAttribute('aria-pressed', x === b));
      $$('[data-gia]', f).forEach(s => { s.hidden = s.dataset.gia !== loai; s.disabled = s.hidden; });
    });
    f.onsubmit = e => {
      e.preventDefault();
      const oGia = $('[data-gia]:not([hidden])', f), g = oGia ? oGia.value : '', q = new URLSearchParams();
      if (f.quan?.value) q.set('quan', f.quan.value);
      if (g) q.set('gia', g);
      location.href = `/${kieu.value}${loai === 'ban' ? '' : 'chothue'}/` + (q + '' ? '?' + q : '');
    };
  }
}
// loc danh sach can
const loc = $('#loc');
if (loc) {
  const can = $$('.luoi .can'), q = new URLSearchParams(location.search), het = $('#khongco'), dem = $('#dem');
  const chay = () => {
    const rawGia = loc.gia?.value || '';
    const [minRaw, maxRaw] = rawGia ? rawGia.split('-') : ['0', ''];
    const gMin = +minRaw || 0, gMax = maxRaw === '' || maxRaw == null ? Infinity : +maxRaw;
    let n = 0;
    can.forEach(c => {
      const d = c.dataset, ok = (!loc.quan?.value || d.quan === loc.quan.value) && +d.gia >= gMin && +d.gia < gMax;
      c.hidden = !ok;
      n += ok;
    });
    if (dem) dem.textContent = n + ' căn';
    if (het) het.hidden = n > 0;
  };
  ['quan', 'gia'].forEach(k => {
    const o = loc[k];
    if (o && q.get(k) && [...o.options].some(x => x.value === q.get(k))) o.value = q.get(k);
    else if (o && q.get(k) && k === 'quan') {
      o.add(new Option($('#tenquan')?.dataset[q.get(k)] || q.get(k), q.get(k)));
      o.value = q.get(k);
    }
  });
  loc.onchange = chay;
  chay();
}
// sao chep noi dung co du phong cho WebView (Zalo, Facebook, TikTok)
const saoChep = async text => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:0;left:-9999px;opacity:0';
      document.body.append(ta);
      ta.focus({ preventScroll: true });
      ta.select();
      ta.setSelectionRange(0, text.length);
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch {
      return false;
    }
  }
};
// chia se nhanh qua bang chia se he thong (Zalo, Messenger, ung dung mang xa hoi khac)
const chiaSeNoiDung = async text => {
  const data = { text };
  let coTheChiaSe = typeof navigator.share === 'function';
  if (coTheChiaSe && typeof navigator.canShare === 'function') {
    try { coTheChiaSe = navigator.canShare(data); } catch { coTheChiaSe = false; }
  }
  if (coTheChiaSe) {
    try {
      await navigator.share(data);
      return 'shared';
    } catch (err) {
      if (err?.name === 'AbortError') return 'cancelled';
    }
  }
  return (await saoChep(text)) ? 'copied' : 'manual';
};
window.chiaSeNoiDung = chiaSeNoiDung;
window.saoChepNoiDung = saoChep;
// trang chu: bung them can hot, moi lan 12 can
const hn = $('#hotnua'), th = $('#themhot');
if (hn) th.onclick = () => { const c = [...hn.content.children].slice(0, 12), dau = c[0]; $('#hot').append(...c); dau?.focus(); if (!hn.content.children.length) th.parentNode.remove(); };
// soan tin nhan gui Zalo / chia se mang xa hoi
const lh = $('#soan');
if (lh) {
  const tin = () => [
    `Chào Tuấn Hào, tôi là ${lh.ten?.value.trim() || '...'}.`,
    `Tôi cần: ${lh.can?.value || ''}.`,
    lh.noi?.value.trim() && `Khu vực: ${lh.noi.value.trim()}.`,
    lh.sdt?.value.trim() && `SĐT của tôi: ${lh.sdt.value.trim()}.`,
    lh.them?.value.trim()
  ].filter(Boolean).join('\n');
  const q = location.hash.slice(1);
  if (q === 'kygui' && lh.can) lh.can.value = 'Ký gửi bán nhà';
  else if (q === 'chothue' && lh.can) {
    lh.can.value = 'Ký gửi cho thuê nhà';
    lh.scrollIntoView({ block: 'start' });
  }
  const ra = $('#ketsoan'), txt = $('#ketsoan textarea'), msg = $('#ketsoan p'), sms = $('#ketsoan [data-sms]');
  const nutChiaSe = $('#ketsoan [data-chiase]'), nutChep = $('#ketsoan [data-chep]');
  const nhanChepGoc = nutChep?.textContent;
  let henChep;
  const chuanBi = () => {
    const t = tin();
    if (txt) txt.value = t;
    if (ra) ra.hidden = false;
    if (sms) sms.href = 'sms:0899507868?body=' + encodeURIComponent(t);
    return t;
  };
  const xuLyChiaSe = async () => {
    const t = chuanBi();
    const trangThai = await chiaSeNoiDung(t);
    if (msg) {
      if (trangThai === 'shared') msg.textContent = 'Đã mở bảng chia sẻ. Bạn có thể bấm "Chia sẻ lại" hoặc sao chép nội dung bên dưới.';
      else if (trangThai === 'cancelled') msg.textContent = 'Bạn đã đóng bảng chia sẻ. Có thể bấm "Chia sẻ lại" hoặc sao chép nội dung bên dưới.';
      else if (trangThai === 'copied') msg.textContent = 'Trình duyệt này chưa hỗ trợ mở bảng chia sẻ nên đã chép sẵn nội dung. Bạn dán vào Zalo, Messenger hoặc ứng dụng muốn gửi.';
      else msg.textContent = 'Bạn bấm "Sao chép" hoặc chép thủ công nội dung dưới đây rồi dán vào Zalo, Messenger hoặc ứng dụng muốn gửi.';
    }
    if (ra && trangThai !== 'shared') ra.scrollIntoView({ block: 'nearest' });
  };
  lh.onsubmit = e => {
    e.preventDefault();
    xuLyChiaSe();
  };
  if (nutChiaSe) nutChiaSe.onclick = xuLyChiaSe;
  if (nutChep) {
    nutChep.onclick = async () => {
      const t = chuanBi();
      const ok = await saoChep(t);
      if (msg) msg.textContent = ok
        ? 'Đã sao chép nội dung. Bạn dán vào Zalo, Messenger hoặc ứng dụng muốn gửi.'
        : 'Chưa tự sao chép được. Bạn giữ chọn ô nội dung bên dưới rồi chép nhé.';
      clearTimeout(henChep);
      nutChep.textContent = ok ? 'Đã sao chép' : 'Thử chép tay';
      henChep = setTimeout(() => { nutChep.textContent = nhanChepGoc; }, 2200);
    };
  }
}
})();
