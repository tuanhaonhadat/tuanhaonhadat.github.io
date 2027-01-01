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
  // Cho phép trạng thái đang gõ dở như "5," hoặc "5." để kết quả không nháy lỗi
  return /^-?\d+(\.\d*)?$/.test(s) ? Number(s) : NaN;
};

const docTienUrl = raw => {
  if (raw === null) return NaN;
  const s = raw.trim();
  if (/^\d+$/.test(s)) return Number(s);
  const v = parseSoThapPhan(s);
  return Number.isFinite(v) && v >= 0 ? Math.round(v) : NaN;
};

const datTienInput = (el, val) => {
  if (!el || !Number.isFinite(val) || val < 0) return;
  el.value = val > 0 ? String(val) : '';
  el.dispatchEvent(new Event('input', {bubbles: true}));
};

const vnd = n => Math.round(n).toLocaleString('vi-VN') + ' đ';
const p1 = (n, d = 2) => n.toLocaleString('vi-VN', {maximumFractionDigits: d});
const chu = n => n >= 1e9 ? p1(n / 1e9, 3) + ' tỷ' : n >= 1e6 ? p1(n / 1e6, 1) + ' triệu' : n ? vnd(n) : '';
const dinhDangTien = n => n >= 1e6 ? `${vnd(n)} (${chu(n)})` : vnd(n);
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

const laTrangVay = M.dataset.may === 'vay';
const laTrangMua = M.dataset.may === 'mua';
const laTrangThue = M.dataset.may === 'thue';
const coLocLaiSuat = laTrangMua || laTrangVay;
const coNutCopy = laTrangMua || laTrangVay || laTrangThue;
const oLaiChinh = laTrangMua ? M.lai : laTrangVay ? M.lai1 : null;
const SO_GOI_NGAN_HANG = 3;
const NHAN_COPY_MAC_DINH = 'Sao chép tóm tắt gửi Zalo';
const NHAN_COPY_LINK_MAC_DINH = 'Sao chép link kèm số liệu';
const GOC_WEB_MAC_DINH = 'https://tuanhaonhadat.github.io';

let uuDaiHienTai = null, goiDangChon = null, laCheDoSauUuDai = false, goiTuUrl = null, mucLaiSauUrl = null;
let tuDongLai = true, tuDongNam = true, tuDongUuDai = true;
let bangLai = null, thangBang = '', loiTaiBang = false;
let tomTatHienTai = '', linkChiaSeHienTai = '', henResetCopy = 0, henResetCopyLink = 0;

const namMacDinh = coLocLaiSuat
  ? Math.min(45, Math.max(1, Math.round(parseSoThapPhan(M.nam?.defaultValue || M.nam?.value || '20')) || 20))
  : 20;
const uudaiMacDinh = laTrangVay
  ? Math.max(0, Math.round(parseSoThapPhan(M.uudai?.defaultValue || M.uudai?.value || '12')) || 0)
  : 0;
const laiSauMacDinh = coLocLaiSuat
  ? Math.max(0, parseSoThapPhan(laTrangVay ? (M.lai2?.defaultValue || M.lai2?.value || '11') : (M.lai?.defaultValue || M.lai?.value || '11')) || 11)
  : 11;

const layMucLaiSauUuDai = () => {
  if (laTrangVay && M.lai2) {
    const v = parseSoThapPhan(M.lai2.value);
    if (Number.isFinite(v) && v > 0) return v;
  }
  if (laTrangMua && Number.isFinite(mucLaiSauUrl) && mucLaiSauUrl >= 0) return mucLaiSauUrl;
  return laiSauMacDinh;
};

const nhanUuDai = () => {
  if (laCheDoSauUuDai) {
    return ['Mức lãi đang tính', `Lãi sau ưu đãi (${p1(layMucLaiSauUuDai(), 2)}%/năm${tuDongNam ? '' : ' • hạn tự chỉnh'})`];
  }
  if (!uuDaiHienTai) return null;
  const chinh = [
    !tuDongNam && 'hạn tự chỉnh',
    laTrangVay && !tuDongUuDai && 'thời gian ưu đãi tự chỉnh'
  ].filter(Boolean).join(', ');
  return ['Ngân hàng ưu đãi', `${uuDaiHienTai.bank} (${p1(uuDaiHienTai.rate, 2)}%/năm${chinh ? ' • ' + chinh : ''})`];
};

const taoLinkChiaSe = params => {
  const p = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v === null || v === undefined || v === '') return;
    p.set(k, String(v));
  });
  const origin = /^https?:$/i.test(location.protocol) && !/^(localhost|127\.0\.0\.1)$/i.test(location.hostname)
    ? location.origin
    : GOC_WEB_MAC_DINH;
  const duongDan = laTrangMua
    ? '/congcu/muanhaphuhop/'
    : laTrangVay
      ? '/congcu/tinhvay/'
      : '/congcu/thuephi/';
  const qs = p.toString().replace(/\+/g, '%20');
  return `${origin}${duongDan}${qs ? '?' + qs : ''}`;
};

const chenStyleCopyNeuCan = () => {
  if ($('#style-copy')) return;
  const st = document.createElement('style');
  st.id = 'style-copy';
  st.textContent = [
    '.bt[hidden]{display:none !important}',
    'button.bt{appearance:none;width:100%;font-family:inherit;cursor:pointer;touch-action:manipulation;box-sizing:border-box;transition:background-color .15s ease,border-color .15s ease,color .15s ease}',
    'button.bt:focus-visible{outline:2px solid #0f766e;outline-offset:2px}',
    '.kq button.bt.t.da-chep{background:#e6f2ef;border-color:#0f766e;color:#0b4f4a}',
    '.hop-copy{margin-top:8px;display:flex;flex-direction:column;gap:4px}',
    '.hop-copy[hidden]{display:none !important}',
    '.hop-copy small{color:#7a271a;font-size:.82rem;line-height:1.4}',
    '.hop-copy textarea{width:100%;min-height:132px;padding:8px 10px;border:1px solid #b7d2cc;border-radius:8px;background:#fff;color:#1f2937;font:inherit;font-size:.84rem;line-height:1.45;resize:vertical;box-sizing:border-box}',
    '.hop-copy.la-link textarea{min-height:72px;word-break:break-all}'
  ].join('\n');
  document.head.append(st);
};

const saoChepVanBan = async text => {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {}
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.readOnly = true;
  ta.setAttribute('aria-hidden', 'true');
  ta.style.cssText = 'position:fixed;top:-9999px;left:-9999px;font-size:16px;opacity:0';
  document.body.append(ta);
  try {
    ta.focus();
    ta.select();
    ta.setSelectionRange(0, text.length);
    return Boolean(document.execCommand && document.execCommand('copy'));
  } catch {
    return false;
  } finally {
    ta.remove();
  }
};

const hienHopCopyThuCong = (nut, text, moTa, laLink) => {
  let hop = $('#hop-copy');
  if (!hop) {
    hop = document.createElement('div');
    hop.id = 'hop-copy';
    hop.className = 'hop-copy';
    const lb = document.createElement('small');
    const ta = document.createElement('textarea');
    ta.readOnly = true;
    hop.append(lb, ta);
  }
  hop.dataset.nguon = nut.id;
  hop.classList.toggle('la-link', Boolean(laLink));
  hop.querySelector('small').textContent = moTa;
  const ta = hop.querySelector('textarea');
  ta.setAttribute('aria-label', laLink ? 'Đường link kèm số liệu để sao chép thủ công' : 'Nội dung tóm tắt để sao chép thủ công');
  ta.value = text;
  nut.after(hop);
  hop.hidden = false;
  ta.focus();
  ta.select();
};

const layNutCopy = () => {
  if (!coNutCopy) return null;
  let nut = $('#nut-copy');
  if (!nut) {
    const hopKq = $('.kq');
    if (!hopKq) return null;
    chenStyleCopyNeuCan();
    nut = document.createElement('button');
    nut.type = 'button';
    nut.id = 'nut-copy';
    nut.className = 'bt t';
    nut.textContent = NHAN_COPY_MAC_DINH;
    nut.title = 'Sao chép tóm tắt kết quả để dán gửi Zalo';
    nut.hidden = true;
    const nutZalo = hopKq.querySelector('a.bt.d');
    if (nutZalo) nutZalo.after(nut);
    else hopKq.append(nut);
  }
  if (!nut.dataset.ganCopy) {
    nut.dataset.ganCopy = '1';
    nut.addEventListener('click', async () => {
      if (!tomTatHienTai) return;
      clearTimeout(henResetCopy);
      const ok = await saoChepVanBan(tomTatHienTai);
      const hopLoi = $('#hop-copy');
      if (ok) {
        if (hopLoi) hopLoi.hidden = true;
        nut.classList.add('da-chep');
        nut.textContent = 'Đã sao chép — dán vào Zalo';
        henResetCopy = setTimeout(() => {
          nut.classList.remove('da-chep');
          nut.textContent = NHAN_COPY_MAC_DINH;
        }, 2600);
      } else {
        nut.classList.remove('da-chep');
        nut.textContent = NHAN_COPY_MAC_DINH;
        hienHopCopyThuCong(
          nut,
          tomTatHienTai,
          'Trình duyệt không cho tự sao chép. Bạn bấm giữ vào khung dưới rồi chọn Sao chép nhé:',
          false
        );
      }
    });
  }
  return nut;
};

const layNutCopyLink = () => {
  if (!coNutCopy) return null;
  let nut = $('#nut-copy-link');
  if (!nut) {
    const hopKq = $('.kq');
    if (!hopKq) return null;
    chenStyleCopyNeuCan();
    const nutCopy = layNutCopy();
    nut = document.createElement('button');
    nut.type = 'button';
    nut.id = 'nut-copy-link';
    nut.className = 'bt t';
    nut.textContent = NHAN_COPY_LINK_MAC_DINH;
    nut.title = 'Sao chép đường link kèm sẵn các con số đã nhập để gửi Zalo';
    nut.hidden = true;
    const nutZalo = hopKq.querySelector('a.bt.d');
    if (nutCopy) nutCopy.after(nut);
    else if (nutZalo) nutZalo.after(nut);
    else hopKq.append(nut);
  }
  if (!nut.dataset.ganCopyLink) {
    nut.dataset.ganCopyLink = '1';
    nut.addEventListener('click', async () => {
      if (!linkChiaSeHienTai) return;
      clearTimeout(henResetCopyLink);
      const ok = await saoChepVanBan(linkChiaSeHienTai);
      const hopLoi = $('#hop-copy');
      if (ok) {
        if (hopLoi) hopLoi.hidden = true;
        nut.classList.add('da-chep');
        nut.textContent = 'Đã sao chép link — gửi Zalo ngay';
        henResetCopyLink = setTimeout(() => {
          nut.classList.remove('da-chep');
          nut.textContent = NHAN_COPY_LINK_MAC_DINH;
        }, 2600);
      } else {
        nut.classList.remove('da-chep');
        nut.textContent = NHAN_COPY_LINK_MAC_DINH;
        hienHopCopyThuCong(
          nut,
          linkChiaSeHienTai,
          'Trình duyệt không cho tự sao chép. Bạn bấm giữ vào khung dưới rồi chọn Sao chép đường link nhé:',
          true
        );
      }
    });
  }
  return nut;
};

const capNhatNutCopy = text => {
  tomTatHienTai = text || '';
  const nut = layNutCopy();
  if (!nut) return;
  nut.hidden = !tomTatHienTai;
  const hop = $('#hop-copy');
  if (hop && !hop.hidden && hop.dataset.nguon === 'nut-copy') {
    if (!tomTatHienTai) hop.hidden = true;
    else hop.querySelector('textarea').value = tomTatHienTai;
  }
};

const capNhatNutCopyLink = url => {
  linkChiaSeHienTai = url || '';
  const nut = layNutCopyLink();
  if (!nut) return;
  nut.hidden = !linkChiaSeHienTai;
  const hop = $('#hop-copy');
  if (hop && !hop.hidden && hop.dataset.nguon === 'nut-copy-link') {
    if (!linkChiaSeHienTai) hop.hidden = true;
    else hop.querySelector('textarea').value = linkChiaSeHienTai;
  }
};

const capNhatNutTinhVay = thongTin => {
  const nut = $('#nut-tinhvay');
  if (!nut) return;
  if (!thongTin) {
    nut.hidden = true;
    nut.href = '/congcu/tinhvay/';
    return;
  }
  const p = new URLSearchParams();
  p.set('gia', String(thongTin.gia));
  p.set('vay', String(thongTin.vay));
  if (thongTin.tuoi) p.set('tuoi', thongTin.tuoi);
  p.set('lai', String(thongTin.lai));
  p.set('nam', String(thongTin.nam));
  if (thongTin.sau) {
    p.set('sau', '1');
    p.set('uudai', '0');
  } else if (thongTin.nh) {
    p.set('nh', thongTin.nh);
    if (thongTin.uudai) p.set('uudai', String(thongTin.uudai));
  }
  nut.href = '/congcu/tinhvay/?' + p.toString().replace(/\+/g, '%20');
  nut.hidden = false;
};

const capNhatNutThuePhi = gia => {
  const nut = $('#nut-thuephi');
  if (!nut) return;
  const giaTron = Math.round(Number(gia) || 0);
  if (giaTron <= 0) {
    nut.hidden = true;
    nut.href = '/congcu/thuephi/';
    return;
  }
  const p = new URLSearchParams();
  p.set('gia', String(giaTron));
  nut.href = '/congcu/thuephi/?' + p.toString();
  nut.hidden = false;
};

const MAY = {
  vay() {
    const gia = tien(M.gia), vay = Math.min(tien(M.vay), gia || Infinity);
    capNhatNutThuePhi(gia);
    $('#tyle').textContent = gia ? `${chu(vay)}, bằng ${p1(vay / gia * 100, 0)}% giá nhà` : chu(vay);

    const lai1Raw = M.lai1.value.trim(), lai1Val = lai1Raw ? parseSoThapPhan(lai1Raw) : 0;
    const lai2Raw = M.lai2.value.trim(), lai2Val = lai2Raw ? parseSoThapPhan(lai2Raw) : 0;
    const uuDaiRaw = M.uudai.value.trim(), uuDaiVal = uuDaiRaw ? parseSoThapPhan(uuDaiRaw) : 0;
    const namVal = parseSoThapPhan(M.nam.value), n = Number.isFinite(namVal) ? Math.round(namVal * 12) : 0;

    if (!Number.isFinite(lai1Val) || lai1Val < 0 || !Number.isFinite(lai2Val) || lai2Val < 0) {
      capNhatNutCopy('');
      capNhatNutCopyLink('');
      ra('Chưa đủ số', [], 'Nhập lãi suất hợp lệ (ví dụ: 3,99 hoặc 5.79).');
      $('#lich').replaceChildren();
      return;
    }
    if (!Number.isFinite(uuDaiVal) || uuDaiVal < 0) {
      capNhatNutCopy('');
      capNhatNutCopyLink('');
      ra('Chưa đủ số', [], 'Nhập thời gian ưu đãi hợp lệ (số tháng từ 0 trở lên).');
      $('#lich').replaceChildren();
      return;
    }
    if (!vay || n <= 0 || n > 540) {
      capNhatNutCopy('');
      capNhatNutCopyLink('');
      ra('Chưa đủ số', [], 'Nhập số tiền vay và thời hạn từ 1 đến 45 năm.');
      $('#lich').replaceChildren();
      return;
    }

    const n1 = Math.max(0, Math.min(Math.round(uuDaiVal), n));
    const r1 = lai1Val / 1200, r2 = lai2Val / 1200;
    const deu = M.cach.value === 'deu';
    let du = vay, tong = 0, dau = 0, sau = 0, cao = 0, nam = [], g = 0, l = 0, tra = 0;

    for (let i = 0; i < n; i++) {
      const r = i < n1 ? r1 : r2;
      if (i === 0 || i === n1) tra = gop(du, r, n - i);
      const lai = du * r, goc = i === n - 1 ? du : deu ? tra - lai : vay / n, t = goc + lai;
      du -= goc; tong += lai; g += goc; l += lai;
      if (!i) dau = t;
      if (i === n1) sau = t;
      cao = Math.max(cao, t);
      if ((i + 1) % 12 === 0 || i === n - 1) {
        nam.push([Math.ceil((i + 1) / 12), g, l, Math.max(0, du)]);
        g = l = 0;
      }
    }

    const ghi = n1 > 0 && n1 < n && sau > dau
      ? `Hết ưu đãi, mỗi tháng trả thêm khoảng ${chu(sau - dau)}. Bạn nên tính theo mức này trước khi vay.`
      : deu ? '' : 'Trả giảm dần: tháng đầu cao nhất, sau đó giảm mỗi tháng.';

    const rawTuoi = (M.tuoi?.value || '').trim();
    const tuoiHopLe = /^\d+$/.test(rawTuoi) && +rawTuoi >= 18 && +rawTuoi <= 85;
    const dongLai = n1 === 0
      ? `• Lãi suất áp dụng: ${p1(lai2Val, 2)}%/năm (không có giai đoạn ưu đãi)`
      : n1 >= n
        ? `• Lãi suất ưu đãi: ${p1(lai1Val, 2)}%/năm (suốt ${p1(namVal, 2)} năm)`
        : `• Lãi ưu đãi: ${p1(lai1Val, 2)}%/năm (${n1} tháng) | Lãi sau ưu đãi: ${p1(lai2Val, 2)}%/năm`;
    const goiText = laCheDoSauUuDai
      ? 'Lãi sau ưu đãi'
      : uuDaiHienTai
        ? `${uuDaiHienTai.bank} (${p1(uuDaiHienTai.rate, 2)}%/năm)`
        : '';

    capNhatNutCopy([
      'Tóm tắt tính lãi vay mua nhà',
      `• Cách trả nợ: ${deu ? 'Trả đều hằng tháng' : 'Trả giảm dần'}`,
      gia > 0 && `• Giá nhà: ${dinhDangTien(gia)}`,
      `• Số tiền vay: ${dinhDangTien(vay)}${gia > 0 ? ` (${p1(vay / gia * 100, 0)}% giá nhà)` : ''}`,
      gia > 0 && `• Vốn tự có: ${vnd(Math.max(0, gia - vay))}`,
      tuoiHopLe && `• Tuổi người vay: ${rawTuoi} tuổi`,
      goiText && `• Gói đang chọn: ${goiText}`,
      `• Thời hạn vay: ${p1(namVal, 2)} năm`,
      dongLai,
      `• Trả tháng đầu tiên: ${vnd(dau)}`,
      n1 < n && n1 > 0 && `• Từ tháng ${n1 + 1}, hết ưu đãi: ${vnd(sau)}`,
      `• Tổng lãi phải trả: ${vnd(tong)}`,
      `• Tổng gốc và lãi: ${vnd(vay + tong)}`,
      ghi && `• Ghi chú: ${ghi}`,
      'Nguồn: https://tuanhaonhadat.github.io/congcu/tinhvay/'
    ].filter(Boolean).join('\n'));

    capNhatNutCopyLink(taoLinkChiaSe({
      gia,
      vay,
      cach: deu ? '' : 'giam',
      tuoi: tuoiHopLe ? rawTuoi : '',
      nam: Number(namVal.toFixed(2)),
      uudai: Math.round(uuDaiVal),
      lai: Number(lai1Val.toFixed(4)),
      lai2: Number(lai2Val.toFixed(4)),
      sau: laCheDoSauUuDai ? '1' : '',
      nh: !laCheDoSauUuDai && tuDongLai && uuDaiHienTai ? uuDaiHienTai.bank : ''
    }));

    ra(
      vnd(dau),
      [
        nhanUuDai(),
        n1 < n && n1 > 0 && [`Từ tháng ${n1 + 1}, hết ưu đãi`, vnd(sau)],
        ['Vốn tự có', vnd(Math.max(0, gia - vay))],
        ['Tổng lãi phải trả', vnd(tong)],
        ['Tổng gốc và lãi', vnd(vay + tong)]
      ],
      ghi
    );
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
    const co = tien(M.co), thu = tien(M.thu), chi = tien(M.chi), tl = +M.tyle.value;
    const laiRaw = M.lai.value.trim(), laiVal = laiRaw ? parseSoThapPhan(laiRaw) : 0;
    if (!Number.isFinite(laiVal) || laiVal < 0) {
      capNhatNutTinhVay(null);
      capNhatNutThuePhi(0);
      capNhatNutCopy('');
      capNhatNutCopyLink('');
      return ra('Chưa đủ số', [], 'Nhập lãi suất hợp lệ (ví dụ: 5,79 hoặc 5.79).');
    }
    const namVal = parseSoThapPhan(M.nam.value), n = Number.isFinite(namVal) ? Math.round(namVal * 12) : 0;
    if (n <= 0 || n > 540) {
      capNhatNutTinhVay(null);
      capNhatNutThuePhi(0);
      capNhatNutCopy('');
      capNhatNutCopyLink('');
      return ra('Chưa đủ số', [], 'Nhập thời hạn từ 1 đến 45 năm.');
    }
    const r = laiVal / 1200, du = Math.max(0, thu - chi), tra = Math.min(du, thu * tl);
    let vay = r ? tra * (1 - (1 + r) ** -n) / r : tra * n;
    const tran = co / .3 * .7, cham = vay > tran; vay = Math.min(vay, tran);
    const gia = (co + vay) / 1.0065, tt = gop(vay, r, n);
    const giaTron = gia >= 1e7 ? Math.floor(gia / 1e7) * 1e7 : Math.round(gia);
    const vayTron = Math.round(vay);
    const rawTuoi = (M.tuoi?.value || '').trim();
    const tuoiHopLe = /^\d+$/.test(rawTuoi) && +rawTuoi >= 18 && +rawTuoi <= 85;
    const ghi = cham
      ? 'Mức này bị giới hạn bởi vốn tự có: công cụ lấy phần vay tối đa 70% giá nhà.'
      : du <= 0
        ? 'Chi tiêu đang bằng hoặc cao hơn thu nhập nên chưa tính phần vay.'
        : 'Đã chừa sẵn khoảng 0,65% giá nhà cho lệ phí trước bạ và công chứng.';

    capNhatNutThuePhi(giaTron);
    capNhatNutTinhVay(giaTron > 0 && vayTron > 0 ? {
      gia: giaTron,
      vay: vayTron,
      tuoi: tuoiHopLe ? rawTuoi : '',
      lai: Number(laiVal.toFixed(4)),
      nam: Number(namVal.toFixed(2)),
      nh: !laCheDoSauUuDai && tuDongLai && uuDaiHienTai ? uuDaiHienTai.bank : '',
      uudai: !laCheDoSauUuDai && tuDongLai && uuDaiHienTai?.months ? uuDaiHienTai.months : null,
      sau: laCheDoSauUuDai
    } : null);

    const nhText = laCheDoSauUuDai
      ? `Lãi sau ưu đãi (${p1(laiVal, 2)}%/năm)`
      : uuDaiHienTai
        ? `${uuDaiHienTai.bank} (${p1(laiVal, 2)}%/năm${uuDaiHienTai.thoiGianText ? ` trong ${uuDaiHienTai.thoiGianText}` : ''})`
        : `Tự nhập (${p1(laiVal, 2)}%/năm)`;
    const tyleText = M.tyle.selectedOptions?.[0]?.textContent?.trim() || `${p1(tl * 100, 0)}% thu nhập`;

    capNhatNutCopy(giaTron > 0 ? [
      'Tóm tắt dự toán mua nhà phù hợp',
      `• Giá nhà phù hợp: ${chu(giaTron)}`,
      `• Vốn tự có: ${dinhDangTien(co)}`,
      `• Thu nhập / Chi tiêu: ${vnd(thu)} / ${vnd(chi)} mỗi tháng`,
      `• Mức trả nợ tối đa: ${tyleText}`,
      tuoiHopLe && `• Tuổi người vay: ${rawTuoi} tuổi`,
      `• Lãi suất tính toán: ${nhText}`,
      `• Thời hạn vay: ${p1(namVal, 2)} năm`,
      `• Số tiền cần vay: ${vnd(vay)}`,
      `• Trả ngân hàng mỗi tháng: ${vnd(tt)} (${thu ? p1(tt / thu * 100, 0) : 0}% thu nhập)`,
      `• Còn lại mỗi tháng: ${vnd(du - tt)}`,
      ghi && `• Ghi chú: ${ghi}`,
      'Nguồn: https://tuanhaonhadat.github.io/congcu/muanhaphuhop/'
    ].filter(Boolean).join('\n') : '');

    capNhatNutCopyLink(giaTron > 0 ? taoLinkChiaSe({
      co,
      thu,
      chi,
      tyle: M.tyle.value,
      tuoi: tuoiHopLe ? rawTuoi : '',
      lai: Number(laiVal.toFixed(4)),
      nam: Number(namVal.toFixed(2)),
      sau: laCheDoSauUuDai ? '1' : '',
      nh: !laCheDoSauUuDai && tuDongLai && uuDaiHienTai ? uuDaiHienTai.bank : ''
    }) : '');

    ra(
      chu(giaTron) || '0 đ',
      [
        nhanUuDai(),
        ['Số tiền cần vay', vnd(vay)],
        ['Trả ngân hàng mỗi tháng', vnd(tt)],
        ['Phần trả nợ trên thu nhập', thu ? p1(tt / thu * 100, 0) + '%' : '0%'],
        ['Còn lại mỗi tháng', vnd(du - tt)]
      ],
      ghi
    );
  },
  thue() {
    const hd =
