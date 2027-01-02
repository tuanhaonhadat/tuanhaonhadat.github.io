// Cau noi giua trang ban do va tien ich
const xuong = (viec, dl) => postMessage({thbh: 'xuong', viec, dl}, location.origin);
const hoi = (m, sau) => { try { chrome.runtime.sendMessage(m, r => { if (chrome.runtime.lastError) return xuong('loi', 'Tiện ích vừa cập nhật, bạn tải lại trang này rồi bấm lại.'); sau && sau(r); }); } catch (e) { xuong('loi', 'Tiện ích vừa cập nhật, bạn tải lại trang này rồi bấm lại.'); } };
const layNguon = () => chrome.storage.local.get('nguon').then(({nguon}) => nguon && Date.now() - nguon.luc < 36e5 && xuong('nguon', nguon.tin));
let zlAi = ''; const guiZl = async ai => { if (ai) zlAi = ai; if (!zlAi) return; try { const {zl, zlNgay} = await chrome.storage.local.get(['zl', 'zlNgay']), cua = zl?.ai === zlAi; xuong('zl', {ban: chrome.runtime.getManifest().version, z: cua ? zl : null, khac: !!zl && !cua && zl.ds.some(x => /^(cho|dang)$/.test(x.tt)), ngay: zlNgay || null}); } catch (e) {} };
addEventListener('message', e => {
  if (e.source !== window || e.data?.thbh !== 'len') return; const {viec, dl} = e.data;
  if (viec === 'dang') hoi({viec: 'dang', ...dl}, r => r?.loi && xuong('loi', r.loi));
  else if (viec === 'hang') { chrome.storage.local.set({nghi: [dl.a, dl.b]}); hoi({viec: 'hang', ...dl}, r => xuong(r?.loi ? 'loi' : 'hangOk', r?.loi || '')); } // dang lan luot nhieu can
  else if (viec === 'hoiDang') chrome.storage.local.get(['daDang', 'nghi', 'theNguoi', 'theIG', 'cdThreads']).then(({daDang = {}, nghi, theNguoi = '', theIG = '', cdThreads = 'quan'}) => xuong('daDang', {daDang, nghi, the: {theNguoi, theIG, cdThreads}}));
  else if (viec === 'the') { if (['theNguoi', 'theIG', 'cdThreads'].includes(dl.k)) chrome.storage.local.set({[dl.k]: String(dl.v || '').trim().slice(0, 80)}); } // nguoi duoc gan the
  else if (viec === 'sanSang') { chrome.storage.local.set({trang: location.pathname.includes('admin') ? 'admin' : 'agent'}); layNguon(); }
  else if (viec === 'hoiLink') chrome.storage.local.get('linkDang').then(({linkDang = []}) => { const ds = linkDang.filter(x => x.cho && x.ai === dl.khoa); if (ds.length) xuong('link', {khoa: dl.khoa, ds}); }); // moi nguoi chi nhan link do minh dang
  else if (viec === 'linkXong') hoi({viec: 'linkXong', ds: dl.ds});
  else if (viec === 'zlHoi') guiZl(dl.ai); // trang /quanly: trang thai dot gui Zalo cua dung nguoi dang dung
  else if (viec === 'zlThem' || viec === 'zlLenh' || viec === 'zlLen' || viec === 'zlQuet') hoi({...dl, viec}, r => { xuong('zlTra', {viec, loi: r?.loi || '', n: r?.n || 0}); guiZl(dl.ai); });
  else if (viec === 'daNhan') chrome.storage.local.remove('nguon');
});
chrome.storage.onChanged.addListener((d, v) => { if (v === 'local' && d.zl && zlAi) guiZl(); if (v === 'local' && d.zlQuet?.newValue && d.zlQuet.newValue.ai === zlAi) xuong('zlQuet', d.zlQuet.newValue); if (v === 'local' && d.nguon?.newValue && !document.hidden) layNguon(); if (v === 'local' && d.linkDang?.newValue?.some(x => x.cho)) xuong('coLink'); for (const k of ['theNguoi', 'theIG']) if (v === 'local' && d[k]) xuong('the', {[k]: d[k].newValue || ''}); });
document.addEventListener('visibilitychange', () => { if (!document.hidden) try { layNguon(); } catch (e) {} });
