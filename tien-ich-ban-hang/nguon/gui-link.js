// Chay trong trang ban do va trang quan ly: gui link bai da dang cho may chu duoi ten nguoi dang dung may nay. Chi gui link do chinh ma nay dang.
(() => {
if (window.THLK) return;
const MAY_CHU = 'https://script.google.com/macros/s/AKfycbx8nNGugU1TfGqV950tcdXf5IOvLRKz_SXYqwRYAQe4rEV7IIZFBK3o4tzA3ZUWFN4/exec';
const ma = () => { try { return (localStorage.getItem('ma_vao') || '').replace(/[\s-]/g, '').toUpperCase(); } catch (e) { return ''; } };
// Dang nhap bang mat khau (ma MK...): may chu da cho biet khoa, trang giu o ma_khoa
const khoa = async () => { const m = ma(); if (m.length < 8 || /^KHACH/.test(m)) return ''; if (/^MK[0-9A-F]{32}$/.test(m)) { let k = ''; try { k = localStorage.getItem('ma_khoa') || ''; } catch (e) {} return /^k[0-9a-f]{20}$/.test(k) ? k : ''; } const b = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('chu_tin:' + m))); return 'k' + [...b.slice(0, 10)].map(x => x.toString(16).padStart(2, '0')).join(''); }; // giong khoa_ trong Code.gs
const len = (viec, dl) => postMessage({thbh: 'len', viec, dl}, location.origin);
let ban = false, nua = false; const hoi = async () => { const k = await khoa(); if (k) len('hoiLink', {khoa: k}); };
window.THLK = {khoa};
addEventListener('message', async e => {
  if (e.source !== window || e.data?.thbh !== 'xuong') return; const {viec, dl} = e.data;
  if (viec === 'coLink') return void hoi();
  if (viec !== 'link' || !dl.ds?.length || dl.khoa !== await khoa()) return; if (ban) { nua = true; return; } ban = true;
  try { const g = dl.ds.slice(0, 20), r = JSON.parse(await (await fetch(MAY_CHU, {method: 'POST', credentials: 'omit', body: JSON.stringify({ten: 'qlLink', ma: ma(), may: localStorage.getItem('ma_may') || '', a: [g.map(({id, noi, nhom, ma, td, luc, link, web}) => ({id, noi, nhom, ma_can: ma, tieu_de: td, luc, link, web}))]})})).text());
    if (r.ok) { len('linkXong', {ds: g.map(x => [x.id, x.link])}); dispatchEvent(new Event('thlink')); if (dl.ds.length > 20) nua = true; } } catch (x) {} // mat mang: lan mo trang sau gui lai
  ban = false; if (nua) { nua = false; setTimeout(hoi, 1500); }
});
setTimeout(hoi, 1500);
})();
