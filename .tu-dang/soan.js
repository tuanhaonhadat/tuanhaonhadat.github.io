// Doi du lieu nha (doc tu may chu, chi nam trong bo nho may chay) thanh ban dang cong khai: bo dia chi, gia le, kich thuoc, chu nha.
// Dung lai dung cac ham soan mo ta cua trang ban do (index.html) nen sua o do thi trang tin tu theo.
// Chay: node soan.js <nha.json> <ra.json> <thu muc kho>
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const [vao, ra, kho] = process.argv.slice(2);
const js = [...fs.readFileSync(path.join(kho, 'index.html'), 'utf8').matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]).join('\n');
const L = js.split(/\r?\n/), tim = re => { const i = L.findIndex(x => re.test(x)); if (i < 0) throw new Error('Khong thay ' + re); return i; };
const lay = re => { const i = tim(re); if (!/^(async )?function/.test(L[i]) || /}\s*(\/\/.*)?$/.test(L[i]) && !/{\s*(\/\/.*)?$/.test(L[i])) return L[i]; let j = i; while (L[++j] !== '}'); return L.slice(i, j + 1).join('\n'); };
const phuong = JSON.parse(fs.readFileSync(path.join(kho, 'phuong.json'), 'utf8'));
const src = [lay(/^const so = /), lay(/^const thuong = /), lay(/^const laThue/), lay(/^const QUAN/), lay(/^function quanTin/), 'const phuongTai=()=>null;', lay(/^function xeThong/), ...L.slice(tim(/^const PHUONG_CU/), tim(/^const net = t/)), ...L.slice(tim(/^\/\/ ---- Soan mo ta/), tim(/^function khungMoTa/)), 'return {so,thuong,laThue,quanTin,xeThong,tachPhuong,phuongNay,chuCopy,soNhaGiau,dtDep,maTin,DS_CU}'].join('\n');
const M = new Function(src)(), {so, thuong, laThue} = M;
const bam = (s, n) => crypto.createHash('sha256').update('can:' + s).digest('hex').slice(0, n);
const khong = t => thuong(t).replace(/m²/g, 'm2').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const hoa = t => t && t[0].toUpperCase() + t.slice(1);
const NOI = {tanbinh:'Tân Bình', tanphu:'Tân Phú', binhtan:'Bình Tân', binhthanh:'Bình Thạnh', phunhuan:'Phú Nhuận', govap:'Gò Vấp', thuduc:'Thủ Đức', binhchanh:'Bình Chánh', hocmon:'Hóc Môn', nhabe:'Nhà Bè', cuchi:'Củ Chi', cangio:'Cần Giờ'};
const xa = (a, b) => { const r = Math.PI / 180, x = Math.sin((b.la - a.la) * r / 2) ** 2 + Math.cos(a.la * r) * Math.cos(b.la * r) * Math.sin((b.ln - a.ln) * r / 2) ** 2; return 12742000 * Math.asin(Math.sqrt(x)); };
const ds = JSON.parse(fs.readFileSync(vao, 'utf8')).map(n => ({...n, ma_can: n.ma_can || n.k, la: so(n.lat), ln: so(n.lng)}));
const daXong = n => /^da (?:ban|cho thue)$/.test(thuong(n.trang_thai).trim()), dg = n => so(n.gia_ty) * 1000 / so(n.dien_tich_m2), coGia = n => dg(n) > 0 && dg(n) < Infinity;
// Hot: don gia thap hon trung binh cac can dang ban trong 1,7 km, giong cach tinh tren ban do
const ban = ds.filter(n => !laThue(n) && !daXong(n) && coGia(n));
const hot = n => { if (!ban.includes(n)) return 0; const g = ban.filter(x => x !== n && xa(n, x) < 1700); if (!g.length) return 0; const tb = g.reduce((t, x) => t + dg(x), 0) / g.length; return dg(n) < tb ? 1 - dg(n) / tb : 0; };
const CAM = /đầu chủ|chủ nhà|hoa hồng|hợp đồng|môi giới|giữ (?:chìa )?khóa|mật khẩu|\bpass\b|vay ngân hàng|đang vay|số nhà|giảm|lộ giới|quy hoạch|\d+\s*(?:\/|\.)\s*\d+\s*(?!m|%|tầng)\p{Lu}|(?:hẻm|ngõ|hxh|đường số)\s*\d+(?!\s*(?:[.,]\d+\s*)?m)|sổ (?:ghi|cũ|cấp|công nhận)|công nhận|trên sổ|bản vẽ|\btờ\b|\bthửa\b|tọa độ|chốt|cọc|thương lượng|giá|hình|xem nhà|\d{9}|theo tin|seri|còn bớt|bớt lộc|cập nhật|tin ngày|ngày nữa|bán kín|tế nhị|hẹn trước|để hẹn|gọi trước|bán gấp|gấp bán|xem thực tế|làm sổ mới|\d\s*m\s*\d|nghìn một ký|khóa số|lớn tuổi/iu;
const VUN = /^(?:để kinh doanh|(?:nhà )?đang cho|hông|riêng|tính cả sân|sổ vẽ|mặt trước thực tế|mặt hẻm còn lại|một cạnh.*|thực tế sử dụng|số phòng và wc|bên thuê chịu|cho thuê|1 mặt tiền|mặt tiền|quận \d+|còn|lửng|đường 2 chiều|quay đầu được)$/iu;
const gop = a => a.reduce((o, t) => { const c = o[o.length - 1]; if (c && /hợp |:|gần |sẵn|kinh doanh|làm |mở |phòng khách|cải tạo|mặt bằng|xe ba gác/i.test(c) && t.split(' ').length <= 5 && !/^(?:có|nhà|sổ|trong|thuê|đất|diện|tổng|sân thượng|nở|lô|mới|trống|nguyên|ưu tiên|tối thiểu|hợp|xe hơi|sát|sáng|xây|trước|kết cấu|dễ|đang|hẻm|vài|ban công|phía|1 phòng|\d)(?!\p{L})/iu.test(t)) o[o.length - 1] = c + ', ' + t[0].toLowerCase() + t.slice(1); else o.push(t); return o; }, []);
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
    slug: khong(`${thue ? 'cho thuê' : 'bán'} ${loaiNha} ${phg} ${dt ? dt + 'm2' : ''} ${tang ? tang + ' tầng' : ''}`) + '-' + ma.slice(0, 5), gia, ty: ng < 1 ? .5 : ng + .5, dt, tang, pn, wc, nhan, xe: xt.xe, thong: xt.thong, so: so1, uu, loi, matin: dc ? M.maTin(dc) : '', hot: Math.ceil(hot(n) * 100) / 100, ngay: (String(n.ngay_dang || n.cap_nhat).match(/^\d{4}-\d\d-\d\d/) || [String(n.ngay_dang || n.cap_nhat).replace(/^(\d\d?)\/(\d\d?)\/(\d{4}).*/, (_, a, b, c) => `${c}-${b.padStart(2, 0)}-${a.padStart(2, 0)}`)])[0],
    // chi dung trong may chay de do chu trong hinh, dang.py khong ghi ra trang
    _che: [dc, tenDuong, String(n.ma_can).replace(/-[TB]$/, '')].filter(t => t && t.length > 1), _anh: (n.anh || []).filter(a => a.loai === 'nha').map(a => a.id)});
}
fs.writeFileSync(ra, JSON.stringify(kq));
console.log(ds.length + ' can, dang ' + kq.length + ', hot ' + kq.filter(x => x.hot > 0).length);
