(() => {
const $ = s => document.querySelector(s), M = document.querySelector('.may form'); if (!M) return;
const vnd = n => Math.round(n).toLocaleString('vi-VN') + ' đ', p1 = (n, d = 2) => n.toLocaleString('vi-VN', { maximumFractionDigits: d });
const chu = n => n >= 1e9 ? p1(n / 1e9, 3) + ' tỷ' : n >= 1e6 ? p1(n / 1e6, 1) + ' triệu' : n ? vnd(n) : '';
const tien = o => +String(o?.value || '').replace(/\D/g, '') || 0;
const sole = o => parseFloat(String(o?.value || '').replace(',', '.')) || 0;
const dinhDangSoNhap = (el, n) => el?.type === 'number' ? String(n) : String(n).replace('.', ',');

// Phi cong chung theo Thong tu 257/2016/TT-BTC: mua ban tinh tren gia nha, the chap tinh tren so tien vay
const phiCongChung = g => {
  const B = [[5e7, 0, 5e4, 0], [1e8, 0, 1e5, 0], [1e9, 0, 0, .001], [3e9, 1e9, 1e6, .0006], [5e9, 3e9, 22e5, .0005], [1e10, 5e9, 32e5, .0004], [1e11, 1e10, 52e5, .0003], [Infinity, 1e11, 322e5, .0002]].find(b => g <= b[0]);
  return g ? Math.min(7e7, B[2] + (g - B[1]) * B[3]) : 0;
};
// Dang ky the chap nha va dat cua ca nhan o TP.HCM (Nghi quyet 01/2023/NQ-HDND): 800.000 mot ho so, 60.000 mot thua
const DANG_KY_THE_CHAP = 860000;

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

const capNhatTien = o => {
  if (!o) return;
  const n = tien(o);
  o.value = n ? n.toLocaleString('vi-VN') : '';
  const s = o.closest('label')?.querySelector('small[data-chu]');
  if (s) s.textContent = chu(n);
};

M.querySelectorAll('[data-tien]').forEach(o => {
  o.addEventListener('input', () => capNhatTien(o));
  capNhatTien(o);
});
M.addEventListener('submit', e => e.preventDefault());

const gop = (v, r, n) => r ? v * r / (1 - (1 + r) ** -n) : v / n;

// Tinh lich tra no. k > 0: tra het phan con lai o cuoi thang k
const tinhNo = ({ vay, n, n1, r1, r2, deu, k }) => {
  const het = k > 0 && k < n ? k : n, nam = [];
  let du = vay, tong = 0, dau = 0, sau = 0, g = 0, l = 0, tra = 0, conNo = 0;
  for (let i = 0; i < het; i++) {
    const r = i < n1 ? r1 : r2;
    if (i === 0 || i === n1) tra = gop(du, r, n - i);
    const lai = du * r;
    let goc = i === n - 1 ? du : deu ? tra - lai : vay / n;
    if (!i) dau = goc + lai;
    if (i === n1) sau = goc + lai;
    du -= goc;
    if (i === het - 1 && het < n) { conNo = Math.max(0, du); goc += conNo; du = 0; }
    tong += lai; g += goc; l += lai;
    if ((i + 1) % 12 === 0 || i === het - 1) {
      nam.push([Math.ceil((i + 1) / 12), g, l, Math.max(0, du)]);
      g = l = 0;
    }
  }
  return { dau, sau, tong, nam, conNo, het };
};

// Chia se he thong + sao chep du phong (dung chung.js neu co, van chay doc lap neu chua cap nhat)
const saoChep = async text => {
  if (typeof window.saoChepNoiDung === 'function') return window.saoChepNoiDung(text);
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:0;left:-9999px;opacity:0';
      document.body.append(ta);
      ta.focus({ preventScroll: true });
      ta.select();
      ta.setSelectionRange(0, text.length);
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch {
      return false;
    }
  }
};

const chiaSe = async text => {
  if (typeof window.chiaSeNoiDung === 'function') return window.chiaSeNoiDung(text);
  const data = { text };
  let coTheChiaSe = typeof navigator.share === 'function';
  if (coTheChiaSe && typeof navigator.canShare === 'function') {
    try { coTheChiaSe = navigator.canShare(data); } catch { coTheChiaSe = false; }
  }
  if (coTheChiaSe) {
    try {
      await navigator.share(data);
      return 'shared';
    } catch (err) {
      if (err?.name === 'AbortError') return 'cancelled';
    }
  }
  return (await saoChep(text)) ? 'copied' : 'manual';
};

// Trang thai dong bo bang lai suat tu /congcu/laisuat/
let uuDaiHienTai = null, goiDangChon = null, khoaGoiTuUrl = '';
let tuDongLai = true, tuDongNam = true, tuDongUuDai = true;
let bangLai = null, thangBang = '';
// nganHang: ngan hang nguoi dung da chon, giu nguyen khi doi so nam, doi tuoi. goiXaHoi: goi chi cho nha o xa hoi, khong ap cho nha pho
let nganHang = '', goiXaHoi = [], vonGiu = false;

// true = khi trang khong co o tuoi thi lay muc thap nhat toan bang (vd: Techcombank 3,99% <= 30 tuoi)
// false = chi lay goi dai tra khong gioi han tuoi (vd: SHB 5,79%)
const MAC_DINH_LAY_GOI_TUOI = true;

const mode = M.dataset.may;
const laCongCuVay = mode === 'mua' || mode === 'vay';
// Trang Mua nha tinh theo lai sau uu dai (o lai, mac dinh 13%), uu dai ngan hang chi de tham khao nen khong ghi vao o do
const oLai = mode === 'vay' ? M.lai1 : null;
const oUuDai = mode === 'vay' ? M.uudai : null;
const namMacDinh = laCongCuVay
  ? Math.min(45, Math.max(1, Math.round(parseFloat(String(M.nam?.defaultValue || M.nam?.value || 25).replace(',', '.')) || 25)))
  : 25;
const uudaiMacDinh = oUuDai
  ? Math.max(0, Math.round(parseFloat(String(oUuDai.defaultValue || oUuDai.value || 12).replace(',', '.')) || 12))
  : 12;

const khoaGoi = g => `${g.bank}|${g.rate}|${g.months || 0}|${g.isAgePromo ? g.maxAge : 'all'}`;

const capNhatLinkThuePhi = () => {
  const linkTp = $('#nut-thuephi');
  if (!linkTp || !M.gia) return;
  const gia = tien(M.gia);
  linkTp.href = gia > 0 ? `/congcu/thuephi/?gia=${gia}` : '/congcu/thuephi/';
};

// Gan toan bo so lieu da tinh tu trang Mua nha phu hop sang nut "Tinh tiep khoan vay"
const capNhatLinkTinhVay = ({ gia, vay, tuoi, nam, lai, goi }) => { // lai: muc sau uu dai
  const linkVay = document.querySelector('.kq a[href^="/congcu/tinhvay/"]');
  if (!linkVay) return;
  const u = new URL('/congcu/tinhvay/', location.origin);
  const q = u.searchParams;
  if (gia > 0) q.set('gia', String(Math.round(gia)));
  if (vay > 0) q.set('vay', String(Math.round(vay)));
  if (tuoi) q.set('tuoi', String(tuoi));
  if (nam > 0) q.set('nam', String(nam));
  if (lai !== '' && lai != null && Number.isFinite(+lai) && +lai >= 0) q.set('lai2', String(lai));
  if (goi) q.set('goi', khoaGoi(goi));
  linkVay.href = u.pathname + (q.toString() ? '?' + q.toString() : '');
};

// Dong bo 3 dieu kien giam 10% le phi truoc ba qua VNeID
const dkVneid = () => [...M.querySelectorAll('input[data-dk-vneid]')];
const capNhatTrangThaiVneid = () => {
  const ds = dkVneid();
  const oChinh = M.dientu;
  if (!ds.length || !oChinh) return;
  const daDat = ds.filter(x => x.checked).length;
  const du = daDat === ds.length;
  oChinh.checked = du;
  const ket = $('#ket-vneid');
  if (ket) {
    ket.className = 'ket-vneid ' + (du ? 'dat' : 'chua');
    ket.textContent = du
      ? '✓ Đủ cả 3 điều kiện — đã tự động tick chọn giảm 10% lệ phí trước bạ (tối đa 12,65 triệu đ).'
      : `Đã đạt ${daDat}/${ds.length} điều kiện. Cần tick đủ cả 3 mục trên để được tự động chọn giảm 10%.`;
  }
};

const MAY = {
  vay() {
    const gia = tien(M.gia);
    const rawVay = tien(M.vay);
    const biChan = gia > 0 && rawVay > gia;
    const vay = gia > 0 ? Math.min(rawVay, gia) : rawVay;
    const n = Math.round(sole(M.nam) * 12);
    const n1 = Math.min(Math.max(0, Math.round(sole(M.uudai))), n);
    const r1 = Math.max(0, sole(M.lai1)) / 1200;
    const r2 = Math.max(0, sole(M.lai2)) / 1200;
    const deu = M.cach?.value === 'deu';
    const k = Math.round(sole(M.tra) * 12), phi = Math.min(10, Math.max(0, sole(M.phi)));

    capNhatLinkThuePhi();
    const tiep = $('[data-tinhtiep]');
    if (tiep) tiep.href = layLinkSoLieu('/congcu/tinhvay/').replace(location.origin, '');

    const tyle = $('#tyle');
    if (tyle) {
      tyle.textContent = gia
        ? `${chu(vay)}, bằng ${p1(vay / gia * 100, 0)}% giá nhà${biChan ? ' (đã giới hạn bằng giá nhà)' : ''}`
        : chu(vay);
    }

    const nhoVon = M.co?.closest('label').querySelector('small[data-von]');
    if (nhoVon) nhoVon.textContent = gia ? `Nên chừa thêm khoảng ${chu(Math.round(gia * .0065 / 1e6) * 1e6)} cho lệ phí trước bạ, công chứng.` : '';

    if (gia > 0 && !vay && tien(M.co) >= gia) {
      ra('Không cần vay', [], 'Vốn có sẵn đã đủ mua căn này.');
      $('#lich')?.replaceChildren();
      return;
    }
    if (!vay || !n || n > 540) {
      ra('Chưa đủ số', [], 'Nhập số tiền vay và thời hạn từ 1 đến 45 năm.');
      $('#lich')?.replaceChildren();
      return;
    }

    const { dau, sau, tong, nam, conNo, het } = tinhNo({ vay, n, n1, r1, r2, deu, k });
    const som = het < n, tienPhi = conNo * phi / 100;
    const luuY = [
      n1 > 0 && n1 < het && sau > dau
        ? `Hết ưu đãi, mỗi tháng trả thêm khoảng ${chu(sau - dau)}. Bạn nên tính theo mức này trước khi vay.`
        : deu ? '' : 'Trả giảm dần: tháng đầu cao nhất, sau đó giảm mỗi tháng.',
      k >= n ? 'Số năm trả hết sớm phải ngắn hơn thời hạn vay nên chưa tính vào.' : '',
      som && !phi ? 'Chưa gồm phí trả nợ trước hạn, thường 1 đến 3% số tiền trả trước.' : '',
      uuDaiHienTai && n < 60 ? `Vay dưới 5 năm có thể không được hưởng ưu đãi, bạn hỏi lại ${uuDaiHienTai.bank}.` : '',
      'Phí hồ sơ gồm công chứng và đăng ký thế chấp tại TP.HCM, trả một lần khi vay. Chưa gồm phí định giá nhà và bảo hiểm vì mỗi ngân hàng thu một khác.'
    ].filter(Boolean).join(' ');

    ra(vnd(dau), [
      uuDaiHienTai && ['Ngân hàng ưu đãi', `${uuDaiHienTai.bank} (${p1(uuDaiHienTai.rate, 2)}%/năm)`],
      ['Số tiền vay', vnd(vay)],
      ['Thời hạn vay', `${p1(n / 12, 1)} năm (${n} tháng)`],
      n1 < het && n1 > 0 && [`Từ tháng ${n1 + 1}, hết ưu đãi`, vnd(sau)],
      gia > 0 && ['Vốn có sẵn', vnd(Math.max(0, gia - vay))],
      som && [`Trả một lần cuối tháng ${het}`, vnd(conNo)],
      som && phi > 0 && [`Phí trả trước hạn ${p1(phi, 2)}%`, vnd(tienPhi)],
      [som ? `Tổng lãi trong ${p1(het / 12, 1)} năm` : 'Tổng lãi phải trả', vnd(tong)],
      [tienPhi ? 'Tổng gốc, lãi và phí' : 'Tổng gốc và lãi', vnd(vay + tong + tienPhi)],
      ['Phí hồ sơ vay dự kiến', `khoảng ${p1((phiCongChung(vay) + DANG_KY_THE_CHAP) / 1e6, 1)} triệu`]
    ], luuY);

    const lich = $('#lich');
    if (lich) {
      lich.replaceChildren(...nam.map(d => {
        const tr = document.createElement('tr');
        d.forEach((x, i) => {
          const td = document.createElement('td');
          td.textContent = i ? vnd(x) : x;
          if (i) td.className = 's';
          tr.append(td);
        });
        return tr;
      }));
    }
  },
  mua() {
    const co = tien(M.co), thu = tien(M.thu), chi = tien(M.chi);
    const laiSo = Math.max(0, sole(M.lai));
    const r = laiSo / 1200;
    const namSo = sole(M.nam);
    const n = Math.round(namSo * 12);
    const tl = +M.tyle.value;
    const du = Math.max(0, thu - chi), tra = Math.min(du, thu * tl);
    if (!n || n > 540) {
      window.GIA_HOP = 0;
      document.dispatchEvent(new Event('gia-phu-hop'));
      capNhatLinkTinhVay({ gia: 0, vay: 0, tuoi: M.tuoi?.value.trim() || '', nam: 0, lai: '', goi: goiDangChon || uuDaiHienTai });
      return ra('Chưa đủ số', [], 'Nhập thời hạn từ 1 đến 45 năm.');
    }
    let vay = r ? tra * (1 - (1 + r) ** -n) / r : tra * n;
    // Giu dung tran vay toi da 70% gia nha sau khi chua san 0,65% phi truoc ba va cong chung
    const tran = co * .7 / .3065, cham = vay > tran;
    vay = Math.min(vay, tran);
    const gia = (co + vay) / 1.0065, giaTron = Math.floor(gia / 1e7) * 1e7, tt = gop(vay, r, n);

    capNhatLinkTinhVay({
      gia: giaTron,
      vay: Math.min(Math.round(vay), giaTron || Infinity),
      tuoi: M.tuoi?.value.trim() || '',
      nam: namSo,
      lai: M.lai?.value.trim() !== '' ? laiSo : '',
      goi: tuDongLai ? (goiDangChon || uuDaiHienTai) : null
    });

    window.GIA_HOP = giaTron;
    document.dispatchEvent(new Event('gia-phu-hop'));

    ra(chu(giaTron) || '0 đ', [
      ['Lãi dùng để tính', `${p1(laiSo, 2)}%/năm`],
      uuDaiHienTai && ['Ưu đãi thời gian đầu', `${uuDaiHienTai.bank} (${p1(uuDaiHienTai.rate, 2)}%/năm)`],
      ['Số tiền cần vay', vnd(vay)],
      ['Thời hạn vay', `${p1(namSo, 1)} năm`],
      ['Trả ngân hàng mỗi tháng', vnd(tt)],
      ['Phần trả nợ trên thu nhập', thu ? p1(tt / thu * 100, 0) + '%' : '0%'],
      ['Còn lại mỗi tháng', vnd(du - tt)]
    ], cham
      ? 'Mức này bị giới hạn bởi vốn tự có: công cụ lấy phần vay tối đa 70% giá nhà.'
      : du <= 0
        ? 'Chi tiêu đang bằng hoặc cao hơn thu nhập nên chưa tính phần vay.'
        : 'Đã chừa sẵn khoảng 0,65% giá nhà cho lệ phí trước bạ và công chứng.');
  },
  thue() {
    const hd = tien(M.gia), nn = tien(M.nhanuoc), g = Math.max(hd, nn);
    let tb = Math.min(g * .005, 5e8), giam = 0;
    if (M.dientu?.checked) { giam = Math.min(tb * .1, 12650000); tb -= giam; }
    const cc = phiCongChung(g);
    const tn = M.mien?.checked ? 0 : g * .02;
    const trathay = !!M.trathay?.checked;
    const trathaycc = !!M.trathaycc?.checked;
    const mua = tb + (trathaycc ? cc : 0) + (trathay ? tn : 0);
    capNhatLinkTinhVay({ gia: hd, vay: Math.round(hd * .6), tuoi: '', nam: 0, lai: '', goi: null });
    const luuY = [];
    if (nn > hd) luuY.push('Giá Nhà nước cao hơn giá mua nên thuế, phí tính theo giá Nhà nước.');
    if (!trathaycc) luuY.push('Phí công chứng mua bán đang tính bên bán trả nên chưa cộng vào tổng của bên mua.');
    if (!trathay) luuY.push('Thuế thu nhập cá nhân thường do bên bán nộp nên chưa cộng vào tổng của bên mua.');
    ra(vnd(mua), [
      ['Lệ phí trước bạ', vnd(tb)],
      giam && ['Đã giảm 10% trước bạ', vnd(giam)],
      [`Phí công chứng mua bán (${trathaycc ? 'bên mua trả' : 'bên bán trả'})`, vnd(cc)],
      [`Thuế thu nhập cá nhân (${trathay ? 'bên mua trả' : 'bên bán nộp'})`, vnd(tn)],
      ['Giá mua cộng phần bên mua trả', vnd(hd + mua)]
    ], luuY.join(' '));
  },
  dinhgia() {
    // Hoi quy tren gia rao cua cac can trong kho hang, chi dang he so, khong co dia chi hay gia tung can
    const H = { goc: 5.007, q: { q11: [0, 28], tanphu: [-.209, 30], q6: [-.191, 15], binhtan: [-.406, 14], binhthanh: [.062, 7] }, dt: -.263, tang: .105, xh: .103, mt: .246 };
    const q = H.q[M.quan?.value], s = sole(M.dt), t = +M.tang?.value, d = M.duong?.value;
    if (!q) return ra('Cần xem trực tiếp', [], 'Khu vực này chưa đủ căn đang rao để tính. Bạn nhắn Zalo, Tuấn Hào xem giúp.');
    if (s < 15 || s > 150) return ra('Cần xem trực tiếp', [], 'Công cụ chỉ tính nhà từ 15 đến 150 m² đất.');
    const u = Math.exp(H.goc + q[0] + H.dt * Math.log(s / 40) + H.tang * (t - 3) + (d === 'xh' ? H.xh : d === 'mt' ? H.mt : 0));
    const k = +M.hientrang?.value, tron = x => Math.round(x * 20) / 20;
    const g = u * s / 1000 * k;
    ra(`${p1(tron(g * .85))} – ${p1(tron(g * 1.15))} tỷ`, [
      ['Mức giữa', p1(tron(g)) + ' tỷ'],
      ['Đơn giá', p1(u * k, 0) + ' triệu/m²'],
      ['Căn cùng khu vực đã dùng', q[1] + ' căn']
    ], q[1] < 10 ? 'Khu vực này ít căn để so, kết quả có thể lệch nhiều.' : 'Đây là mức giá rao để tham khảo. Giá chốt thường còn thương lượng.');
  }
};

const m = MAY[mode]; if (!m) return;

// Gia nha = von co san + so tien vay. Sua o nao thi hai o con lai tu tinh theo.
// Doi gia nha: vua nhap von thi giu von, con lai giu ty le vay.
const dongBoVon = nguon => {
  const v = M.vay, k = M.keo, c = M.co, gia = tien(M.gia);
  const dat = (o, n) => { if (o) { o.value = String(Math.max(0, Math.round(n))); capNhatTien(o); } };
  if (nguon === 'co') vonGiu = true;
  if (nguon === 'vay' || nguon === 'keo') vonGiu = false;
  if (!gia) return;
  if (nguon === 'keo' || (nguon === 'gia' && !vonGiu)) dat(v, gia * (+k.value) / 100);
  if (vonGiu) dat(v, gia - tien(c)); else dat(c, gia - tien(v));
  if (k && nguon !== 'keo') k.value = String(Math.min(100, Math.max(0, Math.round(tien(v) / gia * 100))));
};
if (mode === 'vay' && M.vay && M.keo && M.gia) {
  ['gia', 'co', 'vay', 'keo'].forEach(t => M[t]?.addEventListener('input', () => dongBoVon(t)));
}

// Doc tham so URL de mo dung link chia se / nut "Tinh tiep khoan vay"
const datThamSoUrl = () => {
  const q = new URLSearchParams(location.search);
  if (![...q.keys()].length) return;
  const datSelect = (el, val) => {
    if (el && val !== null && [...el.options].some(o => o.value === val)) el.value = val;
  };
  const datTien = (el, val) => {
    if (!el || val === null || !/^\d+$/.test(val)) return;
    el.value = val;
    capNhatTien(el);
  };
  const datSo = (el, val, min = 0, max = Infinity) => {
    if (!el || val === null) return false;
    const n = parseFloat(String(val).replace(',', '.'));
    if (!Number.isFinite(n) || n < min || n > max) return false;
    el.value = dinhDangSoNhap(el, n);
    return true;
  };
  const datCheck = (el, val) => {
    if (!el || val === null) return;
    el.checked = val === '1' || val === 'true';
  };

  if (mode === 'vay') {
    const cach = q.get('cach');
    if (cach === 'deu' || cach === 'giam') {
      const r = M.querySelector(`input[name="cach"][value="${cach}"]`);
      if (r) r.checked = true;
    }
    datTien(M.gia, q.get('gia'));
    datTien(M.vay, q.get('vay'));
    datTien(M.co, q.get('co'));
    dongBoVon(M.co && /^\d+$/.test(q.get('co') || '') ? 'co' : 'vay');
    datSo(M.tra, q.get('tra'), 0, 45);
    datSo(M.phi, q.get('phi'), 0, 10);
    datSo(M.tuoi, q.get('tuoi'), 18, 85);
    if (datSo(M.nam, q.get('nam'), 1, 45)) tuDongNam = false;
    if (datSo(M.uudai, q.get('uudai'), 0, 540)) tuDongUuDai = false;
    if (q.get('goi')) {
      khoaGoiTuUrl = q.get('goi');
      tuDongLai = true;
    } else if (datSo(M.lai1, q.get('lai1'), 0, 30)) {
      tuDongLai = false;
    }
    datSo(M.lai2, q.get('lai2'), 0, 30);
  } else if (mode === 'mua') {
    datTien(M.co, q.get('co'));
    datTien(M.thu, q.get('thu'));
    datTien(M.chi, q.get('chi'));
    datSelect(M.tyle, q.get('tyle'));
    datSo(M.tuoi, q.get('tuoi'), 18, 85);
    if (q.get('goi')) {
      khoaGoiTuUrl = q.get('goi');
      tuDongLai = true;
    }
    // link chia se cu ghi muc uu dai vao lai: bo qua, tinh theo muc sau uu dai
    if (!q.get('goi') || +q.get('lai') !== +q.get('goi').split('|')[1]) datSo(M.lai, q.get('lai'), 0, 30);
    if (datSo(M.nam, q.get('nam'), 1, 45)) tuDongNam = false;
  } else if (mode === 'thue') {
    datTien(M.gia, q.get('gia'));
    datTien(M.nhanuoc, q.get('nhanuoc'));
    datCheck(M.mien, q.get('mien'));
    datCheck(M.trathay, q.get('trathay'));
    datCheck(M.trathaycc, q.get('trathaycc'));
    if (q.get('dientu') === '1' || q.get('dientu') === 'true') {
      dkVneid().forEach(x => { x.checked = true; });
      if (M.dientu) M.dientu.checked = true;
    }
  } else if (mode === 'dinhgia') {
    datSelect(M.quan, q.get('quan'));
    datSo(M.dt, q.get('dt'), 1, 1000);
    datSelect(M.tang, q.get('tang'));
    datSelect(M.duong, q.get('duong'));
    datSelect(M.hientrang, q.get('hientrang'));
  }
};
datThamSoUrl();
if (mode === 'thue') capNhatTrangThaiVneid();

// Tao link chia se kem dung so lieu dang nhap
const layLinkSoLieu = trang => {
  const u = new URL(trang || location.pathname, location.origin);
  const q = u.searchParams;
  if (mode === 'vay') {
    if (M.cach?.value) q.set('cach', M.cach.value);
    if (tien(M.gia)) q.set('gia', String(tien(M.gia)));
    if (tien(M.vay)) q.set('vay', String(tien(M.vay)));
    if (vonGiu && tien(M.co)) q.set('co', String(tien(M.co)));
    if (sole(M.tra) > 0) q.set('tra', String(sole(M.tra)));
    if (sole(M.tra) > 0 && sole(M.phi) > 0) q.set('phi', String(sole(M.phi)));
    if (M.tuoi?.value.trim()) q.set('tuoi', M.tuoi.value.trim());
    if (sole(M.nam) > 0) q.set('nam', String(sole(M.nam)));
    if (M.uudai?.value.trim() !== '') q.set('uudai', String(Math.max(0, sole(M.uudai))));
    if (M.lai1?.value.trim() !== '') q.set('lai1', String(Math.max(0, sole(M.lai1))));
    if (M.lai2?.value.trim() !== '') q.set('lai2', String(Math.max(0, sole(M.lai2))));
    if (tuDongLai && (goiDangChon || uuDaiHienTai)) q.set('goi', khoaGoi(goiDangChon || uuDaiHienTai));
  } else if (mode === 'mua') {
    if (tien(M.co)) q.set('co', String(tien(M.co)));
    if (tien(M.thu)) q.set('thu', String(tien(M.thu)));
    if (tien(M.chi)) q.set('chi', String(tien(M.chi)));
    if (M.tyle?.value) q.set('tyle', M.tyle.value);
    if (M.tuoi?.value.trim()) q.set('tuoi', M.tuoi.value.trim());
    if (M.lai?.value.trim() !== '') q.set('lai', String(Math.max(0, sole(M.lai))));
    if (sole(M.nam) > 0) q.set('nam', String(sole(M.nam)));
    if (tuDongLai && (goiDangChon || uuDaiHienTai)) q.set('goi', khoaGoi(goiDangChon || uuDaiHienTai));
  } else if (mode === 'thue') {
    if (tien(M.gia)) q.set('gia', String(tien(M.gia)));
    if (tien(M.nhanuoc)) q.set('nhanuoc', String(tien(M.nhanuoc)));
    if (M.mien?.checked) q.set('mien', '1');
    if (M.trathay?.checked) q.set('trathay', '1');
    if (M.trathaycc?.checked) q.set('trathaycc', '1');
    if (M.dientu?.checked) q.set('dientu', '1');
  } else if (mode === 'dinhgia') {
    if (M.quan?.value) q.set('quan', M.quan.value);
    if (sole(M.dt) > 0) q.set('dt', String(sole(M.dt)));
    if (M.tang?.value) q.set('tang', M.tang.value);
    if (M.duong?.value) q.set('duong', M.duong.value);
    if (M.hientrang?.value) q.set('hientrang', M.hientrang.value);
  }
  return u.toString();
};

// Xu ly bang lai suat & bo loc theo tuoi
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

// So tuoi dang nhap: so, null neu de trong, NaN neu chua hop le
const layTuoi = () => {
  const x = (M.tuoi?.value || '').trim();
  return x === '' ? null : /^\d+$/.test(x) && +x >= 18 && +x <= 85 ? +x : NaN;
};
const hopTuoi = (g, t) => t === null ? !g.isAgePromo : t >= g.minAge && t <= g.maxAge;

// Trong cac goi cua mot ngan hang hop do tuoi, lay goi tra it lai nhat voi so nam dang vay
function goiHopHan(bank) {
  const t = layTuoi(), ds = (bangLai || []).filter(g => g.bank === bank && hopTuoi(g, t));
  if (mode !== 'vay') return ds.sort((a, b) => a.rate - b.rate)[0] || null;
  const n = Math.round(sole(M.nam) * 12), k = Math.round(sole(M.tra) * 12);
  if (!(n > 0 && n <= 540)) return ds.sort((a, b) => a.rate - b.rate)[0] || null;
  const lai = g => tinhNo({ vay: 1, n, n1: Math.min(g.months || uudaiMacDinh, n), r1: g.rate / 1200, r2: Math.max(0, sole(M.lai2)) / 1200, deu: M.cach?.value === 'deu', k }).tong;
  return ds.map(g => [lai(g), g]).sort((a, b) => a[0] - b[0] || a[1].rate - b[1].rate)[0]?.[1] || null;
}

function napNganHang() {
  const o = M.nganhang;
  if (!o || !bangLai) return;
  o.replaceChildren(new Option('Tự chọn lãi thấp nhất', ''), ...[...new Set(bangLai.map(g => g.bank))].map(b => new Option(b, b)));
  o.closest('label').hidden = false;
}

function taoNutGoi(dsGoi, dangChon, gioiHanAnToan) {
  const ds = [];
  const daCo = new Set();
  const them = (g, anToan) => {
    if (!g) return;
    const k = khoaGoi(g);
    if (daCo.has(k)) return;
    daCo.add(k);
    ds.push({ g, anToan: !!anToan });
  };

  them(dangChon, false);
  if (nganHang && dangChon) dsGoi.filter(x => x.bank === dangChon.bank).forEach(x => them(x, false));
  const sapXep = (a, b) => a.rate - b.rate || (b.maxNam || 0) - (a.maxNam || 0) || (b.months || 0) - (a.months || 0);
  const daiTra = dsGoi.filter(x => !x.isAgePromo).sort(sapXep)[0];
  const coThang = dsGoi.filter(x => !x.isAgePromo && x.months).sort(sapXep)[0];
  const uuDaiTuoiKhac = gioiHanAnToan
    ? dsGoi.filter(x => x.isAgePromo && x !== dangChon).sort(sapXep)[0]
    : null;

  if (dangChon?.isAgePromo) them(daiTra, true);
  them(coThang, false);
  if (uuDaiTuoiKhac) them(uuDaiTuoiKhac, false);

  return ds.slice(0, 5);
}

function veHopLoiBangLai() {
  const hop = layHopUuDai();
  if (!hop) return;
  hop.hidden = false;
  hop.classList.add('loi');
  const tieu = document.createElement('div');
  tieu.className = 'tieu-de-uudai';
  const st = document.createElement('strong');
  st.textContent = 'Chưa tải được bảng lãi suất tự động';
  const a = document.createElement('a');
  a.href = '/congcu/laisuat/';
  a.textContent = 'Mở bảng lãi suất →';
  tieu.append(st, a);
  const sp = document.createElement('span');
  sp.textContent = 'Bạn vẫn có thể tự nhập lãi suất và thời hạn vay bên dưới.';
  hop.replaceChildren(tieu, sp);
}

function apDungTheoTuoi(capNhatSo, baoLoiTuoiNgan) {
  if (!laCongCuVay || !bangLai?.length) return;

  const hop = layHopUuDai();
  if (!hop) return;
  hop.classList.remove('loi');

  const coOTuoi = !!M.tuoi;
  const raw = (M.tuoi?.value || '').trim();
  const coTuoi = coOTuoi && raw !== '';
  const tuoiHopLe = !coTuoi || (/^\d+$/.test(raw) && +raw >= 18 && +raw <= 85);
  const tuoi = coTuoi && tuoiHopLe ? +raw : null;

  if (coTuoi && !tuoiHopLe) {
    if (raw.length >= 2 || baoLoiTuoiNgan) {
      hop.hidden = false;
      const sp = document.createElement('span');
      sp.textContent = 'Nhập số tuổi từ 18 đến 85 để tự lọc ưu đãi theo độ tuổi.';
      hop.replaceChildren(sp);
    }
    return;
  }

  const sapXep = (a, b) => a.rate - b.rate || (b.maxNam || 0) - (a.maxNam || 0) || (b.months || 0) - (a.months || 0);
  const hopLeTheoTuoi = tuoi !== null
    ? bangLai.filter(g => tuoi >= g.minAge && tuoi <= g.maxAge)
    : bangLai.filter(g => !g.isAgePromo);
  const totNhatAll = bangLai.slice().sort(sapXep)[0];
  const totNhatDaiTra = bangLai.filter(g => !g.isAgePromo).sort(sapXep)[0] || totNhatAll;

  let goiDeXuat;
  if (goiDangChon) {
    goiDeXuat = goiDangChon;
  } else if (coOTuoi) {
    goiDeXuat = (hopLeTheoTuoi.length ? hopLeTheoTuoi : bangLai).slice().sort(sapXep)[0];
  } else {
    goiDeXuat = MAC_DINH_LAY_GOI_TUOI ? totNhatAll : totNhatDaiTra;
  }
  if (!goiDeXuat) return;

  const namApDung = goiDeXuat.maxNam || namMacDinh;
  if (capNhatSo) {
    if (tuDongLai) {
      if (oLai) oLai.value = dinhDangSoNhap(oLai, goiDeXuat.rate);
      uuDaiHienTai = goiDeXuat;
    } else if (!tuDongLai) {
      uuDaiHienTai = null;
    }
    if (tuDongNam && M.nam) {
      M.nam.value = String(namApDung);
    }
    if (tuDongUuDai && oUuDai) {
      const thangVay = Math.round(sole(M.nam) * 12), thang = goiDeXuat.months || uudaiMacDinh;
      oUuDai.value = String(thangVay > 0 ? Math.min(thang, thangVay) : thang);
    }
  }

  if (M.nganhang) M.nganhang.value = tuDongLai ? nganHang : '';

  const tenThang = thangBang ? ` (${thangBang})` : '';
  ganGhiChuNho(
    oLai,
    tuDongLai
      ? `Tự lấy ưu đãi ${goiDeXuat.bank}${tenThang}.`
      : 'Bạn đang giữ/tự nhập mức lãi suất.'
  );
  ganGhiChuNho(
    M.nam,
    tuDongNam
      ? (goiDeXuat.maxNam
          ? `Tự lấy hạn tối đa ${goiDeXuat.maxNam} năm của ${goiDeXuat.bank}.`
          : `Tạm đặt ${namMacDinh} năm (bảng chưa ghi hạn tối đa của ${goiDeXuat.bank}).`)
      : 'Bạn đang giữ/tự nhập thời hạn vay.'
  );
  if (oUuDai) {
    ganGhiChuNho(
      oUuDai,
      !tuDongUuDai
        ? 'Bạn đang giữ/tự nhập thời gian ưu đãi.'
        : (goiDeXuat.months
            ? (sole(oUuDai) < goiDeXuat.months
                ? `Gói ${goiDeXuat.bank} ưu đãi ${goiDeXuat.months} tháng, bạn vay ${p1(sole(M.nam), 1)} năm nên chỉ hưởng ${oUuDai.value} tháng.`
                : `Tự lấy ${goiDeXuat.months} tháng ưu đãi của ${goiDeXuat.bank}.`)
            : `Bảng chưa ghi rõ số tháng ưu đãi của ${goiDeXuat.bank} ${p1(goiDeXuat.rate, 2)}%, đang giữ ${oUuDai.value || uudaiMacDinh} tháng.`)
    );
  }

  const tieu = document.createElement('div');
  tieu.className = 'tieu-de-uudai';
  const st = document.createElement('strong');
  st.textContent = tuDongLai
    ? `Ưu đãi từ bảng lãi suất${tenThang}`
    : 'Bạn đang tự nhập số liệu vay';
  const linkBang = document.createElement('a');
  linkBang.href = '/congcu/laisuat/';
  linkBang.textContent = 'Xem bảng lãi suất →';
  tieu.append(st, linkBang);

  const vungNut = document.createElement('div');
  vungNut.className = 'nut-uudai';
  const poolGoi = tuoi !== null ? hopLeTheoTuoi : bangLai;
  const dsNut = taoNutGoi(poolGoi, goiDeXuat, true);
  dsNut.forEach(({ g, anToan }) => {
    const b = document.createElement('button');
    b.type = 'button';
    const dangChon = tuDongLai && khoaGoi(g) === khoaGoi(goiDeXuat);
    b.className = 'nut-goi' + (anToan ? ' an-toan' : '') + (dangChon ? ' dang-chon' : '');
    b.setAttribute('aria-pressed', dangChon ? 'true' : 'false');
    const nhanPhu = g.months ? `/${g.months}T` : (g.isAgePromo ? ` • ${g.maxAge < Infinity ? '≤' + g.maxAge : '≥' + g.minAge} tuổi` : ' • đại trà');
    b.textContent = `${g.bank} ${p1(g.rate, 2)}%${nhanPhu}`;
    b.onclick = () => {
      goiDangChon = g;
      nganHang = g.bank;
      tuDongLai = true;
      tuDongUuDai = true;
      apDungTheoTuoi(true);
      m();
    };
    vungNut.append(b);
  });

  const ct = document.createElement('div');
  ct.className = 'ct-uudai';
  const dongChinh = document.createElement('b');
  if (tuDongLai) {
    dongChinh.textContent = [
      `Đang chọn${tuoi !== null ? ` (${tuoi} tuổi)` : ''}: ${goiDeXuat.bank} — ${p1(goiDeXuat.rate, 2)}%/năm`,
      goiDeXuat.months ? `trong ${goiDeXuat.months} tháng` : '',
      goiDeXuat.ageText ? `(${goiDeXuat.ageText})` : ''
    ].filter(Boolean).join(' ');
  } else {
    dongChinh.textContent = `Đang dùng lãi suất ${p1(sole(oLai), 2)}%/năm (tự nhập).`;
  }
  ct.append(dongChinh);

  const themGhiChu = text => {
    if (!text) return;
    const sp = document.createElement('span');
    sp.textContent = text;
    ct.append(sp);
  };

  if (mode === 'mua') themGhiChu('Ưu đãi chỉ kéo dài thời gian đầu, nên mức giá nhà được tính theo lãi sau ưu đãi ở ô bên dưới.');
  if (tuDongLai) {
    const namVay = sole(M.nam), cung = bangLai.filter(g => g.bank === goiDeXuat.bank && hopTuoi(g, tuoi));
    if (mode === 'vay' && nganHang && cung.length > 1 && goiHopHan(nganHang) === goiDeXuat) {
      themGhiChu(`Trong các gói của ${goiDeXuat.bank}, gói này trả ít lãi nhất khi ${sole(M.tra) > 0 && sole(M.tra) < namVay ? `trả hết sau ${p1(sole(M.tra), 1)} năm` : `vay ${p1(namVay, 1)} năm`}.`);
    }
    if (mode === 'vay' && namVay > 0 && namVay <= 5) {
      themGhiChu(namVay < 5
        ? `Vay ${p1(namVay, 1)} năm có thể không được hưởng ưu đãi: một số gói đòi vay tối thiểu 3 hoặc 5 năm. Bạn hỏi lại ${goiDeXuat.bank} trước khi chốt.`
        : `Vay 5 năm thường vẫn đủ điều kiện hưởng ưu đãi: một số gói đòi vay tối thiểu 3 hoặc 5 năm. Bạn nên hỏi lại ${goiDeXuat.bank}.`);
    }
    if (goiDeXuat.maxNam && namVay > goiDeXuat.maxNam) themGhiChu(`Lưu ý: ${goiDeXuat.bank} chỉ cho vay tối đa ${goiDeXuat.maxNam} năm.`);
    const xh = goiXaHoi.find(g => g.bank === goiDeXuat.bank && (tuoi === null || hopTuoi(g, tuoi)));
    if (xh) themGhiChu(`Mức ${p1(xh.rate, 2)}% của ${xh.bank} chỉ dành cho nhà ở xã hội nên không tính cho nhà phố.`);
    if (goiDeXuat.maxNam) {
      themGhiChu(goiDeXuat.note && /năm/i.test(goiDeXuat.note)
        ? `Ghi chú ${goiDeXuat.bank}: ${goiDeXuat.note}.`
        : `Thời hạn tối đa ${goiDeXuat.bank}: ${goiDeXuat.maxNam} năm${goiDeXuat.note ? ` • ${goiDeXuat.note}.` : '.'}`);
    } else {
      themGhiChu(`Bảng chưa ghi rõ hạn tối đa của ${goiDeXuat.bank} (tạm đặt ${M.nam?.value || namMacDinh} năm)${goiDeXuat.note ? ` • ${goiDeXuat.note}.` : '.'}`);
    }

    if (coOTuoi && tuoi === null) {
      const topTuoi = bangLai.filter(g => g.isAgePromo).sort(sapXep)[0];
      if (topTuoi && topTuoi.rate < goiDeXuat.rate) {
        themGhiChu(`Nhập số tuổi để tự lọc ưu đãi riêng (thấp nhất hiện là ${topTuoi.bank} ${p1(topTuoi.rate, 2)}%/năm cho ${topTuoi.ageText}).`);
      }
    } else if (tuoi !== null) {
      const namHienTai = sole(M.nam);
      if (namHienTai > 0 && tuoi + namHienTai > 70) {
        themGhiChu(`Lưu ý: khi hết hạn vay bạn khoảng ${Math.round(tuoi + namHienTai)} tuổi, ngân hàng thực tế có thể giảm thời hạn vay.`);
      }
      if (goiDeXuat.isAgePromo && tuoi > goiDeXuat.maxAge) {
        themGhiChu(`Lưu ý: bạn ${tuoi} tuổi, gói ${goiDeXuat.bank} ${p1(goiDeXuat.rate, 2)}% chỉ áp dụng cho ${goiDeXuat.ageText}.`);
      }
    }
  } else {
    themGhiChu(`Gói ưu đãi thấp nhất khớp ${tuoi !== null ? `${tuoi} tuổi` : 'bảng'} hiện là ${goiDeXuat.bank} ${p1(goiDeXuat.rate, 2)}%/năm.`);
  }

  hop.hidden = false;
  const cacPhan = [tieu, ...(dsNut.length ? [vungNut] : []), ct];
  if (!tuDongLai || !tuDongNam || (oUuDai && !tuDongUuDai)) {
    const nutAp = document.createElement('button');
    nutAp.type = 'button';
    nutAp.className = 'chip1';
    nutAp.textContent = 'Áp lại ưu đãi tự động';
    nutAp.onclick = () => {
      goiDangChon = null;
      nganHang = '';
      tuDongLai = true;
      tuDongNam = true;
      tuDongUuDai = true;
      apDungTheoTuoi(true);
      m();
    };
    cacPhan.push(nutAp);
  }
  hop.replaceChildren(...cacPhan);
}

async function napBangLaiSuat() {
  if (!laCongCuVay) return;
  let html;
  try {
    const res = await fetch('/congcu/laisuat/', { cache: 'no-cache' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    html = await res.text();
  } catch {
    veHopLoiBangLai();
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

      ds.push({ bank, rate, months, maxNam: rowMaxNam, note: /nhà ở xã hội/i.test(note) ? '' : note, xaHoi: /nhà ở xã hội/i.test(line), ...tuoiDk });
    });
  });

  if (!ds.length) {
    veHopLoiBangLai();
    return;
  }
  goiXaHoi = ds.filter(g => g.xaHoi);
  bangLai = ds.filter(g => !g.xaHoi);
  napNganHang();
  if (khoaGoiTuUrl) {
    // Goi trong link khong con thi van giu ngan hang do, lay goi khac hop nhat
    const khop = bangLai.find(g => khoaGoi(g) === khoaGoiTuUrl), bank = khoaGoiTuUrl.split('|')[0];
    goiDangChon = khop || goiHopHan(bank);
    nganHang = goiDangChon ? goiDangChon.bank : '';
    if (goiDangChon) tuDongLai = true;
    if (oUuDai && (!khop || sole(oUuDai) === Math.min(khop.months || uudaiMacDinh, Math.round(sole(M.nam) * 12)))) tuDongUuDai = true;
    khoaGoiTuUrl = '';
  }
  apDungTheoTuoi(tuDongLai || tuDongNam || (oUuDai && tuDongUuDai));
  m();
}

// Hop du phong sao chep khi WebView/desktop khong ho tro chia se hoac clipboard
const taoHopCopy = (nut, laLink) => {
  const hop = document.createElement('div');
  hop.className = 'hop-copy' + (laLink ? ' la-link' : '');
  hop.hidden = true;
  const sm = document.createElement('small');
  const ta = document.createElement('textarea');
  ta.readOnly = true;
  ta.setAttribute('aria-label', laLink ? 'Đường link kèm số liệu' : 'Nội dung tóm tắt');
  hop.append(sm, ta);
  nut.after(hop);
  return {
    hien(loiNhan, text) {
      sm.textContent = loiNhan;
      ta.value = text;
      hop.hidden = false;
      ta.focus({ preventScroll: true });
      ta.select();
    },
    an() {
      hop.hidden = true;
    }
  };
};

// Tao noi dung tom tat dong bo theo tung cong cu
const taoTomTat = () => {
  const tieuDe = document.querySelector('h1')?.textContent.trim() || document.title;
  const nhanKq = $('.kq > span')?.textContent.trim() || '';
  const giaTri = $('.kq .to')?.textContent.trim() || '';
  const dauVao = [];

  if (mode === 'vay') {
    if (tien(M.gia)) dauVao.push(`- Giá nhà: ${chu(tien(M.gia))}`);
    if (tien(M.vay)) dauVao.push(`- Số tiền vay: ${chu(tien(M.vay))}`);
    dauVao.push(`- Cách trả: ${M.cach?.value === 'giam' ? 'Trả giảm dần' : 'Trả đều hằng tháng'}`);
    if (M.tuoi?.value.trim()) dauVao.push(`- Tuổi người vay: ${M.tuoi.value.trim()} tuổi`);
    if (sole(M.nam) > 0) dauVao.push(`- Thời hạn vay: ${sole(M.nam)} năm`);
    if (sole(M.tra) > 0 && sole(M.tra) < sole(M.nam)) dauVao.push(`- Dự định trả hết sau: ${p1(sole(M.tra), 1)} năm`);
    if (M.uudai?.value.trim() !== '') dauVao.push(`- Thời gian ưu đãi: ${Math.max(0, sole(M.uudai))} tháng`);
    dauVao.push(`- Lãi suất: ưu đãi ${p1(Math.max(0, sole(M.lai1)), 2)}%/năm • sau ưu đãi ${p1(Math.max(0, sole(M.lai2)), 2)}%/năm`);
  } else if (mode === 'mua') {
    if (tien(M.co)) dauVao.push(`- Vốn tự có: ${chu(tien(M.co))}`);
    if (tien(M.thu)) dauVao.push(`- Thu nhập: ${chu(tien(M.thu))}/tháng`);
    if (tien(M.chi)) dauVao.push(`- Chi tiêu: ${chu(tien(M.chi))}/tháng`);
    if (M.tuoi?.value.trim()) dauVao.push(`- Tuổi người vay: ${M.tuoi.value.trim()} tuổi`);
    dauVao.push(`- Lãi suất tính: ${p1(Math.max(0, sole(M.lai)), 2)}%/năm • Thời hạn: ${sole(M.nam)} năm`);
  } else if (mode === 'thue') {
    if (tien(M.gia)) dauVao.push(`- Giá mua hợp đồng: ${chu(tien(M.gia))}`);
    if (tien(M.nhanuoc)) dauVao.push(`- Giá bảng giá Nhà nước: ${chu(tien(M.nhanuoc))}`);
    if (M.mien?.checked) dauVao.push('- Miễn thuế TNCN: nhà duy nhất');
    if (M.trathay?.checked) dauVao.push('- Thuế TNCN: bên mua trả thay');
    if (M.trathaycc?.checked) dauVao.push('- Phí công chứng mua bán: bên mua trả thay');
    if (M.dientu?.checked) dauVao.push('- Trước bạ: giảm 10% qua VNeID');
  }

  const dongKq = [...document.querySelectorAll('.kq dl > div')].map(d => {
    const dt = d.querySelector('dt')?.textContent.trim() || '';
    const dd = d.querySelector('dd')?.textContent.trim() || '';
    return dt && dd ? `- ${dt}: ${dd}` : '';
  }).filter(Boolean);
  const ghi = $('.kq .ghi');

  return [
    tieuDe,
    nhanKq && giaTri ? `${nhanKq}: ${giaTri}` : giaTri,
    ...dauVao,
    ...dongKq,
    ghi && !ghi.hidden && ghi.textContent.trim() ? `Lưu ý: ${ghi.textContent.trim()}` : '',
    layLinkSoLieu()
  ].filter(Boolean).join('\n');
};

// Nut Chia se tom tat (#nut-copy / #chiase-kq) -> mo thang bang chia se he thong
const nutShare = document.querySelector('#nut-copy, #chiase-kq, [data-chiase-kq]');
if (nutShare) {
  nutShare.hidden = false;
  const nhanGoc = nutShare.id === 'nut-copy' ? 'Chia sẻ tóm tắt (Zalo, Messenger...)' : nutShare.textContent;
  nutShare.textContent = nhanGoc;
  nutShare.title = 'Mở bảng chia sẻ tóm tắt kết quả qua Zalo, Messenger hoặc ứng dụng khác';
  const hopDuPhong = taoHopCopy(nutShare, false);
  let hen;
  nutShare.addEventListener('click', async () => {
    const text = taoTomTat();
    const tt = await chiaSe(text);
    clearTimeout(hen);
    nutShare.classList.remove('da-chep');
    if (tt === 'shared') {
      hopDuPhong.an();
      nutShare.textContent = 'Đã mở bảng chia sẻ';
      hen = setTimeout(() => { nutShare.textContent = nhanGoc; }, 2200);
    } else if (tt === 'cancelled') {
      hopDuPhong.an();
      nutShare.textContent = nhanGoc;
    } else if (tt === 'copied') {
      nutShare.classList.add('da-chep');
      nutShare.textContent = 'Đã chép tóm tắt';
      hopDuPhong.hien('Trình duyệt này chưa mở được bảng chia sẻ nên đã chép sẵn tóm tắt. Bạn dán vào Zalo, Messenger hoặc ứng dụng muốn gửi.', text);
      hen = setTimeout(() => {
        nutShare.textContent = nhanGoc;
        nutShare.classList.remove('da-chep');
      }, 2800);
    } else {
      nutShare.textContent = 'Chưa tự chép được';
      hopDuPhong.hien('Bạn chọn hết nội dung dưới đây rồi sao chép và dán vào Zalo, Messenger hoặc ứng dụng muốn gửi.', text);
      hen = setTimeout(() => { nutShare.textContent = nhanGoc; }, 2800);
    }
  });
}

// Nut Sao chep link kem so lieu (#nut-copy-link)
const nutCopyLink = $('#nut-copy-link');
if (nutCopyLink) {
  nutCopyLink.hidden = false;
  const nhanGoc = nutCopyLink.textContent;
  const hopDuPhong = taoHopCopy(nutCopyLink, true);
  let hen;
  nutCopyLink.addEventListener('click', async () => {
    const link = layLinkSoLieu();
    const ok = await saoChep(link);
    clearTimeout(hen);
    if (ok) {
      hopDuPhong.an();
      nutCopyLink.classList.add('da-chep');
      nutCopyLink.textContent = 'Đã sao chép link kèm số liệu';
      hen = setTimeout(() => {
        nutCopyLink.textContent = nhanGoc;
        nutCopyLink.classList.remove('da-chep');
      }, 2400);
    } else {
      nutCopyLink.classList.remove('da-chep');
      hopDuPhong.hien('Bạn sao chép đường link bên dưới để gửi kèm đúng các số liệu đã nhập.', link);
    }
  });
}

const onSua = e => {
  if (mode === 'thue' && e.isTrusted) {
    if (e.target?.matches('input[data-dk-vneid]')) {
      capNhatTrangThaiVneid();
    } else if (e.target === M.dientu) {
      // Khong cho tu tick truc tiep neu chua tick du 3 dieu kien VNeID
      const ds = dkVneid();
      if (ds.length) {
        if (!M.dientu.checked) ds.forEach(x => { x.checked = false; });
        capNhatTrangThaiVneid();
      }
    }
  }
  if (laCongCuVay && e.isTrusted) {
    if (M.tuoi && e.target === M.tuoi) {
      if (!Number.isNaN(layTuoi())) {
        goiDangChon = nganHang ? goiHopHan(nganHang) : null;
        tuDongLai = true;
        tuDongUuDai = true;
      }
      apDungTheoTuoi(true, e.type === 'change');
    } else if (M.nganhang && e.target === M.nganhang) {
      nganHang = M.nganhang.value;
      goiDangChon = nganHang ? goiHopHan(nganHang) : null;
      tuDongLai = true;
      tuDongUuDai = true;
      apDungTheoTuoi(true);
    } else if (M.tra && e.target === M.tra) {
      if (tuDongLai && nganHang) goiDangChon = goiHopHan(nganHang);
      apDungTheoTuoi(true);
    } else if (oLai && e.target === oLai) {
      goiDangChon = null;
      nganHang = '';
      tuDongLai = false;
      uuDaiHienTai = null;
      apDungTheoTuoi(false);
    } else if (M.nam && e.target === M.nam) {
      tuDongNam = false;
      // Doi so nam: giu ngan hang da chon, do lai goi va so thang uu dai cho khop
      if (tuDongLai && nganHang && sole(M.nam) > 0) goiDangChon = goiHopHan(nganHang);
      apDungTheoTuoi(sole(M.nam) > 0);
    } else if (oUuDai && e.target === oUuDai) {
      tuDongUuDai = false;
      apDungTheoTuoi(false);
    }
  }
  m();
};

M.addEventListener('input', onSua);
M.addEventListener('change', onSua);
if (mode === 'vay' && !vonGiu) dongBoVon('vay');
m();
napBangLaiSuat();
})();
