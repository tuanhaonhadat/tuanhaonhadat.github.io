// Khung dien tin tren Facebook, Cho Tot, Batdongsan, Zalo. Chi dien san; khong bao gio tu bam Dang hay Gui.
(async () => {
const may = location.hostname, NOI = /facebook/.test(may) ? (/\/groups\//.test(location.pathname) ? 'nhom' : 'fb') : /chotot|nhatot/.test(may) ? 'chotot' : /batdongsan/.test(may) ? 'bds' : 'zalo';
const TEN = {fb: 'Facebook Marketplace', nhom: 'Nhóm Facebook', chotot: 'Chợ Tốt', bds: 'Batdongsan', zalo: 'Gửi khách qua Zalo'};
const {cho, doi, timO, dien, chon, thay, goc, ganHinh, tep} = TH; let khung = null;
const layViec = async () => { const {viec} = await chrome.storage.local.get('viec'); return viec && viec.noi === NOI && Date.now() - viec.luc < 6 * 36e5 ? viec : null; };
const so = v => String(v).replace('.', ',');
function keHoach(t) { // [ten viec, cac ten o co the gap, gia tri, 'chon' neu la danh sach]
  const mo = ['Mô tả', ['mo ta ve tai san cho thue', 'property description', 'rental description', 'mo ta', 'description']];
  if (NOI === 'fb' && !t.thue) return [ // form nha cua Facebook tai Viet Nam chi danh cho thue, nha ban dang o form mat hang
    ['Tiêu đề', ['tieu de', 'title'], t.tieuDe.slice(0, 99)], ['Giá', ['gia', 'price'], t.gia > 999999999 ? Math.round(t.gia / 1000) : t.gia], ['Mở phần mô tả', ['xem them chi tiet', 'them chi tiet', 'more details', 'see more details'], 1, 'mo'], [...mo, t.moTa]];
  if (NOI === 'fb') return [
    ['Loại nhà', ['loai tai san cho thue', 'loai bat dong san cho thue', 'type of property for rent', 'property type'], ['Nhà', 'House'], 'chon'],
    ['Phòng ngủ', ['so phong ngu', 'number of bedrooms'], t.pn], ['Phòng tắm', ['so phong tam', 'number of bathrooms'], t.wc], ['Giá mỗi tháng', ['gia moi thang', 'price per month'], t.gia],
    ['Diện tích', ['dien tich tai san', 'property square', 'dien tich'], t.dt, 'dt'], [...mo, t.tieuDe + '\n' + t.moTa]];
  if (NOI === 'chotot') return [
    ['Nhà ở', ['nha o'], 1, 'bam'], [t.thue ? 'Cho thuê' : 'Bán', [t.thue ? 'cho thue' : 'ban'], 1, 'bam'],
    ['Diện tích đất', ['dien tich dat', 'dien tich'], t.dt && so(t.dt)], ['Phòng ngủ', ['so phong ngu'], t.pn && [t.pn + ' phòng', t.pn + ' phòng ngủ', String(t.pn)], 'chon'], ['Phòng vệ sinh', ['so phong ve sinh'], t.wc && [t.wc + ' phòng', String(t.wc)], 'chon'],
    ['Số tầng', ['tong so tang'], t.tang && so(t.tang)], ['Tiêu đề', ['tieu de tin dang', 'tieu de'], t.tieuDe.slice(0, 50)], ['Giá', ['gia ban', 'gia thue', 'gia'], t.gia], ['Mô tả', ['mo ta'], t.moTa.slice(0, 1500)]];
  return [
    [t.thue ? 'Cho thuê' : 'Bán', [`#lcp-listing-type-block [data-tracking-label="type=${t.thue ? 'Rent' : 'Sell'}"]`], 1, 'bam'],
    ['Loại BĐS: Nhà riêng (đổi nếu là nhà mặt phố)', ['#lcp-category-input'], ['Nhà riêng'], 'chon'],
    ['Diện tích', ['#lcp-acreage-input', 'dien tich'], t.dt && so(t.dt)], ['Giá', ['#lcp-price-input', 'muc gia', 'gia'], t.gia], ['Phòng ngủ', ['#lcp-bedroom-input'], t.pn, 'dem'], ['Phòng tắm', ['#lcp-bathroom-input'], t.wc, 'dem'], ['Số tầng', ['#lcp-floor-input'], t.tang, 'dem'],
    ['Tiêu đề', ['#lcp-title-input textarea', 'tieu de'], t.tieuDe.slice(0, 99)], ['Mô tả', ['#lcp-description-input textarea', 'mo ta'], t.moTa]];
}
const daMo = () => NOI === 'bds' ? !!document.querySelector('#lcp-acreage-input') : NOI === 'chotot' && !!timO(['dien tich dat']); // form da hien: khong bam lai Ban/Cho thue keo mat phan da nhap
async function lam(o, gt, kieu) { // tra ve true khi da dien, 0 khi khong can nhac nguoi dung
  if (kieu === 'bam' && daMo()) return 0;
  if (kieu === 'bam' || kieu === 'mo') {
    const e = o[0][0] === '#' ? document.querySelector(o[0]) : [...document.querySelectorAll('button,[role=button],label,li,div,span')].filter(x => thay(x) && !x.closest('nav,header,[id^=thbh]') && (kieu === 'mo' ? x.matches('[role=button]') && o.some(k => goc(x.textContent).startsWith(k)) : o.includes(goc(x.textContent)))).pop();
    if (!e || kieu === 'mo' && document.querySelector('textarea') && thay(document.querySelector('textarea'))) return kieu === 'mo' ? 0 : false;
    e.click(); await cho(kieu === 'mo' ? 700 : 1500); return kieu === 'mo' ? 0 : true;
  }
  const e = o[0][0] === '#' && document.querySelector(o[0]) || timO(o.filter(x => x[0] !== '#')); if (!e) return false;
  if (kieu === 'dem') { // bo dem - so +
    const n = [...e.querySelectorAll('button')].filter(thay); if (n.length !== 2) return false; const h = n[1].previousElementSibling, doc = () => +(h?.querySelector?.('input')?.value ?? h?.textContent ?? NaN);
    for (let i = 0; i < 20 && doc() < gt; i++) { n[1].click(); await cho(120); } return doc() === +gt;
  }
  if (kieu === 'chon') { if (e.id === 'lcp-category-input' && e.value) return true; const r = await chon(e, gt); if (e.id === 'lcp-category-input') await doi(() => document.querySelector('#lcp-title-input'), 4000); return r; }
  if (kieu === 'dt') return dien(e, Math.round(gt * (TH.nhan(e).some(x => /foot|feet/.test(x)) ? 10.7639 : 1))); // Facebook tinh theo foot vuong
  return dien(e, gt);
}
const chep = async (b, v) => { const c = b.textContent; try { await navigator.clipboard.writeText(v); b.textContent = 'Đã chép'; } catch (e) { b.textContent = 'Lỗi'; } setTimeout(() => b.textContent = c, 1500); };
const oTin = () => { const h = [...document.querySelectorAll('[role=dialog]')].filter(thay).reverse(); for (const d of h) { const e = [...d.querySelectorAll('[contenteditable=true]')].find(x => thay(x) && !/binh luan|comment/.test(goc(x.getAttribute('aria-label') || x.getAttribute('aria-placeholder')))); if (e) return {d, e}; } return null; };
function moKhung(v) {
  khung?.g.remove(); const t = v.tin, B = TH.bang(TEN[NOI]); khung = B;
  const luu = () => chrome.storage.local.set({viec: {...v, tin: t}}), buoc = (i, nhan, k) => { i.oninput = () => { t[k] = i.type === 'text' && /^(gia|dt|tang|pn|wc)$/.test(k) ? +String(i.value).replace(/[^\d.,]/g, '').replace(k === 'gia' ? /[.,]/g : ',', k === 'gia' ? '' : '.') || '' : i.value; luu(); }; return i; };
  if (t.hinhGoc) B.p('Hình gốc chưa xóa số nhà, biển số. Xem kỹ từng hình trước khi đăng.', 1);
  buoc(B.o('Tiêu đề', t.tieuDe), '', 'tieuDe'); buoc(B.o('Nội dung', t.moTa, 1), '', 'moTa');
  if (NOI === 'fb' || NOI === 'chotot' || NOI === 'bds') {
    const gia = B.o('Giá đăng (đồng)', t.gia ? t.gia.toLocaleString('vi-VN') : ''); buoc(gia, '', 'gia'); B.p(NOI === 'fb' && t.gia > 999999999 ? 'Facebook chỉ nhận giá dưới 1 tỷ, nên tiện ích điền theo nghìn đồng: 5,2 tỷ thành 5.200.000.' : 'Giá này là giá trong hồ sơ. Sửa lại nếu bạn không muốn ghi đúng giá.');
  }
  const ds = B.t('ul'), tb = B.t('p'); const bao = (c, loi) => { tb.textContent = c; tb.className = loi ? 'l' : ''; };
  const dong = (ten, xong, val) => { const l = B.t('li'); l.append(B.t('span', (xong ? '✓ ' : '• ') + ten)); if (!xong && val) { const b = B.t('button', 'Chép'); b.type = 'button'; b.onclick = () => chep(b, val); l.append(b); } ds.append(l); };
  const hinh = async goc0 => { if (!v.anh.length) return; const ok = ganHinh(v.anh, goc0); dong(`${v.anh.length} hình`, ok); return ok; };
  const toanVan = () => t.tieuDe + '\n' + t.moTa;
  if (NOI === 'nhom') {
    B.nut('Điền vào bài viết', async () => {
      ds.replaceChildren(); let o = oTin();
      if (!o) { const m = await doi(() => [...document.querySelectorAll('[role=button]')].find(x => thay(x) && !x.closest('[role=article]') && /^(ban viet gi di|viet gi do|write something|ban dang nghi gi|tao bai viet)/.test(goc(x.textContent))), 5000); if (m) { m.click(); o = await doi(oTin, 6000); } }
      if (!o) return bao('Chưa thấy khung soạn bài. Bạn bấm vào ô "Bạn viết gì đi…" của nhóm rồi bấm lại nút này.', 1);
      dong('Nội dung', await dien(o.e, toanVan()), toanVan());
      if (v.anh.length && !ganHinh(v.anh, o.d)) { const a = [...o.d.querySelectorAll('[role=button]')].find(x => /^(anh\/video|photo\/video)/.test(goc(x.getAttribute('aria-label') || ''))); if (a) { a.click(); await cho(900); } dong(`${v.anh.length} hình`, ganHinh(v.anh, o.d)); } else if (v.anh.length) dong(`${v.anh.length} hình`, 1);
      bao('Xem lại bài rồi tự bấm Đăng.');
    }, 1);
    chrome.storage.local.get('nhom').then(({nhom = []}) => { const i = nhom.findIndex(u => location.href.startsWith(u.replace(/\/$/, ''))), kt = nhom[i + 1]; B.p(i < 0 ? `${nhom.length} nhóm đã lưu.` : `Nhóm ${i + 1}/${nhom.length}.`); if (kt) { const b = B.nut('Sang nhóm tiếp theo', () => { location.href = kt; }); B.k.insertBefore(b, ds); } });
  } else if (NOI === 'zalo') {
    if (t.link) t.moTa.includes(t.link) || (t.coLink = 1);
    chrome.storage.local.get('khach').then(({khach = []}) => {
      const k = B.o('Tên hoặc số điện thoại khách', ''); const g = B.t('datalist'); g.id = 'dsk'; khach.forEach(x => { const o = B.t('option'); o.value = x; g.append(o); }); B.k.append(g); k.setAttribute('list', 'dsk'); B.k.insertBefore(k.parentElement, B.k.children[1]); if (t.khach) k.value = t.khach;
      const b = B.nut('1. Tìm khách', async () => {
        const ten = k.value.trim(); if (!ten) return bao('Bạn gõ tên hoặc số điện thoại khách trước.', 1);
        const o = document.querySelector('#contact-search-input'); if (!o) return bao('Chưa thấy ô tìm kiếm. Bạn đăng nhập Zalo Web trước.', 1);
        await dien(o, ten); chrome.storage.local.set({khach: [ten, ...khach.filter(x => x !== ten)].slice(0, 200)}); bao('Bấm chọn đúng người trong danh sách bên trái, rồi bấm nút 2.');
      }); B.k.insertBefore(b, b2);
    });
    const b2 = B.nut('2. Điền tin và hình', async () => {
      ds.replaceChildren(); const o = document.querySelector('#richInput'); if (!o) return bao('Bạn mở khung chat với khách trước.', 1);
      if (o.innerText.trim()) return bao('Khung chat đang có tin soạn dở. Xóa hoặc gửi tin đó trước.', 1);
      const ten = document.querySelector('#header .header-title, .threadChat__title')?.textContent?.trim(), chu = toanVan() + (t.coLink ? '\n' + t.link : '');
      dong('Tin nhắn', await dien(o, chu), chu);
      if (v.anh.length) { const d = new DataTransfer(); tep(v.anh).forEach(f => d.items.add(f)); o.focus(); const nhan = !o.dispatchEvent(new ClipboardEvent('paste', {clipboardData: d, bubbles: true, cancelable: true})); dong(`${v.anh.length} hình`, nhan); }
      bao((ten ? `Đang soạn cho: ${ten}. ` : '') + 'Kiểm tra đúng người rồi tự bấm Gửi.');
    }, 1);
  } else {
    B.nut('Điền vào trang', async () => {
      ds.replaceChildren(); let duoc = 0; const kh = keHoach(t).filter(x => x[2]);
      for (const [ten, o, gt, kieu] of kh) { let ok = false; try { ok = await lam(o, gt, kieu); } catch (e) {} if (ok === 0) continue; duoc += ok; dong(ten, ok, kieu && kieu !== 'dt' ? '' : String(gt)); }
      if (NOI === 'fb' && !t.thue) dong('Hạng mục và Tình trạng (bạn tự chọn)', false);
      if (NOI === 'chotot') dong('Loại hình (bạn tự chọn)', false);
      if (NOI === 'bds' && !daMo() && document.querySelector('#lcp-listing-type-block')) { ds.replaceChildren(); return bao('Bạn chọn Địa chỉ để trang hiện tiếp các ô, rồi bấm lại nút này.' + (t.phuong ? ` Khu vực: ${[t.phuong, t.quan].filter(Boolean).join(', ')}.` : '')); }
      await hinh();
      const noi = [t.phuong, t.quan].filter(Boolean).join(', '); if (noi) dong('Khu vực: ' + noi + ' (bạn tự chọn)', false, noi);
      bao(duoc ? 'Mục có dấu ✓ đã điền. Mục còn lại bạn bấm Chép rồi dán. Xem lại tất cả rồi tự bấm Đăng.' : NOI === 'fb' ? 'Chưa thấy ô nào. Mở trang Tạo bài niêm yết nhà, chờ hiện form rồi bấm lại.' : 'Chưa thấy ô nào. Đăng nhập, chọn danh mục Nhà ở để hiện form rồi bấm lại. Trang chia nhiều bước thì mỗi bước bấm một lần.', !duoc);
    }, 1);
  }
  B.k.append(ds, tb);
  B.nut('Xong, đóng khung này', async () => { await chrome.storage.local.remove('viec'); B.g.remove(); khung = null; });
}
let duong = location.pathname;
const xem = async () => { const v = await layViec(); if (v && !khung) moKhung(v); };
await xem();
chrome.storage.onChanged.addListener((d, v) => { const m = d.viec?.newValue; if (v === 'local' && m?.noi === NOI && m.luc !== d.viec.oldValue?.luc) moKhung(m); });
})();
