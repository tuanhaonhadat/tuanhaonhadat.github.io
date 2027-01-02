// Gui tin Zalo cham khach, lan luot tung nguoi qua Zalo Web dang dang nhap tren may nay. Chi chay khi nguoi dung bam Gui tren trang /quanly.
// zl: {ai, ds: [{id, khach, ten, sdt, gd, noi, tt, lan, luc, ghi, len}], a, b, tu, den, toi, la, ke, dung, vi}
// ztim: ten tren Zalo, de tim nguoi khong co so; cach: trong so ngay nay da co tin qua lai thi khong gui; qua: nguoi dung bao van gui
// tt: cho (doi luot) | dang | xong | thulai (chac chan chua gui) | kiemtra (co the da gui, khong tu gui lai) | bo
const ZL = (() => {
const O_ZALO = 'https://chat.zalo.me/*', CHO_KQ = 3 * PHUT, TOI_DA = 60;
const doc = async () => (await kho.get('zl')).zl || null, luu = zl => kho.set({zl});
const ngayVN = () => new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10), phutVN = () => Math.floor((Date.now() + 7 * 36e5) % NGAY / PHUT), doiPhut = s => +s.slice(0, 2) * 60 + +s.slice(3);
const nghiZ = z => Math.round((z.a + Math.random() * (z.b - z.a)) * 1000), ngu = ms => new Promise(k => setTimeout(k, ms));
let noiTiepZ = Promise.resolve(); const motLuot = f => { const p = noiTiepZ.then(f, f); noiTiepZ = p.catch(() => {}); return p; }; // moi lan chi mot viec sua zl
const hen = async luc => { if (!luc) return void await chrome.alarms.clear('zalo'); await chrome.alarms.create('zalo', {when: Math.max(luc, Date.now() + 500)}); if (luc - Date.now() < 31000) setTimeout(() => chay(), Math.max(300, luc - Date.now())); };
const gio = s => /^([01]\d|2[0-3]):[0-5]\d$/.test(s);
async function daGuiHomNay() { const {zlNgay} = await kho.get('zlNgay'); return zlNgay?.ngay === ngayVN() ? zlNgay.n : 0; }
function toiGio(z) { // 0: dang trong khung gio; khac 0: luc mo lai
  const p = phutVN(), tu = doiPhut(z.tu), den = doiPhut(z.den), dauPhut = Date.now() - Date.now() % PHUT; return p >= tu && p < den ? 0 : dauPhut + ((p < tu ? tu : tu + 1440) - p) * PHUT;
}
async function tamDung(z, vi) { z.dung = 1; z.vi = vi; await luu(z); await hen(0); }
async function hoiTab(id, m) { return Promise.race([chrome.tabs.sendMessage(id, m), ngu(6000).then(() => { throw new Error('het gio'); })]); }
async function timTab() { // Zalo chi cho mot tab hoat dong: uu tien tab dang chay, moi tab deu ngu thi moi bam Kich hoat; chua co thi mo ngam
  let ds = await chrome.tabs.query({url: O_ZALO}), daBat = false; const taiLai = new Set(); if (!ds.length) { const t = await chrome.tabs.create({url: 'https://chat.zalo.me/', active: false}); ds = [t]; taiLai.add(t.id); }
  for (const t of ds) if (t.discarded) { await chrome.tabs.reload(t.id); taiLai.add(t.id); }
  for (let i = 0; i < 20; i++) {
    const kq = await Promise.all(ds.map(t => hoiTab(t.id, {zalo: 'san'}).then(r => ({tab: t, ...r}), () => ({tab: t, hong: 1})))), tot = kq.find(x => x.san) || kq.find(x => x.ban); if (tot) return tot;
    const tat = kq.filter(x => x.tat).pop(); if (tat && i >= 1 && !daBat && !kq.some(x => x.hong)) { daBat = true; await hoiTab(tat.tab.id, {zalo: 'kich'}).catch(() => {}); }
    if (i >= 1) for (const x of kq) if (x.hong && !taiLai.has(x.tab.id)) { taiLai.add(x.tab.id); await chrome.tabs.reload(x.tab.id).catch(() => {}); } // tab con ma cu cua tien ich
    if (i >= 8) ds = ds.filter(t => !kq.find(x => x.tab === t)?.hong); if (!ds.length) break; await ngu(2000);
  }
  return {loi: 'Zalo Web chưa đăng nhập hoặc chưa tải xong. Bạn mở chat.zalo.me, đăng nhập rồi bấm Chạy tiếp.'};
}
async function chot(z, m, kq) { // ghi ket qua mot tin va hen tin sau
  m.tt = kq.tt; m.ghi = String(kq.ghi || '').slice(0, 300); m.nguoiLa = kq.nguoiLa ? 1 : 0; m.moiNhan = kq.moiNhan ? 1 : 0; m.cuoi = +kq.cuoi || 0; m.luc = Date.now(); m.len = 0; await kho.remove('zlBam');
  if (kq.tt === 'xong' || kq.tt === 'kiemtra') { const n = await daGuiHomNay(); await kho.set({zlNgay: {ngay: ngayVN(), n: n + 1}}); z.hong = 0; } else z.hong = (z.hong || 0) + (kq.rieng ? 0 : 1);
  z.ke = Date.now() + (kq.tt === 'thulai' && kq.rieng ? 15000 : nghiZ(z));
  if (kq.tt === 'kiemtra' && !kq.rieng) z.khongRo = (z.khongRo || 0) + 1; else if (kq.tt === 'xong') z.khongRo = 0;
  if (z.hong >= 3 || z.khongRo >= 2) return tamDung(z, kq.tt === 'kiemtra' ? 'Hai tin liền không thấy Zalo báo đã gửi. Bạn mở Zalo kiểm tra rồi bấm Chạy tiếp.' : 'Ba lượt liền không gửi được. ' + m.ghi);
  await luu(z); await hen(z.ds.some(x => x.tt === 'cho') ? z.ke : 0);
}
let dangChay = false;
async function chay() { if (dangChay) return; dangChay = true; try { await motLuot(chay1); } finally { dangChay = false; } }
async function chay1() {
  const z = await doc(); if (!z || z.dung) return;
  const d = z.ds.find(x => x.tt === 'dang');
  if (d) { // qua lau khong thay bao ket qua: da bam Gui thi khong gui lai
    if (Date.now() - d.luc < CHO_KQ) return void await hen(d.luc + CHO_KQ + 1000); const {zlBam} = await kho.get('zlBam');
    return void await chot(z, d, zlBam === d.id ? {tt: 'kiemtra', ghi: 'Đã bấm Gửi nhưng trang không báo lại.'} : {tt: 'thulai', ghi: 'Trang Zalo không phản hồi.'});
  }
  const m = z.ds.find(x => x.tt === 'cho'); if (!m) return void await hen(0);
  if (Date.now() < z.ke - 900) return void await hen(z.ke);
  const mo = toiGio(z); if (mo) { z.ke = mo + Math.random() * 3 * PHUT; await luu(z); return void await hen(z.ke); }
  if (await daGuiHomNay() >= z.toi) { z.ke = Date.now() - Date.now() % PHUT + (doiPhut(z.tu) + 1440 - phutVN()) * PHUT; await luu(z); return void await hen(z.ke); }
  const t = await timTab(); if (t.loi) return void await tamDung(z, t.loi);
  if (t.ban) { z.ke = Date.now() + PHUT; z.vi = t.ban; await luu(z); return void await hen(z.ke); } // nguoi dung dang go hoac con tin soan do
  m.tt = 'dang'; m.lan = (m.lan || 0) + 1; m.luc = Date.now(); m.ghi = ''; z.vi = ''; await kho.remove('zlBam'); await luu(z); await hen(m.luc + CHO_KQ + 1000);
  try { await hoiTab(t.tab.id, {zalo: 'gui', id: m.id, sdt: m.sdt, noi: m.noi, la: z.la || m.la, thu: m.thu, ztim: m.ztim, cach: m.cach, qua: m.qua}); } catch (e) { const {zlBam} = await kho.get('zlBam'); if (zlBam !== m.id) await chot(z, m, {tt: 'thulai', ghi: 'Không nối được với trang Zalo.'}); }
}
const sach = m => ({id: m.id, khach: String(m.khach || '').slice(0, 40), ten: String(m.ten || '').slice(0, 120), sdt: String(m.sdt || '').replace(/\D/g, ''), gd: String(m.gd || '').slice(0, 30), noi: String(m.noi || '').trim().slice(0, 2000), thu: m.thu ? 1 : 0, ztim: String(m.ztim || '').slice(0, 200), cach: Math.min(365, Math.max(0, +m.cach || 0)), tt: 'cho', lan: 0, luc: Date.now(), ghi: '', len: m.giu ? 1 : 0}); // len 1: so tren may chu da ghi dung trang thai nay
const aiNhan = x => x.sdt || x.ztim;
return {
  chay,
  async xong({id, kq}) { return motLuot(async () => { const z = await doc(), m = z?.ds.find(x => x.id === id && x.tt === 'dang'); if (m && ['xong', 'thulai', 'kiemtra'].includes(kq?.tt)) await chot(z, m, kq); return {ok: 1}; }); },
  async them({ai, ds, a, b, tu, den, toi, la}) { return motLuot(async () => {
    const cu = await doc(); if (cu && cu.ai !== ai && cu.ds.some(x => x.tt === 'cho' || x.tt === 'dang')) return {loi: 'Máy này đang gửi dở cho một tài khoản khác.'};
    const moi = (ds || []).map(sach).filter(m => /^Z[0-9a-f]{16}$/.test(m.id) && m.noi && (m.thu || /^0\d{9}$/.test(m.sdt) || !m.sdt && m.ztim)); if (!moi.length) return {loi: 'Chưa có khách nào có số điện thoại hợp lệ.'};
    const giu = cu?.ai === ai ? cu.ds.filter(x => /^(cho|dang)$/.test(x.tt) || !x.len && !x.thu || Date.now() - x.luc < 2 * NGAY) : [], dangCo = new Set(giu.filter(x => /^(cho|dang)$/.test(x.tt)).map(aiNhan));
    const vuaGui = Math.max(0, ...(cu?.ds || []).filter(x => /^(xong|kiemtra)$/.test(x.tt)).map(x => x.luc)); // them dot moi van giu khoang nghi
    a = Math.max(60, +a || 90); b = Math.max(a, +b || 240); const z = {ai, ds: [...giu, ...moi.filter(m => m.thu || !dangCo.has(aiNhan(m)))].slice(-400), a, b, tu: gio(tu) ? tu : '08:00', den: gio(den) ? den : '20:30', toi: Math.min(TOI_DA, Math.max(1, +toi || 30)), la: la ? 1 : 0, ke: Math.max(Date.now(), vuaGui ? vuaGui + a * 1000 : 0), dung: 0, vi: '', hong: 0};
    if (doiPhut(z.tu) >= doiPhut(z.den)) { z.tu = '08:00'; z.den = '20:30'; } await luu(z); await hen(z.ke); return {ok: 1, n: moi.length};
  }).then(r => { if (r.ok) setTimeout(chay, 300); return r; }); },
  async lenh({ai, viec: v, id}) { return motLuot(async () => {
    const z = await doc(); if (!z || z.ai !== ai) return {loi: 'Không thấy đợt gửi nào.'}; const m = z.ds.find(x => x.id === id);
    if (v === 'dung') { z.dung = 1; z.vi = ''; await hen(0); }
    else if (v === 'tiep') { z.dung = 0; z.vi = ''; z.hong = 0; z.khongRo = 0; await hen(Math.max(z.ke || 0, Date.now() + 500)); }
    else if (v === 'huy') { for (const x of z.ds) if (x.tt === 'cho') { x.tt = 'bo'; x.len = 0; x.ghi = 'Bạn đã hủy.'; } }
    else if (v === 'thu' && m && m.tt === 'thulai') { if (m.nguoiLa) m.la = 1; if (m.moiNhan) m.qua = 1; m.tt = 'cho'; m.len = 0; m.ghi = ''; m.luc = Date.now(); z.dung = 0; z.vi = ''; z.hong = 0; await hen(Math.max(z.ke || 0, Date.now() + 500)); }
    else if (v === 'daGui' && m && m.tt === 'kiemtra') { m.tt = 'xong'; m.ghi = 'Bạn xác nhận đã gửi.'; m.len = 0; }
    else if (v === 'bo' && m && /^(cho|thulai|kiemtra)$/.test(m.tt)) { m.tt = 'bo'; m.len = 0; }
    else return {loi: 'Không làm được việc này.'};
    await luu(z); return {ok: 1};
  }); },
  async len({ai, ids}) { return motLuot(async () => { const z = await doc(); if (z?.ai === ai) { const s = new Map(ids); for (const x of z.ds) if (s.get(x.id) === x.tt) x.len = 1; await luu(z); } return {ok: 1}; }); },
  // Quet danh ba theo the phan loai. the rong: chi lay ten cac the. Mo tab Zalo len truoc vi tab an thi Zalo khong ve danh sach, xong tra lai tab cu
  async quet({ai, the}, tu) {
    const {zlQuet: q} = await kho.get('zlQuet'); if (q?.tt === 'dang' && Date.now() - q.luc < 5 * PHUT) return {loi: 'Đang quét dở, bạn chờ một chút.'}; if (await this.ban()) return {loi: 'Đang gửi một tin, bạn chờ gửi xong rồi quét.'};
    const id = Date.now(), ghi = x => kho.set({zlQuet: {ai, id, luc: Date.now(), the, ve: tu?.tab?.id || 0, ...x}}); await ghi({tt: 'dang'});
    (async () => { const t = await timTab(); if (t.loi || t.ban) return ghi({tt: 'loi', loi: (t.loi || t.ban).replace('Chạy tiếp', 'quét lại').replace('thì máy gửi tiếp', 'rồi quét lại').replace('máy chờ bạn xong rồi gửi tiếp', 'bạn xong rồi bấm quét lại')});
      await chrome.tabs.update(t.tab.id, {active: true}); await chrome.windows.update(t.tab.windowId, {focused: true}).catch(() => {}); await ngu(600); const r = await hoiTab(t.tab.id, {zalo: 'quet', id, the}); if (r?.loi) await ghi({tt: 'loi', loi: 'Zalo đang bận, bạn thử lại sau ít phút.'});
    })().catch(() => ghi({tt: 'loi', loi: 'Không nối được với trang Zalo, bạn tải lại trang Zalo rồi quét lại.'}));
    return {ok: 1};
  },
  async quetXong({id, kq}) { const {zlQuet: q} = await kho.get('zlQuet'); if (q?.id !== id) return {ok: 1}; await kho.set({zlQuet: {...q, ...kq, luc: Date.now(), tt: kq.loi ? 'loi' : 'xong'}}); if (q.ve) { const t = await chrome.tabs.update(q.ve, {active: true}).catch(() => null); if (t) await chrome.windows.update(t.windowId, {focused: true}).catch(() => {}); } return {ok: 1}; },
  async ban() { const z = await doc(); return !!z?.ds.some(x => x.tt === 'dang'); }, // dang gui thi khong tu nap lai tien ich
  async moLai() { const z = await doc(); if (z && !z.dung && z.ds.some(x => /^(cho|dang)$/.test(x.tt)) && !await chrome.alarms.get('zalo')) await hen(Math.max(z.ke || 0, Date.now() + 5000)); }
};
})();
