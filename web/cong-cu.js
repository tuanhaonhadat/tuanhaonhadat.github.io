(() => {
const $ = s => document.querySelector(s), M = document.querySelector('.may form'); if (!M) return;

const parseSoThapPhan = raw => {
  if (raw === null || raw === undefined) return NaN;
  let s = String(raw).trim().replace(/\s+/g, '');
  if (!s) return NaN;
  const viTriPhay = s.lastIndexOf(','), viTriCham = s.lastIndexOf('.');
  if (viTriPhay !== -1 && viTriCham !== -1) {
    s = viTriPhay > viTriCham ? s.replace(/\./g, '').replace(',', '.') : s.replace(/,/g, '');
  } else if (viTriPhay !== -1) {
    if (s.split(',').length > 2) return NaN;
    s = s.replace(',', '.');
  } else if (viTriCham !== -1) {
    if (s.split('.').length > 2) return NaN;
  }
  // Cho phép trạng thái đang gõ dở như "5." hoặc "5," để kết quả không nháy lỗi
  return /^-?\d+(\.\d*)?$/.test(s) ? Number(s) : NaN;
};

const vnd = n => Math.round(n).toLocaleString('vi-VN') + ' đ';
const p1 = (n, d = 2) => n.toLocaleString('vi-VN', {maximumFractionDigits: d});
const chu = n => n >= 1e9 ? p1(n / 1e9, 3) + ' tỷ' : n >= 1e6 ? p1(n / 1e6, 1) + ' triệu' : n ? vnd(n) : '';
const tien = o => +String(o.value).replace(/\D/g, '') || 0;
const sole = o => { const v = parseSoThapPhan(o.value); return Number.isFinite(v) ? v : 0; };
const ra = (to, ds, ghi) => {
  $('.kq .to').textContent = to;
  $('.kq dl').replaceChildren(...ds.filter(Boolean).map(([a, b]) => {
    const d = document.createElement('div'), t = document.createElement('dt'), v = document.createElement('dd');
    t.textContent = a; v.textContent = b; d.append(t, v); return d;
  }));
  const g = $('.kq .ghi'); g.hidden = !ghi; g.textContent = ghi || '';
};

M.querySelectorAll('[data-tien]').forEach(o => {
  const ve = () => {
    const n = tien(o);
    o.value = n ? n.toLocaleString('vi-VN') : '';
    const s = o.closest('label').querySelector('small[data-chu]');
    if (s) s.textContent = chu(n);
  };
  o.addEventListener('input', ve);
  ve();
});
M.addEventListener('submit', e => e.preventDefault());

const gop = (v, r, n) => r ? v * r / (1 - (1 + r) ** -n) : v / n;

const MAY = {
  vay() {
    const gia = tien(M.gia), vay = Math.min(tien(M.vay), gia || Infinity);
    const n = Math.round(sole(M.nam) * 12), n1 = Math.max(0, Math.min(Math.round(sole(M.uudai)), n));
    const r1 = Math.max(0, sole(M.lai1)) / 1200, r2 = Math.max(0, sole(M.lai2)) / 1200;
    const deu = M.cach.value === 'deu';
    $('#tyle').textContent = gia ? `${chu(vay)}, bằng ${p1(vay / gia * 100, 0)}% giá nhà` : chu(vay);
    if (!vay || n <= 0 || n > 540) { ra('Chưa đủ số', [], 'Nhập số tiền vay và thời hạn từ 1 đến 45 năm.'); $('#lich').replaceChildren(); return; }
    let du = vay, tong = 0, dau = 0, sau = 0, cao = 0, nam = [], g = 0, l = 0, tra = 0;
    for (let i = 0; i < n; i++) {
      const r = i < n1 ? r1 : r2; if (i === 0 || i === n1) tra = gop(du, r, n - i);
      const lai = du * r, goc = i === n - 1 ? du : deu ? tra - lai : vay / n, t = goc + lai;
      du -= goc; tong += lai; g += goc; l += lai; if (!i) dau = t; if (i === n1) sau = t; cao = Math.max(cao, t);
      if ((i + 1) % 12 === 0 || i === n - 1) { nam.push([Math.ceil((i + 1) / 12), g, l, Math.max(0, du)]); g = l = 0; }
    }
    ra(
      vnd(dau),
      [n1 < n && n1 > 0 && [`Từ tháng ${n1 + 1}, hết ưu đãi`, vnd(sau)], ['Vốn tự có', vnd(Math.max(0, gia - vay))], ['Tổng lãi phải trả', vnd(tong)], ['Tổng gốc và lãi', vnd(vay + tong)]],
      n1 > 0 && n1 < n && sau > dau ? `Hết ưu đãi, mỗi tháng trả thêm khoảng ${chu(sau - dau)}. Bạn nên tính theo mức này trước khi vay.` : deu ? '' : 'Trả giảm dần: tháng đầu cao nhất, sau đó giảm mỗi tháng.'
    );
    $('#lich').replaceChildren(...nam.map(d => {
      const tr = document.createElement('tr');
      d.forEach((x, i) => { const td = document.createElement('td'); td.textContent = i ? vnd(x) : x; if (i) td.className = 's'; tr.append(td); });
      return tr;
    }));
  },
  mua() {
    const co = tien(M.co), thu = tien(M.thu), chi = tien(M.chi), tl = +M.tyle.value;
    const laiRaw = M.lai.value.trim(), laiVal = laiRaw ? parseSoThapPhan(laiRaw) : 0;
    if (!Number.isFinite(laiVal) || laiVal < 0) return ra('Chưa đủ số', [], 'Nhập lãi suất hợp lệ (ví dụ: 5,79 hoặc 5.79).');
    const namVal = parseSoThapPhan(M.nam.value), n = Number.isFinite(namVal) ? Math.round(namVal * 12) : 0;
    if (n <= 0 || n > 540) return ra('Chưa đủ số', [], 'Nhập thời hạn từ 1 đến 45 năm.');
    const r = laiVal / 1200, du = Math.max(0, thu - chi), tra = Math.min(du, thu * tl);
    let vay = r ? tra * (1 - (1 + r) ** -n) / r : tra * n;
    const tran = co / .3 * .7, cham = vay > tran; vay = Math.min(vay, tran);
    const gia = (co + vay) / 1.0065, tt = gop(vay, r, n);
    ra(
      chu(Math.floor(gia / 1e7) * 1e7) || '0 đ',
      [['Số tiền cần vay', vnd(vay)], ['Trả ngân hàng mỗi tháng', vnd(tt)], ['Phần trả nợ trên thu nhập', thu ? p1(tt / thu * 100, 0) + '%' : '0%'], ['Còn lại mỗi tháng', vnd(du - tt)]],
      cham ? 'Mức này bị giới hạn bởi vốn tự có: công cụ lấy phần vay tối đa 70% giá nhà.' : du <= 0 ? 'Chi tiêu đang bằng hoặc cao hơn thu nhập nên chưa tính phần vay.' : 'Đã chừa sẵn khoảng 0,65% giá nhà cho lệ phí trước bạ và công chứng.'
    );
  },
  thue() {
    const hd = tien(M.gia), nn = tien(M.nhanuoc), g = Math.max(hd, nn); let tb = Math.min(g * .005, 5e8), giam = 0;
    if (M.dientu.checked) { giam = Math.min(tb * .1, 12650000); tb -= giam; }
    const B = [[5e7, 0, 5e4, 0], [1e8, 0, 1e5, 0], [1e9, 0, 0, .001], [3e9, 1e9, 1e6, .0006], [5e9, 3e9, 22e5, .0005], [1e10, 5e9, 32e5, .0004], [1e11, 1e10, 52e5, .0003], [Infinity, 1e11, 322e5, .0002]].find(b => g <= b[0]);
    const cc = g ? Math.min(7e7, B[2] + (g - B[1]) * B[3]) : 0, tn = M.mien.checked ? 0 : g * .02, trathay = M.trathay.checked, mua = tb + cc + (trathay ? tn : 0);
    ra(
      vnd(mua),
      [['Lệ phí trước bạ', vnd(tb)], giam && ['Đã giảm 10% trước bạ', vnd(giam)], ['Phí công chứng', vnd(cc)], [`Thuế thu nhập cá nhân (${trathay ? 'bên mua trả' : 'bên bán nộp'})`, vnd(tn)], ['Giá mua cộng phần bên mua trả', vnd(hd + mua)]],
      nn > hd ? 'Giá Nhà nước cao hơn giá mua nên thuế, phí tính theo giá Nhà nước.' : trathay ? '' : 'Thuế thu nhập cá nhân thường do bên bán nộp nên không cộng vào tổng của bên mua.'
    );
  },
  dinhgia() {
    // Hoi quy tren gia rao cua cac can trong kho hang, chi dang he so, khong co dia chi hay gia tung can
    const H = {goc: 5.007, q: {q11: [0, 28], tanphu: [-.209, 30], q6: [-.191, 15], binhtan: [-.406, 14], binhthanh: [.062, 7]}, dt: -.263, tang: .105, xh: .103, mt: .246};
    const q = H.q[M.quan.value], s = sole(M.dt), t = +M.tang.value, d = M.duong.value;
    if (!q) return ra('Cần xem trực tiếp', [], 'Khu vực này chưa đủ căn đang rao để tính. Bạn nhắn Zalo, Tuấn Hào xem giúp.');
    if (s < 15 || s > 150) return ra('Cần xem trực tiếp', [], 'Công cụ chỉ tính nhà từ 15 đến 150 m² đất.');
    const u = Math.exp(H.goc + q[0] + H.dt * Math.log(s / 40) + H.tang * (t - 3) + (d === 'xh' ? H.xh : d === 'mt' ? H.mt : 0)), k = +M.hientrang.value, tron = x => Math.round(x * 20) / 20;
    const g = u * s / 1000 * k;
    ra(`${p1(tron(g * .85))} – ${p1(tron(g * 1.15))} tỷ`, [['Mức giữa', p1(tron(g)) + ' tỷ'], ['Đơn giá', p1(u * k, 0) + ' triệu/m²'], ['Căn cùng khu vực đã dùng', q[1] + ' căn']], q[1] < 10 ? 'Khu vực này ít căn để so, kết quả có thể lệch nhiều.' : 'Đây là mức giá rao để tham khảo. Giá chốt thường còn thương lượng.');
  }
};

const m = MAY[M.dataset.may]; if (!m) return;

if (M.dataset.may === 'vay') {
  const v = M.vay, k = M.keo;
  k.oninput = () => { v.value = Math.round(tien(M.gia) * k.value / 100); v.dispatchEvent(new Event('input', {bubbles: true})); };
  v.addEventListener('input', () => { if (tien(M.gia)) k.value = tien(v) / tien(M.gia) * 100; });
  M.gia.addEventListener('input', () => { v.value = Math.round(tien(M.gia) * k.value / 100); v.dispatchEvent(new Event('input', {bubbles: true})); });
}

if (M.dataset.may === 'mua') {
  const oTuoi = M.querySelector('input[name="tuoi"]');
  const oLai = M.querySelector('input[name="lai"]');
  const oNam = M.querySelector('input[name="nam"]');
  const khungUuDai = $('#uudai-nh');

  // DỮ LIỆU MẪU: thay bằng dữ liệu thật hoặc fetch từ JSON bảng lãi suất của bạn
  const BANG_LAI_SUAT = [
    {nganHang: 'Ngân hàng mẫu A', tenGoi: 'Gói ưu đãi người trẻ', laiUuDai: 3.99, thangUuDai: 12, laiSauUuDai: 10.5, tuoiMin: 18, tuoiMax: 35, namToiDa: 35, tuoiTatToanMax: 70},
    {nganHang: 'Ngân hàng mẫu B', tenGoi: 'Gói mua nhà ở lần đầu', laiUuDai: 5.79, thangUuDai: 24, laiSauUuDai: 11.0, tuoiMin: 18, tuoiMax: 45, namToiDa: 30, tuoiTatToanMax: 70},
    {nganHang: 'Ngân hàng mẫu C', tenGoi: 'Gói vay nhà phố phổ thông', laiUuDai: 6.5, thangUuDai: 12, laiSauUuDai: 11.5, tuoiMin: 18, tuoiMax: 65, namToiDa: 25, tuoiTatToanMax: 75}
  ];

  // Đổi true nếu muốn tự điền ô lai bằng mức sau ưu đãi (an toàn hơn khi tính dài hạn)
  const DUNG_LAI_SAU_UU_DAI = false;

  let goiDangApDung = null;
  let lastAppliedTuoi = null;

  const escHtml = str => String(str).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const dinhDangInput = n => Number.isFinite(n) ? Number(n.toFixed(2)).toString() : '';

  const anKhung = () => {
    if (!khungUuDai) return;
    khungUuDai.hidden = true;
    khungUuDai.innerHTML = '';
    goiDangApDung = null;
  };

  const hienThongBao = (html, laLoi = false) => {
    if (!khungUuDai) return;
    khungUuDai.hidden = false;
    khungUuDai.classList.toggle('loi', laLoi);
    khungUuDai.innerHTML = html;
  };

  const locGoiTheoTuoi = tuoi => BANG_LAI_SUAT
    .filter(g => tuoi >= g.tuoiMin && tuoi <= g.tuoiMax)
    .map(g => ({...g, namApDung: Math.min(g.namTo
