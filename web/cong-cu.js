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
    const hd = tien(M.gia), nn = tien(M.nhanuoc), g = Math.max(hd, nn); let tb = Math.min(g * .005, 5e8), giam = 0;
    if (M.dientu?.checked) { giam = Math.min(tb * .1, 12650000); tb -= giam; }
    const B = [[5e7, 0, 5e4, 0], [1e8, 0, 1e5, 0], [1e9, 0, 0, .001], [3e9, 1e9, 1e6, .0006], [5e9, 3e9, 22e5, .0005], [1e10, 5e9, 32e5, .0004], [1e11, 1e10, 52e5, .0003], [Infinity, 1e11, 322e5, .0002]].find(b => g <= b[0]);
    const cc = g ? Math.min(7e7, B[2] + (g - B[1]) * B[3]) : 0, tn = M.mien?.checked ? 0 : g * .02, trathay = Boolean(M.trathay?.checked), mua = tb + cc + (trathay ? tn : 0);
    const ghi = nn > hd
      ? 'Giá Nhà nước cao hơn giá mua nên thuế, phí tính theo giá Nhà nước.'
      : trathay ? '' : 'Thuế thu nhập cá nhân thường do bên bán nộp nên không cộng vào tổng của bên mua.';

    capNhatNutCopy(g > 0 ? [
      'Tóm tắt thuế, phí mua nhà',
      `• Giá mua trên hợp đồng: ${dinhDangTien(hd)}`,
      nn > 0 && `• Giá Nhà nước: ${dinhDangTien(nn)}`,
      nn > hd && `• Giá tính thuế, phí: ${dinhDangTien(g)}`,
      `• Tổng thuế, phí bên mua trả: ${vnd(mua)}`,
      `• Lệ phí trước bạ: ${vnd(tb)}${giam ? ` (đã giảm 10%: ${vnd(giam)})` : ''}`,
      `• Phí công chứng: ${vnd(cc)}`,
      `• Thuế thu nhập cá nhân (${trathay ? 'bên mua trả' : 'bên bán nộp'}): ${M.mien?.checked ? '0 đ (được miễn)' : vnd(tn)}`,
      `• Giá mua cộng phần bên mua trả: ${vnd(hd + mua)}`,
      ghi && `• Ghi chú: ${ghi}`,
      'Nguồn: https://tuanhaonhadat.github.io/congcu/thuephi/'
    ].filter(Boolean).join('\n') : '');

    capNhatNutCopyLink(g > 0 ? taoLinkChiaSe({
      gia: hd,
      nhanuoc: nn,
      dientu: M.dientu?.checked ? '1' : '0',
      mien: M.mien?.checked ? '1' : '0',
      trathay: trathay ? '1' : '0'
    }) : '');

    ra(
      vnd(mua),
      [['Lệ phí trước bạ', vnd(tb)], giam && ['Đã giảm 10% trước bạ', vnd(giam)], ['Phí công chứng', vnd(cc)], [`Thuế thu nhập cá nhân (${trathay ? 'bên mua trả' : 'bên bán nộp'})`, vnd(tn)], ['Giá mua cộng phần bên mua trả', vnd(hd + mua)]],
      ghi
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

if (laTrangVay) {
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
  if (!hop && coLocLaiSuat) {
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

const hienThongBaoLoi = text => {
  const hop = layHopUuDai();
  if (!hop) return;
  hop.hidden = false;
  hop.classList.add('loi');
  const sp = document.createElement('span');
  sp.textContent = text;
  hop.replaceChildren(sp);
};

const sapXepGoi = (a, b) => a.rate - b.rate || (b.maxNam || 0) - (a.maxNam || 0) || (b.months || 0) - (a.months || 0);

// Chọn tối đa 3 ngân hàng sát độ tuổi nhất (mỗi ngân hàng lấy mức thấp nhất khớp tuổi)
const taoDanhSachGoiNut = (hopLe, chonMacDinh) => {
  const theoNH = new Map();
  hopLe.slice().sort(sapXepGoi).forEach(g => {
    if (!theoNH.has(g.bank)) theoNH.set(g.bank, g);
  });

  const dsDuyNhat = [...theoNH.values()];
  const daChon = [];
  const them = g => {
    if (g && daChon.length < SO_GOI_NGAN_HANG && !daChon.includes(g)) daChon.push(g);
  };

  them(chonMacDinh);
  dsDuyNhat.filter(g => g.isAgePromo).forEach(them);
  dsDuyNhat.forEach(them);

  return daChon.sort(sapXepGoi);
};

const apDungTheoTuoi = (capNhatSo, laBlur = false) => {
  if (!coLocLaiSuat) return;

  const badAge = Boolean(M.tuoi?.validity?.badInput);
  const raw = (M.tuoi?.value || '').trim();
  if (badAge) {
    if (laBlur) hienThongBaoLoi('Nhập số tuổi từ 18 đến 85 để tự lọc ưu đãi theo độ tuổi.');
    return;
  }

  if (!bangLai?.length) {
    if (loiTaiBang && raw !== '') {
      hienThongBaoLoi('Chưa tải được bảng lãi suất tự động. Bạn vẫn có thể tự nhập lãi suất và thời hạn bên dưới.');
    }
    return;
  }

  const coTuoi = raw !== '';
  const tuoiHopLe = !coTuoi || (/^\d+$/.test(raw) && +raw >= 18 && +raw <= 85);
  const tuoi = coTuoi && tuoiHopLe ? +raw : null;

  if (coTuoi && !tuoiHopLe) {
    // Tránh nháy lỗi khi mới gõ 1 chữ số (ví dụ đang gõ "2" của "28")
    if (laBlur || raw.length >= 2) {
      hienThongBaoLoi('Nhập số tuổi từ 18 đến 85 để tự lọc ưu đãi theo độ tuổi.');
    }
    return;
  }

  const khopTuoi = g => g.isOther
    ? !g.excludeRanges.some(([a, b]) => tuoi >= a && tuoi <= b)
    : (tuoi >= g.minAge && tuoi <= g.maxAge);

  const dsLoc = tuoi !== null
    ? bangLai.filter(khopTuoi)
    : bangLai.filter(g => !g.isAgePromo);
  const hopLe = dsLoc.length ? dsLoc : bangLai;

  const chonMacDinh = hopLe.slice().sort(sapXepGoi)[0];
  if (!chonMacDinh) return;

  if (goiDangChon && !hopLe.includes(goiDangChon)) goiDangChon = null;
  const chon = goiDangChon || chonMacDinh;
  const mucSauUuDai = layMucLaiSauUuDai();

  const namApDung = chon.maxNam || namMacDinh;
  const uuDaiApDung = chon.months || uudaiMacDinh;

  if (capNhatSo) {
    if (laCheDoSauUuDai) {
      if (oLaiChinh) {
        oLaiChinh.value = String(Number(mucSauUuDai.toFixed(4)));
        oLaiChinh.setCustomValidity('');
      }
      if (laTrangVay && M.uudai) {
        M.uudai.value = '0';
        M.uudai.setCustomValidity('');
      }
      uuDaiHienTai = null;
    } else {
      if (tuDongLai && oLaiChinh) {
        oLaiChinh.value = String(chon.rate);
        oLaiChinh.setCustomValidity('');
        uuDaiHienTai = chon;
      } else if (!tuDongLai) {
        uuDaiHienTai = null;
      }
      if (tuDongNam && M.nam) {
        M.nam.value = String(namApDung);
        M.nam.setCustomValidity('');
      }
      if (laTrangVay && tuDongUuDai && M.uudai) {
        M.uudai.value = String(uuDaiApDung);
        M.uudai.setCustomValidity('');
      }
    }
  }

  const tenThang = thangBang ? ` (${thangBang})` : '';
  ganGhiChuNho(
    oLaiChinh,
    laCheDoSauUuDai
      ? (laTrangVay
          ? `Đang tính cả khoản vay theo lãi sau ưu đãi (${p1(mucSauUuDai, 2)}%/năm).`
          : `Đang tính theo lãi sau ưu đãi (${p1(mucSauUuDai, 2)}%/năm).`)
      : tuDongLai
        ? `Tự lấy ưu đãi ${chon.bank}${tenThang}.`
        : 'Bạn đang tự nhập mức lãi suất.'
  );
  ganGhiChuNho(
    M.nam,
    tuDongNam
      ? (laCheDoSauUuDai
          ? 'Giữ nguyên thời hạn vay để dễ so sánh với các gói ưu đãi.'
          : (chon.maxNam
              ? `Tự lấy hạn tối đa ${chon.maxNam} năm của ${chon.bank}.`
              : `Tạm đặt ${namMacDinh} năm (bảng chưa ghi hạn tối đa của ${chon.bank}).`))
      : 'Bạn đang tự nhập thời hạn vay.'
  );
  if (laTrangVay) {
    ganGhiChuNho(
      M.uudai,
      laCheDoSauUuDai
        ? 'Đặt 0 tháng để bỏ giai đoạn ưu đãi.'
        : tuDongUuDai
          ? (chon.months
              ? `Tự lấy ${chon.months} tháng ưu đãi của ${chon.bank}.`
              : `Tạm đặt ${uudaiMacDinh} tháng (bảng chưa ghi thời gian ưu đãi của ${chon.bank}).`)
          : 'Bạn đang tự nhập thời gian ưu đãi.'
    );
    ganGhiChuNho(
      M.lai2,
      laCheDoSauUuDai
        ? 'Nút "Lãi sau ưu đãi" lấy theo mức này.'
        : (tuDongLai && /sau ưu đãi|sau cố định|thả nổi|biên độ|lãi cơ sở/i.test(chon.note)
            ? 'Xem ghi chú lãi sau ưu đãi trong khung phía trên.'
            : 'Nút "Lãi sau ưu đãi" lấy theo mức này.')
    );
  }

  const hop = layHopUuDai();
  if (!hop) return;
  hop.hidden = false;
  hop.classList.remove('loi');

  const tieuDe = document.createElement('div');
  tieuDe.className = 'tieu-de-uudai';
  const strong = document.createElement('strong');
  strong.textContent = tuoi !== null ? `Chọn nhanh cho tuổi ${tuoi}` : 'Chọn nhanh gói lãi suất';
  const link = document.createElement('a');
  link.href = '/congcu/laisuat/';
  link.textContent = `Xem bảng lãi suất${tenThang} →`;
  tieuDe.append(strong, link);

  const thanhNut = document.createElement('div');
  thanhNut.className = 'nut-uudai';
  thanhNut.setAttribute('role', 'group');
  thanhNut.setAttribute('aria-label', 'Chọn nhanh ngân hàng và mức lãi sau ưu đãi');

  const dsNutGoi = taoDanhSachGoiNut(hopLe, chonMacDinh);
  dsNutGoi.forEach(g => {
    const btn = document.createElement('button');
    const dangChon = !laCheDoSauUuDai && tuDongLai && uuDaiHienTai === g;
    btn.type = 'button';
    btn.className = dangChon ? 'nut-goi dang-chon' : 'nut-goi';
    btn.setAttribute('aria-pressed', dangChon ? 'true' : 'false');
    btn.textContent = `${g.bank} ${p1(g.rate, 2)}%${g.thoiGianText ? ` (${g.thoiGianText})` : ''}`;
    btn.addEventListener('click', () => {
      mucLaiSauUrl = null;
      goiDangChon = g;
      laCheDoSauUuDai = false;
      tuDongLai = true;
      tuDongNam = true;
      tuDongUuDai = true;
      apDungTheoTuoi(true);
      m();
    });
    thanhNut.append(btn);
  });

  const nutSauUuDai = document.createElement('button');
  nutSauUuDai.type = 'button';
  nutSauUuDai.className = laCheDoSauUuDai ? 'nut-goi an-toan dang-chon' : 'nut-goi an-toan';
  nutSauUuDai.setAttribute('aria-pressed', laCheDoSauUuDai ? 'true' : 'false');
  nutSauUuDai.textContent = `Lãi sau ưu đãi ${p1(mucSauUuDai, 2)}%`;
  nutSauUuDai.addEventListener('click', () => {
    laCheDoSauUuDai = true;
    goiDangChon = null;
    tuDongLai = false;
    apDungTheoTuoi(true);
    m();
  });
  thanhNut.append(nutSauUuDai);

  const chiTiet = document.createElement('div');
  chiTiet.className = 'ct-uudai';
  const dong = [];

  if (laCheDoSauUuDai) {
    dong.push(['b', `Đang tính theo lãi sau ưu đãi ${p1(mucSauUuDai, 2)}%/năm${laTrangVay ? ' (áp dụng cho toàn bộ thời hạn vay)' : ''}.`]);
    dong.push(['span', `Thời hạn đang giữ ${M.nam?.value || namMacDinh} năm để bạn so sánh trực tiếp với các nút ưu đãi ngân hàng.`]);
  } else if (tuDongLai) {
    const phan = [
      `Đang chọn${tuoi !== null ? ` (${tuoi} tuổi)` : ''}: ${chon.bank} — ${dinhDangKhoangLai(chon)}`,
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
      const totNhatTuoi = bangLai.filter(g => g.isAgePromo).sort(sapXepGoi)[0];
      if (totNhatTuoi && totNhatTuoi.rate < chon.rate) {
        dong.push(['span', `Nhập tuổi để mở thêm ưu đãi riêng (thấp nhất hiện là ${totNhatTuoi.bank} ${p1(totNhatTuoi.rate, 2)}%/năm cho ${totNhatTuoi.ageText}).`]);
      }
    }
  } else {
    const laiTuNhap = parseSoThapPhan(oLaiChinh?.value);
    dong.push(['b', Number.isFinite(laiTuNhap) && laiTuNhap >= 0
      ? `Đang dùng lãi suất bạn tự nhập (${p1(laiTuNhap, 2)}%/năm).`
      : 'Lãi suất bạn nhập chưa hợp lệ (ví dụ: 5,79 hoặc 5.79).']);
    dong.push(['span', 'Bấm một nút ngân hàng bên trên hoặc nhập lại để đổi mức lãi suất.']);
  }

  if (tuoi !== null) {
    const namHienTai = sole(M.nam);
    if (namHienTai > 0 && tuoi + namHienTai > 70) {
      dong.push(['span', `Lưu ý: khi hết hạn vay bạn khoảng ${Math.round(tuoi + namHienTai)} tuổi, ngân hàng thực tế có thể giảm thời hạn vay.`]);
    }
  }

  dong.forEach(([tag, text]) => {
    const el = document.createElement(tag);
    el.textContent = text;
    chiTiet.append(el);
  });

  const nodes = [tieuDe, thanhNut, chiTiet];
  const canNutApLai = laCheDoSauUuDai || !tuDongLai || !tuDongNam || (laTrangVay && !tuDongUuDai) || (goiDangChon && goiDangChon !== chonMacDinh);
  if (canNutApLai) {
    const nutApLai = document.createElement('button');
    nutApLai.type = 'button';
    nutApLai.className = 'chip1';
    nutApLai.textContent = 'Áp lại ưu đãi tự động';
    nutApLai.addEventListener('click', () => {
      mucLaiSauUrl = null;
      goiDangChon = null;
      laCheDoSauUuDai = false;
      tuDongLai = true;
      tuDongNam = true;
      tuDongUuDai = true;
      apDungTheoTuoi(true);
      m();
    });
    nodes.push(nutApLai);
  }

  hop.replaceChildren(...nodes);
};

const napBangLaiSuat = async () => {
  if (!coLocLaiSuat) return;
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

  if (coLocLaiSuat && goiTuUrl) {
    const hint = goiTuUrl;
    goiTuUrl = null;
    if (!hint.sau && hint.nh) {
      const tuoiRaw = (M.tuoi?.value || '').trim();
      const tuoi = /^\d+$/.test(tuoiRaw) && +tuoiRaw >= 18 && +tuoiRaw <= 85 ? +tuoiRaw : null;
      const dsLoc = tuoi !== null
        ? bangLai.filter(g => g.isOther
            ? !g.excludeRanges.some(([a, b]) => tuoi >= a && tuoi <= b)
            : (tuoi >= g.minAge && tuoi <= g.maxAge))
        : bangLai.filter(g => !g.isAgePromo);
      const hopLe = dsLoc.length ? dsLoc : bangLai;
      const khop = hopLe.find(g =>
        g.bank === hint.nh &&
        (hint.lai === null || Math.abs(g.rate - hint.lai) < 1e-4) &&
        (!laTrangVay || hint.uudai === null || (g.months || uudaiMacDinh) === hint.uudai)
      ) || hopLe.find(g =>
        g.bank === hint.nh &&
        (hint.lai === null || Math.abs(g.rate - hint.lai) < 1e-4)
      );
      if (khop) {
        goiDangChon = khop;
        uuDaiHienTai = khop;
        tuDongLai = true;
        tuDongNam = hint.nam === null || Math.abs(hint.nam - (khop.maxNam || namMacDinh)) < 1e-4;
        if (laTrangVay) {
          tuDongUuDai = hint.uudai === null || hint.uudai === (khop.months || uudaiMacDinh);
        }
      }
    }
  }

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

const apDungUrlBanDau = () => {
  const q = new URLSearchParams(location.search);
  const giaUrl = docTienUrl(q.get('gia'));

  if (laTrangThue) {
    if (q.has('gia')) datTienInput(M.gia, giaUrl);
    if (q.has('nhanuoc')) datTienInput(M.nhanuoc, docTienUrl(q.get('nhanuoc')));
    ['dientu', 'mien', 'trathay'].forEach(ten => {
      const v = q.get(ten);
      if (M[ten] && (v === '1' || v === '0')) M[ten].checked = v === '1';
    });
    return;
  }

  if (laTrangMua) {
    const coUrl = docTienUrl(q.get('co'));
    const thuUrl = docTienUrl(q.get('thu'));
    const chiUrl = docTienUrl(q.get('chi'));
    const tyleUrl = (q.get('tyle') || '').trim();
    const tuoiRaw = (q.get('tuoi') || '').trim();
    const coTuoiUrl = /^\d+$/.test(tuoiRaw) && +tuoiRaw >= 18 && +tuoiRaw <= 85;
    const laiUrl = parseSoThapPhan(q.get('lai'));
    const coLaiUrl = Number.isFinite(laiUrl) && laiUrl >= 0 && laiUrl < 50;
    const namUrl = parseSoThapPhan(q.get('nam'));
    const coNamUrl = Number.isFinite(namUrl) && namUrl > 0 && namUrl <= 45;
    const nhUrl = (q.get('nh') || '').trim();
    const sauUrl = q.get('sau') === '1';

    if (q.has('co')) datTienInput(M.co, coUrl);
    if (q.has('thu')) datTienInput(M.thu, thuUrl);
    if (q.has('chi')) datTienInput(M.chi, chiUrl);
    if (tyleUrl && M.tyle && [...M.tyle.options].some(o => o.value === tyleUrl)) {
      M.tyle.value = tyleUrl;
    }
    if (coTuoiUrl && M.tuoi) M.tuoi.value = tuoiRaw;

    if (sauUrl) {
      laCheDoSauUuDai = true;
      tuDongLai = false;
      tuDongNam = false;
      const mucSau = coLaiUrl ? Number(laiUrl.toFixed(4)) : Number(laiSauMacDinh.toFixed(4));
      mucLaiSauUrl = mucSau;
      if (M.lai) M.lai.value = String(mucSau);
      if (coNamUrl && M.nam) M.nam.value = String(Number(namUrl.toFixed(2)));
      goiTuUrl = {sau: true};
    } else if (coLaiUrl || coNamUrl || nhUrl) {
      // Khóa tạm cờ tự động để napBangLaiSuat() không ghi đè dữ liệu mang theo link
      tuDongLai = false;
      tuDongNam = false;
      if (coLaiUrl && M.lai) M.lai.value = String(Number(laiUrl.toFixed(4)));
      if (coNamUrl && M.nam) M.nam.value = String(Number(namUrl.toFixed(2)));
      goiTuUrl = {
        sau: false,
        nh: nhUrl,
        lai: coLaiUrl ? laiUrl : null,
        nam: coNamUrl ? namUrl : null,
        uudai: null
      };
    }
    return;
  }

  if (!laTrangVay) {
    if (Number.isFinite(giaUrl) && giaUrl > 0 && M.gia) datTienInput(M.gia, giaUrl);
    return;
  }

  const vayUrl = docTienUrl(q.get('vay'));
  const cachUrl = (q.get('cach') || '').trim();
  const tuoiRaw = (q.get('tuoi') || '').trim();
  const coTuoiUrl = /^\d+$/.test(tuoiRaw) && +tuoiRaw >= 18 && +tuoiRaw <= 85;
  const laiUrl = parseSoThapPhan(q.get('lai'));
  const coLaiUrl = Number.isFinite(laiUrl) && laiUrl >= 0 && laiUrl < 50;
  const lai2Url = parseSoThapPhan(q.get('lai2'));
  const coLai2Url = Number.isFinite(lai2Url) && lai2Url >= 0 && lai2Url < 50;
  const namUrl = parseSoThapPhan(q.get('nam'));
  const coNamUrl = Number.isFinite(namUrl) && namUrl > 0 && namUrl <= 45;
  const uudaiUrl = parseSoThapPhan(q.get('uudai'));
  const coUuDaiUrl = Number.isFinite(uudaiUrl) && uudaiUrl >= 0;
  const nhUrl = (q.get('nh') || '').trim();
  const sauUrl = q.get('sau') === '1';

  const coThamSoLai = coLaiUrl || coLai2Url || coNamUrl || coUuDaiUrl || Boolean(nhUrl) || sauUrl;

  if (cachUrl === 'giam' || cachUrl === 'deu') {
    const radio = M.querySelector(`input[name="cach"][value="${cachUrl}"]`);
    if (radio) radio.checked = true;
  }
  if (coTuoiUrl && M.tuoi) M.tuoi.value = tuoiRaw;

  if (sauUrl) {
    laCheDoSauUuDai = true;
    tuDongLai = false;
    tuDongNam = false;
    tuDongUuDai = false;
    const mucSau = coLai2Url
      ? Number(lai2Url.toFixed(4))
      : coLaiUrl
        ? Number(laiUrl.toFixed(4))
        : Number(laiSauMacDinh.toFixed(4));
    M.lai1.value = String(mucSau);
    M.lai2.value = String(mucSau);
    M.uudai.value = '0';
    if (coNamUrl) M.nam.value = String(Number(namUrl.toFixed(2)));
    goiTuUrl = {sau: true};
  } else if (coThamSoLai) {
    // Khóa tạm cờ tự động để napBangLaiSuat() không ghi đè dữ liệu mang từ trang trước / link
    tuDongLai = false;
    tuDongNam = false;
    tuDongUuDai = false;
    if (coLaiUrl) M.lai1.value = String(Number(laiUrl.toFixed(4)));
    if (coLai2Url) M.lai2.value = String(Number(lai2Url.toFixed(4)));
    if (coNamUrl) M.nam.value = String(Number(namUrl.toFixed(2)));
    if (coUuDaiUrl) M.uudai.value = String(Math.round(uudaiUrl));
    goiTuUrl = {
      sau: false,
      nh: nhUrl,
      lai: coLaiUrl ? laiUrl : null,
      nam: coNamUrl ? namUrl : null,
      uudai: coUuDaiUrl ? Math.round(uudaiUrl) : null
    };
  }

  if (q.has('gia') && Number.isFinite(giaUrl) && giaUrl >= 0 && M.gia) {
    datTienInput(M.gia, giaUrl);
  }
  if (q.has('vay') && Number.isFinite(vayUrl) && vayUrl >= 0 && M.vay) {
    const giaHienTai = tien(M.gia);
    const vayAp = giaHienTai > 0 ? Math.min(vayUrl, giaHienTai) : vayUrl;
    datTienInput(M.vay, vayAp);
  }
};

const onSua = e => {
  if (coLocLaiSuat && e.isTrusted) {
    if (e.target === M.tuoi) {
      goiTuUrl = null;
      mucLaiSauUrl = null;
      goiDangChon = null;
      laCheDoSauUuDai = false;
      tuDongLai = true;
      tuDongNam = true;
      tuDongUuDai = true;
      apDungTheoTuoi(true, false);
    } else if (e.target === oLaiChinh) {
      goiTuUrl = null;
      mucLaiSauUrl = null;
      oLaiChinh.setCustomValidity('');
      goiDangChon = null;
      laCheDoSauUuDai = false;
      tuDongLai = false;
      uuDaiHienTai = null;
      apDungTheoTuoi(false);
    } else if (e.target === M.nam) {
      goiTuUrl = null;
      M.nam.setCustomValidity('');
      tuDongNam = false;
      apDungTheoTuoi(false);
    } else if (laTrangVay && e.target === M.uudai) {
      goiTuUrl = null;
      M.uudai.setCustomValidity('');
      tuDongUuDai = false;
      if (laCheDoSauUuDai && sole(M.uudai) > 0) laCheDoSauUuDai = false;
      apDungTheoTuoi(false);
    } else if (laTrangVay && e.target === M.lai2) {
      goiTuUrl = null;
      M.lai2.setCustomValidity('');
      if (laCheDoSauUuDai && Math.abs(sole(M.lai2) - sole(M.lai1)) > 1e-6) laCheDoSauUuDai = false;
      apDungTheoTuoi(false);
    }
  }
  m();
};

if (coLocLaiSuat) {
  M.tuoi?.addEventListener('blur', () => apDungTheoTuoi(false, true));
  oLaiChinh?.addEventListener('blur', () => kiemTraSoLeKhiBlur(oLaiChinh, 'Lãi suất', true));
  M.nam?.addEventListener('blur', () => kiemTraSoLeKhiBlur(M.nam, 'Thời hạn vay', false));
  if (laTrangVay) {
    M.uudai?.addEventListener('blur', () => kiemTraSoLeKhiBlur(M.uudai, 'Thời gian ưu đãi', true));
    M.lai2?.addEventListener('blur', () => kiemTraSoLeKhiBlur(M.lai2, 'Lãi sau ưu đãi', true));
  }
}

M.addEventListener('input', onSua);
M.addEventListener('change', onSua);
apDungUrlBanDau();
m();
napBangLaiSuat();
})();
