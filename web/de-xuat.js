// De xuat nha theo tui tien: trang Mua nha phu hop va popup nhu cau o trang chu. Nhu cau chi luu tren may khach (localStorage), khong gui di dau.
(() => {
const $ = s => document.querySelector(s), el = (t, c, x) => { const d = document.createElement(t); if (c) d.className = c; if (x != null) d.textContent = x; return d; };
const nho = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} return null; };
const ty = n => (n / 1e9).toLocaleString('vi-VN', { maximumFractionDigits: 2 }) + ' tỷ';
let hua; const tai = () => hua ||= fetch('/web/nha.json', { cache: 'no-cache' }).then(r => { if (!r.ok) throw 0; return r.json(); }).catch(e => { hua = null; throw e; });

// Gia cong khai la khoang 1 ty (vi du "Nhinh 5 ty"), y la so giua. Lay can co so giua khong qua tui tien, gan tui tien nhat truoc
const tim = (d, n) => {
  const kq = loc(d, n); if (kq.ds.length || !n.quan) return kq;
  const khac = loc(d, { ...n, quan: '' }); return khac.ds.length ? { ...khac, khac: d.quan[n.quan] || 'khu này' } : kq;
};
const loc = (d, { gia, quan, xe, pn }) => {
  const g = gia / 1e9, ds = d.can.filter(n => (!quan || n.q === quan) && (!xe || n.x) && (!pn || n.p >= pn));
  const vua = ds.filter(n => n.y <= g).sort((a, b) => b.y - a.y || b.h - a.h || !!b.i - !!a.i);
  return vua.length ? { ds: vua, hon: false } : { ds: ds.filter(n => n.y <= g * 1.2).sort((a, b) => a.y - b.y), hon: true };
};
const the = n => {
  const a = el('a', 'can'), h = el('div', 'h'), t = el('div', 'the'), c = el('div'), chip = el('span', 'chip');
  a.href = n.u; a.dataset.k = n.k;
  if (n.i) { const i = el('img'); i.src = n.u + 'hinh/' + n.i; i.width = 960; i.height = 720; i.loading = 'lazy'; i.alt = n.t; h.append(i); } else h.append(el('div', 'kh', 'Chưa có hình'));
  if (n.h) t.append(el('span', 'd', 'Hot')); if (n.n) t.append(el('span', '', n.n)); h.append(t);
  [n.d && n.d + ' m²', n.a && n.a + ' tầng', n.p && n.p + ' phòng ngủ'].filter(Boolean).forEach(x => chip.append(el('span', '', x)));
  const b = el('span', 'bt', 'Xem nhà'); b.style.marginTop = 'auto';
  c.append(el('h3', '', n.t), el('span', 'nho', n.o), el('span', 'gia', n.g), chip, b); a.append(h, c); return a;
};
// Ve danh sach vao khung, moi lan 6 can
const ve = (khung, kq, loi, trong) => {
  const l = el('div', 'luoi'), p = el('p', 'nho', loi); khung.replaceChildren(p);
  if (!kq.ds.length) { const t = el('div', 'trong'), z = el('a', 'bt d', 'Nhắn Zalo tìm giúp'); z.href = 'https://zalo.me/0899507868'; t.append(el('h3', '', 'Chưa có căn nào khớp'), el('p', '', trong), z); khung.append(t); return; }
  let i = 0; const nut = el('button', 'bt v', 'Xem thêm căn'), o = el('div'); nut.type = 'button'; o.style.cssText = 'text-align:center;margin-top:26px';
  const them = () => { const d = kq.ds.slice(i, i += 6).map(the); l.append(...d); if (i > 6) d[0]?.focus(); o.hidden = i >= kq.ds.length; };
  nut.onclick = them; o.append(nut); them(); khung.append(l, o);
};

const noi = (kq, gia) => !kq.ds.length ? '' : (kq.khac ? `Ở ${kq.khac} chưa có căn vừa tiền, đây là các căn ở khu khác. ` : '') + (kq.hon ? `Chưa có căn dưới ${ty(gia)}, các căn này cao hơn một chút, có thể còn thương lượng.` : `${kq.ds.length} căn đang bán vừa mức ${ty(gia)}. Giá hiện là giá gần đúng.`);

// ---- trang Mua nha phu hop
const hop = $('#nhahop');
if (hop) {
  const khung = hop.querySelector('[data-ds]'), q = hop.querySelector('select'), nut = $('#xemnha'); let cu = '', cho;
  const chay = async () => {
    const gia = window.GIA_HOP || 0, k = gia + '|' + q.value; if (k === cu) return; cu = k;
    if (!gia) { hop.hidden = true; if (nut) nut.hidden = true; return; }
    try {
      const d = await tai(); if (k !== cu) return;
      if (q.options.length < 2) Object.entries(d.quan).forEach(([a, b]) => q.add(new Option(b, a)));
      const kq = tim(d, { gia, quan: q.value }); hop.hidden = false;
      ve(khung, kq, noi(kq, gia), 'Bạn thử chọn khu vực khác, hoặc nhắn Tuấn Hào tìm căn phù hợp.');
      if (nut) { nut.hidden = !kq.ds.length; nut.textContent = `Xem ${kq.ds.length} căn phù hợp`; }
    } catch (e) { cu = ''; hop.hidden = true; if (nut) nut.hidden = true; }
  };
  document.addEventListener('gia-phu-hop', () => { clearTimeout(cho); cho = setTimeout(chay, 350); });
  q.onchange = chay; chay();
}

// ---- trang chu: popup nhu cau
const muc = $('#dexuat'), h = $('#nhucau');
if (muc && h?.showModal) {
  const f = h.querySelector('form'), khung = muc.querySelector('[data-ds]'), LAI = 13, NAM = 25;
  const so = o => +String(o.value).replace(/\D/g, '') || 0;
  ['co', 'thu'].forEach(k => f[k].addEventListener('input', () => { const n = so(f[k]); f[k].value = n ? n.toLocaleString('vi-VN') : ''; const s = f[k].closest('label').querySelector('small'); s.textContent = n >= 1e9 ? ty(n) : n >= 1e6 ? (n / 1e6).toLocaleString('vi-VN') + ' triệu' : s.dataset.goc; }));
  const mo = () => { const n = nho('nhu_cau'); if (n) { f.quan.value = n.quan || ''; f.xe.checked = !!n.xe; f.pn.value = n.pn || ''; ['co', 'thu'].forEach(k => { f[k].value = n[k] || ''; f[k].dispatchEvent(new Event('input')); }); } if (!h.open) h.showModal(); };
  // cung cach tinh voi trang Mua nha phu hop: tra toi da 40% thu nhap, vay toi da 70% gia nha, chua 0,65% thue phi
  const giaMua = ({ co, thu }) => { const r = LAI / 1200, n = NAM * 12, vay = Math.min(thu * .4 * (1 - (1 + r) ** -n) / r, co * .7 / .3065); return Math.floor((co + vay) / 1.0065 / 1e7) * 1e7; };
  const hien = async (n, cuon) => {
    const gia = giaMua(n); muc.querySelector('h2').textContent = 'Nhà phù hợp với bạn'; muc.querySelector('[data-mo]').textContent = 'Sửa nhu cầu';
    try {
      const d = await tai(), kq = tim(d, { gia, quan: n.quan, xe: n.xe, pn: +n.pn || 0 });
      ve(khung, kq, `Với vốn ${ty(n.co)}${n.thu ? ` và thu nhập ${(n.thu / 1e6).toLocaleString('vi-VN')} triệu mỗi tháng` : ', không vay'}, bạn nên tìm nhà khoảng ${ty(gia)}. ` + (n.thu ? `Tính lãi ${LAI}% một năm, vay ${NAM} năm, trả nợ tối đa 40% thu nhập. ` : '') + noi(kq, gia), 'Bạn thử bỏ bớt điều kiện, hoặc nhắn Tuấn Hào tìm căn phù hợp.');
      if (n.thu) { const a = el('a', 'xt', 'Chỉnh cách tính chi tiết'); a.href = `/congcu/muanhaphuhop/?co=${n.co}&thu=${n.thu}&chi=0&tyle=0.4&lai=${LAI}&nam=${NAM}`; khung.append(a); }
    } catch (e) { khung.replaceChildren(el('p', 'nho', 'Chưa tải được danh sách nhà, bạn kiểm tra mạng rồi bấm Sửa nhu cầu để thử lại.')); }
    if (cuon) muc.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  };
  f.onsubmit = e => {
    e.preventDefault(); const n = { quan: f.quan.value, co: so(f.co), thu: so(f.thu), xe: f.xe.checked, pn: f.pn.value }, loi = f.querySelector('[role=alert]');
    if (n.co < 1e8) { loi.textContent = 'Bạn nhập vốn có sẵn từ 100 triệu trở lên, ghi đủ số 0. Ví dụ 2.000.000.000 là 2 tỷ.'; f.co.focus(); return; }
    if (n.thu && n.thu < 1e6) { loi.textContent = 'Thu nhập ghi đủ số 0. Ví dụ 40.000.000 là 40 triệu.'; f.thu.focus(); return; }
    loi.textContent = ''; nho('nhu_cau', n); h.close(); hien(n, true);
  };
  h.addEventListener('close', () => { if (!nho('nhu_cau')) nho('nhu_cau_dong', Date.now()); });
  h.addEventListener('click', e => { if (e.target === h || e.target.closest('[data-dong]')) h.close(); });
  muc.querySelector('[data-mo]').onclick = mo;
  const n = nho('nhu_cau');
  if (n && n.co) hien(n);
  // da dong thi 7 ngay sau moi hoi lai; may tim kiem thi khong hien
  else if (!/bot|crawl|spider|lighthouse/i.test(navigator.userAgent) && Date.now() - (nho('nhu_cau_dong') || 0) > 7 * 864e5) setTimeout(() => { if (!document.querySelector('dialog[open]') && !nho('nhu_cau')) mo(); }, 1500);
}
})();
