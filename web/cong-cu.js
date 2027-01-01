(() => {
const $ = s => document.querySelector(s), M = document.querySelector('.may form'); if (!M) return;
const vnd = n => Math.round(n).toLocaleString('vi-VN') + ' đ', p1 = (n, d = 2) => n.toLocaleString('vi-VN', { maximumFractionDigits: d });
const chu = n => n >= 1e9 ? p1(n / 1e9, 3) + ' tỷ' : n >= 1e6 ? p1(n / 1e6, 1) + ' triệu' : n ? vnd(n) : '';
const tien = o => +String(o.value).replace(/\D/g, '') || 0, sole = o => parseFloat(String(o.value).replace(',', '.')) || 0;
const ra = (to, ds, ghi) => {
  $('.kq .to').textContent = to;
  $('.kq dl').replaceChildren(...ds.filter(Boolean).map(([a, b]) => {
    const d = document.createElement('div'), t = document.createElement('dt'), v = document.createElement('dd');
    t.textContent = a; v.textContent = b; d.append(t, v); return d;
  }));
  const g = $('.kq .ghi');
  g.hidden = !ghi;
  g.textContent = ghi || '';
};
M.querySelectorAll('[data-tien]').forEach(o => {
  const ve = () => {
    const n = tien(o);
    o.value = n ? n.toLocaleString('vi-VN') : '';
    const s = o.closest('label')?.querySelector('small[data-chu]');
    if (s) s.textContent = chu(n);
  };
  o.addEventListener('input', ve);
  ve();
});
M.addEventListener('submit', e => e.preventDefault());
const gop = (v, r, n) => r ? v * r / (1 - (1 + r) ** -n) : v / n;

// Trang thai dong bo bang lai suat tu /congcu/laisuat/
let uuDaiHienTai = null, tuDongLai = true, tuDongNam = true, tuDongUuDai = true;
let bangLai = null, thangBang = '';
// true = neu trang /congcu/tinhvay/ khong co o tuoi thi lay muc thap nhat toan bang (vd: Techcombank 3,99% <= 30 tuoi)
// false = chi lay goi dai tra khong gioi han tuoi (vd: SHB 5,79%)
const VAY_LAY_GOI_GIOI_HAN_TUOI = true;

const MAY = {
  vay() {
    const gia = tien(M.gia), vay = Math.min(tien(M.vay), gia || Infinity), n = Math.round(sole(M.nam) * 12), n1 = Math.min(Math.round(sole(M.uudai)), n), r1 = sole(M.lai1) / 1200, r2 = sole(M.lai2) / 1200, deu = M.cach.value === 'deu';
    $('#tyle').textContent = gia ? `${chu(vay)}, bằng ${p1(vay / gia * 100, 0)}% giá nhà` : chu(vay);
    if (!vay || !n || n > 540) { ra('Chưa đủ số', [], 'Nhập số tiền vay và thời hạn từ 1 đến 45 năm.'); $('#lich').replaceChildren(); return; }
    let du = vay, tong = 0, dau = 0, sau = 0, nam = [], g = 0, l = 0, tra = 0;
    for (let i = 0; i < n; i++) {
      const r = i < n1 ? r1 : r2;
      if (i === 0 || i === n1) tra = gop(du, r, n - i);
      const lai = du * r, goc = i === n - 1 ? du : deu ? tra - lai : vay / n, t = goc + lai;
      du -= goc; tong += lai; g += goc; l += lai;
      if (!i) dau = t;
      if (i === n1) sau = t;
      if ((i + 1) % 12 === 0 || i === n - 1) { nam.push([Math.ceil((i + 1) / 12), g, l, Math.max(0, du)]); g = l = 0; }
    }
    ra(vnd(dau), [
      uuDaiHienTai && ['Ngân hàng ưu đãi', `${uuDaiHienTai.bank} (${p1(uuDaiHienTai.rate, 2)}%/năm${tuDongNam ? '' : ' • hạn tự chỉnh'})`],
      n1 < n && n1 > 0 && [`Từ tháng ${n1 + 1}, hết ưu đãi`, vnd(sau)],
      ['Vốn tự có', vnd(Math.max(0, gia - vay))],
      ['Tổng lãi phải trả', vnd(tong)],
      ['Tổng gốc và lãi', vnd(vay + tong)]
    ], n1 > 0 && n1 < n && sau > dau ? `Hết ưu đãi, mỗi tháng trả thêm khoảng ${chu(sau - dau)}. Bạn nên tính theo mức này trước khi vay.` : deu ? '' : 'Trả giảm dần: tháng đầu cao nhất, sau đó giảm mỗi tháng.');
    $('#lich').replaceChildren(...nam.map(d => {
      const tr = document.createElement('tr');
      d.forEach((x, i) => {
        const td = document.createElement('td');
        td.textContent = i ? vnd(x) : x;
        if (i) td.className = 's';
        tr.append(td);
      });
      return tr;
    }));
  },
  mua() {
    const co = tien(M.co), thu = tien(M.thu), chi = tien(M.chi), r = sole(M.lai) / 1200, n = Math.round(sole(M.nam) * 12), tl = +M.tyle.value;
    const du = Math.max(0, thu - chi), tra = Math.min(du, thu * tl);
    if (!n || n > 540) return ra('Chưa đủ số', [], 'Nhập thời hạn từ 1 đến 45 năm.');
    let vay = r ? tra * (1 - (1 + r) ** -n) / r : tra * n;
    // Giu dung tran vay toi da 70% gia nha sau khi chua san 0,65% phi truoc ba va cong chung
    const tran = co * .7 / .3065, cham = vay > tran;
    vay = Math.min(vay, tran);
    const gia = (co + vay) / 1.0065, tt = gop(vay, r, n);
    ra(chu(Math.floor(gia / 1e7) * 1e7) || '0 đ', [
      uuDaiHienTai && ['Ngân hàng ưu đãi', `${uuDaiHienTai.bank} (${p1(uuDaiHienTai.rate, 2)}%/năm${tuDongNam ? '' : ' • hạn tự chỉnh'})`],
      ['Số tiền cần vay', vnd(vay)],
      ['Trả ngân hàng mỗi tháng', vnd(tt)],
      ['Phần trả nợ trên thu nhập', thu ? p1(tt / thu * 100, 0) + '%' : '0%'],
      ['Còn lại mỗi tháng', vnd(du - tt)]
    ], cham ? 'Mức này bị giới hạn bởi vốn tự có: công cụ lấy phần vay tối đa 70% giá nhà.' : du <= 0 ? 'Chi tiêu đang bằng hoặc cao hơn thu nhập nên chưa tính phần vay.' : 'Đã chừa sẵn khoảng 0,65% giá nhà cho lệ phí trước bạ và công chứng.');
  },
  thue() {
    const hd = tien(M.gia), nn = tien(M.nhanuoc), g = Math.max(hd, nn);
    let tb = Math.min(g * .005, 5e8), giam = 0;
    if (M.dientu.checked) { giam = Math.min(tb * .1, 12650000); tb -= giam; }
    const B = [[5e7, 0, 5e4, 0], [1e8, 0, 1e5, 0], [1e9, 0, 0, .001], [3e9, 1e9, 1e6, .0006], [5e9, 3e9, 22e5, .0005], [1e10, 5e9, 32e5, .0004], [1e11, 1e10, 52e5, .0003], [Infinity, 1e11, 322e5, .0002]].find(b => g <= b[0]);
    const cc = g ? Math.min(7e7, B[2] + (g - B[1]) * B[3]) : 0, tn = M.mien.checked ? 0 : g * .02, trathay = M.trathay.checked, mua = tb + cc + (trathay ? tn : 0);
    ra(vnd(mua), [
      ['Lệ phí trước bạ', vnd(tb)],
      giam && ['Đã giảm 10% trước bạ', vnd(giam)],
      ['Phí công chứng', vnd(cc)],
      [`Thuế thu nhập cá nhân (${trathay ? 'bên mua trả' : 'bên bán nộp'})`, vnd(tn)],
      ['Giá mua cộng phần bên mua trả', vnd(hd + mua)]
    ], nn > hd ? 'Giá Nhà nước cao hơn giá mua nên thuế, phí tính theo giá Nhà nước.' : trathay ? '' : 'Thuế thu nhập cá nhân thường do bên bán nộp nên không cộng vào tổng của bên mua.');
  },
  dinhgia() {
    // Hoi quy tren gia rao cua cac can trong kho hang, chi dang he so, khong co dia chi hay gia tung can
    const H = { goc: 5.007, q: { q11: [0, 28], tanphu: [-.209, 30], q6: [-.191, 15], binhtan: [-.406, 14], binhthanh: [.062, 7] }, dt: -.263, tang: .105, xh: .103, mt: .246 };
    const q = H.q[M.quan.value], s = sole(M.dt), t = +M.tang.value, d = M.duong.value;
    if (!q) return ra('Cần xem trực tiếp', [], 'Khu vực này chưa đủ căn đang rao để tính. Bạn nhắn Zalo, Tuấn Hào xem giúp.');
    if (s < 15 || s > 150) return ra('Cần xem trực tiếp', [], 'Công cụ chỉ tính nhà từ 15 đến 150 m² đất.');
    const u = Math.exp(H.goc + q[0] + H.dt * Math.log(s / 40) + H.tang * (t - 3) + (d === 'xh' ? H.xh : d === 'mt' ? H.mt : 0)), k = +M.hientrang.value, tron = x => Math.round(x * 20) / 20;
    const g = u * s / 1000 * k;
    ra(`${p1(tron(g * .85))} – ${p1(tron(g * 1.15))} tỷ`, [
      ['Mức giữa', p1(tron(g)) + ' tỷ'],
      ['Đơn giá', p1(u * k, 0) + ' triệu/m²'],
      ['Căn cùng khu vực đã dùng', q[1] + ' căn']
    ], q[1] < 10 ? 'Khu vực này ít căn để so, kết quả có thể lệch nhiều.' : 'Đây là mức giá rao để tham khảo. Giá chốt thường còn thương lượng.');
  }
};

const mode = M.dataset.may;
const m = MAY[mode]; if (!m) return;

if (mode === 'vay') {
  const v = M.vay, k = M.keo;
  if (v && k && M.gia) {
    k.oninput = () => { v.value = Math.round(tien(M.gia) * k.value / 100); v.dispatchEvent(new Event('input', { bubbles: true })); };
    v.addEventListener('input', () => { if (tien(M.gia)) k.value = tien(v) / tien(M.gia) * 100; });
    M.gia.addEventListener('input', () => { v.value = Math.round(tien(M.gia) * k.value / 100); v.dispatchEvent(new Event('input', { bubbles: true })); });
  }
}
const q = new URLSearchParams(location.search);
if (+q.get('gia') && M.gia) { M.gia.value = q.get('gia'); M.gia.dispatchEvent(new Event('input', { bubbles: true })); }

const laCongCuVay = mode === 'mua' || mode === 'vay';
const oLai = mode === 'vay' ? M.lai1 : M.lai;
const oUuDai = mode === 'vay' ? M.uudai : null;
const namMacDinh = laCongCuVay
  ? Math.min(45, Math.max(1, Math.round(parseFloat(String(M.nam?.defaultValue || M.nam?.value || 25).replace(',', '.')) || 25)))
  : 25;

function tachDoTuoi(line) {
  let kq;
  if ((kq = line.match(/từ\s*(\d{1,3})\s*(?:tuổi\s*)?(?:đến|-|–)\s*(\d{1,3})\s*tuổi/i))) {
    return { minAge: +kq[1], maxAge: +kq[2], isAgePromo: true, ageText: `khách từ ${kq[1]} đến ${kq[2]} tuổi` };
  }
  if ((kq = line.match(/(?:(?:từ\s*)?(\d{1,3})\s*tuổi\s*trở\s*xuống|(?:đến|tối đa|không quá|<=|≤)\s*(\d{1,3})\s*tuổi)/i))) {
    const max = +(kq[1] || kq[2]);
    return { minAge: 0, maxAge: max, isAgePromo: true, ageText: `khách từ ${max} tuổi trở xuống` };
  }
  if ((kq = line.match(/dưới\s*(\d{1,3})\s*tuổi/i))) {
    const max = +kq[1];
    return { minAge: 0, maxAge: max - 1, isAgePromo: true, ageText: `khách dưới ${max} tuổi` };
  }
  if ((kq = line.match(/(?:(?:từ\s*)?(\d{1,3})\s*tuổi\s*trở\s*lên|(?:>=|≥)\s*(\d{1,3})\s*tuổi)/i))) {
    const min = +(kq[1] || kq[2]);
    return { minAge: min, maxAge: Infinity, isAgePromo: true, ageText: `khách từ ${min} tuổi trở lên` };
  }
  if ((kq = line.match(/trên\s*(\d{1,3})\s*tuổi/i))) {
    const min = +kq[1];
    return { minAge: min + 1, maxAge: Infinity, isAgePromo: true, ageText: `khách trên ${min} tuổi` };
  }
  return { minAge: 0, maxAge: Infinity, isAgePromo: false, ageText: '' };
}

function ganGhiChuNho(el, text) {
  const label = el?.closest('label');
  if (!label) return;
  let s = label.querySelector('small[data-ls]');
  if (!s) {
    s = document.createElement('small');
    s.dataset.ls = '1';
    label.append(s);
  }
  s.textContent = text;
}

function layHopUuDai() {
  if (!laCongCuVay) return null;
  let hop = $('#uudai-nh');
  if (!hop) {
    hop = document.createElement('div');
    hop.id = 'uudai-nh';
    hop.className = 'ghi-uudai';
    hop.setAttribute('aria-live', 'polite');
    const moc = (M.tuoi || oLai)?.closest('label');
    if (moc) moc.after(hop);
    else M.prepend(hop);
  }
  return hop;
}

function veHopUuDai(cacDong, coNutApLai) {
  const hop = layHopUuDai();
  if (!hop) return;
  hop.hidden = !cacDong.length;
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
      tuDongUuDai = true;
      apDungTheoTuoi(true);
      m();
    };
    hop.append(nut);
  }
}

function apDungTheoTuoi(capNhatSo) {
  if (!laCongCuVay || !bangLai?.length) return;

  const coOTuoi = !!M.tuoi;
  const raw = (M.tuoi?.value || '').trim();
  const coTuoi = coOTuoi && raw !== '';
  const tuoiHopLe = !coTuoi || (/^\d+$/.test(raw) && +raw >= 18 && +raw <= 85);
  const tuoi = coTuoi && tuoiHopLe ? +raw : null;

  if (coTuoi && !tuoiHopLe) {
    // Khong nhay so khi nguoi dung moi go 1 chu so (vd: dang go "3" de thanh "35")
    if (raw.length >= 2) {
      veHopUuDai([['span', 'Nhập số tuổi từ 18 đến 85 để tự lọc ưu đãi theo độ tuổi.']], false);
    }
    return;
  }

  const sapXep = (a, b) => a.rate - b.rate || (b.maxNam || 0) - (a.maxNam || 0) || (b.months || 0) - (a.months || 0);
  const totNhatAll = bangLai.slice().sort(sapXep)[0];
  const totNhatDaiTra = bangLai.filter(g => !g.isAgePromo).sort(sapXep)[0] || totNhatAll;

  let chon;
  if (coOTuoi) {
    const hopLe = tuoi !== null
      ? bangLai.filter(g => tuoi >= g.minAge && tuoi <= g.maxAge)
      : bangLai.filter(g => !g.isAgePromo);
    chon = (hopLe.length ? hopLe : bangLai).slice().sort(sapXep)[0];
  } else {
    chon = VAY_LAY_GOI_GIOI_HAN_TUOI ? totNhatAll : totNhatDaiTra;
  }
  if (!chon) return;

  const namApDung = chon.maxNam || namMacDinh;

  if (capNhatSo) {
    if (tuDongLai && oLai) {
      oLai.value = String(chon.rate);
      uuDaiHienTai = chon;
    } else if (!tuDongLai) {
      uuDaiHienTai = null;
    }
    if (tuDongNam && M.nam) {
      M.nam.value = String(namApDung);
    }
    if (tuDongUuDai && oUuDai && chon.months) {
      oUuDai.value = String(chon.months);
    }
  }

  const tenThang = thangBang ? ` (${thangBang})` : '';
  ganGhiChuNho(
    oLai,
    tuDongLai
      ? `Tự lấy ưu đãi ${chon.bank}${tenThang}.`
      : 'Bạn đang tự nhập mức lãi suất.'
  );
  ganGhiChuNho(
    M.nam,
    tuDongNam
      ? (chon.maxNam
          ? `Tự lấy hạn tối đa ${chon.maxNam} năm của ${chon.bank}.`
          : `Tạm đặt ${namMacDinh} năm (bảng chưa ghi hạn tối đa của ${chon.bank}).`)
      : 'Bạn đang tự nhập thời hạn vay.'
  );
  if (oUuDai) {
    ganGhiChuNho(
      oUuDai,
      !tuDongUuDai
        ? 'Bạn đang tự nhập thời gian ưu đãi.'
        : (chon.months
            ? `Tự lấy ${chon.months} tháng ưu đãi của ${chon.bank}.`
            : `Bảng chưa ghi rõ số tháng ưu đãi của ${chon.bank} ${p1(chon.rate, 2)}%, đang giữ ${oUuDai.value || 12} tháng.`)
    );
  }

  const dong = [];
  if (tuDongLai) {
    const phan = [
      `Ưu đãi đang áp dụng${tuoi !== null ? ` (${tuoi} tuổi)` : ''}: ${chon.bank} — ${p1(chon.rate, 2)}%/năm`,
      chon.months ? `trong ${chon.months} tháng` : '',
      chon.ageText ? `(${chon.ageText})` : ''
    ].filter(Boolean).join(' ');
    dong.push(['b', phan]);

    if (chon.maxNam) {
      dong.push(['span', chon.note && /năm/i.test(chon.note)
        ? `Ghi chú ${chon.bank}: ${chon.note}.`
        : `Thời hạn tối đa ${chon.bank}: ${chon.maxNam} năm${chon.note ? ` • ${chon.note}.` : '.'}`]);
    } else {
      dong.push(['span', `Bảng chưa ghi rõ hạn tối đa của ${chon.bank} (tạm đặt ${M.nam?.value || namMacDinh} năm)${chon.note ? ` • ${chon.note}.` : '.'}`]);
    }

    if (coOTuoi && tuoi === null) {
      const totNhatTuoi = bangLai.filter(g => g.isAgePromo).sort(sapXep)[0];
      if (totNhatTuoi && totNhatTuoi.rate < chon.rate) {
        dong.push(['span', `Nhập số tuổi để kiểm tra ưu đãi riêng (thấp nhất hiện là ${totNhatTuoi.bank} ${p1(totNhatTuoi.rate, 2)}%/năm cho ${totNhatTuoi.ageText}).`]);
      }
    } else if (coOTuoi && tuoi !== null) {
      const khacTuoi = bangLai
        .filter(g => g.isAgePromo && tuoi >= g.minAge && tuoi <= g.maxAge && !(g.bank === chon.bank && g.rate === chon.rate))
        .sort(sapXep)[0];
      if (khacTuoi) {
        dong.push(['span', `Ưu đãi riêng theo tuổi khác khớp bạn: ${khacTuoi.bank} ${p1(khacTuoi.rate, 2)}%/năm${khacTuoi.months ? ` trong ${khacTuoi.months} tháng` : ''} (${khacTuoi.ageText}).`]);
      }
      const namHienTai = sole(M.nam);
      if (namHienTai > 0 && tuoi + namHienTai > 70) {
        dong.push(['span', `Lưu ý: khi hết hạn vay bạn khoảng ${Math.round(tuoi + namHienTai)} tuổi, ngân hàng thực tế có thể giảm thời hạn vay.`]);
      }
    } else if (chon.isAgePromo && totNhatDaiTra !== chon) {
      dong.push(['span', `Không giới hạn tuổi thấp nhất: ${totNhatDaiTra.bank} ${p1(totNhatDaiTra.rate, 2)}%/năm.`]);
    }
  } else {
    dong.push(['b', `Đang dùng lãi suất bạn tự nhập (${p1(sole(oLai), 2)}%/năm).`]);
    dong.push(['span', `Ưu đãi thấp nhất khớp ${tuoi !== null ? `${tuoi} tuổi` : 'bảng'} hiện là ${chon.bank} ${p1(chon.rate, 2)}%/năm.`]);
  }

  dong.push(['a', `Xem chi tiết bảng lãi suất${tenThang} →`, '/congcu/laisuat/']);
  veHopUuDai(dong, !tuDongLai || !tuDongNam || (oUuDai && !tuDongUuDai));
}

async function napBangLaiSuat() {
  if (!laCongCuVay) return;
  let html;
  try {
    const res = await fetch('/congcu/laisuat/', { cache: 'no-cache' });
    if (!res.ok) return;
    html = await res.text();
  } catch {
    return;
  }

  const doc = new DOMParser().parseFromString(html, 'text/html');
  thangBang = doc.querySelector('h1')?.textContent.match(/tháng\s+\d+\/\d{4}/i)?.[0] || '';
  const ds = [];

  doc.querySelectorAll('.bang tbody tr').forEach(tr => {
    const tds = tr.querySelectorAll('td');
    if (tds.length < 2) return;
    const bank = tds[0].textContent.trim();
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
    for (const hit of (lines.join(' ') + ' ' + note).matchAll(/tối đa\s*(\d+)\s*năm/gi)) {
      const y = +hit[1];
      if (y >= 5 && y <= 45 && (!rowMaxNam || y > rowMaxNam)) rowMaxNam = y;
    }

    lines.forEach(line => {
      const range = line.match(/(\d+(?:[.,]\d+)?)\s*(?:đến|-|–)\s*\d+(?:[.,]\d+)?\s*%/i);
      const single = line.match(/(\d+(?:[.,]\d+)?)\s*%/);
      const rawRate = (range || single)?.[1];
      if (!rawRate) return;
      const rate = parseFloat(rawRate.replace(',', '.'));
      if (!(rate > 0 && rate < 30)) return;

      const mThang = line.match(/trong\s*(\d+)\s*tháng/i);
      const mNam = line.match(/trong\s*(\d+)\s*năm/i);
      const months = mThang ? +mThang[1] : mNam ? +mNam[1] * 12 : null;
      const tuoiDk = tachDoTuoi(line);

      ds.push({ bank, rate, months, maxNam: rowMaxNam, note, ...tuoiDk });
    });
  });

  if (!ds.length) return;
  bangLai = ds;
  apDungTheoTuoi(true);
  m();
}

// Nut chia se tom tat ket qua (mo truc tiep bang chia se he thong: Zalo, Messenger, ...)
const nutChiaSe = document.querySelector('#chiase-kq, [data-chiase-kq]');
if (nutChiaSe) {
  const nhanGoc = nutChiaSe.textContent;
  let hen;
  nutChiaSe.addEventListener('click', async () => {
    const tieuDe = document.querySelector('h1')?.textContent.trim() || document.title;
    const nhanKq = $('.kq > span')?.textContent.trim() || '';
    const giaTri = $('.kq .to')?.textContent.trim() || '';
    const dong = [...document.querySelectorAll('.kq dl > div')].map(d => {
      const dt = d.querySelector('dt')?.textContent.trim() || '';
      const dd = d.querySelector('dd')?.textContent.trim() || '';
      return dt && dd ? `- ${dt}: ${dd}` : '';
    }).filter(Boolean);
    const ghi = $('.kq .ghi');
    const noiDung = [
      tieuDe,
      nhanKq && giaTri ? `${nhanKq}: ${giaTri}` : giaTri,
      ...dong,
      ghi && !ghi.hidden && ghi.textContent.trim() ? `Lưu ý: ${ghi.textContent.trim()}` : '',
      location.href
    ].filter(Boolean).join('\n');

    const hamChiaSe = window.chiaSeNoiDung || (async text => {
      if (typeof navigator.share === 'function') {
        try { await navigator.share({ text }); return 'shared'; }
        catch (err) { if (err?.name === 'AbortError') return 'cancelled'; }
      }
      try { await navigator.clipboard.writeText(text); return 'copied'; }
      catch { return 'manual'; }
    });
    const tt = await hamChiaSe(noiDung);
    if (tt === 'copied' || tt === 'manual') {
      clearTimeout(hen);
      nutChiaSe.textContent = tt === 'copied' ? 'Đã chép tóm tắt (dán vào Zalo/Messenger)' : 'Chưa tự chép được, thử lại nhé';
      hen = setTimeout(() => { nutChiaSe.textContent = nhanGoc; }, 2500);
    }
  });
}

const onSua = e => {
  if (laCongCuVay && e.isTrusted) {
    if (M.tuoi && e.target === M.tuoi) {
      tuDongLai = true;
      tuDongNam = true;
      tuDongUuDai = true;
      apDungTheoTuoi(true);
    } else if (oLai && e.target === oLai) {
      tuDongLai = false;
      uuDaiHienTai = null;
      apDungTheoTuoi(false);
    } else if (M.nam && e.target === M.nam) {
      tuDongNam = false;
      apDungTheoTuoi(false);
    } else if (oUuDai && e.target === oUuDai) {
      tuDongUuDai = false;
      apDungTheoTuoi(false);
    }
  }
  m();
};

M.addEventListener('input', onSua);
M.addEventListener('change', onSua);
m();
napBangLaiSuat();
})();
