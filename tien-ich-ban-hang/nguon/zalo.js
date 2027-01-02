// Gui mot tin Zalo cho mot nguoi theo lenh cua nen-zalo.js. Tim dung so dien thoai, dung ten, dung chu moi bam Gui. Khong doc noi dung tro chuyen.
(() => {
const {goc} = TH, $ = q => document.querySelector(q), $$ = (q, g = document) => [...g.querySelectorAll(q)];
const nhan = m => new Promise(k => { try { chrome.runtime.sendMessage(m, r => { void chrome.runtime.lastError; k(r || {}); }); } catch (e) { k({}); } });
const ngu = ms => document.hidden ? nhan({viec: 'ngu', ms}) : new Promise(k => setTimeout(k, ms));
async function doi(f, ms) { const h = Date.now() + ms; for (;;) { const r = f(); if (r) return r; if (Date.now() > h) return null; await ngu(250); } }
let dong = 0, ban = false; for (const k of ['keydown', 'mousedown', 'wheel']) addEventListener(k, e => { if (e.isTrusted) dong = Date.now(); }, {capture: true, passive: true}); // nguoi dung dang dung Zalo
const oChat = () => $('#richInput'), chuO = () => (oChat()?.innerText || '').replace(/\u200b/g, '').trim(), loi = (tt, ghi, them) => ({tt, ghi, ...them}), chiChu = s => String(s).normalize('NFC').replace(/[^\p{L}\p{N}]/gu, '');
const nutKich = () => /nhan kich hoat/.test(goc(document.body?.innerText || '').slice(-4000)) && $$('button, [role=button], div, span, a').filter(e => !e.childElementCount && goc(e.textContent) === 'kich hoat').pop(); // Zalo cho tab nay ngu vi mo o tab khac hoac de lau
const san = () => !$('#contact-search-input') || nutKich() ? (nutKich() ? {tat: 1} : {}) : chuO() ? {ban: 'Ô chat trên Zalo đang có tin soạn dở. Bạn gửi hoặc xóa tin đó thì máy gửi tiếp.'} : ban || Date.now() - dong < 20000 && !document.hidden ? {ban: 'Bạn đang dùng Zalo, máy chờ bạn xong rồi gửi tiếp.'} : {san: 1};
const go = async v => { const o = $('#contact-search-input'); o.focus(); o.click(); await ngu(200); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(o, v); o.dispatchEvent(new InputEvent('input', {bubbles: true, inputType: 'insertText', data: v})); };
const luoi = () => $('#searchResultList .ReactVirtualized__Grid__innerScrollContainer'), muc = () => luoi() ? $$('[id^=friend-item]', luoi()) : [], tenMuc = e => (e.querySelector('[class*=title__name]')?.innerText || '').trim();
const dongTim = () => { const b = $$('#contact-search *').find(x => !x.childElementCount && goc(x.textContent) === 'dong'); if (b) b.click(); else { const o = $('#contact-search-input'); if (o?.value) go(''); } };
// Zalo tim ca ten goi nho, nhom, tin nhan co chua so nay: chi nhan nguoi o muc "Tim ban qua so dien thoai", hoac duy nhat mot lien he co ghi du so trong ten goi nho
function khop(sdt) {
  const m = muc(); if (!m.length) return null; if (/^tim ban qua so dien thoai/.test(goc($('#searchResultList .item-search__title')?.innerText))) return m.length === 1 ? m : m.slice(0, 2);
  return m.filter(e => $$('[class*=title__name] .txt-highlight', e).some(x => x.textContent.replace(/\D/g, '') === sdt));
}
const laMinh = e => /^(my documents|cloud cua toi)$/.test(goc(tenMuc(e)));
const chuanTen = s => String(s).normalize('NFC').replace(/\s+/g, ' ').trim();
async function tim(sdt, thu, ztim) {
  await go(''); await doi(() => !muc().length, 3000); await ngu(300); await go(thu ? 'Cloud của tôi' : sdt || ztim); const lay = () => { let r = thu ? muc().filter(laMinh) : sdt ? khop(sdt) : muc().filter(e => chuanTen(tenMuc(e)) === chuanTen(ztim)); if (sdt && ztim && r?.length > 1) { const d = r.filter(e => chuanTen(tenMuc(e)) === chuanTen(ztim)); if (d.length === 1) r = d; } return r?.length ? r : null; };
  if (!await doi(lay, 9000)) return []; await ngu(1200); return lay() || []; // doi danh sach dung yen
}
const nguoiLa = () => $$('#chatViewContainer span, #chatViewContainer div').some(e => !e.childElementCount && !e.closest('#messageViewScroll') && /^(nguoi la|gui yeu cau ket ban toi nguoi nay)$/.test(goc(e.textContent)));
const gioTin = e => { const n = +(/^bb_msg_id_(\d{13})$/.exec(e.id) || [])[1]; return n > 1262304000000 && n < Date.now() + 36e5 ? n : 0; }; // ma bong bong tin la moc gio gui
const tinCuoi = () => $$('#messageViewScroll [id^=bb_msg_id]').reduce((m, e) => gioTin(e) > m.luc ? {luc: gioTin(e), toi: e.classList.contains('me')} : m, {luc: 0, toi: true});
const tinMinh = () => $$('#messageViewScroll [id^=bb_msg_id].me');
async function gui({id, sdt, noi, la, thu, ztim, cach, qua}) {
  const bat = Date.now(), chen = () => dong > bat && !document.hidden; // nguoi dung dung vao giua chung thi thoi
  const r = await tim(sdt, thu, ztim); if (!r.length) return loi('thulai', document.hidden ? 'Không tìm thấy người này trên Zalo, hoặc tab Zalo bị ẩn quá lâu.' : sdt ? 'Không tìm thấy số này trên Zalo.' : 'Không thấy tên này trên Zalo. Nếu bạn vừa đổi tên gợi nhớ thì quét lại danh sách.', {rieng: 1});
  if (r.length > 1) return loi('thulai', `Có ${r.length} người cùng ${sdt ? 'ghi số này trong tên gợi nhớ' : 'tên này'}: ${r.map(tenMuc).join('; ').slice(0, 150)}. Bạn tự nhắn người đúng.`, {rieng: 1});
  const ten = tenMuc(r[0]), dau = () => goc($('#header .header-title')?.innerText) === goc(ten) && oChat(); if (chen()) return loi('thulai', 'Bạn đang dùng Zalo nên máy dừng lượt này.', {rieng: 1});
  r[0].click(); if (!await doi(dau, 8000)) return loi('thulai', 'Không mở được khung chat của người này.', {rieng: 1}); await ngu(1500);
  if (!la && !thu && nguoiLa()) return loi('thulai', `${ten}: chưa kết bạn Zalo nên máy chưa gửi.`, {rieng: 1, nguoiLa: 1});
  const c = thu ? {luc: 0} : tinCuoi(), cuoi = c.luc, ngayC = new Date(cuoi).toLocaleString('vi-VN', {hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric'});
  if (!thu && tinMinh().some(e => chiChu(e.innerText).includes(chiChu(noi).slice(0, 200)))) return loi('thulai', `${ten}: câu này đã có trong khung chat nên máy không gửi lại.`, {rieng: 1, cuoi});
  if (!thu && !qua && cach && cuoi > Date.now() - cach * 864e5) return loi('thulai', `${ten}: ${c.toi ? 'bạn mới nhắn' : 'người này mới nhắn cho bạn'} lúc ${ngayC}.`, {rieng: 1, moiNhan: 1, cuoi});
  if (chuO()) return loi('thulai', 'Khung chat này đang có tin soạn dở.', {rieng: 1, cuoi});
  const o = oChat(), d = new DataTransfer(); d.setData('text/plain', noi); o.focus(); o.dispatchEvent(new ClipboardEvent('paste', {clipboardData: d, bubbles: true, cancelable: true}));
  const du = () => chiChu(chuO()) === chiChu(noi); const ok = await doi(du, 4000); await ngu(/https?:/.test(noi) ? 2500 : 700); // doi Zalo lay hinh xem truoc cua link
  const nut = $('#normal-buttons-group-id .send-msg-btn, .chat-box-input-button.send-msg-btn'), dung = ok && du() && dau() && nut && !chen(); // o trong thi cho nay la nut tha tim, nen chi nhan dung nut Gui
  if (!dung) { if (oChat() && !chen() && dau()) { oChat().focus(); getSelection().selectAllChildren(oChat()); document.execCommand('delete'); } return loi('thulai', chen() ? 'Bạn đang dùng Zalo nên máy dừng lượt này.' : 'Không điền đúng tin vào khung chat.', {rieng: chen() ? 1 : 0}); }
  const cu = new Set(tinMinh().map(x => x.id)); await chrome.storage.local.set({zlBam: id}); nut.click();
  const dauTin = chiChu(noi).slice(0, 30), moi = () => tinMinh().filter(x => !cu.has(x.id) && chiChu(x.innerText).includes(dauTin)).pop(), tt = () => { const m = moi(); return m ? goc(m.querySelector('.bubble-message-status')?.innerText) : ''; };
  const chan = () => $$('#messageViewScroll div, #messageViewScroll span').slice(-60).some(e => !e.childElementCount && /chan khong nhan tin nhan|chua the gui tin nhan|khong the gui tin nhan/.test(goc(e.textContent)));
  const coChan = chan(); const k = await doi(() => /^da (gui|nhan|xem)/.test(tt()) ? 'xong' : !coChan && chan() ? 'chan' : /loi|that bai|thu lai/.test(tt()) ? 'hong' : '', 20000);
  if (k === 'xong') return loi('xong', `Đã gửi tới: ${ten}`); if (k === 'chan') return loi('kiemtra', `${ten}: Zalo báo người này không nhận tin từ người lạ.`, {rieng: 1});
  return loi('kiemtra', k === 'hong' ? `${ten}: Zalo báo gửi lỗi.` : `${ten}: đã bấm Gửi nhưng chưa thấy Zalo báo đã gửi.`);
}
// ---- Quet danh ba: chi doc ten goi nho cua ban be mang tung the phan loai, khong mo khung chat nao ----
const la = (g, f) => $$('*', g).filter(e => !e.childElementCount && f(e)), cham = e => { for (const t of ['mousedown', 'mouseup', 'click']) e.dispatchEvent(new MouseEvent(t, {bubbles: true, cancelable: true, view: window})); };
const DB = () => $('.contact-pages'), siSo = () => { const m = /Bạn bè \(([\d.,]+)\)/.exec(DB()?.innerText.normalize('NFC') || ''); return m ? +m[1].replace(/\D/g, '') : -1; };
const menuThe = () => $$('.zmenu-item').map(e => [(la(e, x => x.textContent.trim())[0] || e).textContent.trim(), e]), THUA = /^(tat ca|phan loai|quan ly the phan loai|chua doc)$/;
const nutLoc = ten => la(DB(), e => !e.closest('.contact-item-v2-wrapper') && ten.includes(e.textContent.trim())).pop();
const cuon = () => { let e = DB().querySelector('.ReactVirtualized__Grid'); while (e && e !== DB() && !/auto|scroll/.test(getComputedStyle(e).overflowY)) e = e.parentElement; return e; };
async function moLoc(ten) { const g = cuon(); if (g?.scrollTop) g.scrollTop = 0; const b = await doi(() => nutLoc(ten), 4000); if (!b) return []; /* cuon xuong la Zalo go thanh loc khoi trang */ cham(b); await doi(() => menuThe().length > 1, 4000); await ngu(300); const pl = menuThe().find(x => goc(x[0]) === 'phan loai'); if (pl && menuThe().every(x => THUA.test(goc(x[0])))) { for (const t of ['mouseover', 'mouseenter', 'mousemove']) pl[1].dispatchEvent(new MouseEvent(t, {bubbles: true})); await ngu(700); } return menuThe(); }
async function quet({the}) {
  const bat = Date.now(), ngat = () => dong > bat; $$('[title="Danh bạ"]')[0]?.click(); if (!await doi(DB, 6000)) return {loi: 'Không mở được Danh bạ trên Zalo.'};
  if (siSo() < 0) { const b = la(document, e => goc(e.textContent) === 'danh sach ban be')[0]; if (b) cham(b); } if (!await doi(() => siSo() >= 0, 8000)) return {loi: 'Không mở được Danh sách bạn bè trên Zalo.'}; await ngu(600);
  let ten = ['Tất cả'], m = await moLoc(ten); if (!m.length) return {loi: 'Không mở được bộ lọc Phân loại trong Danh bạ Zalo. Bạn tải lại trang Zalo rồi quét lại.'};
  const nhan = [...new Set(m.map(x => x[0]).filter(x => x && !THUA.test(goc(x))))], ra = {}; ten = ['Tất cả', ...nhan]; const chonThe = async t => { const e = m.find(x => x[0] === t)?.[1]; if (!e) return false; cham(e); return !!await doi(() => nutLoc([t]), 4000); };
  for (const t of the || []) {
    if (ngat()) break; if (!nhan.includes(t)) { ra[t] = null; continue; } if (!menuThe().length) m = await moLoc(ten); if (!await chonThe(t)) return {loi: `Không chọn được thẻ ${t} trên Zalo.`}; let n = -1; for (let i = 0; i < 12; i++) { await ngu(400); const x = siSo(); if (x === n && i > 2) break; n = x; }
    const M = new Map();
    for (let luot = 0; luot < 2 && M.size < n; luot++) { const g0 = cuon(); if (g0) g0.scrollTop = 0; await ngu(350); for (let i = 0; i < 1500 && !ngat(); i++) { const g = cuon(); for (const r of $$('.contact-item-v2-wrapper', DB())) { const x = r.querySelector('.name')?.textContent.trim(); if (x) M.set(x + '|' + (r.querySelector('img')?.src || ''), x); } if (!g || M.size >= n || g.scrollTop + g.clientHeight >= g.scrollHeight - 2) break; g.scrollTop += Math.max(80, g.clientHeight * .7); await ngu(220); } }
    if (!ngat() && M.size < n) return {loi: `Thẻ ${t}: mới đọc được ${M.size}/${n} người. Bạn để cửa sổ Zalo hiện ra rồi quét lại.`}; ra[t] = [...M.values()];
  }
  const xong = !ngat(); if (!menuThe().length) m = await moLoc(ten); await chonThe('Tất cả'); document.body.scrollLeft = 0; $$('[title="Tin nhắn"]')[0]?.click(); return xong ? {nhan, ra} : {loi: 'Bạn vừa thao tác trên Zalo nên máy dừng quét. Bạn bấm quét lại và chờ vài giây.'};
}
chrome.runtime.onMessage.addListener((m, ai, tl) => {
  if (ai.id !== chrome.runtime.id || !m?.zalo) return; if (m.zalo === 'san') return void tl(san()); if (m.zalo === 'kich') { nutKich()?.click(); return void tl({ok: 1}); }
  if (m.zalo === 'quet') { if (ban) return void tl({loi: 1}); ban = true; tl({ok: 1}); quet(m).catch(e => ({loi: 'Trang Zalo báo lỗi: ' + e.message})).then(async kq => { ban = false; await nhan({viec: 'zlQuetXong', id: m.id, kq}); }); return; }
  if (m.zalo === 'gui') { if (ban) return void tl({loi: 1}); ban = true; tl({ok: 1}); gui(m).catch(async e => { const {zlBam} = await chrome.storage.local.get('zlBam'); return zlBam === m.id ? loi('kiemtra', 'Đã bấm Gửi nhưng trang báo lỗi.') : loi('thulai', 'Trang Zalo báo lỗi: ' + e.message); }).then(async kq => { try { dongTim(); } catch (e) {} ban = false; await nhan({viec: 'zlXong', id: m.id, kq}); }); }
});
})();
