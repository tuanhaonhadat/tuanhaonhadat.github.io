// Khung dien tin tren Facebook, Cho Tot, Batdongsan, Zalo. Chi Marketplace nha ban tu bam Dang theo yeu cau nguoi dung; noi khac chi dien san.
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
      if (!o) { const m = await doi(() => [...document.querySelectorAll('[role=button]')].find(x => thay(x) && !x.closest('[role=article]') && /^(ban viet gi di|viet gi do|write something|ban dang nghi gi|tao bai viet|bat dau thao luan|start a discussion|create a public post)/.test(goc(x.textContent))), 5000); if (m) { m.click(); o = await doi(oTin, 6000); } }
      if (!o) return bao('Chưa thấy khung soạn bài. Bạn bấm vào ô "Bạn viết gì đi…" của nhóm rồi bấm lại nút này.', 1);
      dong('Nội dung', await dien(o.e, toanVan()), toanVan());
      if (v.anh.length && !ganHinh(v.anh, o.d)) { const a = [...o.d.querySelectorAll('[role=button]')].find(x => /^(anh\/video|photo\/video)/.test(goc(x.getAttribute('aria-label') || ''))); if (a) { a.click(); await cho(900); } dong(`${v.anh.length} hình`, ganHinh(v.anh, o.d)); } else if (v.anh.length) dong(`${v.anh.length} hình`, 1);
      bao('Xem lại bài rồi tự bấm Đăng.');
    }, 1);
    khungNhom(B, v);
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
  } else if (NOI === 'fb' && !t.thue) chayFb(B, v, t, {ds, dong, bao, luu});
  else {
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
// ---- Facebook Marketplace: dien het form, bam Tiep, chon nhom, bam Dang. Nguoi dung bam nut tren ban do la da dong y dang; moi lan bam chi dang mot lan ----
const gon = x => goc(x).replace(/[^a-z0-9]/g, '');
function theTin(t) { // the san pham: duong, loai nha, quan, muc gia, dac diem
  const q = gon(t.quan), chu = goc(t.tieuDe + ' ' + t.moTa), ty = Math.floor(t.gia / 1e9), co = r => r.test(chu);
  return [...new Set([gon(t.duong), 'nhapho', q, ty && `nha${ty}ty`, 'bannha' + q, gon(t.phuong.replace(/^(?:phường|xã)\s+(?=\D)/i, '')), co(/mat tien/) ? 'mattien' : co(/hem xe hoi|xe hoi/) ? 'hemxehoi' : '', t.tang && `nha${t.tang}tang`, t.pn && `${t.pn}phongngu`, co(/so hong rieng/) ? 'sohongrieng' : '', co(/lo goc/) ? 'nhalogoc' : '', co(/kinh doanh/) ? 'nhakinhdoanh' : '', 'nhadat' + (q || 'tphcm')].filter(x => x && x.length > 2 && x.length < 30))].slice(0, 20);
}
const oChon = ten => [...document.querySelectorAll('[role=combobox]')].find(x => thay(x) && ten.includes(goc([...x.querySelectorAll('span')].find(s => !s.childElementCount && s.textContent.trim())?.textContent)));
const nutTen = ten => [...document.querySelectorAll('[role=button]')].filter(x => thay(x) && ten.includes(goc(x.getAttribute('aria-label') || x.textContent)) && !x.closest('[role=dialog],[role=banner]')).pop();
const tat = x => x.getAttribute('aria-disabled') === 'true', bat = x => x.getAttribute('aria-checked') === 'true' || x.checked === true;
async function dienThe(ds) {
  const e = timO(['the san pham', 'product tags', 'tags']); if (!e) return 0; let n = 0; const kh = e.closest('label')?.parentElement || e.parentElement.parentElement.parentElement;
  const co = new Set([...document.querySelectorAll('[role=button][aria-label]')].map(x => goc(x.getAttribute('aria-label')).replace(/^(?:go|xoa|remove) /, '')));
  for (const x of ds) { if (co.has(x)) { n++; continue; } await dien(e, x); for (const k of ['keydown', 'keypress', 'keyup']) e.dispatchEvent(new KeyboardEvent(k, {key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true, cancelable: true})); if (await doi(() => !e.value, 1500)) n++; else break; }
  return n;
}
async function dienViTri(t) { // thu ten duong truoc; Facebook khong co thi ghim quan
  const o = () => [...document.querySelectorAll('input[role=combobox]')].find(x => thay(x) && /^(vi tri|location)$/.test(goc(x.getAttribute('aria-label')))); if (!o()) return '';
  const q = goc(t.quan), lan = [t.duong && [t.duong + (t.quan ? ', ' + t.quan : ''), goc(t.duong)], t.duong && [t.duong, goc(t.duong)], q && [(/^(quan|tp)/.test(q) ? '' : /binh chanh|hoc mon|nha be|cu chi|can gio/.test(q) ? 'Huyện ' : q === 'thu duc' ? '' : 'Quận ') + t.quan, q], ['Ho Chi Minh City', 'ho chi minh']].filter(Boolean);
  for (const [go, khop] of lan) {
    const e = o(); e.focus(); bamTH(e); await dien(e, go); await cho(700); const re = new RegExp(`(?:^|[^a-z0-9])${khop.replace(/[^a-z0-9 ]/g, '.')}(?![a-z0-9])`);
    const m = await doi(() => { const r = [...document.querySelectorAll('[role=option]')].filter(x => !x.querySelector('[role=option]') && thay(x)).filter(x => { const c = [...x.querySelectorAll('span')].filter(s => !s.childElementCount).map(s => goc(s.textContent)), d = c[0] || ''; return re.test(d) && /ho chi minh/.test(c.join(' ')) && !/paris/.test(d); }); return r.find(x => /^(quan|huyen|thanh pho)/.test(goc(x.textContent))) || r[0]; }, 2600);
    if (m) { m.click(); if (await doi(() => o()?.getAttribute('aria-expanded') !== 'true', 2500)) { await cho(300); return o().value; } }
  }
  return '';
}
const bamTH = TH.bam;
function ganHinhFb(v) { const so = goc(document.body.innerText).match(/(\d+) ?\/ ?(\d+) ?- ?(?:ban co the|you can)/); if (so && +so[1] > 0) return true; return ganHinh(v.anh.slice(0, +so?.[2] || 10)); } // da co hinh thi khong them lan nua
function chayFb(B, v, t, {ds, dong, bao, luu}) {
  const l = B.t('label', `Tình trạng (${t.ttVi || 'bạn tự chọn'})`), s = B.t('select'); for (const [k, c] of Object.entries(NH.TT)) { const o = B.t('option', c); o.value = k; s.append(o); } s.value = t.tt || 'tot'; s.onchange = () => { t.tt = s.value; luu(); }; l.append(s); B.k.append(l);
  let dung = false, dangChay = false;
  const chay = async tuDang => {
    if (dangChay) return; dangChay = true; dung = false; nDung.hidden = false; ds.replaceChildren(); const thieu = [];
    const ghi = (ten, ok, can = true, val) => { dong(ten, ok, val); if (!ok && can) thieu.push(ten); }, song = () => { if (dung) throw 'dung'; };
    try {
      bao('Đang điền. Bạn đừng bấm vào trang cho tới khi xong.');
      if (!/step=audience/.test(location.search)) {
        if (!await doi(() => timO(['tieu de', 'title']), 20000)) { bao('Chưa thấy form đăng. Bạn đăng nhập Facebook rồi bấm Điền và đăng.', 1); return; }
        await cho(600); ghi(`${Math.min(v.anh.length, 10)} hình`, v.anh.length > 0 && ganHinhFb(v)); song();
        ghi('Tiêu đề', await lam(['tieu de', 'title'], t.tieuDe.slice(0, 99)), true, t.tieuDe); ghi('Giá', t.gia ? await lam(['gia', 'price'], t.gia > 999999999 ? Math.round(t.gia / 1000) : t.gia) : false); song();
        const hm = oChon(['hang muc', 'category']); ghi('Hạng mục: Hỗn hợp', !!hm && (/hon hop|miscellaneous/.test(goc(hm.textContent)) || await chon(hm, ['Hỗn hợp', 'Miscellaneous']) && !!await doi(() => /hon hop|miscellaneous/.test(goc(oChon(['hang muc', 'category'])?.textContent)), 2500))); song();
        const ten = NH.TT[s.value], EN = {moi: 'New', nhumoi: 'Used - Like New', tot: 'Used - Good', khatot: 'Used - Fair'}[s.value], tt = oChon(['tinh trang', 'condition']);
        ghi('Tình trạng: ' + ten.replace('Đã qua sử dụng - ', ''), !!tt && await chon(tt, [ten, EN]) && !!await doi(() => [ten, EN].some(x => goc(oChon(['tinh trang', 'condition'])?.textContent).endsWith(goc(x))), 2500)); song();
        await lam(['xem them chi tiet', 'them chi tiet', 'more details', 'see more details'], 1, 'mo'); ghi('Mô tả', await lam(['mo ta', 'description'], t.moTa), true, t.moTa); song();
        const the = theTin(t), sn = await dienThe(the); ghi(`${sn}/${the.length} thẻ sản phẩm`, sn > 0, false); song();
        const vt = await dienViTri(t); ghi('Vị trí' + (vt ? ': ' + vt : ''), !!vt); song();
        const gm = [...document.querySelectorAll('[role=checkbox]')].find(x => thay(x) && /^(gap mat o noi cong cong|public meetup)/.test(goc(x.textContent))); if (gm && !bat(gm)) { gm.click(); await cho(400); } ghi('Gặp mặt ở nơi công cộng', !!gm && bat(gm), false);
        const ai = [...document.querySelectorAll('input[role=switch]')].find(x => /nhan ai|ai label/.test(goc(x.getAttribute('aria-label')))); if (ai && !bat(ai)) { ai.click(); await cho(600); } ghi('Nhãn AI', !!ai && bat(ai), false); song();
        if (thieu.length) { bao(`Chưa điền được: ${thieu.join(', ')}. Bạn điền tay rồi bấm Điền và đăng lần nữa.`, 1); return; }
        bao('Đang chờ Facebook nhận hình…'); const tiep = await doi(() => { const x = nutTen(['tiep', 'next']); return x && !tat(x) && x; }, 30000); song();
        if (!tiep) { bao('Nút Tiếp chưa bấm được. Bạn xem ô nào Facebook còn báo đỏ.', 1); return; } tiep.click();
      }
      if (!await doi(() => nutTen(['dang', 'publish', 'post']), 20000)) { bao('Chưa sang được bước chọn nhóm.', 1); return; } song();
      const nhom = await chonNhom(t); ghi(`${nhom.length} nhóm`, nhom.length > 0, false); nhom.forEach(x => ds.append(B.t('li', x.ten))); song();
      if (!tuDang) { bao('Đã điền xong. Bạn xem lại rồi tự bấm Đăng.'); return; }
      if (t.hinhGoc) { bao('Hình căn này chưa xóa số nhà, biển số nên tiện ích dừng lại. Bạn xem kỹ hình rồi tự bấm Đăng.', 1); return; }
      for (let i = 5; i > 0; i--) { bao(`Tự bấm Đăng sau ${i} giây.`); await cho(1000); song(); }
      const dg = nutTen(['dang', 'publish', 'post']); if (!dg || tat(dg)) { bao('Nút Đăng chưa bấm được. Bạn xem Facebook đang báo gì.', 1); return; }
      dg.click(); bao('Đã bấm Đăng, chờ Facebook xác nhận…');
      if (await doi(() => !/\/marketplace\/create/.test(location.pathname), 40000)) { await ghiNhom(nhom, t.ma); await chrome.storage.local.remove('viec'); bao(`Đã đăng lên Marketplace và ${nhom.length} nhóm. Nhóm có kiểm duyệt thì chờ quản trị viên.`); }
      else bao('Facebook chưa xác nhận đã đăng. Bạn xem trang đang báo gì, đừng bấm đăng lại vội.', 1);
    } catch (e) { bao(e === 'dung' ? 'Đã dừng, chưa đăng.' : 'Bị lỗi: ' + (e.message || e), 1); } finally { dangChay = false; nDung.hidden = true; }
  };
  B.nut('Điền và đăng', () => { chay(true); }, 1); B.nut('Chỉ điền, không đăng', () => { chay(false); }); const nDung = B.nut('Dừng lại', () => { dung = true; }); nDung.hidden = true;
  if (v.tuChay && Date.now() - v.luc < 6e5) { delete v.tuChay; chrome.storage.local.set({viec: {...v, tin: t}}).then(() => chay(true)); } // bo co truoc khi chay: tai lai trang khong dang lan nua
}
async function chonNhom(t) { // tick nhom hop trong buoc "Niem yet o nhung noi khac", tra ve nhom da tick
  await cho(1200); const o = () => [...document.querySelectorAll('[role=checkbox]')].filter(x => thay(x) && /thanh vien|members/.test(goc(x.textContent)) && !tat(x)), ten = x => [...x.querySelectorAll('span')].find(s => !s.childElementCount && s.textContent.trim())?.textContent.trim() || '';
  const g = [...document.querySelectorAll('span')].map(x => goc(x.textContent)).find(x => x.length < 90 && /(toi da|up to) \d+ (nhom|groups)/.test(x)), toi = +(g?.match(/(?:toi da|up to) (\d+)/) || [])[1] || 20;
  const {dsNhom = {}, nhatKy = {}} = await chrome.storage.local.get(['dsNhom', 'nhatKy']), sua = {}; Object.entries(dsNhom).forEach(([id, n]) => { const k = goc(n.ten); sua[k] = {id: [...(sua[k]?.id || []), id], dat: n.dat || sua[k]?.dat}; });
  const r = o(), ung = {}, nk = {}; r.forEach((x, i) => { const n = ten(x), k = goc(n); ung['n' + i] = {ten: n, ...(sua[k]?.dat ? {dat: sua[k].dat} : {})}; nk['n' + i] = nhatKy['ten:' + k] || {}; });
  const ch = NH.chon(ung, t, nk, toi, true).filter(n => n.chon), ra = [];
  for (const n of ch) { const x = o()[+n.id.slice(1)]; if (!x || ten(x) !== n.ten) continue; if (!bat(x)) { x.click(); await cho(250); } if (bat(o()[+n.id.slice(1)])) ra.push({ten: n.ten, id: sua[goc(n.ten)]?.id || []}); }
  return ra;
}
async function ghiNhom(nhom, ma) {
  const {nhatKy = {}} = await chrome.storage.local.get('nhatKy'), bay = Date.now();
  for (const n of nhom) for (const id of ['ten:' + goc(n.ten), ...n.id]) { const k = nhatKy[id] || {}, can = Object.fromEntries(Object.entries(k.can || {}).filter(([, x]) => bay - x < 7 * 864e5)); if (ma) can[ma] = bay; nhatKy[id] = {luc: bay, can}; }
  await chrome.storage.local.set({nhatKy});
}
// ---- Nhom Facebook: danh sach da chon, ghi lai nhom da dang, quet nhom ----
const nhomNay = ds => { const k = (location.pathname.match(/\/groups\/([\w.-]+)/) || [])[1]; return ds.findIndex(n => n.id === k); };
function khungNhom(B, v) {
  const ds = v.ds || []; if (!ds.length) return;
  const dau = B.p(''), tiep = B.nut('Sang nhóm tiếp theo', () => { const k = sau(); if (k) location.href = NH.url(k.id); }), g = B.t('details'), s = B.t('summary'), o = B.t('div'); g.append(s, o); B.k.append(g);
  const sau = () => { const i = nhomNay(ds), con = n => n.chon && !n.xong && n !== ds[i]; return ds.slice(i + 1).find(con) || ds.find(con); };
  const ghi = () => chrome.storage.local.set({viec: {...v, ds}});
  const ve = () => {
    const i = nhomNay(ds), ch = ds.filter(n => n.chon), x = ch.filter(n => n.xong).length, n = ds[i], c = ch.indexOf(n), k = sau();
    dau.textContent = (n ? (c >= 0 ? `Nhóm ${c + 1}/${ch.length}: ` : 'Nhóm ngoài danh sách chọn: ') + n.ten : 'Trang này không nằm trong các nhóm đã chọn.') + (x ? `\nĐã đăng ${x}/${ch.length} nhóm.` : '');
    tiep.disabled = !k; tiep.textContent = k ? 'Sang nhóm tiếp theo' : 'Hết nhóm đã chọn'; s.textContent = `Các nhóm cho ${v.tin.quan || 'căn này'} (chọn ${ch.length}/${ds.length})`;
  };
  ds.forEach(n => { const l = B.t('label'), i = B.t('input'), c = B.t('span', n.ten), p = B.t('small', n.xong ? 'vừa đăng' : n.can ? 'căn này đã đăng ' + new Date(n.can).toLocaleDateString('vi-VN') : NH.NHAN[n.muc]); l.className = 'cn'; i.type = 'checkbox'; i.checked = n.chon; i.onchange = () => { n.chon = i.checked; ghi(); ve(); }; c.append(p); l.append(i, c); o.append(l); n._p = () => p.textContent = 'vừa đăng'; Object.defineProperty(n, '_p', {enumerable: false}); });
  ve(); B.daDang = async () => { const n = ds[nhomNay(ds)]; if (!n || n.xong) return; n.xong = 1; n._p(); await ghi(); const {nhatKy = {}} = await chrome.storage.local.get('nhatKy'), k = nhatKy[n.id] || {}, bay = Date.now(), can = Object.fromEntries(Object.entries(k.can || {}).filter(([, t]) => bay - t < 7 * 864e5)); if (v.tin.ma) can[v.tin.ma] = bay; nhatKy[n.id] = {luc: bay, can}; await chrome.storage.local.set({nhatKy}); ve(); };
}
// nguoi dung tu bam Dang trong khung soan bai thi ghi lai, de lan sau khong chon trung nhom
if (NOI === 'nhom') document.addEventListener('click', e => { const b = e.target.closest?.('[role=button]'); if (b && khung?.daDang && b.closest('[role=dialog]') && /^(dang|post)$/.test(goc(b.getAttribute('aria-label') || b.textContent)) && b.getAttribute('aria-disabled') !== 'true' && oTin()) khung.daDang(); }, true);
async function chayQuet(v) { // v: viec dang cho chon nhom, hoac null khi quet tu bieu tuong tien ich
  khung?.g.remove(); const B = TH.bang('Quét nhóm đã tham gia'); khung = B; let dung = false;
  const p = B.p('Đang mở danh sách nhóm…'); p.setAttribute('role', 'status'); const nd = B.nut('Dừng', () => { dung = true; });
  const r = await QN.quet((n, t) => { p.textContent = `Đã đọc ${n}${t ? '/' + t : ''} nhóm. Bạn để trang này hiện trên màn hình cho tới khi xong.`; }, () => dung); nd.remove();
  const lai = () => B.nut('Quét lại', () => chayQuet(v));
  if (!r.m.size) { p.textContent = 'Chưa đọc được nhóm nào. Bạn đăng nhập Facebook, chờ hiện danh sách nhóm rồi bấm Quét lại.'; p.className = 'l'; lai(); }
  const dsNhom = r.m.size ? await QN.luu(r) : (await chrome.storage.local.get('dsNhom')).dsNhom || {};
  await chrome.storage.local.remove('quetTay');
  if (r.m.size) { const bds = Object.values(dsNhom).filter(n => NH.doc(n.ten).loai === 'bds').length; p.textContent = `Đã đọc ${r.m.size}${r.t ? '/' + r.t : ''} nhóm, có ${bds} nhóm nhà đất.` + (r.du ? '' : ' Danh sách chưa đủ, lần sau tiện ích sẽ quét tiếp.'); if (!r.du) lai(); }
  if (!v) { B.nut('Đóng', () => { B.g.remove(); khung = null; }, 1); return; }
  const {nhatKy = {}, toiNhom} = await chrome.storage.local.get(['nhatKy', 'toiNhom']), ds = NH.chon(dsNhom, v.tin, nhatKy, toiNhom), dau = ds.find(n => n.chon);
  if (!dau) { B.p(Object.keys(dsNhom).length ? 'Không có nhóm nào hợp với căn này, hoặc căn này đã đăng hết các nhóm đó trong 7 ngày qua.' : '', 1); return; }
  const {choQuet, ...con} = v; await chrome.storage.local.set({viec: {...con, ds}});
  const so = ds.filter(n => n.chon).length; B.p(`Đã chọn ${so} nhóm cho ${v.tin.quan || 'căn này'}.`); B.nut('Tới nhóm đầu tiên', () => { location.href = NH.url(dau.id); }, 1);
  if (r.du) setTimeout(() => { location.href = NH.url(dau.id); }, 2500);
}
const trangQuet = /^\/groups\/joins/.test(location.pathname);
const xem = async () => { if (khung) return; const v = await layViec(); if (trangQuet) { const {quetTay = 0} = await chrome.storage.local.get('quetTay'); if (v?.choQuet) return chayQuet(v); if (Date.now() - quetTay < 12e4) return chayQuet(null); } if (v && !v.choQuet) moKhung(v); };
await xem();
chrome.storage.onChanged.addListener((d, v) => { const m = d.viec?.newValue; if (v === 'local' && m?.noi === NOI && m.luc !== d.viec.oldValue?.luc && !m.choQuet && !trangQuet) moKhung(m); });
})();
