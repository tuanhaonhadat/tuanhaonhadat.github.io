// Chay chung moi truong voi trang ban do (/agent, /admin): them nut vao the nha, nhan tin nguon ve form nhap.
// Dung lai ham co san cua trang: chuCopy, taiAnh, maTin, soNhaGiau, moPhieu, tuCho... Trang doi ten ham thi chi nut lien quan bao loi.
(() => {
if (document.documentElement.dataset.thbh) return; document.documentElement.dataset.thbh = '1';
const T = window.THBH; if (!T) return; // trang cu con trong bo nho: tai lai la co
const {bao, chuCopy, maTin, soNhaGiau, laThue, so, thuong, taiAnh, el, nutBam, moPhieu, quanTin, daBan, giaChu, O} = T;
const gui = (viec, dl) => postMessage({thbh: 'len', viec, dl}, location.origin);
const noi = (t, l) => { try { bao(t, l); } catch (e) { alert(t); } };
const NOI = [['fb', 'Facebook Marketplace'], ['nhom', 'Nhóm Facebook'], ['chotot', 'Chợ Tốt / Nhà Tốt'], ['bds', 'Batdongsan'], ['zalo', 'Gửi khách qua Zalo']];
const KHO = 'https://raw.githubusercontent.com/tuanhaonhadat/tuanhaonhadat.github.io/main/.tu-dang/can.json', WEB = 'https://tuanhaonhadat.github.io/';
let khoCan = null;
const layCan = () => khoCan || (khoCan = fetch(KHO).then(r => r.json()).then(d => d.can).catch(() => { khoCan = null; return []; }));
const thanh64 = b => new Promise((ok, loi) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = loi; r.readAsDataURL(b); });
const layTT = () => khoTT || (khoTT = fetch(KHO.replace('can.json', 'tinh-trang.json')).then(r => r.json()).catch(() => { khoTT = null; return {}; })); let khoTT = null;
// Quan cua can nha: theo phuong, dia chi; ho so thieu thi theo can cung ten duong, roi theo 3 can gan nhat trong 800 m
function quanCan(n, cs) {
  const q0 = x => quanTin(x.phuong || '') || quanTin(x.dia_chi || ''), coQ = x => q0(x) || (c => c && c.tenquan !== 'TP.HCM' ? c.tenquan : '')(cs.find(c => c.matin === maTin(soNhaGiau(x)) && Math.abs(so(c.dt) - so(x.dien_tich_m2)) < 3));
  const q = coQ(n); if (q) return q;
  const dem = ds => { const r = {}; ds.map(coQ).filter(Boolean).forEach(x => r[x] = (r[x] || 0) + 1); const [a, b] = Object.entries(r).sort((x, y) => y[1] - x[1]); return a && (!b || a[1] > b[1] * 2) ? a[0] : ''; };
  const d = tenDuong(n), khac = T.nha.filter(x => x !== n); if (d) { const r = dem(khac.filter(x => NHgoc(tenDuong(x)) === NHgoc(d))); if (r) return r; }
  const xa = x => Math.hypot(x.la - n.la, x.ln - n.ln) * 111000; return n.la > 0 ? dem(khac.filter(x => x.la > 0 && xa(x) < 800).sort((x, y) => xa(x) - xa(y)).slice(0, 3)) : '';
}
const NHgoc = t => thuong(t).replace(/[^a-z0-9]+/g, ' ').trim();
const tenDuong = n => { let t = ''; try { t = chuCopy(n).split('\n')[0]; } catch (e) {} const m = t.normalize('NFKC').match(/(?:BÁN|CHO THUÊ) NHÀ\s+([^(]+?)\s*\(/i), d = m ? m[1].trim() : ''; return d && !quanTin(d) && !/^(?:hẻm|mặt tiền|phường)\b/i.test(d) ? d.toLowerCase().replace(/(^|\s)\p{L}/gu, x => x.toUpperCase()) : ''; };
async function canCongKhai(n) { // can nay tren trang cong khai: hinh da xoa so nha, bien so
  const ma = maTin(soNhaGiau(n)), loai = laThue(n) ? 'thue' : '', dt = so(n.dien_tich_m2);
  if (!ma) return null;
  const ds = (await layCan()).filter(c => c.matin === ma && /chothue/.test(c.loai) === !!loai && Math.abs(so(c.dt) - dt) < 3);
  return ds.length === 1 ? ds[0] : null;
}
async function soanTin(n, viecHinh) {
  const [tieuDe, ...than] = chuCopy(n).split('\n'), thue = laThue(n), gia = thue ? so(n.gia_thue) * 1e6 : so(n.gia_ty) * 1e9;
  const c = await canCongKhai(n).catch(() => null), anh = []; let goc = false;
  const ten = (n.phuong || '').split(',')[0].trim(), cs = await layCan(), tc = NH.tinhTrang(n.mo_ta), th = c && (await layTT())[c.k];
  const tin = {ma: n.ma_can, thue, tieuDe, moTa: than.join('\n').trim(), gia: gia > 0 ? Math.round(gia) : '', dt: so(n.dien_tich_m2) || '', tang: so(n.so_tang) || '', pn: so(n.so_phong_ngu) || '', wc: so(n.so_wc) || '',
    phuong: ten && (/^(?:phường|xã)/i.test(ten) ? ten : (/^\d+$/.test(ten) ? 'Phường ' : 'Phường ') + ten), quan: quanCan(n, cs), duong: tenDuong(n), tt: tc || th || 'tot', ttVi: tc ? 'theo mô tả' : th ? 'theo hình' : 'chưa xem được hình, tạm chọn Tốt', hem: /mặt tiền/i.test(n.vi_tri || n.chu_tin || '') ? 'mattien' : '', sohong: /sổ/i.test(n.phap_ly || n.mo_ta || ''), logoc: /l[ôo] góc/i.test(n.mo_ta || ''), link: c ? `${WEB}${c.loai}/${c.quan}/${c.slug}/` : ''};
  const ds = c?.h?.length ? c.h.map(h => () => fetch(`${WEB}${c.loai}/${c.quan}/${c.slug}/hinh/${h.f}`).then(r => { if (!r.ok) throw 0; return r.blob(); }).then(thanh64)) : (goc = true, (n.anh || []).filter(a => a.loai === 'nha').slice(0, 10).map(a => () => taiAnh(a.id)));
  for (let i = 0; i < ds.length; i++) { viecHinh(`Đang lấy hình ${i + 1}/${ds.length}`); try { anh.push(await ds[i]()); } catch (e) {} }
  return {tin: {...tin, hinhGoc: goc && anh.length > 0, thieuHinh: ds.length - anh.length}, anh};
}
function khung(n) {
  const k = el('section', null, 'thbh'), h = el('h2', 'Đăng tin'), o = el('div', null, 'thbhnut'), tt = el('p', 'Facebook Marketplace: nhà bán được tự điền và tự đăng luôn. Các nơi khác tiện ích điền sẵn, bạn tự bấm Đăng hoặc Gửi.');
  k.append(h, o, tt);
  NOI.forEach(([ma, ten]) => { const b = nutBam(ten, async () => {
    const nut = [...o.children]; nut.forEach(x => x.disabled = true);
    try { const g = await soanTin(n, t => tt.textContent = t); gui('dang', {noi: ma, ...g}); tt.textContent = `Đang mở ${ten}` + (g.anh.length ? `, kèm ${g.anh.length} hình.` : '. Căn này chưa có hình.') + (g.tin.hinhGoc ? ' Hình gốc chưa xóa số nhà, biển số: xem kỹ trước khi đăng.' : ''); }
    catch (e) { tt.textContent = 'Chưa soạn được tin: ' + e.message; }
    nut.forEach(x => x.disabled = false);
  }); o.append(b); });
  return k;
}
const kieu = document.createElement('style');
kieu.textContent = '.thbh{margin:16px 0}.thbh p{margin:8px 0 0;font-size:14px;color:#5a5f78}.thbhnut{display:flex;flex-wrap:wrap;gap:8px}.thbhnut button{min-height:44px;padding:8px 14px;border:1px solid #c9cede;border-radius:10px;background:#fff;color:#14183a;font:inherit;font-weight:600;cursor:pointer}.thbhnut button:hover{border-color:#14183a}.thbhnut button:disabled{opacity:.5;cursor:default}';
document.head.append(kieu);
const the = document.getElementById('the');
const gan = () => { try { if (the.hidden || !T.dangChon || the.querySelector('.thbh') || daBan(T.dangChon)) return; const mt = the.querySelector('.mota'); if (mt) mt.after(khung(T.dangChon)); } catch (e) {} };
new MutationObserver(gan).observe(the, {childList: true, attributes: true, attributeFilter: ['hidden']}); gan();
// ---- Nguon hang luu tu Cho Tot, Batdongsan ----
const chuGon = t => thuong(t).replace(/[^a-z0-9]+/g, ' ').trim();
function giongCan(t) { // can co the trung: cung loai tin, dien tich lech <= 5%, va cung ten duong hoac gia lech <= 7% trong cung phuong
  const noiDc = chuGon(t.dia_chi + ' ' + t.tieu_de), dt = so(t.dt), gia = so(t.gia);
  return T.nha.filter(n => {
    if (laThue(n) !== !!t.thue || !(Math.abs(so(n.dien_tich_m2) - dt) <= dt * .05 + .5)) return false;
    const duong = chuGon(String(n.dia_chi || '').split(',')[0].replace(/^[\dA-Za-z]*\d[\w/.-]*\s*/, '').replace(/(?:\s+\d+(?:[.,/]\d+)?)+.*$/, '')), g = so(laThue(n) ? n.gia_thue : n.gia_ty), ph = chuGon(String(n.phuong || '').split(',')[0]);
    return duong.length > 3 && (' ' + noiDc + ' ').includes(' ' + duong + ' ') || gia > 0 && Math.abs(g - gia) <= gia * .07 && ph && new RegExp(`(?:^| )(?:phuong|p|xa) ?${ph}(?: |$)`).test(noiDc);
  }).slice(0, 5);
}
function nhanNguon(t) {
  const giong = giongCan(t); moPhieu(true);
  const dan = document.getElementById('dan'); if (dan.value.trim() && !confirm('Form nhập đang có nội dung. Thay bằng tin vừa lưu?')) return true;
  dan.value = [t.tieu_de, t.mo_ta].filter(Boolean).join('\n'); dan.oninput();
  const dat = (o, v) => { if (v !== '' && v != null && O[o]) { O[o].value = v; O[o].dispatchEvent(new Event('input', {bubbles: true})); } };
  if (O.loai_tin) { O.loai_tin.value = t.thue ? 'Cho thuê' : 'Bán'; O.loai_tin.dispatchEvent(new Event('change', {bubbles: true})); }
  if (!O.dia_chi.value.trim()) dat('dia_chi', t.dia_chi); dat(t.thue ? 'gia_thue' : 'gia_ty', t.gia); dat('dien_tich_m2', t.dt);
  if (t.sdt) { dat(t.moi_gioi ? 'sdt_dau_chu' : 'sdt_chu_nha', t.sdt); dat(t.moi_gioi ? 'ten_dau_chu' : 'ten_chu_nha', t.ten); }
  if (O.mo_ta && t.link && !O.mo_ta.value.includes(t.link)) dat('mo_ta', (O.mo_ta.value.trim() + '\nNguồn: ' + t.link).trim());
  const b = el('div', null, 'thbhtrung'); document.querySelector('.thbhtrung')?.remove(); b.setAttribute('role', 'status');
  b.style.cssText = 'grid-column:1/-1;width:auto;flex:none;margin:0 0 14px;padding:12px 14px;border-radius:10px;background:#fff6e0;color:#4a3500;font-size:15px';
  b.append(giong.length ? 'Có thể trùng căn đã có: ' + giong.map(n => `${String(n.dia_chi).split(',')[0]} (${giaChu(n)})`).join('; ') + '. Kiểm tra trước khi lưu.' : 'Không thấy căn nào trùng. Tin này chưa xác minh: bổ sung số nhà, tọa độ và hỏi lại chủ trước khi lưu.');
  dan.closest('label').before(b); return true;
}
addEventListener('message', e => {
  if (e.source !== window || e.data?.thbh !== 'xuong') return; const {viec, dl} = e.data;
  if (viec === 'loi') return noi(dl, 9000);
  if (viec === 'nguon') { let lan = 0; const thu = () => { // doi nguoi dung vao ma, trang tai xong du lieu
    try { if (T.nha.length) { if (nhanNguon(dl)) gui('daNhan'); return; } } catch (x) { return noi('Chưa đưa được tin vào form: ' + x.message, 9000); }
    if (++lan < 600) setTimeout(thu, 500); }; thu(); }
});
gui('sanSang');
})();
