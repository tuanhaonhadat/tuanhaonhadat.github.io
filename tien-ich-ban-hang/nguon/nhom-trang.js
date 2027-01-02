const $ = i => document.getElementById(i); let ds = {};
const the = (n, c, t) => { const x = document.createElement(n); if (c != null) x.textContent = c; if (t != null) x.value = t; return x; };
const LOC = [['dang', 'Nhóm dùng để đăng'], ['het', 'Tất cả nhóm'], ['tp', 'Toàn TP.HCM'], ...NH.QUAN.map(q => [q, q]), ['cudan', 'Nhóm cư dân'], ['khong', 'Không dùng']];
LOC.forEach(([v, t]) => $('loc').append(the('option', t, v)));
const xep = n => { // [nhom thuoc muc nao, chu hien ra]
  if (n.dat === 'khong') return [['khong'], 'Không đăng']; if (n.dat === 'tp') return [['dang', 'tp'], 'Toàn TP.HCM']; if (n.dat) return [['dang', n.dat], n.dat];
  const d = NH.doc(n.ten), k = d.canho || d.thue === 'thue' ? ', chỉ tin cho thuê' : '';
  if (d.loai === 'khac' || d.tinh) return [['khong'], d.tinh ? 'Nhóm tỉnh khác' : 'Không phải nhóm nhà đất'];
  if (d.loai === 'cudan') return [['cudan', ...d.quan], 'Nhóm cư dân ' + d.quan.join(', ') + ', không tự chọn'];
  return d.quan.length ? [['dang', ...d.quan], d.quan.join(', ') + k] : d.tp ? [['dang', 'tp'], 'Toàn TP.HCM' + k] : [['khong'], 'Nhóm nhà đất không ghi khu vực'];
};
function ve() {
  const t = NH.goc($('tim').value), l = $('loc').value, r = Object.entries(ds).map(([id, n]) => [id, n, ...xep(n)]).filter(([, n, m]) => (l === 'het' || m.includes(l)) && NH.goc(n.ten).includes(t)).sort((a, b) => a[1].ten.localeCompare(b[1].ten, 'vi'));
  $('ds').replaceChildren(...r.map(([id, n, , chu]) => {
    const li = the('li'), d = the('div'), a = the('a', n.ten), s = the('select'), nh = the('small', chu); a.href = NH.url(id); a.target = '_blank'; a.rel = 'noopener';
    [['', 'Tự nhận theo tên'], ['tp', 'Toàn TP.HCM'], ...NH.QUAN.map(q => [q, q]), ['khong', 'Không đăng nhóm này']].forEach(([v, t]) => s.append(the('option', t, v)));
    s.value = n.dat || ''; s.setAttribute('aria-label', 'Khu vực của nhóm ' + n.ten);
    s.onchange = async () => { const {dsNhom = {}} = await chrome.storage.local.get('dsNhom'); if (!dsNhom[id]) return; s.value ? dsNhom[id].dat = s.value : delete dsNhom[id].dat; await chrome.storage.local.set({dsNhom}); ds = dsNhom; nh.textContent = xep(ds[id])[1]; };
    d.append(a, nh); li.append(d, s); return li;
  })); if (!r.length) $('ds').append(the('li', Object.keys(ds).length ? 'Không có nhóm nào khớp.' : 'Chưa có nhóm. Bấm Quét lại để đọc các nhóm bạn đã tham gia.'));
}
async function nap() {
  const {dsNhom = {}, quetLuc, toiNhom = NH.TOI} = await chrome.storage.local.get(['dsNhom', 'quetLuc', 'toiNhom']); ds = dsNhom; $('toi').value = toiNhom;
  $('tt').textContent = `${Object.keys(ds).length} nhóm, ${Object.values(ds).filter(n => xep(n)[0].includes('dang')).length} nhóm dùng để đăng.` + (quetLuc ? ` Quét ngày ${new Date(quetLuc).toLocaleDateString('vi-VN')}.` : '') + ' Nhóm nào nhận sai khu vực thì chọn lại ở cột bên phải.'; ve();
}
$('tim').oninput = $('loc').onchange = ve;
$('toi').onchange = () => { const v = Math.min(20, Math.max(1, +$('toi').value || NH.TOI)); $('toi').value = v; chrome.storage.local.set({toiNhom: v}); };
$('quet').onclick = () => chrome.runtime.sendMessage({viec: 'quet'});
$('them').onclick = async () => {
  const d = $('link').value.split(/\s+/).filter(Boolean), hong = []; let n = 0; const {dsNhom = {}} = await chrome.storage.local.get('dsNhom');
  d.forEach(u => { const m = u.match(/facebook\.com\/groups\/([\w.-]+)/); if (!m) return hong.push(u); if (!dsNhom[m[1]]) { dsNhom[m[1]] = {ten: m[1], tay: 1, dat: 'tp'}; n++; } });
  await chrome.storage.local.set({dsNhom}); $('link').value = hong.join('\n'); await nap(); $('tb').textContent = `Đã thêm ${n} nhóm, tạm xếp vào Toàn TP.HCM.` + (hong.length ? ` ${hong.length} dòng không phải link nhóm Facebook.` : '');
};
chrome.storage.onChanged.addListener((d, v) => { if (v === 'local' && d.quetLuc) nap(); });
nap();
