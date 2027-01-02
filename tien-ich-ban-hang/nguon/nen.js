importScripts('nhom.js');
const WEB = 'https://tuanhaonhadat.github.io/';
const MO = {fb: 'https://www.facebook.com/marketplace/create/rental', chotot: 'https://www.chotot.com/dang-tin?category_group=1', bds: 'https://batdongsan.com.vn/nguoi-ban/dang-tin', zalo: 'https://chat.zalo.me/'};
async function moTab(url, khop) { // dung lai tab Zalo, tab ban do dang mo; con lai mo tab moi
  const [t] = khop ? await chrome.tabs.query({url: khop}) : [];
  if (!t) return chrome.tabs.create({url});
  await chrome.windows.update(t.windowId, {focused: true}); return chrome.tabs.update(t.id, {active: true});
}
const viec = {
  async dang({noi, tin, anh}) {
    let mo = '', them = noi === 'fb' && !tin.thue ? {tuChay: 1} : {};
    if (noi === 'nhom') { // danh sach con moi thi chon luon, chua co hoac qua 7 ngay thi quet truoc
      const {dsNhom = {}, quetLuc = 0, nhatKy = {}, toiNhom} = await chrome.storage.local.get(['dsNhom', 'quetLuc', 'nhatKy', 'toiNhom']);
      if (Date.now() - quetLuc > NH.CU) { mo = NH.QUET; them = {choQuet: 1}; }
      else { const ds = NH.chon(dsNhom, tin, nhatKy, toiNhom), d = ds.find(n => n.chon); if (!d) return {loi: 'Không có nhóm nào hợp với căn này hoặc đã đăng hết trong 7 ngày qua. Bấm biểu tượng tiện ích, chọn Xem và sửa danh sách nhóm.'}; mo = NH.url(d.id); them = {ds}; }
    }
    await chrome.storage.local.set({viec: {noi, tin, anh, luc: Date.now(), ...them}});
    if (noi === 'zalo') await moTab(MO.zalo, 'https://chat.zalo.me/*'); else await chrome.tabs.create({url: noi === 'nhom' ? mo : noi === 'fb' && !tin.thue ? 'https://www.facebook.com/marketplace/create/item' : MO[noi]});
    return {ok: 1};
  },
  async quet() { await chrome.storage.local.set({quetTay: Date.now()}); await chrome.tabs.create({url: NH.QUET}); return {ok: 1}; },
  async nguon({tin}) {
    const {trang = 'agent'} = await chrome.storage.local.get('trang');
    await chrome.storage.local.set({nguon: {tin, luc: Date.now()}}); await moTab(WEB + trang, WEB + trang + '*'); return {ok: 1};
  }
};
chrome.runtime.onMessage.addListener((m, ai, tl) => { if (ai.id !== chrome.runtime.id || !viec[m?.viec]) return; viec[m.viec](m).then(tl, e => tl({loi: e.message})); return true; });
// Ban cu luu link nhom dan tay: chuyen sang danh sach moi
chrome.storage.local.get(['nhom', 'dsNhom']).then(({nhom, dsNhom = {}}) => { if (!nhom) return; nhom.forEach(u => { const m = u.match(/groups\/([\w.-]+)/); if (m && !dsNhom[m[1]]) dsNhom[m[1]] = {ten: m[1], tay: 1, dat: 'tp'}; }); chrome.storage.local.set({dsNhom}).then(() => chrome.storage.local.remove('nhom')); });
// Bo cap nhat chep ban moi vao thu muc; thay so ban tren dia khac ban dang chay thi tu nap lai, tru khi vua soan tin
chrome.alarms.create('ban', {periodInMinutes: 5});
chrome.alarms.onAlarm.addListener(async () => {
  try {
    const moi = (await (await fetch(chrome.runtime.getURL('manifest.json'), {cache: 'no-store'})).json()).version, {viec} = await chrome.storage.local.get('viec');
    if (viec && Date.now() - viec.luc > 864e5) await chrome.storage.local.remove('viec');
    if (moi !== chrome.runtime.getManifest().version && !(viec && Date.now() - viec.luc < 15 * 6e4)) chrome.runtime.reload();
  } catch (e) {}
});
