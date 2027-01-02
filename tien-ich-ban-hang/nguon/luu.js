// Dang xem mot tin nha tren Cho Tot, Nha Tot, Batdongsan: bam Luu de dua thong tin ve form Nhap hang. Chi doc tin dang mo, khong quet hang loat, khong tu bam hien so.
(() => {
const {goc, thay, bang} = TH, BDS = /batdongsan/.test(location.hostname);
const laTin = () => BDS ? /-pr\d+/.test(location.pathname) : /\/\d{6,}\.htm/.test(location.pathname);
const chu = e => (e?.innerText || e?.textContent || '').replace(/\u00a0/g, ' ').trim();
const dau = (...s) => { for (const x of s) { const e = [...document.querySelectorAll(x)].find(y => chu(y)); if (e) return e; } return null; };
const ngan = (re, max = 60) => { // phan tu nho nhat co chu khop, gan dau trang nhat
  const h = document.querySelector('h1'), ds = [...document.querySelectorAll('span,b,strong,p,div,td')].filter(e => e.childElementCount < 3 && e.textContent.length < max && re.test(e.textContent.trim()) && thay(e) && !e.closest('[id^=thbh]')); const y = h ? h.getBoundingClientRect().top : 0;
  return ds.sort((a, b) => Math.abs(a.getBoundingClientRect().top - y) - Math.abs(b.getBoundingClientRect().top - y))[0];
};
const SDT = /(?<!\d)(?:\+?84|0)(?:[ .-]?\d){9}(?!\d)/;
const sach = s => s.replace(/\D/g, '').replace(/^84(?=\d{9}$)/, '0');
function docTin() {
  const t = {link: location.origin + location.pathname, tieu_de: chu(document.querySelector('h1'))};
  const mt = dau('.re__detail-content', '[itemprop=description]', '[class*=adBody]', '[class*=description i]', '[class*=Description]'); t.mo_ta = chu(mt).slice(0, 4000);
  const g = chu(ngan(/^(?:khoảng giá|mức giá)?\s*\d+(?:[.,]\d+)?\s*(?:tỷ|tỉ|triệu)(?:\s*\/?\s*tháng)?/i)), mg = g.match(/(\d+(?:[.,]\d+)?)\s*(tỷ|tỉ|triệu)(?:\s*(\d{1,3})\s*(?:triệu|tr))?(\s*\/?\s*tháng)?/i);
  t.thue = !!(mg?.[4]) || /cho-thue|thue-/.test(location.pathname) || /^cho thue/.test(goc(t.tieu_de));
  if (mg) { let v = +mg[1].replace(',', '.'); if (!t.thue && /triệu/i.test(mg[2])) v /= 1000; if (mg[3]) v += +mg[3] / 1000; t.gia = String(+v.toFixed(3)); }
  const d = (chu(ngan(/^(?:diện tích(?: đất| sử dụng)?\s*:?\s*)?\d+(?:[.,]\d+)?\s*m²/i)) + ' ' + t.tieu_de).match(/(\d+(?:[.,]\d+)?)\s*m(?:²|2)/i); t.dt = d ? d[1].replace(',', '.') : '';
  const dc = dau('.re__address-line-1', '.re__pr-short-description', '[itemprop=address]', '[class*=address i]'); t.dia_chi = chu(dc) || chu(ngan(/(?:phường|xã|quận|huyện).+(?:hồ chí minh|hcm|,)/i, 160)); t.dia_chi = t.dia_chi.split('\n')[0].replace(/\s*(?:xem bản đồ|Xem trên bản đồ).*$/i, '');
  const lh = dau('[class*=contact i]', '[class*=seller i]', '[class*=SellerInfo]'), so = [...document.querySelectorAll('a[href^="tel:"]')].map(a => a.getAttribute('href')).find(x => SDT.test(x)) || (chu(lh).match(SDT) || t.mo_ta.match(SDT) || [''])[0]; t.sdt = so ? sach(so) : '';
  t.ten = chu(dau('.re__contact-name', '[class*=contact-name i]', '[class*=seller-name i]', '[class*=SellerName]', '[class*=nameBounder]')).split('\n')[0].slice(0, 60); t.moi_gioi = /moi gioi/.test(goc(chu(lh)).slice(0, 400)); return t;
}
let B = null, url = '';
function mo() {
  B?.g.remove(); B = bang('Lưu nguồn hàng'); const t = docTin(), o = {};
  o.tieu_de = B.o('Tiêu đề', t.tieu_de); o.dia_chi = B.o('Địa chỉ', t.dia_chi); let h = B.hang(); o.gia = B.o(t.thue ? 'Giá (triệu/tháng)' : 'Giá (tỷ)', t.gia, 0, h); o.dt = B.o('Diện tích (m²)', t.dt, 0, h);
  h = B.hang(); o.ten = B.o('Người đăng', t.ten, 0, h); o.sdt = B.o('Số điện thoại', t.sdt, 0, h);
  const l = B.t('label', 'Người đăng là'), s = B.t('select'); [['1', 'Môi giới (vào ô đầu chủ)'], ['', 'Chủ nhà']].forEach(([v, c]) => { const x = B.t('option', c); x.value = v; s.append(x); }); s.value = '1'; l.append(s); B.k.append(l);
  const p = B.p('Kiểm tra lại các ô trước khi lưu. Số đang bị che thì bạn bấm Hiện số trên trang rồi bấm Đọc lại.');
  B.nut('Lưu về trang', async () => {
    const tin = {...t, moi_gioi: !!s.value}; for (const k in o) tin[k] = o[k].value.trim(); tin.gia = tin.gia.replace(',', '.'); tin.dt = tin.dt.replace(',', '.');
    try { const r = await chrome.runtime.sendMessage({viec: 'nguon', tin}); p.textContent = r?.loi ? 'Chưa lưu được: ' + r.loi : 'Đã mở form Nhập hàng. Xem lại rồi bấm Lưu ở đó.'; } catch (e) { p.textContent = 'Tiện ích vừa cập nhật, bạn tải lại trang này rồi thử lại.'; }
  }, 1);
  B.nut('Đọc lại tin', mo);
}
async function xem() {
  if (location.href.split('#')[0] === url) return; url = location.href.split('#')[0]; B?.g.remove(); B = null; if (!laTin()) return;
  const cu = url; if (!await TH.doi(() => chu(document.querySelector('h1')), 8000) || cu !== url) return; await TH.cho(600); if (cu === url) { mo(); B.k.querySelector('header button').click(); }
}
xem(); setInterval(xem, 1200);
})();
