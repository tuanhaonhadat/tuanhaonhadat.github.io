// Robot tra loi khach hoi nha co dinh metro khong. Tinh ngay tren may khach tu duong-hinh.json (hinh duong OpenStreetMap) va metro.json, khong gui dia chi di dau.
// Chi biet toi ten duong va phuong, khong biet so nha nam doan nao, nen luon bao khoang cach gan nhat va xa nhat cua ca doan duong.
const HOI = /\b(metro|mrt|tau dien|tuyen tau|nha ga|ga tau|tod|lrt|brt|duong sat)\b/, QHOACH = /\b(quy hoach|lo gioi|giai toa|mo duong|thu hoi dat|hanh lang)\b/, TIMNHA = /\b(tim nha|mua|thue|can tim|nha duoi|nha tren|phong ngu|pn)\b|\d\s*(ty|ti|trieu|tr)\b/;
const TAT = [[/\bcmt ?8\b|\bcach mang thang 8\b/g, 'cach mang thang tam'], [/\bxvnt\b/g, 'xo viet nghe tinh'], [/\bntmk\b/g, 'nguyen thi minh khai'], [/\bdbp\b/g, 'dien bien phu'], [/\bnkkn\b/g, 'nam ky khoi nghia'], [/\blbb\b/g, 'luy ban bich'], [/\b3\/2\b/g, '3 thang 2'], [/\b30\/4\b/g, '30 thang 4'], [/\bba thang hai\b/g, '3 thang 2']];
const CAUHOI = /\?|\b(khong|ko|hong|bao nhieu|bao gio|khi nao|the nao|ra sao|tai sao|vi sao|la gi|gi|nao|o dau|co nen|nhu nao)\b/, NHATOI = /\bnha (?:cua )?(?:toi|minh|em|anh|chi|ban|nay|o)\b|\b(dinh|vuong|cach|gan nha)\b/;
const LA = {kt:'đang chạy', xd:'đang xây', qh:'quy hoạch'}, GAN_THAT = .06, GAN_SO_DO = .3; // km
const X = 109.3, Y = 111.32;
const toi = (p, a, b) => { const bx = (b[1] - a[1]) * X, by = (b[0] - a[0]) * Y, px = (p[1] - a[1]) * X, py = (p[0] - a[0]) * Y, t = Math.max(0, Math.min(1, (px * bx + py * by) / (bx * bx + by * by || 1))); return [Math.hypot(px - bx * t, py - by * t), [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]]; };
const km = v => v < .1 ? 'dưới 100 m' : v < .95 ? Math.round(v * 20) * 50 + ' m' : v.toFixed(1).replace('.', ',') + ' km';
const khoangCach = (a, b) => km(a) === km(b) ? (a < .1 ? km(a) : 'khoảng ' + km(a)) : a < .1 ? `từ ${km(a)} đến khoảng ${km(b)}` : `khoảng ${km(a)} đến ${km(b)}`;

export function taoHoi({thuong, DS_CU, DS_MOI}) {
  const gon = s => { let t = ' ' + thuong(s).replace(/[,.;:?!()"]+/g, ' , ').replace(/\s+/g, ' ') + ' '; TAT.forEach(([a, b]) => { t = t.replace(a, b); }); return t; };
  let D = null, Q = null, cho = null;
  const tai = () => cho || (cho = Promise.all(['/web/duong-hinh.json?v=1', '/metro.json?v=3'].map(u => fetch(u).then(r => { if (!r.ok) throw Error(u + r.status); return r.json(); }))).then(([d, q]) => {
    D = new Map(); d.d.forEach(([ten, ds]) => { const t = gon(ten).trim(); if (!D.has(t)) D.set(t, []); D.get(t).push(...ds.map(([ph, ...g]) => ({ten, ph, g:g.map(v => { let a = 0, b = 0; const r = []; for (let i = 0; i < v.length; i += 2) r.push([(a += v[i]) / 1e5, (b += v[i + 1]) / 1e5]); return r; })}))); }); Q = q;
  }).catch(e => { cho = null; throw e; }));
  const quanCua = ph => [...new Set(DS_CU.filter(c => c.moi.includes(ph.replace(/^(?:Phường|Xã|Đặc khu) /, ''))).map(c => c.quan))];
  const tenPh = ph => ph ? ph[0].toLowerCase() + ph.slice(1) : 'chưa rõ phường';
  // tach phuong, quan trong cau. cu: cac phuong cu khop ten; moi: ten phuong moi
  const tachNoi = t => {
    let q = null, cu = [], moi = null, cau = t; const bo = (i, n) => { cau = cau.slice(0, i) + ' , ' + cau.slice(i + n); };
    const qs = [...new Map(DS_CU.map(c => [c.q, c.quan]))].sort((a, b) => b[0].length - a[0].length);
    for (const [k, quan] of qs) { const m = cau.match(new RegExp(`\\b(?:quan|huyen|q) ?(?:, )?0?${k}(?=[ ,])`)); if (m) { q = {k, quan}; bo(m.index, m[0].length); break; } }
    const ten = [...new Set([...DS_CU.map(c => c.t), ...DS_MOI.map(m => thuong(m))])].sort((a, b) => b.length - a.length);
    const nhan = x => { cu = DS_CU.filter(c => c.t === x); moi = DS_MOI.find(m => thuong(m) === x) || null; };
    for (const x of ten) { const m = cau.match(new RegExp(`\\b(?:phuong|xa|thi tran|p|f) ?(?:, )?0?${x}(?=[ ,])`)); if (m) { nhan(x); bo(m.index, m[0].length); break; } }
    return {q, cu, moi, cau, them:sau0 => { let sau = sau0.replace(/(?:[ ,]+(?:khong|ko|co|bi|dinh|gan|metro|quy hoach|vay|a|nhe|ha|duoc|toi|nha))+[ ,]*$/, ' '); // sau ten duong: "Phu Tho Hoa, Tan Phu" khong ghi chu phuong, quan
      if (!q) { const k = qs.find(([k]) => !/^\d/.test(k) && new RegExp(`\\b${k}(?= *(?:,? *(?:tp|thanh pho|ho chi minh|hcm|sai gon)[ a-z,]*)?[ ,]*$)`).test(sau)); if (k) { q = {k:k[0], quan:k[1]}; sau = sau.replace(new RegExp(`\\b${k[0]}[^]*$`), ' '); } }
      if (!cu.length && !moi) { const x = ten.find(x => !/^\d/.test(x) && new RegExp(`\\b${x}(?=[ ,])`).test(sau)); if (x) nhan(x); }
      return {q, cu, moi};
    }};
  };
  const SO_NHA = /\b(?:so nha |so |nha )?(\d+[a-z]?(?:\/\d+[a-z]?)*)(?= (?!ty\b|ti\b|tr\b|trieu\b|phong\b|pn\b|tang\b|lau\b|m2?\b|met\b|can\b|,))/;
  const timDuong = cau => { // ten dung ngay sau so nha hoac chu "duong" duoc uu tien, roi toi ten dung truoc, roi ten dai
    let nhat = null;
    for (const t of D.keys()) {
      if (!/ /.test(t) && !/\d/.test(t) && !new RegExp(`\\b(?:duong|\\d+[a-z]?) ${t}(?= )`).test(cau)) continue;
      const i = cau.indexOf(' ' + t + ' '); if (i < 0) continue;
      const truoc = cau.slice(0, i), uu = /(?:\bduong|\bpho|\d[a-z]?)$/.test(truoc) ? 1 : 0, x = {t, i, uu};
      if (!nhat || uu > nhat.uu || (uu === nhat.uu && (i < nhat.i || (i === nhat.i && t.length > nhat.t.length)))) nhat = x;
    }
    return nhat;
  };
  const lech = (a, b) => { let r = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const s = [i]; for (let j = 1; j <= b.length; j++) s[j] = Math.min(r[j] + 1, s[j - 1] + 1, r[j - 1] + (a[i - 1] !== b[j - 1])); r = s; } return r[b.length]; };
  const gan = (A, B) => A.some(u => B.some(v => u.g.flat().some(p => v.g.flat().some(q => Math.hypot((p[0] - q[0]) * Y, (p[1] - q[1]) * X) < .3))));
  const nhom = ds => { const r = []; ds.forEach(x => { const c = r.filter(n => gan(n, [x])), m = c.flat().concat(x); c.forEach(n => r.splice(r.indexOf(n), 1)); r.push(m); }); return r; };
  const noiO = n => { const ph = [...new Set(n.map(x => x.ph).filter(Boolean))], q = [...new Set(ph.flatMap(quanCua))]; return ph.slice(0, 2).map(tenPh).join(', ') + (ph.length > 2 ? '…' : '') + (q.length ? ` (${q.slice(0, 2).join(', ')} cũ)` : ''); };

  const tinh = n => {
    const diem = n.flatMap(x => x.g.flatMap(g => g.flatMap((p, i) => { if (!i) return [p]; const a = g[i - 1], k = Math.max(1, Math.ceil(Math.hypot((p[0] - a[0]) * Y, (p[1] - a[1]) * X) / .04)); return Array.from({length:k}, (_, j) => [a[0] + (p[0] - a[0]) * (j + 1) / k, a[1] + (p[1] - a[1]) * (j + 1) / k]); })));
    const do1 = f => { let a = 1e9, b = 0, tu, den; diem.forEach(p => { const [d, q] = f(p); if (d < a) { a = d; tu = p; den = q; } if (d > b) b = d; }); return {a, b, tu, den}; };
    const tuyen = Q.tuyen.filter(t => t.l !== 'brt').map(t => ({t, ...do1(p => { let r = [1e9]; t.g.forEach(g => { for (let i = 1; i < g.length; i++) { const x = toi(p, g[i - 1], g[i]); if (x[0] < r[0]) r = x; } }); return r; })})).sort((x, y) => x.a - y.a);
    const ga = Q.ga.filter(g => g.l === 'metro').map(g => ({g, ...do1(p => toi(p, g.p, g.p))})).sort((x, y) => x.a - y.a)[0];
    return {metro:tuyen.filter(x => x.t.l === 'metro'), khac:tuyen.filter(x => x.t.l !== 'metro' && x.a < (x.t.s ? GAN_SO_DO : GAN_THAT)), ga};
  };
  const ZALO = {zalo:1}, LAI = {lai:1};
  const ketQua = (n, so, hoiQH) => {
    const {metro, khac, ga} = tinh(n), ten = n[0].ten, cham = metro.filter(x => x.a < (x.t.s ? GAN_SO_DO : GAN_THAT)), that = cham.filter(x => !x.t.s).sort((x, y) => (x.t.t === 'qh') - (y.t.t === 'qh')), g = metro[0], tt = x => `${x.t.n} (${LA[x.t.t]})`, chu = [];
    const duong = /^(?:Đường|Phố|Quốc lộ|Tỉnh lộ|Hương lộ|Đại lộ|Xa lộ)\b/i.test(ten) ? ten : 'đường ' + ten;
    chu.push(`Tôi đã kiểm tra ${duong}, đoạn qua ${noiO(n)}.`);
    if (that.length) chu.push({b:`Có metro đi qua: ${that.map(tt).join('; ')} chạy dọc hoặc cắt ngang đường này.`}, `Tính cả đoạn đường thì cách ${that[0].t.n.split(':')[0].toLowerCase()} ${khoangCach(that[0].a, that[0].b)}.`, 'Đường có metro đi qua chưa có nghĩa là nhà bạn nằm trong ranh làm metro, phải xem đúng thửa đất.');
    else if (cham.length) chu.push({b:`Có thể có metro đi qua hoặc đi gần: ${cham.map(x => `${tt(x)}, cách ${khoangCach(x.a, x.b)}`).join('; ')}.`}, `${cham.length > 1 ? 'Các tuyến' : 'Tuyến'} này mới là sơ đồ quy hoạch, vị trí thật có thể lệch vài trăm mét.`);
    else chu.push({b:'Không thấy tuyến metro nào đi qua đường này.'});
    if (!cham.length) chu.push(`Tuyến gần nhất: ${tt(g)}, cách ${khoangCach(g.a, g.b)}.` + (g.t.s ? ' Tuyến này vẽ theo sơ đồ quy hoạch, có thể lệch vài trăm mét.' : ''));
    const so2 = that.length ? cham.filter(x => x.t.s) : []; if (so2.length) chu.push(`Theo sơ đồ quy hoạch, gần đây còn có ${so2.map(x => x.t.n).join('; ')}.`);
    const lam = metro.find(x => x.t.t !== 'qh'); if (lam && !cham.includes(lam) && lam !== g) chu.push(`Tuyến đang chạy hoặc đang xây gần nhất: ${tt(lam)}, cách ${khoangCach(lam.a, lam.b)}.`);
    if (ga) chu.push(`Ga gần nhất đã có vị trí: ga ${ga.g.n} (${LA[ga.g.t]}), cách ${khoangCach(ga.a, ga.b)}.`);
    khac.forEach(x => chu.push(`Gần đường này còn có ${tt(x)}.`));
    chu.push({nho:`Khoảng cách đo theo đường chim bay, tính cho cả đoạn đường${so ? `, chưa biết nhà số ${so.toUpperCase()} nằm ở đầu nào` : ''}.`});
    if (hoiQH) chu.push('Lộ giới và quy hoạch sử dụng đất phải tra theo đúng thửa đất, robot chưa tra được.');
    chu.push('Muốn kiểm tra chuyên sâu cho đúng căn nhà, bạn nhắn Tuấn Hào Nhà Đất nhé.');
    return {chu, nut:[ZALO, {ve:{duong:n.flatMap(x => x.g), tu:g.tu, den:g.den, ten, tuyen:g.t.n, mau:g.t.m, cach:km(g.a)}}, LAI], xong:1};
  };
  const HOI_DC = 'Bạn cung cấp thêm địa chỉ nhà giúp tôi nhé: số nhà, tên đường, phường, quận. Tôi sẽ kiểm tra cho bạn.';
  return {
    tai,
    // cau nay la hoi metro, quy hoach hay la tim mua nha. dang: robot dang cho khach ghi dia chi
    la:(c, dang) => { const t = gon(c); if (TIMNHA.test(t)) return false; return HOI.test(t) || QHOACH.test(t) || (dang && /[a-z]{2}/.test(t)) || (/^ (?:dia chi |so nha |so |nha )?\d+[a-z]?(?:\/\d+[a-z]?)* (?!ty\b|ti\b|tr\b|phong|pn|tang|lau|m2?\b|met|can\b)[a-z0-9]/.test(t) && !/\bphong ngu\b/.test(t)); },
    cauHoi:c => CAUHOI.test(gon(c)), hoiMetro:c => HOI.test(gon(c)),
    async tomTat() { await tai(); return 'Các tuyến metro, đường sắt trên bản đồ:\n' + Q.tuyen.map(t => `${t.n}: ${LA[t.t]}, ${String(t.km).replace('.', ',')} km${t.c ? '. ' + t.c : ''}`).join('\n'); },
    async tra(c) {
      const t0 = gon(c), hoiQH = QHOACH.test(t0); await tai();
      const sach = t0.replace(/(?:\+?84|\b0)(?:[ .-]?\d){9}\b/g, ' ').replace(/\b(?:metro|tuyen|lrt|tuyen metro)(?: so)? \d+\b/g, ' , '), noi = tachNoi(sach), dg = timDuong(noi.cau), so = dg && dg.i > 0 ? noi.cau.slice(0, dg.i + 1).match(/(\d+[a-z]?(?:\/\d+[a-z]?)*)(?: (?:duong|pho))? $/)?.[1] : '';
      if (!dg) {
        const m = noi.cau.match(SO_NHA), sau = (m ? noi.cau.slice(m.index + m[0].length) : noi.cau.match(/\bduong (.*)/)?.[1] || '').split(',')[0].replace(/\b(duong|co|dinh|metro|khong|bi|nha|toi)\b.*$/, '').trim();
        if (sau.length > 4) {
          const g = [...D.keys()].filter(k => k.length > 4).map(k => [lech(k, sau.split(' ').slice(0, k.split(' ').length).join(' ')), k]).filter(x => x[0] <= (x[1].length > 9 ? 2 : 1)).sort((a, b) => a[0] - b[0] || b[1].length - a[1].length).slice(0, 4);
          if (g.length) return {chu:['Tôi chưa thấy đúng tên đường này. Có phải bạn muốn hỏi đường:'], nut:g.map(([, k]) => ({chon:D.get(k)[0].ten, hoi:`${m ? m[1] + ' ' : ''}đường ${D.get(k)[0].ten}` + (noi.cu[0] ? `, phường ${noi.cu[0].p}` : noi.moi ? `, phường ${noi.moi}` : '') + (noi.q ? `, ${noi.q.quan}` : '')}))};
          if (CAUHOI.test(t0) && !m) return {mo:1};
          return {chu:['Tôi chưa tìm thấy tên đường này trên bản đồ. Bạn xem lại tên đường, hoặc nhắn Tuấn Hào Nhà Đất kiểm tra giúp.'], nut:[ZALO]};
        }
        if (CAUHOI.test(t0) && !(HOI.test(t0) && (NHATOI.test(t0) || noi.q || noi.moi || noi.cu.length)) && !(hoiQH && NHATOI.test(t0))) return {mo:1};
        if (noi.q || noi.cu.length || noi.moi) return {chu:['Bạn cho tôi thêm tên đường nhé, ví dụ: 272 Tôn Thất Hiệp, phường 12, quận 11.'], nut:[]};
        if (HOI.test(t0)) return {chu:[HOI_DC], nut:[]};
        if (hoiQH) return {chu:['Lộ giới và quy hoạch sử dụng đất phải tra theo đúng thửa đất, robot chưa tra được. Bạn nhắn Tuấn Hào Nhà Đất để kiểm tra nhé.', 'Còn nhà có gần tuyến metro không thì tôi kiểm tra được ngay. ' + HOI_DC], nut:[ZALO]};
        if (!/\d/.test(sach)) return {mo:1};
        return {chu:['Tôi chưa đọc được địa chỉ. Bạn ghi giúp số nhà, tên đường, phường, quận, ví dụ: 272 Tôn Thất Hiệp, phường 12, quận 11.'], nut:[ZALO]};
      }
      const {q, cu, moi} = noi.them(noi.cau.slice(dg.i + dg.t.length + 1)); let ds = D.get(dg.t);
      if (/[^\x00-\x7f]/.test(c) && new Set(ds.map(x => thuong(x.ten))).size === 1) { const dau = ds.filter(x => c.normalize('NFC').toLowerCase().includes(x.ten.toLowerCase())); if (dau.length) ds = dau; }
      const phMoi = new Set((q && cu.some(x => x.q === q.k) ? cu.filter(x => x.q === q.k) : q && moi && !cu.length ? [] : cu).flatMap(x => x.moi)); if (moi && !(q && cu.some(x => x.q === q.k))) phMoi.add(moi);
      const trong = (x, S) => S.has(x.ph.replace(/^(?:Phường|Xã|Đặc khu) /, '')), coPh = phMoi.size ? ds.filter(x => trong(x, phMoi) && (!q || quanCua(x.ph).includes(q.quan))) : [], coQ = q ? ds.filter(x => quanCua(x.ph).includes(q.quan)) : [];
      const chon = coPh.length ? coPh : coQ.length ? coQ : ds, ns = nhom(ds).map(n => n.filter(x => chon.includes(x))).filter(n => n.length), lac = (phMoi.size || q) && !coPh.length && !coQ.length;
      if (!lac && ns.length === 1) { const r = ketQua(ns[0], so, hoiQH); if (phMoi.size && !coPh.length) r.chu.splice(1, 0, `Bản đồ không ghi đường này ở đúng phường bạn nói, tôi lấy đoạn trong ${q.quan}.`); return r; }
      const nutCho = ns.sort((a, b) => b.length - a.length).slice(0, 8).map(n => ({chon:noiO(n) || 'Chưa rõ phường', lay:() => ketQua(n, so, hoiQH)}));
      return {chu:[lac ? `Tôi không thấy đường ${ds[0].ten} ở nơi bạn ghi. Đường tên này có ở:` : `Có nhiều đường tên ${ds[0].ten}. Nhà bạn ở:`], nut:lac ? [...nutCho, ZALO] : nutCho};
    },
  };
}
