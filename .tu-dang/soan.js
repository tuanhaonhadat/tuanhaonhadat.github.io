// Doi du lieu nha (doc tu may chu, chi nam trong bo nho may chay) thanh ban dang cong khai: bo dia chi, gia le, kich thuoc, chu nha.
// Dung lai dung cac ham soan mo ta cua trang ban do (web/ban-do.js) nen sua o do thi trang tin tu theo.
// Chay: node soan.js <nha.json> <ra.json> <thu muc kho>
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const [vao, ra, kho] = process.argv.slice(2);
const js = fs.readFileSync(path.join(kho, 'web/ban-do.js'), 'utf8');
const L = js.split(/\r?\n/), tim = re => { const i = L.findIndex(x => re.test(x)); if (i < 0) throw new Error('Khong thay ' + re); return i; };
const lay = re => { const i = tim(re); if (!/^(async )?function/.test(L[i]) || /}\s*(\/\/.*)?$/.test(L[i]) && !/{\s*(\/\/.*)?$/.test(L[i])) return L[i]; let j = i; while (L[++j] !== '}'); return L.slice(i, j + 1).join('\n'); };
const phuong = JSON.parse(fs.readFileSync(path.join(kho, 'phuong.json'), 'utf8'));
const src = [lay(/^const so = /), lay(/^const thuong = /), lay(/^const laThue/), lay(/^const QUAN/), lay(/^function quanTin/), 'const phuongTai=()=>null;', lay(/^function xeThong/), lay(/^function tieuChiHot/), ...L.slice(tim(/^const PHUONG_CU/), tim(/^const net = t/)), ...L.slice(tim(/^\/\/ ---- Soan mo ta/), tim(/^function khungMoTa/)), 'return {so,thuong,laThue,quanTin,xeThong,tieuChiHot,tachPhuong,phuongNay,chuCopy,soNhaGiau,dtDep,maTin,DS_CU}'].join('\n');
const M = new Function(src)(), {so, thuong, laThue} = M;
const bam = (s, n) => crypto.createHash('sha256').update('can:' + s).digest('hex').slice(0, n);
const khong = t => thuong(t).replace(/m²/g, 'm2').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const hoa = t => t && t[0].toUpperCase() + t.slice(1);
const NOI = {tanbinh:'Tân Bình', tanphu:'Tân Phú', binhtan:'Bình Tân', binhthanh:'Bình Thạnh', phunhuan:'Phú Nhuận', govap:'Gò Vấp', thuduc:'Thủ Đức', binhchanh:'Bình Chánh', hocmon:'Hóc Môn', nhabe:'Nhà Bè', cuchi:'Củ Chi', cangio:'Cần Giờ'};
const xa = (a, b) => { const r = Math.PI / 180, x = Math.sin((b.la - a.la) * r / 2) ** 2 + Math.cos(a.la * r) * Math.cos(b.la * r) * Math.sin((b.ln - a.ln) * r / 2) ** 2; return 12742000 * Math.asin(Math.sqrt(x)); };
const ds = JSON.parse(fs.readFileSync(vao, 'utf8')).map(n => ({...n, ma_can: n.ma_can || n.k, la: so(n.lat), ln: so(n.lng)}));
const daXong = n => /^da (?:ban|cho thue)$/.test(thuong(n.trang_thai).trim()), dg = n => so(n.gia_ty) * 1000 / so(n.dien_tich_m2), coGia = n => dg(n) > 0 && dg(n) < Infinity;
// Hot: giong mucHot tren ban do. Don gia thap hon tu 7% so voi cum giong nhat trong 1,7 km, hoac thap hon mat bang khu khi chua du tieu chi; khong dinh diem loai
const bacSo = (n, x) => { const S = so(n.dien_tich_m2), t = so(n.so_tang), xe = M.xeThong(n).xe; return [[.1, 0, 1], [.2, 1, 1], [.3, 1, 0]].findIndex(([d, k, c]) => Math.abs(so(x.dien_tich_m2) - S) <= S * d + 1e-9 && (!(t > 0) || Math.abs(so(x.so_tang) - t) <= k) && (!c || !xe || M.xeThong(x).xe === xe)); };
const timCum = (n, g) => { const b = g.map(x => [x, bacSo(n, x)]).filter(y => y[1] >= 0); for (const i of [0, 1, 2]) { const c = b.filter(y => y[1] <= i); if (c.length && c.length >= Math.min(3, g.length)) return c.map(y => y[0]); } return []; }; // giong timCum tren ban do, bo bac ca khu
const ban = ds.filter(n => !laThue(n) && !daXong(n) && coGia(n));
const tbDg = a => a.reduce((t, x) => t + dg(x), 0) / a.length, hot = n => { if (!ban.includes(n)) return 0; const g = ban.filter(x => x !== n && xa(n, x) < 1700), c = timCum(n, g), tc = M.tieuChiHot(n), du = tc.every(t => t.kq === 'dat'); if (!g.length || tc.some(t => t.kq === 'loai')) return 0; const re = 1 - dg(n) / tbDg(g), dat = c.length && dg(n) <= tbDg(c) * .93 + 1e-9; return dat ? Math.max(re, 1 - dg(n) / tbDg(c)) : du && c.length ? 0 : Math.max(0, re); }; // giong mucHot
const CAM = /đầu chủ|chủ nhà|hoa hồng|hợp đồng|môi giới|giữ (?:chìa )?khóa|mật khẩu|\bpass\b|vay ngân hàng|đang vay|số nhà|giảm|lộ giới|quy hoạch|\d+\s*(?:\/|\.)\s*\d+\s*(?!m|%|tầng)\p{Lu}|(?:hẻm|ngõ|hxh|đường số)\s*\d+(?!\s*(?:[.,]\d+\s*)?m)|sổ (?:ghi|cũ|cấp|công nhận)|công nhận|trên sổ|bản vẽ|\btờ\b|\bthửa\b|tọa độ|chốt|cọc|thương lượng|giá|hình|xem nhà|\d{9}|theo tin|seri|còn bớt|bớt lộc|cập nhật|tin ngày|ngày nữa|bán kín|tế nhị|hẹn trước|để hẹn|gọi trước|bán gấp|gấp bán|xem thực tế|làm sổ mới|\d\s*m\s*\d|nghìn một ký|khóa số|lớn tuổi/iu;
const VUN = /^(?:để kinh doanh|(?:nhà )?đang cho|hông|riêng|tính cả sân|sổ vẽ|mặt trước thực tế|mặt hẻm còn lại|một cạnh.*|thực tế sử dụng|số phòng và wc|bên thuê chịu|cho thuê|1 mặt tiền|mặt tiền|quận \d+|còn|lửng|đường 2 chiều|quay đầu được)$/iu;
const gop = a => a.reduce((o, t) => { const c = o[o.length - 1]; if (c && /hợp |:|gần |sẵn|kinh doanh|làm |mở |phòng khách|cải tạo|mặt bằng|xe ba gác/i.test(c) && t.split(' ').length <= 5 && !/^(?:có|nhà|sổ|trong|thuê|đất|diện|tổng|sân thượng|nở|lô|mới|trống|nguyên|ưu tiên|tối thiểu|hợp|xe hơi|sát|sáng|xây|trước|kết cấu|dễ|đang|hẻm|vài|ban công|phía|1 phòng|\d)(?!\p{L})/iu.test(t)) o[o.length - 1] = c + ', ' + t[0].toLowerCase() + t.slice(1); else o.push(t); return o; }, []);
// Muc 'Nha co san nhung gi' chi ke noi that, thiet bi: doc trong mo ta (bo cau phu dinh) va noi-that.json (thay trong hinh: 12 ky tu ma tin -> ten mon)
const NT = [['Thang máy', /thang may/], ['Máy lạnh', /may lanh|dieu hoa/], ['Tủ lạnh', /tu lanh/], ['Tủ đông', /tu dong\b/], ['Tivi', /\b(?:ti ?vi|tv)\b/], ['Máy giặt', /may giat/], ['Máy sấy quần áo', /may say/], ['Máy nước nóng năng lượng mặt trời', /nuoc nong (?:bang |dung )?(?:nang luong|nlmt)/], ['Máy nước nóng', /(?:may|binh) (?:tam )?nuoc nong|binh nong lanh/], ['Điện năng lượng mặt trời', /(?:dien|pin|tam) (?:nang luong )?mat troi/],
  ['Bếp từ', /bep (?:dien )?tu\b(?! (?:lam|go|tren|am|ke))/], ['Bếp gas', /bep ga/], ['Máy hút mùi', /hut mui/], ['Lò vi sóng', /lo vi song/], ['Lò nướng', /lo nuong/], ['Máy rửa chén', /may rua (?:chen|bat)/], ['Tủ bếp', /(?:tu|ke) bep|bep (?:va |dai )?(?:du |co san |san )?tu (?:lam|ke)|bep dai du tu|bep .{0,12}(?:lam san|co san tu)/], ['Sofa', /\bsofa|xa long|sa long/], ['Bàn trà', /ban tra\b/], ['Kệ tivi', /ke (?:ti ?vi|tv)/], ['Bàn ăn', /ban an\b/],
  ['Giường', /giuong/], ['Tủ quần áo', /tu (?:quan )?ao|giuong,? tu\b/], ['Bàn trang điểm', /trang diem/], ['Bàn làm việc', /ban lam viec|ban hoc/], ['Kệ sách', /ke sach/], ['Bàn ghế', /ban ghe/], ['Quạt trần', /quat tran/], ['Quạt treo tường', /quat treo/], ['Quạt hơi nước', /quat hoi nuoc/], ['Rèm cửa', /\brem\b/], ['Camera', /\bcamera/]];
const CHUACO = /\b(?:khong|chua|het|mang di|don di|thao|lap duoc|co the|cho lap|cho de|du tru|ong dong|cua hang|tiem)\b/;
const noiThat = (mota, hinh) => {
  const co = new Set(hinh || []), cau = String(mota || '').split(/[.;\n]/);
  for (const c of cau) { let phu = false; for (const v of thuong(c).split(/,/)) { const t = v.trim(); phu = CHUACO.test(t) || phu && !/\bco\b|\btang\b|\bde lai\b/.test(t); if (!phu) for (const [ten, re] of NT) if (re.test(t)) co.add(ten); } }
  if (co.has('Máy nước nóng năng lượng mặt trời') && !/may nuoc nong(?! (?:bang |dung )?(?:nang luong|nlmt))/.test(thuong(mota || ''))) co.delete('Máy nước nóng');
  if ([...co].some(t => /^Bàn ghế ./.test(t))) co.delete('Bàn ghế');
  const tt = NT.map(x => x[0]), vt = t => { const i = tt.indexOf(/^Bàn ghế/.test(t) ? 'Sofa' : t); return i < 0 ? 99 : i; }, kq = [...co].sort((a, b) => vt(a) - vt(b));
  const day = cau.map(c => thuong(c)).some(c => /(?:day du|full|du|tang|de lai|san) (?:toan bo )?noi that|noi that (?:day du|cao cap)/.test(c) && !CHUACO.test(c));
  return kq.length ? kq : day ? ['Đầy đủ nội thất'] : [];
};
// Uu diem con lai: bo chuyen duong vao (da co o muc Duong), cho hep, thop hau, can sua, va noi that (da co o muc tren)
const gonUu = a => a.map(t => t.replace(/^(?:chỗ hẹp(?:[^,;]|,(?=\d))*|xe (?:ba gác|máy|hơi|tải)(?:,? (?:và )?xe (?:ba gác|máy|hơi|tải))*(?: đều)?(?: (?:vào|tới|đến)[^,;]*)?)(?:,\s*|$)/iu, '').replace(/,\s*xe (?:ba gác|máy|hơi|tải)[^;]*$/iu, '')).filter(t => t && !/cho hep|hep nhat|^ba gac|thop|top hau|\bxe (?:ba gac|may|hoi|tai)\b.*(?:vao|toi|den)|^hem |^di ra |^thong ra|cai tao|son lai|sua lai|can sua|^noi that|noi that (?:san|moi)|^co may|^day du|^giuong|^bep va|toi thieu/.test(thuong(t)) ).map(hoa);
// Vi tri cho ban do cua khach: chi giu O 0,0027 do (khoang 300 m) chua can nha roi rai diem trong o theo ma cong khai cho khoi chong nhau.
// Lam tron la mat han phan le nen khong ai tinh nguoc ra vi tri that duoc. KHONG ghi lat, lng that ra day.
const O_VT = .0027, viTri = (n, k) => n.la > 8 && n.la < 24 && n.ln > 102 && n.ln < 110 ? [[n.la, 0], [n.ln, 4]].map(([x, i]) => +((Math.floor(x / O_VT) + .1 + .8 * parseInt(bam('vt:' + k, 8).slice(i, i + 4), 16) / 65536) * O_VT).toFixed(5)) : 0;
let HINH_NT = {}; try { HINH_NT = JSON.parse(fs.readFileSync(path.join(kho, '.tu-dang', 'noi-that.json'), 'utf8')); } catch {}
const kq = [];
for (const n of ds) {
  if (daXong(n) || !(laThue(n) ? so(n.gia_thue) > 0 : so(n.gia_ty) > 0)) continue;
  const thue = laThue(n), copy = M.chuCopy(n).split('\n'), dau = thuong(copy[0]), xt = M.xeThong(n), goc = thuong(n.mo_ta || '');
  const [p0, q0] = String(n.phuong || '').split(/,\s*/), p = (p0 || (String(n.dia_chi).match(/phường\s+([^,]+)/iu) || [])[1] || '').replace(/^(?:phường|xã)\s+/i, '').trim();
  const x = p && M.tachPhuong(p0 ? n.phuong : p, n.dia_chi), moi = x?.cu ? M.phuongNay(x.cu, n.la, n.ln) : [], nay = moi.length === 1 && moi[0] !== p ? moi[0] : '';
  let q = (q0 || M.quanTin(String(n.dia_chi || '')) || x?.cu?.q || '').replace(/^(?:quận|huyện|tp\.?|thành phố)\s+/i, '').trim(); if (!q) { const c = M.DS_CU.find(c => c.moi?.includes(p)); q = c ? String(c.q).replace(/^(?:Quận|Huyện) /, '') : ''; }
  if (/^\d+$/.test(q)) q = String(+q); const maQ = /^\d+$/.test(q) ? 'quan' + q : khong(q).replace(/-/g, '') || 'tphcm', tenQ = /^\d+$/.test(q) ? 'Quận ' + q : NOI[maQ] || q || 'TP.HCM';
  const loaiNha = /can ho|chung cu/.test(dau) ? 'căn hộ' : /mat bang/.test(dau) ? 'mặt bằng' : /phong tro/.test(dau) ? 'phòng trọ' : 'nhà';
  const loai = (loaiNha === 'căn hộ' ? 'canho' : 'nhapho') + (thue ? 'chothue' : '');
  const dt = M.dtDep(n.dien_tich_m2), tang = so(n.so_tang) || 0, pn = so(n.so_phong_ngu) || 0, wc = so(n.so_wc) || 0, gt = thue ? so(n.gia_thue) : so(n.gia_ty), ng = Math.floor(gt + 1e-9), dv = thue ? ' triệu/tháng' : ' tỷ';
  const gia = ng < 1 ? 'Dưới 1' + dv : (gt - ng > .001 ? 'Nhỉnh ' : 'Khoảng ') + ng + dv;
  const dc = M.soNhaGiau(n), hem = dc.includes('/'); // tin hay ghi '1 mat tien' (nha mot mat thoang) cho nha trong hem: chi nha khong co so xuyet moi goi la mat tien
  const mt = !hem && !!dc && /mat tien/.test(dau + goc), noi = mt ? 'mặt tiền' : xt.xe ? (hem ? 'hẻm ' : 'đường ') + xt.xe.toLowerCase() : '', nhan = hoa(noi) || (thue ? 'Còn trống' : 'Đang bán');
  const phg = p ? (/^(?:Vĩnh Lộc|Tân Vĩnh Lộc|Bà Điểm|Đông Thạnh|Bình Lợi|Hóc Môn|Bình Chánh|Bình Hưng|Nhà Bè|Hiệp Phước|Củ Chi)$/.test(p) && /^(?:Bình Chánh|Hóc Môn|Nhà Bè|Củ Chi)$/.test(q) ? 'xã ' : 'phường ') + p : '';
  const ten = `${thue ? 'Cho thuê' : 'Bán'} ${loaiNha}${noi && !(loaiNha === 'mặt bằng' && mt) ? ' ' + noi : ''} ${[phg, tenQ].filter(Boolean).join(', ')}${dt ? `, ${dt}m²` : ''}${tang ? `, ${tang} tầng` : ''}`;
  // y trong mo ta: bo y co ten duong cua chinh can nha, so nha, chuyen noi bo
  const tenDuong = thuong(String(n.dia_chi || '').split(',')[0].replace(/^[A-Za-z]{0,2}[\d][\dA-Za-z./-]*\s*/, '').replace(/(?:\s+\d+(?:[.,/]\d+)?){3,}$/, '').replace(/^(?:đường|hẻm|phố)\s+/i, '')).replace(/\(.*?\)/g, '').replace(/^\d{3,}\s+/, '').trim(), duong2 = thuong(String(n.duong || '').split(',')[0]).trim();
  const lo = t => { const s = thuong(t).replace(new RegExp('phuong ' + thuong(p)), ''); return [tenDuong, duong2].some(d => d.length > 2 && (new RegExp('(^|[^a-z0-9])' + d.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&') + '($|[^a-z0-9])')).test(s)); };
  const y = re => { const d = copy.find(t => re.test(t)); return !d ? [] : d.replace(/^[^:]*:\s*/, '').split(/\.\s+|\.$/).filter(Boolean).map(c => c.split(/,\s+/).filter(t => t && !CAM.test(t) && !VUN.test(t.trim()) && !/:\s*\S{0,5}$/.test(t) && !lo(t)).join(', ').trim()).filter(t => /\p{L}{2}/u.test(t)).map(hoa); };
  const uu0 = y(/^🌟/u).flatMap(c => c.split(/,\s+/)), uu = gop(uu0.filter((t, i) => !(/^sân thượng$/i.test(t) && uu0.some((x, j) => j !== i && /sân thượng/i.test(x))))).map(hoa), loi = y(/^💎 Lợi ích/u);
  const so1 = /so hong|so do|so rieng/.test(thuong(uu.join()) + thuong(n.phap_ly || '')) && !/giay tay|vi bang|so chung|chua (?:co )?so/.test(goc + thuong(n.phap_ly || '')) ? 'Có sổ' : '';
  const ma = n.k || bam(n.ma_can, 16); // k: ma bam co khoa rieng do may chu tinh, khong suy nguoc ra so seri so duoc
  kq.push({k: ma.slice(0, 12), loai, quan: maQ, tenquan: tenQ, ten, phuong: phg, noi: hoa([hoa(phg) + (nay ? ` (nay là phường ${nay})` : ''), /^Quận|TP/.test(tenQ) ? tenQ : (/^(?:Bình Chánh|Hóc Môn|Nhà Bè|Củ Chi|Cần Giờ)$/.test(tenQ) ? 'huyện ' : tenQ === 'Thủ Đức' ? 'TP ' : 'quận ') + tenQ, 'TP.HCM'].filter((t, i, a) => t && a.indexOf(t) === i).join(', ')),
    slug: khong(`${thue ? 'cho thuê' : 'bán'} ${loaiNha} ${phg} ${dt ? dt + 'm2' : ''} ${tang ? tang + ' tầng' : ''}`) + '-' + ma.slice(0, 5), gia, ty: ng < 1 ? .5 : ng + .5, dt, tang, pn, wc, nhan, xe: xt.xe, thong: xt.thong, so: so1, vt: viTri(n, ma.slice(0, 12)), ng: Math.floor(so(n.ngang) + 1e-9) || 0, da: Math.floor(so(n.dai) + 1e-9) || 0, // ngang, dai chi de loc: bo phan le, khong in ra trang nao
     nt: noiThat(n.mo_ta, HINH_NT[ma.slice(0, 12)]), uu: gonUu(uu), loi, matin: dc ? M.maTin(dc) : '', hot: Math.ceil(hot(n) * 100) / 100, ngay: (String(n.ngay_dang || n.cap_nhat).match(/^\d{4}-\d\d-\d\d/) || [String(n.ngay_dang || n.cap_nhat).replace(/^(\d\d?)\/(\d\d?)\/(\d{4}).*/, (_, a, b, c) => `${c}-${b.padStart(2, 0)}-${a.padStart(2, 0)}`)])[0],
    // chi dung trong may chay de do chu trong hinh, dang.py khong ghi ra trang
    _che: [dc, tenDuong, String(n.ma_can).replace(/-[TB]$/, '')].filter(t => t && t.length > 1), _anh: (n.anh || []).filter(a => a.loai === 'nha').map(a => a.id)});
}
fs.writeFileSync(ra, JSON.stringify(kq));
console.log(ds.length + ' can, dang ' + kq.length + ', hot ' + kq.filter(x => x.hot > 0).length);
