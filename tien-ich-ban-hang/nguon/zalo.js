// Gui mot tin Zalo cho mot khach theo lenh cua nen-zalo.js. Tim dung so dien thoai, dung ten, dung chu moi bam Gui. Khong doc noi dung tro chuyen.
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
async function tim(sdt, thu) {
  await go(''); await doi(() => !muc().length, 3000); await ngu(300); await go(thu ? 'Cloud của tôi' : sdt); const lay = () => { const r = thu ? muc().filter(laMinh) : khop(sdt); return r?.length ? r : null; };
  if (!await doi(lay, 9000)) return []; await ngu(1200); return lay() || []; // doi danh sach dung yen
}
const nguoiLa = () => $$('#chatViewContainer span, #chatViewContainer div').some(e => !e.childElementCount && !e.closest('#messageViewScroll') && /^(nguoi la|gui yeu cau ket ban toi nguoi nay)$/.test(goc(e.textContent)));
const tinMinh = () => $$('#messageViewScroll [id^=bb_msg_id].me');
async function gui({id, sdt, noi, la, thu}) {
  const bat = Date.now(), chen = () => dong > bat && !document.hidden; // nguoi dung dung vao giua chung thi thoi
  const r = await tim(sdt, thu); if (!r.length) return loi('thulai', document.hidden ? 'Không tìm thấy số này trên Zalo, hoặc tab Zalo bị ẩn quá lâu.' : 'Không tìm thấy số này trên Zalo.', {rieng: 1});
  if (r.length > 1) return loi('thulai', `Có ${r.length} người cùng ghi số này trong tên gợi nhớ: ${r.map(tenMuc).join('; ').slice(0, 150)}. Bạn tự nhắn người đúng.`, {rieng: 1});
  const ten = tenMuc(r[0]), dau = () => goc($('#header .header-title')?.innerText) === goc(ten) && oChat(); if (chen()) return loi('thulai', 'Bạn đang dùng Zalo nên máy dừng lượt này.', {rieng: 1});
  r[0].click(); if (!await doi(dau, 8000)) return loi('thulai', 'Không mở được khung chat của người này.', {rieng: 1}); await ngu(1500);
  if (!la && !thu && nguoiLa()) return loi('thulai', `${ten}: chưa kết bạn Zalo nên máy chưa gửi.`, {rieng: 1, nguoiLa: 1});
  if (chuO()) return loi('thulai', 'Khung chat này đang có tin soạn dở.', {rieng: 1});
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
chrome.runtime.onMessage.addListener((m, ai, tl) => {
  if (ai.id !== chrome.runtime.id || !m?.zalo) return; if (m.zalo === 'san') return void tl(san()); if (m.zalo === 'kich') { nutKich()?.click(); return void tl({ok: 1}); }
  if (m.zalo === 'gui') { if (ban) return void tl({loi: 1}); ban = true; tl({ok: 1}); gui(m).catch(async e => { const {zlBam} = await chrome.storage.local.get('zlBam'); return zlBam === m.id ? loi('kiemtra', 'Đã bấm Gửi nhưng trang báo lỗi.') : loi('thulai', 'Trang Zalo báo lỗi: ' + e.message); }).then(async kq => { try { dongTim(); } catch (e) {} ban = false; await nhan({viec: 'zlXong', id: m.id, kq}); }); }
});
})();
