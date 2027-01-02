importScripts('nhom.js');
const WEB = 'https://tuanhaonhadat.github.io/', CAN = 'https://raw.githubusercontent.com/tuanhaonhadat/tuanhaonhadat.github.io/main/.tu-dang/can.json';
const MO = {fb: 'https://www.facebook.com/marketplace/create/rental', chotot: 'https://www.chotot.com/dang-tin?category_group=1', bds: 'https://batdongsan.com.vn/nguoi-ban/dang-tin', zalo: 'https://chat.zalo.me/', guland: 'https://guland.vn/ky-gui', moso: 'https://moso.vn/dang-tin-ban-nha-dat', alonhadat: 'https://alonhadat.com.vn/dang-tin-nha-dat.html', ig: 'https://www.instagram.com/', threads: 'https://www.threads.com/'};
const TUTAY = ['bds', 'alonhadat', 'moso', 'zalo']; // buoc cuoi nguoi dung tu lam: tra phi, tru diem, ma xac nhan, gui khach
const kho = chrome.storage.local, NGAY = 864e5, PHUT = 6e4;
async function moTab(url, khop) { // dung lai tab Zalo, tab ban do dang mo; con lai mo tab moi
  const [t] = khop ? await chrome.tabs.query({url: khop}) : [];
  if (!t) return chrome.tabs.create({url});
  await chrome.windows.update(t.windowId, {focused: true}); return chrome.tabs.update(t.id, {active: true});
}
async function mo1({noi, tin, anh, ai = ''}, trongHang) { // mo trang dang cho mot can; tuChay chi dung duoc mot lan, trong 10 phut
  let mo = MO[noi], them = noi === 'zalo' ? {} : {tuChay: 1};
  if (noi === 'moso' && tin.thue) mo = 'https://moso.vn/dang-tin-cho-thue-nha-dat';
  if (noi === 'fb') { if (tin.thue) them = {}; else mo = 'https://www.facebook.com/marketplace/create/item'; }
  if (noi === 'nhom') { // danh sach con moi thi chon luon, chua co hoac qua 7 ngay thi quet truoc
    const {dsNhom = {}, quetLuc = 0, nhatKy = {}, toiNhom} = await kho.get(['dsNhom', 'quetLuc', 'nhatKy', 'toiNhom']); them = {tuNhom: 1, hanTu: Date.now() + 10 * PHUT};
    if (Date.now() - quetLuc > NH.CU && !(trongHang && quetLuc)) { mo = NH.QUET; them.choQuet = 1; }
    else { const ds = NH.chon(dsNhom, tin, nhatKy, toiNhom), d = ds.find(n => n.chon); if (!d) return {loi: 'Không có nhóm nào hợp với căn này hoặc đã đăng hết trong 7 ngày qua. Bấm biểu tượng tiện ích, chọn Xem và sửa danh sách nhóm.'}; mo = NH.url(d.id); them.ds = ds; }
  }
  await kho.set({viec: {noi, tin, anh, ai, luc: Date.now(), ...(trongHang ? {hang: trongHang} : {}), ...them}});
  const tab = noi === 'zalo' ? await moTab(MO.zalo, 'https://chat.zalo.me/*') : await chrome.tabs.create({url: mo});
  return {ok: 1, tab: tab?.id};
}
// ---- Dang lan luot nhieu can. hang: {noi, ds: [{tin, hinh}], i, a, b, cho: 'gio' | 'xong', luc, hong, tab} ----
const nghi = h => { const a = Math.max(5, +h.a || 180), b = Math.max(a, +h.b || 360); return Math.round((a + Math.random() * (b - a)) * 1000); }; // nghi ngau nhien tu a den b giay giua hai can
const hen = async (h, luc, cho = 'gio') => { h.luc = luc; h.cho = cho; await kho.set({hang: h}); if (luc) await chrome.alarms.create('hang', {when: luc}); else await chrome.alarms.clear('hang'); if (luc && cho === 'gio' && luc - Date.now() < 31000) setTimeout(chayHang, Math.max(0, luc - Date.now())); }; // Chrome khong hen duoi 30 giay nen dem them bang setTimeout
const tai64 = async u => { const r = await fetch(u); if (!r.ok) throw new Error('hình ' + r.status); const b = new Uint8Array(await r.arrayBuffer()); let s = ''; for (let i = 0; i < b.length; i += 32768) s += String.fromCharCode(...b.subarray(i, i + 32768)); return `data:${r.headers.get('content-type')?.split(';')[0] || 'image/jpeg'};base64,${btoa(s)}`; };
async function keHang(h, ok, lyDo, nhe) { // qua can tiep theo; nhe: loi rieng cua can nay, khong tinh vao hai lan hong lien tiep
  h.hong = ok ? 0 : (h.hong || 0) + (nhe ? 0 : 1); h.kq = [...(h.kq || []), {ten: h.ds[h.i].ten, ok: !!ok, lyDo: ok ? '' : lyDo || ''}].slice(-60); h.i++;
  if (h.i >= h.ds.length || h.hong >= 2) { await chrome.alarms.clear('hang'); await kho.set({hangCu: {noi: h.noi, kq: h.kq, tong: h.ds.length, dung: h.hong >= 2 && h.i < h.ds.length, luc: Date.now()}}); await kho.remove('hang'); return {het: 1, dung: h.hong >= 2 && h.i < h.ds.length}; }
  await hen(h, Math.max(Date.now() + (TUTAY.includes(h.noi) ? 1500 : nghi(h)), h.ds[h.i].tu || 0)); // tu: gio bat dau cua mot lan lap
  return {ke: h.luc, ten: h.ds[h.i].ten};
}
let dangChayHang = false;
async function chayHang() {
  if (dangChayHang) return; dangChayHang = true;
  try {
    for (;;) {
      const {hang: h, viec} = await kho.get(['hang', 'viec']); if (!h) return {het: 1}; if (Date.now() < h.luc - 900) return; // hen cu con sot
      if (h.cho === 'xong') { await keHang(h, false, 'Trang không báo lại kết quả'); return; } // qua lau khong thay bao ket qua
      if (h.i && viec && !viec.hang && !viec.xong && Date.now() - viec.luc < 10 * PHUT) return void await hen(h, Date.now() + 5 * PHUT); // nguoi dung dang dang can khac
      const m = h.ds[h.i]; let cs; try { cs = (await (await fetch(CAN, {cache: 'no-store'})).json()).can; } catch (e) { return void await hen(h, Date.now() + 5 * PHUT); }
      let loi = '', anh = [];
      if (!cs.some(c => c.k === m.k)) loi = 'Căn này đã gỡ khỏi trang';
      else { for (const u of m.hinh) try { anh.push(await tai64(u)); } catch (e) {} if (!anh.length) loi = 'Không tải được hình'; }
      const cu = h.tab; let r = loi ? {loi} : await mo1({noi: h.noi, tin: m.tin, anh, ai: h.ai}, 1);
      if (r.loi) { const k = await keHang(h, false, r.loi, 1); return {...k, loi: r.loi}; }
      h.tab = r.tab; await hen(h, TUTAY.includes(h.noi) ? 0 : Date.now() + (h.noi === 'nhom' ? 10 * PHUT + 20 * (Math.max(60, +h.b || 360) + 150) * 1000 : 12 * PHUT), 'xong'); if (cu && cu !== r.tab) setTimeout(() => chrome.tabs.remove(cu).catch(() => {}), 25000); // de trang cu kip lay link bai
      return {ok: 1};
    }
  } finally { dangChayHang = false; }
}
let hangCho = Promise.resolve(); const noiTiep = f => hangCho = hangCho.then(f, f); // ghi lan luot, hai trang cung ghi khong de mat nhau
const viec = {
  dang: m => mo1(m),
  async hang({noi, ds, a, b, ai}) {
    const {hang, quetLuc} = await kho.get(['hang', 'quetLuc']); if (hang) return {loi: 'Đang có một loạt bài chưa đăng xong. Bấm biểu tượng tiện ích để xem hoặc dừng loạt đó trước.'};
    if (noi === 'nhom' && !quetLuc) return {loi: 'Bạn bấm biểu tượng tiện ích, chọn Quét nhóm đã tham gia trước, rồi đăng nhiều căn.'};
    if (!MO[noi] && noi !== 'nhom' || !ds?.length) return {loi: 'Chưa chọn căn nào.'};
    await kho.set({hang: {noi, ds, a, b, ai, i: 0, cho: 'gio', luc: Date.now()}}); const r = await chayHang(); return r?.loi && r.het ? {loi: r.loi} : {ok: 1};
  },
  async xongCan({noi, ma, ok, chan, lyDo}) { // trang dang bao ket qua mot can
    const {hang: h, daDang = {}} = await kho.get(['hang', 'daDang']);
    if (ok && ma) { const k = daDang[noi] || {}; for (const x in k) if (Date.now() - k[x] > 30 * NGAY) delete k[x]; k[ma] = Date.now(); daDang[noi] = k; await kho.set({daDang}); }
    if (!h || h.noi !== noi || h.cho !== 'xong' || h.ds[h.i]?.tin.ma !== ma) return {};
    if (chan) h.hong = 9; return keHang(h, ok, lyDo);
  },
  ghiLink: ({e}) => noiTiep(async () => { // cho: con phai gui len muc Bao cao
    const {linkDang: d = []} = await kho.get('linkDang'), i = d.findIndex(x => x.id === e.id); if (i >= 0) d[i] = {...e, cho: 1}; else d.push({...e, cho: 1}); await kho.set({linkDang: d.slice(-500)}); return {ok: 1};
  }),
  linkXong: ({ds}) => noiTiep(async () => { // may chu da nhan: co link thi xong, chua co thi giu 3 ngay de tim lai
    const {linkDang: d = [], linkCu = []} = await kho.get(['linkDang', 'linkCu']), m = new Map(ds); for (const x of d) if (m.has(x.id) && m.get(x.id) === x.link) x.cho = 0;
    await kho.set({linkDang: d.filter(x => x.cho || !x.link && Date.now() - x.luc < 3 * NGAY), linkCu: [...linkCu, ...d.filter(x => !x.cho && x.link).map(x => x.link)].slice(-500)}); return {ok: 1};
  }),
  async dungHang() { await chrome.alarms.clear('hang'); await kho.remove('hang'); return {ok: 1}; },
  async quet() { await kho.set({quetTay: Date.now()}); await chrome.tabs.create({url: NH.QUET}); return {ok: 1}; },
  zlXong: m => ZL.xong(m), zlThem: m => ZL.them(m), zlLenh: m => ZL.lenh({...m, viec: m.lenh}), zlLen: m => ZL.len(m), zlQuet: (m, tu) => ZL.quet(m, tu), zlQuetXong: m => ZL.quetXong(m), ngu: ({ms}) => new Promise(k => setTimeout(() => k({ok: 1}), Math.min(5000, +ms || 0))), // tab ngam bi Chrome ham dong ho nen nho day dem giup
  async nguon({tin}) {
    const {trang = 'agent'} = await kho.get('trang');
    await kho.set({nguon: {tin, luc: Date.now()}}); await moTab(WEB + trang, WEB + trang + '*'); return {ok: 1};
  }
};
chrome.runtime.onMessage.addListener((m, ai, tl) => { if (ai.id !== chrome.runtime.id || !viec[m?.viec]) return; viec[m.viec](m, ai).then(tl, e => tl({loi: e.message})); return true; });
// Ban cu luu link nhom dan tay: chuyen sang danh sach moi
kho.get(['nhom', 'dsNhom']).then(({nhom, dsNhom = {}}) => { if (!nhom) return; nhom.forEach(u => { const m = u.match(/groups\/([\w.-]+)/); if (m && !dsNhom[m[1]]) dsNhom[m[1]] = {ten: m[1], tay: 1, dat: 'tp'}; }); kho.set({dsNhom}).then(() => kho.remove('nhom')); });
// Bo cap nhat chep ban moi vao thu muc; thay so ban tren dia khac ban dang chay thi tu nap lai, tru khi vua soan tin
chrome.alarms.create('ban', {periodInMinutes: 5});
Promise.all([kho.get('hang'), chrome.alarms.get('hang')]).then(([{hang: h}, a]) => { if (h?.luc && !a) chrome.alarms.create('hang', {when: Math.max(h.luc, Date.now() + PHUT)}); }); // nap lai tien ich, mo lai may: dat lai gio hen
chrome.alarms.onAlarm.addListener(async a => {
  if (a.name === 'hang') return void chayHang(); if (a.name === 'zalo') return void ZL.chay();
  try {
    const moi = (await (await fetch(chrome.runtime.getURL('manifest.json'), {cache: 'no-store'})).json()).version, {viec, hang: h} = await kho.get(['viec', 'hang']), nghiLau = h?.cho === 'gio' && h.luc - Date.now() > 9e4 && Date.now() - (viec?.luc || 0) > 9e4; // dang nghi giua hai bai cung nap duoc, loat bai luu san
    if (viec && Date.now() - viec.luc > NGAY) await kho.remove('viec');
    if (moi !== chrome.runtime.getManifest().version && !await ZL.ban() && (nghiLau || !(viec && Date.now() - Math.max(viec.luc, viec.hanTu || 0) < 15 * PHUT))) chrome.runtime.reload();
  } catch (e) {}
});
importScripts('nen-zalo.js'); ZL.moLai();
