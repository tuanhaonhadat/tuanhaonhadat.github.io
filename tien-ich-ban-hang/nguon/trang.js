// Chay chung moi truong voi trang ban do (/agent, /admin): them nut vao the nha, nhan tin nguon ve form nhap.
// Dung lai ham co san cua trang: chuCopy, taiAnh, maTin, soNhaGiau, moPhieu, tuCho... Trang doi ten ham thi chi nut lien quan bao loi.
(() => {
if (document.documentElement.dataset.thbh) return; document.documentElement.dataset.thbh = '1';
const T = window.THBH; if (!T) return; // trang cu con trong bo nho: tai lai la co
const {bao, chuCopy, maTin, soNhaGiau, laThue, so, thuong, taiAnh, el, nutBam, moPhieu, quanTin, daBan, giaChu, O} = T;
const gui = (viec, dl) => postMessage({thbh: 'len', viec, dl}, location.origin);
const noi = (t, l) => { try { bao(t, l); } catch (e) { alert(t); } };
const NOI = [['fb', 'Facebook Marketplace'], ['nhom', 'Nhóm Facebook'], ['ig', 'Instagram'], ['threads', 'Threads'], ['chotot', 'Chợ Tốt / Nhà Tốt'], ['guland', 'Guland'], ['moso', 'Moso'], ['alonhadat', 'Alonhadat'], ['bds', 'Batdongsan'], ['zalo', 'Gửi khách qua Zalo']];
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
const so1 = v => { const m = String(v ?? '').replace(',', '.').match(/\d+(?:\.\d+)?/); return m ? +m[0] : ''; };
async function soanChu(n) { // phan chu cua tin va duong dan hinh cong khai (da xoa so nha)
  const [tieuDe, ...than] = chuCopy(n).split('\n'), thue = laThue(n), gia = thue ? so(n.gia_thue) * 1e6 : so(n.gia_ty) * 1e9;
  const c = await canCongKhai(n).catch(() => null);
  const ten = (n.phuong || '').split(',')[0].trim(), cs = await layCan(), tc = NH.tinhTrang(n.mo_ta), th = c && (await layTT())[c.k];
  const tin = {ma: n.ma_can, thue, tieuDe, moTa: than.join('\n').trim(), gia: gia > 0 ? Math.round(gia) : '', dt: so(n.dien_tich_m2) || '', tang: so(n.so_tang) || '', pn: so(n.so_phong_ngu) || '', wc: so(n.so_wc) || '',
    phuong: ten && (/^(?:phường|xã)/i.test(ten) ? ten : (/^\d+$/.test(ten) ? 'Phường ' : 'Phường ') + ten), quan: quanCan(n, cs), duong: tenDuong(n), tt: tc || th || 'tot', ttVi: tc ? 'theo mô tả' : th ? 'theo hình' : 'chưa xem được hình, tạm chọn Tốt', hem: /mặt tiền/i.test(n.vi_tri || n.chu_tin || '') ? 'mattien' : '', sohong: /sổ/i.test(n.phap_ly || n.mo_ta || ''), logoc: /l[ôo] góc/i.test(n.mo_ta || ''), link: c ? `${WEB}${c.loai}/${c.quan}/${c.slug}/` : '',
    xe: c?.xe || '', ngang: so1(n.ngang), dai: so1(n.dai), namXay: (k => k > 0 && k < 60 ? k : '')(new Date().getFullYear() - +((String(n.mo_ta || '').match(/xây (?:dựng )?(?:từ )?(?:năm )?((?:19|20)\d\d)/i) || [])[1] || 0))};
  return {c, tin, hinh: (c?.h || []).map(h => `${WEB}${c.loai}/${c.quan}/${c.slug}/hinh/${h.f}`)};
}
// Guland, Moso, Cho Tot bat ghi ten duong: lay tu dia chi, khong kem so nha. So nha khong dua ra khoi trang ban do.
const duongThat = n => String(n.dia_chi || '').split(',')[0].replace(/^(?:số\s*)?(?:[\dA-Za-z]*\d[\w/.-]*)(?:\s*-\s*\d[\w/.-]*)?\s+/i, '').replace(/^(?:hẻm|ngõ)\s+[\d/]+\s+/i, '').trim();
function giuKin(n, tin, noi) { const t = {...tin}; if (/^(guland|moso|chotot)$/.test(noi) && !t.duong) { const d = duongThat(n); if (d && !/^kế |^gần |\d+m/i.test(d)) t.duong = d; }
  if (noi === 'threads') { const d = t.duong || duongThat(n).replace(/\s*[(].*$/, ''); t.chuDe = the0.cdThreads === 'khong' ? '' : (the0.cdThreads === 'duong' && d && !/\d+m|^kế |^gần |^đường (?:số )?\d/i.test(d) ? d : t.quan) || ''; } return t; }
async function soanTin(n, viecHinh, noi) {
  const {c, tin: tin0, hinh} = await soanChu(n), anh = [], tin = giuKin(n, tin0, noi); let goc = false;
  const ds = hinh.length ? hinh.map(u => () => fetch(u).then(r => { if (!r.ok) throw 0; return r.blob(); }).then(thanh64)) : (goc = true, (n.anh || []).filter(a => a.loai === 'nha').slice(0, 10).map(a => () => taiAnh(a.id)));
  for (let i = 0; i < ds.length; i++) { viecHinh(`Đang lấy hình ${i + 1}/${ds.length}`); try { anh.push(await ds[i]()); } catch (e) {} }
  return {tin: {...tin, hinhGoc: goc && anh.length > 0, thieuHinh: ds.length - anh.length}, anh};
}
// Nguoi duoc gan the: mot o cho nhom Facebook, mot o cho Instagram va Threads. Luu trong tien ich, moi o cung loai tren trang doi theo nhau
const the0 = {theNguoi: '', theIG: '', cdThreads: 'quan'}, THE = {theNguoi: ['Gắn thẻ trên nhóm Facebook', 'Tên trên Facebook'], theIG: ['Gắn thẻ trên Instagram, Threads', 'Tên người dùng']};
const oThe = k => { const l = el('label', THE[k][0]), i = el('input'); i.type = 'text'; i.placeholder = THE[k][1]; i.value = the0[k]; i.dataset.the = k; i.autocomplete = 'off'; i.setAttribute('autocapitalize', 'off'); let h; i.oninput = () => { the0[k] = i.value; veThe(i); clearTimeout(h); h = setTimeout(() => gui('the', {k, v: i.value}), 300); }; i.onchange = () => gui('the', {k, v: i.value}); l.append(i); return l; };
const oCd = () => { const l = el('label', 'Cộng đồng, chủ đề trên Threads'), s = el('select'); [['quan', 'Theo quận'], ['duong', 'Theo tên đường'], ['khong', 'Không gắn']].forEach(([v, t]) => { const x = el('option', t); x.value = v; s.append(x); }); s.value = the0.cdThreads; s.dataset.the = 'cdThreads'; s.onchange = () => { the0.cdThreads = s.value; veThe(s); gui('the', {k: 'cdThreads', v: s.value}); }; l.append(s); return l; };
const veThe = tru => document.querySelectorAll('[data-the]').forEach(i => { if (i !== tru && i !== document.activeElement) i.value = the0[i.dataset.the]; });
function khung(n) {
  const k = el('section', null, 'thbh'), h = el('h2', 'Đăng tin'), o = el('div', null, 'thbhnut'), tt = el('p', 'Bấm là tiện ích tự điền và tự đăng. Riêng Moso bạn tick cam kết (trừ MP), Alonhadat bạn gõ mã xác nhận, Batdongsan bạn tự trả phí, Zalo bạn tự bấm Gửi.');
  const gt = el('div', null, 'thbhgio thbhthe'); gt.append(oThe('theNguoi'), oThe('theIG'), oCd()); k.append(h, gt, el('p', 'Để trống nếu không gắn thẻ ai. Không tìm thấy người đó thì bài vẫn đăng, chỉ thiếu thẻ.'), o, tt); gui('hoiDang');
  NOI.forEach(([ma, ten]) => { const b = nutBam(ten, async () => {
    const nut = [...o.children]; nut.forEach(x => x.disabled = true);
    try { const g = await soanTin(n, t => tt.textContent = t, ma); gui('dang', {noi: ma, ai: await window.THLK?.khoa() || '', ...g}); tt.textContent = `Đang mở ${ten}` + (g.anh.length ? `, kèm ${g.anh.length} hình.` : '. Căn này chưa có hình.') + (g.tin.hinhGoc ? ' Hình gốc chưa xóa số nhà, biển số: xem kỹ trước khi đăng.' : ''); }
    catch (e) { tt.textContent = 'Chưa soạn được tin: ' + e.message; }
    nut.forEach(x => x.disabled = false);
  }); o.append(b); });
  k.append(khungNhieu(n)); return k;
}
// ---- Dang nhieu can Hot tuong tu, lap lai nhieu lan, nghi ngau nhien a den b giay ----
let daDang = {}, xongHang = null;
async function canTuongTu(n) { // can Hot co hinh cong khai, cung ban hoac cung thue; cung quan va gia gan thi len truoc
  const cs = await layCan(), ty = x => so(laThue(x) ? x.gia_thue : x.gia_ty), q0 = quanCan(n, cs), g0 = ty(n), r = [];
  for (const x of T.nha) { if (daBan(x) || laThue(x) !== laThue(n)) continue; let c = null; try { c = await canCongKhai(x); } catch (e) {} if (!c?.h?.length || x !== n && !(c.hot > 0)) continue; r.push({n: x, c, quan: c.tenquan, lech: g0 > 0 && ty(x) > 0 ? Math.abs(Math.log(ty(x) / g0)) : 9}); }
  return r.sort((a, b) => (b.n === n) - (a.n === n) || (b.quan === q0) - (a.quan === q0) || a.lech - b.lech);
}
function khungNhieu(n) {
  const d = el('details', null, 'thbhn'); d.append(el('summary', 'Đăng nhiều căn Hot tương tự')); let ds = null, bo = new Set();
  const o = (chu, e) => { const l = el('label', chu); l.append(e); return l; }, nhap = (type, v, min, max) => { const i = el('input'); i.type = type; i.value = v; if (min != null) { i.min = min; i.max = max; } return i; };
  const noiO = el('select'); NOI.filter(([m]) => m !== 'zalo').forEach(([m, t]) => { const x = el('option', t); x.value = m; noiO.append(x); });
  const soO = nhap('number', 3, 1, 10), lap = nhap('number', 0, 0, 30), tu = nhap('number', 180, 5, 7200), den = nhap('number', 360, 5, 7200), l = el('div', null, 'thbhds'), g = el('p'), tt = el('p'), gio = el('div', null, 'thbhgio'); tt.setAttribute('role', 'status');
  gio.append(o('Nghỉ giữa hai bài, từ (giây)', tu), o('Đến (giây)', den)); gui('hoiDang'); const h = el('div', null, 'thbhgio'); h.append(o('Đăng ở', noiO), o('Số căn mỗi lần', soO), o('Lặp lại thêm mấy lần', lap)); const gt = el('div', null, 'thbhgio thbhthe'), gF = oThe('theNguoi'), gI = oThe('theIG'), gC = oCd(), gL = el('div', null, 'thbhgio'), oGio = []; gt.append(gF, gI, gC); d.append(h, gL, gt, gio, l, g);
  const tayTay = () => /^(bds|alonhadat|moso)$/.test(noiO.value), soCan = () => Math.min(10, Math.max(1, Math.round(+soO.value) || 1)), soLap = () => tayTay() ? 0 : Math.min(30, Math.max(0, Math.round(+lap.value) || 0));
  // Gio bat dau cua tung lan lap. Lan sau luon sau lan truoc, nen gio nho hon thi tinh sang ngay hom sau
  const hai = x => String(x).padStart(2, '0'), soGio = () => { const k = soLap(); while (oGio.length < k) { const c = new Date(Math.ceil((Date.now() + 36e5) / 9e5) * 9e5 + oGio.length * 36e5); let v; do { v = hai(c.getHours()) + ':' + hai(c.getMinutes()); c.setMinutes(c.getMinutes() + 30); } while (oGio.some(y => y.i.value === v)); const i = nhap('time', v), x = o('', i), s = el('small'); x.prepend(`Lần lặp ${oGio.length + 1} bắt đầu lúc`); x.append(s); i.addEventListener('input', () => ve()); i.required = true; oGio.push({x, i, s}); } gL.replaceChildren(...oGio.slice(0, k).map(y => y.x)); gL.hidden = !k; };
  const mocGio = () => { let t = Date.now(); return oGio.slice(0, soLap()).map(({i}) => { const [a, b] = i.value.split(':').map(Number), m = new Date(t); m.setHours(a, b, 0, 0); if (m <= t) m.setDate(m.getDate() + 1); return t = +m; }); };
  const loiGio = () => { const r = oGio.slice(0, soLap()), k = r.findIndex(y => !y.i.value); if (k >= 0) return `Chưa ghi giờ bắt đầu của lần lặp ${k + 1}.`; for (let a = 1; a < r.length; a++) { const b = r.findIndex(y => y.i.value === r[a].i.value); if (b < a) return `Lần lặp ${a + 1} đang trùng giờ với lần ${b + 1}. Mỗi lần cần một giờ khác nhau.`; } return ''; };
  const ngayGio = t => { const k = Math.round((new Date(t).setHours(0, 0, 0, 0) - new Date().setHours(0, 0, 0, 0)) / 864e5); return k ? k === 1 ? 'ngày mai' : 'ngày ' + new Date(t).toLocaleDateString('vi-VN', {day: '2-digit', month: '2-digit'}) : 'hôm nay'; };
  const conLai = () => ds.filter(x => !bo.has(x.n) && !(noiO.value !== 'nhom' && Date.now() - (daDang[noiO.value]?.[x.n.ma_can] || 0) < 7 * 864e5));
  const lich = () => { // can cho tung lan; nhom Facebook het can thi quay vong vi moi lan vao nhom khac
    const c = conLai(), can = soCan() * (soLap() + 1); if (noiO.value !== 'nhom' || !c.length || c.length < soCan()) return c.slice(0, can); return Array.from({length: can}, (_, i) => c[i % c.length]); };
  const ve = () => {
    if (oGio.filter(y => y.x.isConnected).length !== soLap()) soGio(); gL.hidden = !soLap(); const lg = loiGio(), mg = lg ? [] : mocGio(); oGio.forEach((y, i) => y.s.textContent = mg[i] ? ngayGio(mg[i]) : '');
    if (!ds) return; const v = lich(), dau = v.slice(0, soCan()), sau = v.slice(soCan()), lan = Math.ceil(sau.length / soCan()); l.replaceChildren(); lap.disabled = tayTay(); gio.hidden = tayTay(); gF.hidden = noiO.value !== 'nhom'; gI.hidden = !/^(ig|threads)$/.test(noiO.value); gC.hidden = noiO.value !== 'threads'; gt.hidden = gF.hidden && gI.hidden;
    dau.forEach(x => { const r = el('div', null, 'thbhc'), c = el('span', `${String(x.n.dia_chi).split(',')[0]}, ${x.quan}, ${giaChu(x.n)}`), b = el('button', 'Đổi căn khác'); b.type = 'button'; b.onclick = () => { bo.add(x.n); ve(); }; r.append(c, b); l.append(r); });
    const ten = [...noiO.options].find(x => x.value === noiO.value).text; nut.disabled = !dau.length || !!lg; nut.textContent = `Đăng ${v.length} căn lên ${ten}`;
    g.textContent = lg || (!dau.length ? 'Không còn căn Hot nào để đăng ở đây. Mỗi căn chỉ đăng lại sau 7 ngày.' : (dau.length < soCan() ? `Chỉ còn ${dau.length} căn phù hợp. ` : '') + (tayTay() ? 'Trang này bạn tự làm bước cuối của từng căn.' : `Mỗi bài cách nhau ngẫu nhiên ${tu.value} đến ${den.value} giây${noiO.value === 'nhom' ? ', tính cả khi chuyển nhóm' : ''}. ` + (soLap() ? (lan ? `Lặp thêm ${lan} lần, mỗi lần lấy ${soCan()} căn Hot kế tiếp${noiO.value === 'nhom' ? ' và các nhóm chưa đăng' : ''}.` + (lan < soLap() ? ` Chỉ đủ căn cho ${lan} lần.` : '') : 'Không đủ căn để lặp lại.') : '') + (+tu.value < 30 ? ' Nghỉ dưới 30 giây dễ bị trang hạn chế tài khoản.' : '') + (soLap() && lan ? ' Lượt đầu đăng ngay khi bấm. Đến giờ mà lượt trước chưa xong thì chờ xong mới đăng tiếp. Máy và Chrome cần đang mở vào các giờ này.' : '')));
  };
  const nut = nutBam('Đăng', async () => {
    if (!tayTay() && !(+tu.value >= 5 && +den.value >= +tu.value)) { tt.textContent = 'Số giây đầu phải từ 5 trở lên và không lớn hơn số giây sau.'; return; }
    nut.disabled = true; tt.textContent = 'Đang soạn tin…'; try { const v = lich(), moc = mocGio(), kq = new Map(), sc = soCan(); for (const x of v) if (!kq.has(x.n)) { const {c, tin: t0, hinh} = await soanChu(x.n), tin = giuKin(x.n, t0, noiO.value); kq.set(x.n, {k: c.k, ten: `${String(x.n.dia_chi).split(',')[0]}`, tin, hinh}); }
      xongHang = r => { tt.textContent = r || 'Đã bắt đầu. Xem tiến độ hoặc dừng ở biểu tượng tiện ích trên thanh Chrome.'; }; gui('hang', {ai: await window.THLK?.khoa() || '', noi: noiO.value, a: +tu.value, b: +den.value, ds: v.map((x, i) => i && i % sc === 0 && moc[i / sc - 1] ? {...kq.get(x.n), tu: moc[i / sc - 1]} : kq.get(x.n))}); } catch (e) { tt.textContent = 'Chưa soạn được: ' + e.message; nut.disabled = false; }
  }); nut.classList.add('thbhc1'); d.append(nut, tt); [noiO, soO, lap, tu, den].forEach(x => x.addEventListener('input', ve));
  d.addEventListener('toggle', async () => { if (!d.open) return; gui('hoiDang'); if (ds) return ve(); l.textContent = 'Đang tìm căn tương tự…'; ds = await canTuongTu(n); if (!ds.some(x => x.n === n)) tt.textContent = 'Căn đang mở chưa có hình đã xóa số nhà nên không nằm trong danh sách.'; ve(); }); veNhieu = ve; datNghi = ([a, b]) => { if (!d.contains(document.activeElement) || document.activeElement.type !== 'number') { tu.value = a; den.value = b; } };
  return d;
}
let veNhieu = null, datNghi = null;
const kieu = document.createElement('style');
kieu.textContent = '.thbhn{margin-top:12px;border-top:1px solid #c9cede}.thbhn summary{cursor:pointer;font-weight:600;padding:12px 0;min-height:44px;box-sizing:border-box}.thbhn label,.thbhthe label{display:block;font-size:14px;color:#5a5f78;flex:1 1 130px;min-width:0}.thbhn input,.thbhn select,.thbhthe input,.thbhthe select{display:block;width:100%;box-sizing:border-box;min-height:44px;margin-top:4px;padding:8px 10px;border:1px solid #c9cede;border-radius:10px;background:#fff;color:#14183a;font:inherit}.thbhgio{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:10px;align-items:flex-end}.thbhgio[hidden],.thbhthe label[hidden]{display:none}.thbhn small{display:block;min-height:18px;font-size:13px;color:#5a5f78}.thbhc{display:flex;align-items:center;gap:8px;border-top:1px solid #eef0f5;padding:4px 0;font-size:15px}.thbhc span{flex:1;min-width:0;overflow-wrap:anywhere}.thbhc button{min-height:44px;border:0;background:none;color:#cc1f2f;font:inherit;font-weight:600;cursor:pointer}.thbhn .thbhc1{width:100%;min-height:48px;margin-top:10px;border:0;border-radius:10px;background:#cc1f2f;color:#fff;font:inherit;font-weight:600;cursor:pointer}.thbhn .thbhc1:disabled{opacity:.5}.thbh p{font-size:14px}.thbh{margin:16px 0}.thbh p{margin:8px 0 0;font-size:14px;color:#5a5f78}.thbhnut{margin-top:12px;display:flex;flex-wrap:wrap;gap:8px}.thbhnut button{min-height:44px;padding:8px 14px;border:1px solid #c9cede;border-radius:10px;background:#fff;color:#14183a;font:inherit;font-weight:600;cursor:pointer}.thbhnut button:hover{border-color:#14183a}.thbhnut button:disabled{opacity:.5;cursor:default}';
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
  if (viec === 'loi') { if (xongHang) { xongHang(dl); xongHang = null; veNhieu?.(); } return noi(dl, 9000); }
  if (viec === 'hangOk') { xongHang?.(''); xongHang = null; return; }
  if (viec === 'the') { Object.assign(the0, dl); veThe(); return; }
  if (viec === 'daDang') { daDang = dl.daDang || {}; if (dl.nghi) datNghi?.(dl.nghi); if (dl.the) { Object.assign(the0, dl.the); veThe(); } veNhieu?.(); return; }
  if (viec === 'nguon') { let lan = 0; const thu = () => { // doi nguoi dung vao ma, trang tai xong du lieu
    try { if (T.nha.length) { if (nhanNguon(dl)) gui('daNhan'); return; } } catch (x) { return noi('Chưa đưa được tin vào form: ' + x.message, 9000); }
    if (++lan < 600) setTimeout(thu, 500); }; thu(); }
});
gui('sanSang');
})();
