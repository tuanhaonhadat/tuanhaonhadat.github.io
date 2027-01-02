// Quet danh sach nhom da tham gia tren facebook.com/groups/joins: chi cuon trang va doc ten nhom, khong bam gi.
var QN = (() => {
const ma = a => (a.getAttribute('href')?.match(/\/groups\/([\w.-]+)\/?(?:\?|$)/) || [])[1], BO = /^(joins|feed|discover|create|search|notifications|categories)$/;
const tong = () => { for (const h of document.querySelectorAll('[role=main] h2,[role=main] h3,[role=main] span')) { const m = !h.querySelector('h2,h3') && h.textContent.length < 90 && NH.goc(h.textContent).match(/(?:tat ca cac nhom ban da tham gia|all groups you've joined|all groups you ve joined)\s*\D{0,3}(\d+)/); if (m) return +m[1]; } return 0; };
function gom(m) {
  const L = [...document.querySelectorAll('[role=main] a[href*="/groups/"]')], co = new Set(L.filter(a => a.getAttribute('aria-label')).map(ma)); // nhom cho duyet khong co nut "Xem nhom"
  for (const a of L) { const k = ma(a), t = a.textContent.replace(/\s+/g, ' ').trim(); if (k && !BO.test(k) && co.has(k) && t && !a.getAttribute('aria-label')) m.set(k, t.slice(0, 150)); }
}
async function quet(bao, dung = () => false) {
  const m = new Map(), y = scrollY; let im = 0, t = 0;
  await TH.doi(() => document.querySelector('[role=main] a[href*="/groups/"][aria-label]'), 15000);
  for (let i = 0; i < 400 && im < 8 && !dung(); i++) {
    const c = m.size; gom(m); t = tong() || t; im = m.size > c ? 0 : im + 1; bao(m.size, t); if (t && m.size >= t) break;
    if (document.hidden) { im = 0; await TH.cho(1000); continue; } // khuat man hinh thi Facebook khong tai tiep
    scrollTo(0, document.documentElement.scrollHeight); await TH.cho(im > 3 ? 1500 : 800);
  }
  scrollTo(0, y); return {m, t, du: m.size > 0 && (!t || m.size >= t * .9)};
}
async function luu({m, du}) { // quet du thi bo nhom da roi; quet do dang thi chi them
  const {dsNhom = {}} = await chrome.storage.local.get('dsNhom'), moi = du ? Object.fromEntries(Object.entries(dsNhom).filter(([, n]) => n.tay)) : {...dsNhom};
  for (const [id, ten] of m) moi[id] = {ten, ...(dsNhom[id]?.dat ? {dat: dsNhom[id].dat} : {})};
  await chrome.storage.local.set({dsNhom: moi, ...(du ? {quetLuc: Date.now()} : {})}); return moi;
}
return {quet, luu, gom, tong};
})();
