(() => {
const F = document.querySelector('#tragia'); if (!F) return; const $ = s => document.querySelector(s), ra = $('#ketqua'), dem = $('#demgia'), q = $('#quancu'), p = $('#phuong');
const khong = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(), tr = n => (n / 1000).toLocaleString('vi-VN', {maximumFractionDigits: 1});
const el = (t, x, c) => { const e = document.createElement(t); if (x != null) e.textContent = x; if (c) e.className = c; return e; };
let D, K; const nap = fetch('/banggiadat/gia-dat.json').then(r => { if (!r.ok) throw 0; return r.json(); }).then(d => { D = d; K = d.r.map(r => ' ' + khong(r[1]) + ' '); let t = 0; d.q.forEach(([den, ten], i) => { q.add(new Option(ten + ' cũ', i)); }); napPhuong(); });
const khoang = i => [i ? D.q[i - 1][0] : 0, D.q[i][0]];
function napPhuong() { const cu = p.value; p.length = 1; const [a, b] = q.value === '' ? [0, D.w.length] : khoang(+q.value); D.w.map((w, i) => [w, i]).slice(a, b).sort((x, y) => x[0].localeCompare(y[0], 'vi')).forEach(([w, i]) => p.add(new Option(w, i))); if ([...p.options].some(o => o.value === cu)) p.value = cu; }
let gioi = 40;
function chay() {
  if (!D) return; const t = khong(F.duong.value.replace(/^\s*đường\s+(?!số|\d)/i, '')), [a, b] = q.value === '' ? [0, 999] : khoang(+q.value);
  if (!t && p.value === '') { ra.replaceChildren(); dem.textContent = ''; $('#them').hidden = true; return; }
  let ds = []; D.r.forEach((r, i) => { if (r[0] < a || r[0] >= b || (p.value !== '' && r[0] !== +p.value)) return; const k = K[i]; const d = !t ? 1 : k === ` ${t} ` ? 4 : k.startsWith(` ${t} `) ? 3 : k.includes(` ${t} `) ? 2 : k.includes(' ' + t) ? 1 : 0; if (d) ds.push([d, i]); });
  ds.sort((x, y) => y[0] - x[0] || x[1] - y[1]);
  const m2 = parseFloat(F.dt.value.replace(',', '.')) || 0, hs = +F.vt.value * (F.sau.checked ? .9 : 1), loai = +F.loai.value;
  dem.textContent = ds.length ? `${ds.length.toLocaleString('vi-VN')} đoạn đường khớp. Giá tính bằng triệu đồng/m².` : 'Không thấy đường này. Bạn thử gõ ít chữ hơn, hoặc chọn phường.';
  ra.replaceChildren(...ds.slice(0, gioi).map(([, i]) => { const r = D.r[i], x = el('tr'), n = el('td'), g = r[loai]; n.append(el('b', r[1]), el('br'), el('span', D.w[r[0]], 'nho')); x.append(n, el('td', r[2] + (r[3] ? ' đến ' + r[3] : '')), el('td', tr(g), 's'), el('td', tr(g * hs), 's')); const c = el('td', m2 ? (g * hs * m2 / 1e6).toLocaleString('vi-VN', {maximumFractionDigits: 2}) + ' tỷ' : '–', 's'); c.style.fontWeight = 700; x.append(c); return x; }));
  $('#them').hidden = ds.length <= gioi; $('#bangkq').hidden = !ds.length;
}
const dau = () => { gioi = 40; nap.then(chay, () => { dem.textContent = 'Chưa tải được bảng giá, bạn tải lại trang giúp.'; }); };
F.onsubmit = e => { e.preventDefault(); dau(); $('#bangkq').scrollIntoView({block: 'nearest'}); }; F.oninput = dau; q.onchange = () => { napPhuong(); dau(); };
$('#them').onclick = () => { gioi += 80; chay(); }; document.querySelectorAll('[data-duong]').forEach(b => b.onclick = () => { F.duong.value = b.dataset.duong; dau(); });
const u = new URLSearchParams(location.search).get('duong'); if (u) { F.duong.value = u; dau(); }
})();
