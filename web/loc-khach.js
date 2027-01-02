// O tim va bo loc nha cua trang khach (khach-nha.js goi). Chi dung du lieu cong khai: khong co so nha, ten duong cua tung can.
// Tim theo duong: lay cac diem doc con duong (web/duong.json, OpenStreetMap) roi chon can co vi tri LAM TRON nam trong GAN_DUONG met, nen khong lo can nao nam dung duong nao.
const GAN_DUONG = 700;
const xa = (a, b) => Math.hypot((a[0] - b[0]) * 111320, (a[1] - b[1]) * 109300);
const SO = [['p', 'Phòng ngủ'], ['a', 'Số tầng'], ['d', 'Diện tích (m²)'], ['w', 'Ngang (m)'], ['l', 'Dài (m)']];

export function taoLoc({el, thuong, map, ds, khoang, khoangThue, doi, xem}) {
  const so = v => parseFloat(String(v ?? '').replace(',', '.')), nut = (t, f, c) => { const b = el('button', t, c); b.type = 'button'; b.onclick = f; return b; };
  let loai = '', kg = 0, noi = null, giaGo = null, xe = '', thong = '', dai = [];
  const KB = [...khoang, ['Từ 15 tỷ', 15, 1e9]], dsK = () => loai === 'thue' ? khoangThue : KB;

  // ---- loc
  const test = n => {
    if (loai && (loai === 'hot' ? !n.h : !!n.thue !== (loai === 'thue'))) return false;
    if (kg) { const [, a, b] = dsK()[kg]; if (!!n.thue !== (loai === 'thue') || n.y < a || n.y >= b) return false; }
    if (giaGo && (!!n.thue !== giaGo.thue || n.y < giaGo.a || n.y > giaGo.b)) return false;
    if (xe && n.c !== xe || thong && n.r !== thong || noi && !noi.test(n)) return false;
    return dai.every(([k, a, b]) => { const v = so(n[k]); return v > 0 && (k === 'w' || k === 'l' ? v + 1 > a : v >= a) && v <= b; }); // ngang, dai cong khai chi la so met tron, bo phan le
  };
  const chu = () => [noi && noi.chu, loai && {ban:'nhà bán', thue:'cho thuê', hot:'căn Hot'}[loai], kg && dsK()[kg][0], giaGo && giaGo.chu, ...dai.map(([k, a, b]) => { const t = {p:['', ' phòng ngủ'], a:['', ' tầng'], d:['', ' m²'], w:['ngang ', ' m'], l:['dài ', ' m']}[k]; return t[0] + (a === b ? a : a === -Infinity ? 'tới ' + b : b === Infinity ? 'từ ' + a : a + '–' + b) + t[1]; }), xe && xe.toLowerCase(), thong && 'đường ' + thong.toLowerCase()].filter(Boolean).join(', ');

  // ---- khung
  const k = el('div'), h1 = el('div', null, 'h1'), o = el('input'), bl = nut('', () => moBang(bang.hidden), 'bl'), gy = el('div', null, 'gy'), bang = el('div', null, 'bang'), h2 = el('div', null, 'h2'), lx = el('select'), ghi = el('p'), xemN = nut('', () => { moBang(false); xem(); }, 'xem'), dem = el('b');
  k.id = 'kl'; o.type = 'search'; o.placeholder = 'Tên đường, phường, quận, giá'; o.setAttribute('aria-label', 'Tìm theo tên đường, phường, quận, tầm giá'); o.autocomplete = 'off'; o.enterKeyHint = 'search'; gy.hidden = bang.hidden = true; gy.setAttribute('aria-label', 'Gợi ý'); gy.setAttribute('role', 'group');
  bl.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M7 12h10M10 17h4"/></svg>'; bl.append(el('span', 'Bộ lọc', 't'), dem); bl.setAttribute('aria-label', 'Bộ lọc'); bl.setAttribute('aria-expanded', 'false');
  [['', 'Bán và cho thuê'], ['ban', 'Nhà bán'], ['thue', 'Cho thuê'], ['hot', 'Căn Hot']].forEach(([v, t]) => lx.add(new Option(t, v))); lx.setAttribute('aria-label', 'Bán hay cho thuê'); lx.onchange = () => { loai = lx.value; kg = 0; veGia(); h2.scrollLeft = 0; bao(); };
  const veGia = () => h2.replaceChildren(lx, ...dsK().map((x, i) => { const b = nut(x[0], () => { kg = i; h2.querySelectorAll('button').forEach((c, j) => c.setAttribute('aria-pressed', j === i)); bao(); }); b.setAttribute('aria-pressed', i === kg); return b; }));
  const moBang = m => { bang.hidden = !m; bl.setAttribute('aria-expanded', m); if (m) gy.hidden = true; };

  // ---- bang loc
  const oSo = SO.map(([key, ten]) => { const d = el('div', null, 'd'), a = el('input'), b = el('input'); [[a, 'từ'], [b, 'đến']].forEach(([x, t]) => { x.type = 'text'; x.inputMode = 'decimal'; x.placeholder = t; x.setAttribute('aria-label', ten + ' ' + t); x.oninput = doc; }); d.append(el('span', ten), a, el('i', '–'), b); bang.append(d); return [key, a, b]; });
  const chon = (ten, ds, dat) => { const d = el('div', null, 'c2'), g = el('div'); g.setAttribute('role', 'group'); g.setAttribute('aria-label', ten); ds.forEach(([v, t]) => { const b = nut(t, () => { dat(v); g.querySelectorAll('button').forEach(c => c.setAttribute('aria-pressed', c === b)); bao(); }); b.setAttribute('aria-pressed', !v); g.append(b); }); d.append(el('span', ten), g); bang.append(d); return () => g.firstChild && g.querySelectorAll('button').forEach((c, i) => c.setAttribute('aria-pressed', !i)); };
  const lai = [chon('Đường vào', [['', 'Tất cả'], ['Xe hơi', 'Xe hơi'], ['Xe máy', 'Xe máy']], v => xe = v), chon('Thông hay cụt', [['', 'Tất cả'], ['Thông', 'Thông'], ['Cụt', 'Cụt']], v => thong = v)];
  function doc() { dai = oSo.map(([key, a, b]) => { let x = so(a.value), y = so(b.value); if (isNaN(x) && isNaN(y)) return 0; if (x > y) [x, y] = [y, x]; return [key, isNaN(x) ? -Infinity : x, isNaN(y) ? Infinity : y]; }).filter(Boolean); bao(); }
  const cuoi = el('div', null, 'cu'); cuoi.append(nut('Xóa lọc', () => { xoa(); bao(); }), xemN); bang.append(ghi, cuoi);
  const bao = () => {
    const n = ds.filter(test).length, s = dai.length + !!xe + !!thong; xemN.textContent = `Xem ${n} căn`; dem.textContent = s || ''; dem.hidden = !s; bl.classList.toggle('co', s > 0);
    const thieu = dai.length || xe || thong ? ds.filter(x => dai.some(([key]) => !(so(x[key]) > 0)) || xe && !x.c || thong && !x.r).length : 0;
    ghi.textContent = thieu ? `${thieu} căn chưa ghi đủ số liệu này nên không hiện.` : 'Có thể chỉ nhập một ô, ví dụ phòng ngủ từ 3. Ngang, dài tính theo mét tròn.'; doi();
  };
  const xoa = () => { loai = lx.value = ''; kg = 0; noi = giaGo = null; xe = thong = ''; dai = []; o.value = ''; gy.hidden = true; oSo.forEach(([, a, b]) => a.value = b.value = ''); lai.forEach(f => f()); veGia(); dem.hidden = true; bl.classList.remove('co'); xemN.textContent = `Xem ${ds.length} căn`; };

  // ---- o tim
  const QU = new Map(), PH = new Map();
  ds.forEach(n => {
    const p = n.o.split(', ').filter(x => x !== 'TP.HCM'), q = p.find(x => /^(?:quận|huyện|TP) /i.test(x)), ph = p.find(x => /^(?:phường|xã) /i.test(x)), them = (M, ten, n) => { const x = M.get(ten) || {ten, co:new Set()}; x.co.add(n.k); M.set(ten, x); };
    if (q) them(QU, q[0].toUpperCase() + q.slice(1), n);
    if (ph) { const m = ph.match(/^(.*?)(?: \(nay là (.*)\))?$/); them(PH, m[1] + (q ? ', ' + q : ''), n); if (m[2]) them(PH, m[2][0].toUpperCase() + m[2].slice(1) + ' (phường mới)', n); }
  });
  let hua; const taiDuong = () => hua ||= fetch('/web/duong.json').then(r => { if (!r.ok) throw 0; return r.json(); }).then(d => d.d.map(([ten, ph, t]) => ({ten, ph, t:thuong(ten), diem:t.reduce((a, x, i) => (i % 2 ? a[a.length - 1].push(x / 1000) : a.push([x / 1000]), a), [])}))).catch(() => { hua = null; return []; });
  const quanh = d => d.co ||= new Set(ds.filter(n => d.diem.some(p => xa(p, n.v) <= GAN_DUONG)).map(n => n.k));
  // tach tam gia ra khoi chu: '3-5 ty', 'duoi 6 ty', 'tam 5 ty', '10 trieu'
  const tach = s => {
    let t = ' ' + thuong(s).replace(/[–—]/g, '-').replace(/≤|<=?/g, ' duoi ').replace(/≥|>=?/g, ' tren ').replace(/\s+/g, ' ') + ' ', g = null, m;
    const v = x => +x.replace(',', '.'), dv = x => x[0] === 't' && x[1] !== 'r', f = x => String(x).replace('.', ',');
    if (m = t.match(/(\d+(?:[.,]\d+)?)\s*(?:ty|ti|trieu|tr)?\s*(?:-|den|toi)\s*(\d+(?:[.,]\d+)?)\s*(ty|ti|trieu|tr)(?![a-z])/)) g = {a:v(m[1]), b:v(m[2]), thue:!dv(m[3]), chu:`${f(v(m[1]))}–${f(v(m[2]))} `};
    else if (m = t.match(/(duoi|toi da|tren|tu|hon)?\s*(\d+(?:[.,]\d+)?)\s*(ty|ti|trieu|tr)(?![a-z])/)) { const x = v(m[2]), d = m[1]; g = /duoi|toi da/.test(d || '') ? {a:0, b:x, chu:'dưới ' + f(x) + ' '} : d ? {a:x, b:1e9, chu:'từ ' + f(x) + ' '} : {a:x * .8, b:x * 1.2, chu:'tầm ' + f(x) + ' '}; g.thue = !dv(m[3]); }
    if (g) { g.chu += g.thue ? 'triệu/tháng' : 'tỷ'; t = t.replace(m[0], ' ; ').replace(/(?:\s(?:gia|tam|khoang))*\s*;/, ' '); }
    return {g, q:t.replace(/\s+/g, ' ').trim()};
  };
  const khop = (t, q) => { const i = (' ' + t).indexOf(' ' + q); return i < 0 ? 0 : i === 0 ? 2 : 1; };
  const dat = (x, chuO) => { noi = x; o.value = chuO + (giaGo ? ' ' + giaGo.chu : ''); gy.hidden = true; o.blur(); moBang(false); bao(); const c = ds.filter(test).map(n => n.v), d = [...c, ...(x.diem || [])]; if (d.length) map.fitBounds(d, {paddingTopLeft:[40, 200], paddingBottomRight:[60, 150], maxZoom:15, animate:false}); };
  let lan = 0;
  const DEM = /^(?:(?:tim|mua|ban|can|cho|thue|nha|o|tren|gan|khu)\s+)+/; // chu dem dau cau: chi bo khi de nguyen khong thay gi (ten duong co chu 'ban', 'can')
  const goiY = async () => {
    const l = ++lan, {g, q} = tach(o.value), cu = JSON.stringify([giaGo, noi?.chu]); giaGo = g; noi = null; if (cu !== JSON.stringify([giaGo, undefined])) bao();
    if (!q) { gy.hidden = true; return []; }
    const ra = [], tim = async q => {
    const q2 = q.replace(/^(?:duong|pho) (?!so)/, ''), muc = (M, loai) => [...M.values()].map(x => [Math.max(khop(thuong(x.ten), q), khop(thuong(x.ten).replace(/^(?:quan|phuong|huyen|xa|tp) /, ''), q)), x]).filter(x => x[0]).sort((a, b) => b[0] - a[0] || b[1].co.size - a[1].co.size).slice(0, 4).forEach(([d, x]) => ra.push([d, loai, x.ten, x.co.size, () => dat({chu:x.ten.replace(' (phường mới)', ''), test:n => x.co.has(n.k)}, x.ten.replace(' (phường mới)', ''))]));
    muc(QU, 'Quận'); muc(PH, 'Phường');
    if (q2.length > 1) { const d = await taiDuong(); if (l !== lan) return; d.map(x => [khop(x.t, q2), x]).filter(x => x[0]).sort((a, b) => b[0] - a[0] || (b[1].t === q2) - (a[1].t === q2) || quanh(b[1]).size - quanh(a[1]).size).slice(0, 6).forEach(([m, x]) => ra.push([m, 'Đường', x.ten + (x.ph ? ', ' + x.ph : ''), quanh(x).size, () => dat({chu:'quanh đường ' + x.ten, test:n => quanh(x).has(n.k), diem:x.diem}, x.ten)])); }
    };
    await tim(q); if (!ra.length && DEM.test(q)) await tim(q.replace(DEM, '')); if (l !== lan) return [];
    gy.replaceChildren(...(ra.length ? ra.map(([, lo, t, n, f]) => { const b = nut('', f); b.append(el('small', lo), el('span', t), el('em', n + ' căn')); return b; }) : [el('p', 'Không thấy tên này. Bạn thử tên đường, phường hoặc quận khác.')])); gy.hidden = false; moBang(false); gy.scrollTop = 0; return ra;
  };
  let cho; o.onfocus = () => { taiDuong(); moBang(false); }; o.oninput = () => { clearTimeout(cho); cho = setTimeout(goiY, 180); };
  o.onkeydown = async e => { if (e.key === 'Escape') gy.hidden = true; if (e.key === 'ArrowDown' && !gy.hidden) { e.preventDefault(); gy.querySelector('button')?.focus(); } if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); clearTimeout(cho); const r = await goiY(), x = r.sort((a, b) => b[0] - a[0])[0]; if (x) x[4](); else if (giaGo) { o.blur(); xem(); } } };
  gy.onkeydown = e => { const b = document.activeElement, d = {ArrowDown:'nextElementSibling', ArrowUp:'previousElementSibling'}[e.key]; if (d) { e.preventDefault(); (b[d] || o).focus(); } if (e.key === 'Escape') { gy.hidden = true; o.focus(); } };
  map.on('click dragstart', () => { gy.hidden = true; moBang(false); });
  h1.append(o, bl); k.append(h1, h2, gy, bang); h2.addEventListener('wheel', e => { if (!e.deltaX && h2.scrollWidth > h2.clientWidth) { e.preventDefault(); h2.scrollLeft += e.deltaY; } }, {passive:false}); veGia(); dem.hidden = true; xemN.textContent = `Xem ${ds.length} căn`; ghi.textContent = 'Có thể chỉ nhập một ô, ví dụ phòng ngủ từ 3. Ngang, dài tính theo mét tròn.';
  return {khung:k, test, chu, xoa};
}
