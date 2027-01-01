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
  // Cho phép trạng thái đang gõ dở như "5," hoặc "5." để không nháy lỗi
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

let uuDaiHienTai = null, tuDongLai = true, tuDongNam = true;
let bangLai = null, thangBang = '', loiTaiBang = false;
const namMacDinh = M.dataset.may === 'mua'
  ? Math.min(45, Math.max(1, Math.round(parseSoThapPhan(M.nam?.defaultValue || M.nam?.value || '25')) || 25))
  : 25;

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
      [
        uuDaiHienTai && ['Ngân hàng ưu đãi', `${uuDaiHienTai.bank} (${p1(uuDaiHienTai.rate, 2)}%/năm${tuDongNam ? '' : ' • hạn tự chỉnh'})`],
        ['Số tiền cần vay', vnd(vay)],
        ['Trả ngân hàng mỗi tháng', vnd(tt)],
        ['Phần trả nợ trên thu nhập', thu ? p1(tt / thu * 100, 0) + '%' : '0%'],
        ['Còn lại mỗi tháng', vnd(du - tt)]
      ],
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

const tachDoTuoi = line => {
  if (/khách\s*khác|còn\s*lại/i.test(line)) {
    return {minAge: 0, maxAge: Infinity, isAgePromo: false, isOther: true, ageText: 'khách khác'};
  }
  let kq;
  if ((kq = line.match(/từ\s*(\d{1,3})\s*(?:tuổi\s*)?(?:đến|-|–)\s*(\d{1,3})\s*tuổi/i))) {
    return {minAge: +kq[1], maxAge: +kq[2], isAgePromo: true, isOther: false, ageText: `khách từ ${kq[1]} đến ${kq[2]} tuổi`};
  }
  if ((kq = line.match(/(?:từ\s*(\d{1,3})\s*tuổi\s*trở\s*xuống|(?:đến|tối đa|không quá|<=|≤)\s*(\d{1,3})\s*tuổi)/i))) {
    const max = +(kq[1] || kq[2]);
    return {minAge: 0, maxAge: max, isAgePromo: true, isOther: false, ageText: `khách từ ${max} tuổi trở xuống`};
  }
  if ((kq = line.match(/dưới\s*(\d{1,3})\s*tuổi/i))) {
    const max = +kq[1];
    return {minAge: 0, maxAge: max - 1, isAgePromo: true, isOther: false, ageText: `khách dưới ${max} tuổi`};
  }
  if ((kq = line.match(/(?:từ\s*(\d{1,3})\s*tuổi\s*trở\s*lên|(?:>=|≥)\s*(\d{1,3})\s*tuổi)/i))) {
    const min = +(kq[1] || kq[2]);
    return {minAge: min, maxAge: Infinity, isAgePromo: true, isOther: false, ageText: `khách từ ${min} tuổi trở lên`};
  }
  if ((kq = line.match(/trên\s*(\d{1,3})\s*tuổi/i))) {
    const min = +kq[1];
    return {minAge: min + 1, maxAge: Infinity, isAgePromo: true, isOther: false, ageText: `khách trên ${min} tuổi`};
  }
  return {minAge: 0, maxAge: Infinity, isAgePromo: false, isOther: false, ageText: ''};
};

const dinhDangKhoangLai = g => g.rateMax > g.rate
  ? `${p1(g.rate, 2)}–${p1(g.rateMax, 2)}%/năm`
  : `${p1(g.rate, 2)}%/năm`;

const ganGhiChuNho = (el, text) => {
  const label = el?.closest('label');
  if (!label) return;
  let s = label.querySelector('small[data-ls]');
  if (!s) {
    s = document.createElement('small');
    s.dataset.ls = '1';
    label.append(s);
  }
  s.textContent = text;
};

const layHopUuDai = () => {
  let hop = $('#uudai-nh');
  if (!hop && M.dataset.may === 'mua') {
    hop = document.createElement('div');
    hop.id = 'uudai-nh';
    hop.className = 'ghi-uudai';
    hop.setAttribute('aria-live', 'polite');
    const moc = M.tuoi?.closest('label');
    if (moc) moc.after(hop);
    else M.prepend(hop);
  }
  return hop;
};

const veHopUuDai = (cacDong, coNutApLai, laLoi = false) => {
  const hop = layHopUuDai();
  if (!hop) return;
  hop.hidden = !cacDong.length;
  hop.classList.toggle('loi', laLoi);
  hop.replaceChildren(...cacDong.map(([tag, text, href]) => {
    const el = document.createElement(tag);
    el.textContent = text;
    if (href) el.href = href;
    return el;
  }));
  if (coNutApLai) {
    const nut = document.createElement('button');
    nut.type = 'button';
    nut.className = 'chip1';
    nut.textContent = 'Áp lại ưu đãi tự động';
    nut.onclick = () => {
      tuDongLai = true;
      tuDongNam = true;
      apDungTheoTuoi(true);
      m();
    };
    hop.append(nut);
  }
};

const apDungTheoTuoi = (capNhatSo, laBlur = false) => {
  if (M.dataset.may !== 'mua') return;

  const badAge = Boolean(M.tuoi?.validity?.badInput);
  const raw = (M.tuoi?.value || '').trim();
  if (badAge) {
    if (laBlur) veHopUuDai([['span', 'Nhập số tuổi từ 18 đến 85 để tự lọc ưu đãi theo độ tuổi.']], false, true);
    return;
  }

  if (!bangLai?.length) {
    if (loiTaiBang && raw !== '') {
      veHopUuDai([['span', 'Chưa tải được bảng lãi suất tự động. Bạn vẫn có thể tự nhập lãi suất và thời hạn bên dưới.']], false, true);
    }
    return;
  }

  const coTuoi = raw !== '';
  const tuoiHopLe = !coTuoi || (/^\d+$/.test(raw) && +raw >= 18 && +raw <= 85);
  const tuoi = coTuoi && tuoiHopLe ? +raw : null;

  if (coTuoi && !tuoiHopLe) {
    // Không nháy lỗi khi mới gõ 1 chữ số (vd: đang gõ "2" để thành "28")
    if (laBlur || raw.length >= 2) {
      veHopUuDai([['span', 'Nhập số tuổi từ 18 đến 85 để tự lọc ưu đãi theo độ tuổi.']], false, true);
    }
    return;
  }

  const khopTuoi = g => g.isOther
    ? !g.excludeRanges.some(([a, b]) => tuoi >= a && tuoi <= b)
    : (tuoi >= g.minAge && tuoi <= g.maxAge);

  const sapXep = (a, b) => a.rate - b.rate || (b.maxNam || 0) - (a.maxNam || 0) || (b.months || 0) - (a.months || 0);
  const hopLe = tuoi !== null
    ? bangLai.filter(khopTuoi)
    : bangLai.filter(g => !g.isAgePromo);
  const chon = (hopLe.length ? hopLe : bangLai).slice().sort(sapXep)[0];
  if (!chon) return;

  const namApDung = chon.maxNam || namMacDinh;

  if (capNhatSo) {
    if (tuDongLai && M.lai) {
      M.lai.value = String(chon.rate);
      M.lai.setCustomValidity('');
      uuDaiHienTai = chon;
    } else if (!tuDongLai) {
      uuDaiHienTai = null;
    }
    if (tuDongNam && M.nam) {
      M.nam.value = String(namApDung);
      M.nam.setCustomValidity('');
    }
  }

  const tenThang = thangBang ? ` (${thangBang})` : '';
  ganGhiChuNho(
    M.lai,
    tuDongLai ? `Tự lấy ưu đãi ${chon.bank}${tenThang}.` : 'Bạn đang tự nhập mức lãi suất.'
  );
  ganGhiChuNho(
    M.nam,
    tuDongNam
      ? (chon.maxNam
          ? `Tự lấy hạn tối đa ${chon.maxNam} năm của ${chon.bank}.`
          : `Tạm đặt ${namMacDinh} năm (bảng chưa ghi hạn tối đa của ${chon.bank}).`)
      : 'Bạn đang tự nhập thời hạn vay.'
  );

  const dong = [];
  if (tuDongLai) {
    const phan = [
      `Ưu đãi đang áp dụng${tuoi !== null ? ` (${tuoi} tuổi)` : ''}: ${chon.bank} — ${dinhDangKhoangLai(chon)}`,
      chon.thoiGianText ? `trong ${chon.thoiGianText}` : '',
      chon.ageText && !chon.isOther ? `(${chon.ageText})` : ''
    ].filter(Boolean).join(' ');
    dong.push(['b', phan]);

    if (chon.maxNam) {
      dong.push(['span', chon.note && /năm/i.test(chon.note)
        ? `Ghi chú ${chon.bank}: ${chon.note}.`
        : `Thời hạn tối đa ${chon.bank}: ${chon.maxNam} năm${chon.note ? ` • ${chon.note}.` : '.'}`]);
    } else {
      dong.push(['span', `Bảng chưa ghi rõ hạn tối đa của ${chon.bank} (tạm đặt ${M.nam?.value || namMacDinh} năm)${chon.note ? ` • ${chon.note}.` : '.'}`]);
    }

    if (tuoi === null) {
      const totNhatTuoi = bangLai.filter(g => g.isAgePromo).sort(sapXep)[0];
      if (totNhatTuoi && totNhatTuoi.rate < chon.rate) {
        dong.push(['span', `Nhập số tuổi để kiểm tra ưu đãi riêng (thấp nhất hiện là ${totNhatTuoi.bank} ${p1(totNhatTuoi.rate, 2)}%/năm cho ${totNhatTuoi.ageText}).`]);
      }
    } else {
      const khacTuoi = bangLai
        .filter(g => g.isAgePromo && tuoi >= g.minAge && tuoi <= g.maxAge && !(g.bank === chon.bank && g.rate === chon.rate))
        .sort(sapXep)[0];
      if (khacTuoi) {
        dong.push(['span', `Ưu đãi riêng theo tuổi khác khớp bạn: ${khacTuoi.bank} ${dinhDangKhoangLai(khacTuoi)}${khacTuoi.thoiGianText ? ` trong ${khacTuoi.thoiGianText}` : ''} (${khacTuoi.ageText}).`]);
      }
      const namHienTai = sole(M.nam);
      if (namHienTai > 0 && tuoi + namHienTai > 70) {
        dong.push(['span', `Lưu ý: khi hết hạn vay bạn khoảng ${Math.round(tuoi + namHienTai)} tuổi, ngân hàng thực tế có thể giảm thời hạn vay.`]);
      }
    }
  } else {
    const laiTuNhap = parseSoThapPhan(M.lai.value);
    dong.push(['b', Number.isFinite(laiTuNhap) && laiTuNhap >= 0
      ? `Đang dùng lãi suất bạn tự nhập (${p1(laiTuNhap, 2)}%/năm).`
      : 'Lãi suất bạn nhập chưa hợp lệ (ví dụ: 5,79 hoặc 5.79).']);
    dong.push(['span', `Ưu đãi thấp nhất khớp ${tuoi !== null ? `${tuoi} tuổi` : 'bảng'} hiện là ${chon.bank} ${dinhDangKhoangLai(chon)}.`]);
  }

  dong.push(['a', `Xem chi tiết bảng lãi suất${tenThang} →`, '/congcu/laisuat/']);
  veHopUuDai(dong, !tuDongLai || !tuDongNam, false);
};

const napBangLaiSuat = async () => {
  if (M.dataset.may !== 'mua') return;
  let html;
  try {
    const res = await fetch('/congcu/laisuat/', {cache: 'no-cache'});
    if (!res.ok) throw new Error('HTTP ' + res.status);
    html = await res.text();
  } catch {
    loiTaiBang = true;
    return;
  }

  const doc = new DOMParser().parseFromString(html, 'text/html');
  thangBang = doc.querySelector('h1')?.textContent.match(/tháng\s+\d+\/\d{4}/i)?.[0] || '';
  const ds = [];

  doc.querySelectorAll('.bang tbody tr').forEach(tr => {
    const tds = tr.querySelectorAll('td');
    if (tds.length < 2) return;
    const bank = tds[0].textContent.replace(/\s+/g, ' ').trim();
    const note = (tds[2]?.textContent || '').replace(/\s+/g, ' ').trim();

    const lines = [];
    let buf = '';
    tds[1].childNodes.forEach(node => {
      if (node.nodeName === 'BR') {
        if (buf.trim()) lines.push(buf.replace(/\s+/g, ' ').trim());
        buf = '';
      } else {
        buf += node.textContent || '';
      }
    });
    if (buf.trim()) lines.push(buf.replace(/\s+/g, ' ').trim());

    let rowMaxNam = null;
    for (const hit of (lines.join(' ') + ' ' + note).matchAll(/(?:tối đa|lên đến|tới)\s*(\d+)\s*năm/gi)) {
      const y = +hit[1];
      if (y >= 5 && y <= 45 && (!rowMaxNam || y > rowMaxNam)) rowMaxNam = y;
    }

    const rowItems = [];
    lines.forEach(line => {
      const range = line.match(/(\d+(?:[.,]\d+)?)\s*%?\s*(?:đến|-|–)\s*(\d+(?:[.,]\d+)?)\s*%/i);
      const single = line.match(/(\d+(?:[.,]\d+)?)\s*%/);
      const rate = range ? parseSoThapPhan(range[1]) : single ? parseSoThapPhan(single[1]) : NaN;
      const rateMax = range ? parseSoThapPhan(range[2]) : rate;
      if (!(rate > 0 && rate < 30)) return;

      const mThang = line.match(/trong\s*(\d+)\s*tháng/i);
      const mNam = line.match(/trong\s*(\d+)\s*năm/i);
      const months = mThang ? +mThang[1] : mNam ? +mNam[1] * 12 : null;
      const thoiGianText = mThang ? `${mThang[1]} tháng` : mNam ? `${mNam[1]} năm` : '';
      const tuoiDk = tachDoTuoi(line);

      rowItems.push({bank, rate, rateMax, months, thoiGianText, maxNam: rowMaxNam, note, ...tuoiDk});
    });

    // Nếu ngân hàng có ưu đãi riêng theo tuổi thì dòng "khách khác" tự loại trừ khoảng tuổi đó
    const excludeRanges = rowItems.filter(d => d.isAgePromo).map(d => [d.minAge, d.maxAge]);
    rowItems.forEach(d => {
      d.excludeRanges = d.isOther ? excludeRanges : [];
      ds.push(d);
    });
  });

  if (!ds.length) {
    loiTaiBang = true;
    return;
  }
  bangLai = ds;
  apDungTheoTuoi(true);
  m();
};

const kiemTraSoLeKhiBlur = (input, tenTruong, choPhepKhong) => {
  const raw = input.value.trim();
  if (!raw) return;
  const val = parseSoThapPhan(raw);
  const hopLe = !/[.,]$/.test(raw) && Number.isFinite(val) && (choPhepKhong ? val >= 0 : val > 0);
  input.setCustomValidity(hopLe ? '' : `${tenTruong} không hợp lệ (ví dụ: 5,79 hoặc 5.79)`);
  if (!hopLe) input.reportValidity();
};

const q = new URLSearchParams(location.search);
if (+q.get('gia') && M.gia) { M.gia.value = q.get('gia'); M.gia.dispatchEvent(new Event('input', {bubbles: true})); }

const onSua = e => {
  if (M.dataset.may === 'mua' && e.isTrusted) {
    if (e.target === M.tuoi) {
      tuDongLai = true;
      tuDongNam = true;
      apDungTheoTuoi(true, false);
    } else if (e.target === M.lai) {
      M.lai.setCustomValidity('');
      tuDongLai = false;
      uuDaiHienTai = null;
      apDungTheoTuoi(false);
    } else if (e.target === M.nam) {
      M.nam.setCustomValidity('');
      tuDongNam = false;
      apDungTheoTuoi(false);
    }
  }
  m();
};

if (M.dataset.may === 'mua') {
  M.tuoi?.addEventListener('blur', () => apDungTheoTuoi(false, true));
  M.lai?.addEventListener('blur', () => kiemTraSoLeKhiBlur(M.lai, 'Lãi suất', true));
  M.nam?.addEventListener('blur', () => kiemTraSoLeKhiBlur(M.nam, 'Thời hạn vay', false));
}

M.addEventListener('input', onSua);
M.addEventListener('change', onSua);
m();
napBangLaiSuat();
})();
