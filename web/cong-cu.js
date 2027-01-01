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

  // Bảng /congcu/laisuat/ chưa ghi tuổi tất toán tối đa.
  // Đổi null thành 70 hoặc 75 nếu muốn tự chặn thời hạn vay theo tuổi tất toán.
  const TUOI_TAT_TOAN_MAC_DINH = null;

  let DS_UU_DAI = [];
  let dangTai = true;
  let loiTai = false;
  let dangCoKetQua = false;
  let lastAppliedTuoi = null;

  const escHtml = str => String(str).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const dinhDangInput = n => Number.isFinite(n) ? Number(n.toFixed(2)).toString() : '';

  const tachDong = td => {
    const dong = [''];
    td.childNodes.forEach(node => {
      if (node.nodeName === 'BR') dong.push('');
      else dong[dong.length - 1] += node.textContent || '';
    });
    return dong.map(s => s.replace(/\s+/g, ' ').trim()).filter(Boolean);
  };

  const layLai = s => {
    const khoang = s.match(/(\d+(?:[.,]\d+)?)\s*%?\s*(?:đến|-|–)\s*(\d+(?:[.,]\d+)?)\s*%/i);
    if (khoang) return {min: parseSoThapPhan(khoang[1]), max: parseSoThapPhan(khoang[2])};
    const don = s.match(/(\d+(?:[.,]\d+)?)\s*%/);
    if (don) { const v = parseSoThapPhan(don[1]); return {min: v, max: v}; }
    return null;
  };

  const layThoiGianUuDai = s => {
    const t = s.match(/trong\s*(\d+)\s*(tháng|năm)/i);
    return t ? `${t[1]} ${t[2].toLowerCase()}` : '';
  };

  const layDieuKienTuoi = s => {
    const t = s.toLowerCase();
    if (/khách\s*khác|còn\s*lại/.test(t)) return {laKhachKhac: true, coDieuKienTuoi: false, tuoiMin: 18, tuoiMax: 85};
    let k;
    if ((k = t.match(/từ\s*(\d+)\s*(?:đến|-|–)\s*(\d+)\s*tuổi/))) return {laKhachKhac: false, coDieuKienTuoi: true, tuoiMin: +k[1], tuoiMax: +k[2]};
    if ((k = t.match(/từ\s*(\d+)\s*tuổi\s*trở\s*xuống|tối\s*đa\s*(\d+)\s*tuổi/))) return {laKhachKhac: false, coDieuKienTuoi: true, tuoiMin: 18, tuoiMax: +(k[1] || k[2])};
    if ((k = t.match(/dưới\s*(\d+)\s*tuổi/))) return {laKhachKhac: false, coDieuKienTuoi: true, tuoiMin: 18, tuoiMax: +k[1] - 1};
    if ((k = t.match(/từ\s*(\d+)\s*tuổi\s*trở\s*lên/))) return {laKhachKhac: false, coDieuKienTuoi: true, tuoiMin: +k[1], tuoiMax: 85};
    if ((k = t.match(/trên\s*(\d+)\s*tuổi/))) return {laKhachKhac: false, coDieuKienTuoi: true, tuoiMin: +k[1] + 1, tuoiMax: 85};
    return {laKhachKhac: false, coDieuKienTuoi: false, tuoiMin: 18, tuoiMax: 85};
  };

  const layNamToiDa = s => {
    const k = String(s || '').match(/(?:tối\s*đa|lên\s*đến|tới)\s*(\d+)\s*năm/i);
    return k ? +k[1] : null;
  };

  const taiBangLaiSuat = async () => {
    try {
      const res = await fetch('/congcu/laisuat/', {cache: 'no-cache'});
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
      const rows = [...doc.querySelectorAll('.bang table tbody tr')];
      const ketQua = [];

      rows.forEach(tr => {
        const tds = tr.querySelectorAll('td');
        if (tds.length < 2) return;
        const nganHang = tds[0].textContent.replace(/\s+/g, ' ').trim();
        const ghiChu = tds[2] ? tds[2].textContent.replace(/\s+/g, ' ').trim() : '';
        const namToiDa = layNamToiDa(ghiChu);
        const cacDong = tachDong(tds[1]).map(dong => {
          const lai = layLai(dong);
          if (!lai || !Number.isFinite(lai.min)) return null;
          return {
            nganHang,
            laiUuDai: lai.min,
            laiUuDaiMax: lai.max,
            thoiGianUuDai: layThoiGianUuDai(dong),
            moTa: dong,
            ghiChu,
            namToiDa,
            ...layDieuKienTuoi(dong)
          };
        }).filter(Boolean);

        // Nếu ngân hàng có dòng ưu đãi riêng theo tuổi thì "khách khác" tự loại trừ các khoảng tuổi đó
        const khoangLoaiTru = cacDong.filter(d => d.coDieuKienTuoi).map(d => [d.tuoiMin, d.tuoiMax]);
        cacDong.forEach(d => {
          d.khoangLoaiTru = d.laKhachKhac ? khoangLoaiTru : [];
          ketQua.push(d);
        });
      });

      DS_UU_DAI = ketQua;
      loiTai = ketQua.length === 0;
    } catch (err) {
      loiTai = true;
      console.warn('Không tải được bảng lãi suất:', err);
    } finally {
      dangTai = false;
      if (oTuoi && oTuoi.value.trim()) xuLyTuoi(false);
    }
  };

  const anKhung = () => {
    if (!khungUuDai) return;
    khungUuDai.hidden = true;
    khungUuDai.innerHTML = '';
    dangCoKetQua = false;
  };

  const hienThongBao = (html, laLoi = false) => {
    if (!khungUuDai) return;
    khungUuDai.hidden = false;
    khungUuDai.classList.toggle('loi', laLoi);
    khungUuDai.innerHTML = html;
  };

  const locTheoTuoi = tuoi => DS_UU_DAI
    .filter(g => g.laKhachKhac
      ? !g.khoangLoaiTru.some(([a, b]) => tuoi >= a && tuoi <= b)
      : (tuoi >= g.tuoiMin && tuoi <= g.tuoiMax))
    .map(g => {
      let namApDung = g.namToiDa;
      if (namApDung !== null && TUOI_TAT_TOAN_MAC_DINH !== null) {
        namApDung = Math.min(namApDung, Math.max(0, TUOI_TAT_TOAN_MAC_DINH - tuoi));
      }
      return {...g, namApDung};
    });

  const dinhDangKhoangLai = g => g.laiUuDaiMax > g.laiUuDai
    ? `${p1(g.laiUuDai)}–${p1(g.laiUuDaiMax)}%/năm`
    : `${p1(g.laiUuDai)}%/năm`;

  const xuLyTuoi = (laBlur = false) => {
    if (!oTuoi || !oLai || !oNam || !khungUuDai) return;
    const chuoi = oTuoi.value.trim();

    if (oTuoi.validity.badInput) {
      lastAppliedTuoi = null;
      dangCoKetQua = false;
      if (laBlur) hienThongBao('Vui lòng nhập tuổi là số nguyên (ví dụ: 28).', true);
      return;
    }

    if (!chuoi) {
      lastAppliedTuoi = null;
      anKhung();
      return;
    }

    // Không ghi đè nếu người dùng chỉ bấm vào ô tuổi rồi rời ra mà không đổi số
    if (laBlur && chuoi === lastAppliedTuoi) return;

    const tuoi = parseSoThapPhan(chuoi);
    if (!Number.isInteger(tuoi)) {
      lastAppliedTuoi = null;
      dangCoKetQua = false;
      if (laBlur) hienThongBao('Vui lòng nhập tuổi là số nguyên (ví dụ: 28).', true);
      return;
    }

    if (tuoi < 18) {
      lastAppliedTuoi = null;
      dangCoKetQua = false;
      if (laBlur || chuoi.length >= 2) hienThongBao('Độ tuổi vay mua nhà thường từ 18 đến 85 tuổi.', true);
      else anKhung();
      return;
    }

    if (tuoi > 85) {
      lastAppliedTuoi = null;
      dangCoKetQua = false;
      hienThongBao('Độ tuổi vượt quá giới hạn hỗ trợ (tối đa 85 tuổi).', true);
      return;
    }

    if (dangTai) {
      hienThongBao('Đang tải bảng lãi suất mới nhất...');
      return;
    }

    if (loiTai) {
      lastAppliedTuoi = null;
      dangCoKetQua = false;
      hienThongBao('Chưa tải được bảng lãi suất tự động. Bạn vẫn có thể tự nhập lãi suất và thời hạn bên dưới.', true);
      return;
    }

    const dsPhuHop = locTheoTuoi(tuoi);
    if (!dsPhuHop.length) {
      lastAppliedTuoi = chuoi;
      dangCoKetQua = false;
      hienThongBao(`Chưa có gói phù hợp trong bảng lãi suất cho độ tuổi <b>${tuoi}</b>. Bạn có thể tự nhập lãi suất và thời hạn bên dưới.`, true);
      return;
    }

    // 1. Lãi ưu đãi thấp nhất khớp tuổi
    const laiTotNhat = [...dsPhuHop].sort((a, b) => a.laiUuDai - b.laiUuDai)[0];

    // 2. Thời hạn vay tối đa cao nhất ghi trong bảng (giới hạn 45 năm cho khớp công thức mua())
    const coNam = dsPhuHop.filter(g => g.namApDung !== null && g.namApDung >= 1);
    const namTotNhat = coNam.length ? coNam.sort((a, b) => b.namApDung - a.namApDung)[0] : null;
    const namDien = namTotNhat ? Math.min(45, namTotNhat.namApDung) : null;

    oLai.value = dinhDangInput(laiTotNhat.laiUuDai);
    if (namDien !== null) oNam.value = String(namDien);
    oLai.setCustomValidity('');
    oNam.setCustomValidity('');
    lastAppliedTuoi = chuoi;
    dangCoKetQua = true;

    const tg = laiTotNhat.thoiGianUuDai ? ` (${escHtml(laiTotNhat.thoiGianUuDai)})` : '';
    const cacGoiRieng = dsPhuHop.filter(g => g.coDieuKienTuoi && g !== laiTotNhat);

    let html = `<strong>Kết quả lọc cho tuổi ${tuoi}</strong> (theo <a href="/congcu/laisuat/">bảng lãi suất</a>)<br>`;
    html += `• Lãi ưu đãi thấp nhất: <b>${escHtml(laiTotNhat.nganHang)} – ${dinhDangKhoangLai(laiTotNhat)}</b>${tg}.`;
    if (namDien !== null) {
      html += `<br>• Thời hạn vay tối đa ghi trong bảng: <b>${namDien} năm</b> (${escHtml(namTotNhat.nganHang)}).`;
    }
    if (cacGoiRieng.length) {
      html += `<br><small>Ưu đãi riêng khác cho tuổi ${tuoi}: ` +
        cacGoiRieng.map(g => `${escHtml(g.nganHang)} ${dinhDangKhoangLai(g)}${g.thoiGianUuDai ? ' (' + escHtml(g.thoiGianUuDai) + ')' : ''}${g.ghiChu ? ' – ' + escHtml(g.ghiChu) : ''}`).join('; ') +
        `.</small>`;
    }
    if (TUOI_TAT_TOAN_MAC_DINH === null && namDien !== null && tuoi + namDien > 70) {
      html += `<br><small>Lưu ý: ngân hàng thường giới hạn tuổi khi tất toán (khoảng 70–75 tuổi), bạn nên hỏi lại thời hạn thực tế được duyệt.</small>`;
    }
    html += `<br><small>Đây là lãi ưu đãi ban đầu; để tính an toàn dài hạn bạn có thể tự chỉnh ô lãi suất lên mức sau ưu đãi.</small>`;

    hienThongBao(html);
    m();
  };

  const danhDauChinhTay = () => {
    if (!dangCoKetQua || !khungUuDai || khungUuDai.hidden) return;
    if (!khungUuDai.querySelector('.da-chinh')) {
      const note = document.createElement('small');
      note.className = 'da-chinh';
      note.style.display = 'block';
      note.style.marginTop = '4px';
      note.textContent = 'Bạn đang tự chỉnh lãi suất/thời hạn (sửa lại ô tuổi nếu muốn áp dụng lại mức gợi ý).';
      khungUuDai.appendChild(note);
    }
  };

  const kiemTraSoLeKhiBlur = (input, tenTruong, choPhepKhong) => {
    const raw = input.value.trim();
    if (!raw) return;
    const val = parseSoThapPhan(raw);
    const hopLe = !/[.,]$/.test(raw) && Number.isFinite(val) && (choPhepKhong ? val >= 0 : val > 0);
    input.setCustomValidity(hopLe ? '' : `${tenTruong} không hợp lệ (ví dụ: 5,79 hoặc 5.79)`);
    if (!hopLe) input.reportValidity();
  };

  if (oTuoi && oLai && oNam && khungUuDai) {
    oTuoi.addEventListener('input', () => xuLyTuoi(false));
    oTuoi.addEventListener('blur', () => xuLyTuoi(true));
    oLai.addEventListener('input', () => { oLai.setCustomValidity(''); danhDauChinhTay(); });
    oNam.addEventListener('input', () => { oNam.setCustomValidity(''); danhDauChinhTay(); });
    oLai.addEventListener('blur', () => kiemTraSoLeKhiBlur(oLai, 'Lãi suất', true));
    oNam.addEventListener('blur', () => kiemTraSoLeKhiBlur(oNam, 'Thời hạn vay', false));
    taiBangLaiSuat();
  }
}

const q = new URLSearchParams(location.search);
if (+q.get('gia') && M.gia) { M.gia.value = q.get('gia'); M.gia.dispatchEvent(new Event('input', {bubbles: true})); }

M.addEventListener('input', e => { if (e.target.name !== 'tuoi') m(); });
M.addEventListener('change', e => { if (e.target.name !== 'tuoi') m(); });
m();
})();
