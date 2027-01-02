// Cau noi giua trang ban do va tien ich
const xuong = (viec, dl) => postMessage({thbh: 'xuong', viec, dl}, location.origin);
const hoi = (m, sau) => { try { chrome.runtime.sendMessage(m, r => { if (chrome.runtime.lastError) return xuong('loi', 'Tiện ích vừa cập nhật, bạn tải lại trang này rồi bấm lại.'); sau && sau(r); }); } catch (e) { xuong('loi', 'Tiện ích vừa cập nhật, bạn tải lại trang này rồi bấm lại.'); } };
const layNguon = () => chrome.storage.local.get('nguon').then(({nguon}) => nguon && Date.now() - nguon.luc < 36e5 && xuong('nguon', nguon.tin));
addEventListener('message', e => {
  if (e.source !== window || e.data?.thbh !== 'len') return; const {viec, dl} = e.data;
  if (viec === 'dang') hoi({viec: 'dang', ...dl}, r => r?.loi && xuong('loi', r.loi));
  else if (viec === 'hang') { chrome.storage.local.set({nghi: [dl.a, dl.b]}); hoi({viec: 'hang', ...dl}, r => xuong(r?.loi ? 'loi' : 'hangOk', r?.loi || '')); } // dang lan luot nhieu can
  else if (viec === 'hoiDang') chrome.storage.local.get(['daDang', 'nghi']).then(({daDang = {}, nghi}) => xuong('daDang', {daDang, nghi}));
  else if (viec === 'sanSang') { chrome.storage.local.set({trang: location.pathname.includes('admin') ? 'admin' : 'agent'}); layNguon(); }
  else if (viec === 'daNhan') chrome.storage.local.remove('nguon');
});
chrome.storage.onChanged.addListener((d, v) => { if (v === 'local' && d.nguon?.newValue && !document.hidden) layNguon(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden) try { layNguon(); } catch (e) {} });
