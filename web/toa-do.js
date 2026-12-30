(() => {
const M = document.querySelector('#toado'); if (!M) return; const $ = s => document.querySelector(s);
function vn2000(la, ln, kt) {
  const a = 6378137, f = 1 / 298.257223563, e2 = f * (2 - f), R = Math.PI / 180, s = R / 3600, B = la * R, Ln = ln * R;
  const N = a / Math.sqrt(1 - e2 * Math.sin(B) ** 2), X = N * Math.cos(B) * Math.cos(Ln), Y = N * Math.cos(B) * Math.sin(Ln), Z = N * (1 - e2) * Math.sin(B);
  const rx = -.00928836 * s, ry = .01975479 * s, rz = -.00427372 * s, k = 1 + .252906278e-6, x = (X + 191.90441429) / k, y = (Y + 39.30318279) / k, z = (Z + 111.45032835) / k;
  const x1 = x + rz * y - ry * z, y1 = -rz * x + y + rx * z, z1 = ry * x - rx * y + z, p = Math.hypot(x1, y1);
  let b = Math.atan2(z1, p * (1 - e2)); for (let i = 0; i < 6; i++) b = Math.atan2(z1 + e2 * a / Math.sqrt(1 - e2 * Math.sin(b) ** 2) * Math.sin(b), p);
  const l = Math.atan2(y1, x1) - kt * R, n = a / Math.sqrt(1 - e2 * Math.sin(b) ** 2), t = Math.tan(b) ** 2, c = e2 / (1 - e2) * Math.cos(b) ** 2, A = l * Math.cos(b);
  const M = a * ((1 - e2 / 4 - 3 * e2 ** 2 / 64 - 5 * e2 ** 3 / 256) * b - (3 * e2 / 8 + 3 * e2 ** 2 / 32 + 45 * e2 ** 3 / 1024) * Math.sin(2 * b) + (15 * e2 ** 2 / 256 + 45 * e2 ** 3 / 1024) * Math.sin(4 * b) - 35 * e2 ** 3 / 3072 * Math.sin(6 * b));
  return [.9999 * (M + n * Math.tan(b) * (A ** 2 / 2 + (5 - t + 9 * c + 4 * c * c) * A ** 4 / 24)), 5e5 + .9999 * n * (A + (1 - t + c) * A ** 3 / 6 + (5 - 18 * t + t * t + 72 * c) * A ** 5 / 120)];
}
const nguoc = (x, y, kt) => { let la = x / 110600, ln = kt + (y - 5e5) / 109300; for (let i = 0; i < 14; i++) { const [a, b] = vn2000(la, ln, kt); la += (x - a) / 110600; ln += (y - b) / 109300; } return [la, ln]; };
const f = (n, d) => n.toLocaleString('vi-VN', {minimumFractionDigits: d, maximumFractionDigits: d});
const doc = s => { const so = (s.match(/\d[\d.,\s]*\d/g) || []).flatMap(t => t.trim().split(/\s+/)).map(t => { const k = (t.match(/[.,]/g) || []).length; t = k > 1 ? t.replace(/[.,](?=\d{3}(?:\D|$))/g, '') : t; return parseFloat(t.replace(',', '.')); }).filter(n => n > 1e5 && n < 26e5); const p = []; for (let i = 0; i + 1 < so.length; i++) { const a = so[i], b = so[i + 1]; if (a > 85e4 && b > 1e5 && b < 85e4) p.push([a, b]), i++; else if (b > 85e4 && a > 1e5 && a < 85e4) p.push([b, a]), i++; } return p; };
const ve = (to, ds, ghi, link) => { $('.kq .to').textContent = to; $('.kq dl').replaceChildren(...ds.map(([a, b]) => { const d = document.createElement('div'), t = document.createElement('dt'), v = document.createElement('dd'); t.textContent = a; v.textContent = b; d.append(t, v); return d; })); const g = $('.kq .ghi'); g.hidden = !ghi; g.textContent = ghi || ''; const l = $('#mobd'); l.hidden = !link; if (link) l.href = 'https://www.google.com/maps/search/?api=1&query=' + link; };
const chay = () => {
  const kt = +M.tinh.value, xuoi = M.huong.value === 'vn'; $('#o1').hidden = !xuoi; $('#o2').hidden = xuoi;
  if (xuoi) {
    const p = doc(M.vn.value); if (!p.length) return ve('–', [], 'Nhập X (7 chữ số) và Y (6 chữ số) của ít nhất một góc.');
    const g = p.map(([x, y]) => nguoc(x, y, kt)), n = p.length, tb = [0, 1].map(k => g.reduce((s, a) => s + a[k], 0) / n), xa = p.some(([x, y]) => Math.hypot(x - p[0][0], y - p[0][1]) > 2000);
    const trung = n > 3 && p[0][0] === p[n - 1][0] && p[0][1] === p[n - 1][1], v = trung ? p.slice(0, -1) : p, dt = v.length > 2 && !xa ? Math.abs(v.reduce((s, [x, y], i) => { const [a, b] = v[(i + 1) % v.length]; return s + x * b - a * y; }, 0)) / 2 : 0;
    ve(tb.map(t => t.toFixed(6)).join(', '), [...g.slice(0, 12).map((a, i) => ['Góc ' + (i + 1), a.map(t => t.toFixed(6)).join(', ')]), ...(dt ? [['Diện tích theo các góc', f(dt, 1) + ' m²']] : [])], xa ? 'Các góc cách nhau quá xa, bạn kiểm tra lại số đã nhập.' : '', tb.map(t => t.toFixed(6)).join(','));
  } else {
    const s = (M.gg.value.match(/-?\d+(?:\.\d+)?/g) || []).map(Number), i = s.findIndex((a, k) => a > 7 && a < 24 && s[k + 1] > 101 && s[k + 1] < 111); if (i < 0) return ve('–', [], 'Dán hai số vĩ độ, kinh độ chép từ Google Maps, ví dụ 10.776900, 106.700900.');
    const [x, y] = vn2000(s[i], s[i + 1], kt); ve(`X ${x.toFixed(2)}`, [['X (Bắc)', x.toFixed(2)], ['Y (Đông)', y.toFixed(2)]], '', s[i] + ',' + s[i + 1]);
  }
};
M.oninput = M.onchange = chay; M.onsubmit = e => e.preventDefault(); chay();
})();
