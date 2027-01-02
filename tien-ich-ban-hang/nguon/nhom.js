// Nhom Facebook: doc ten nhom ra quan, loai tin; chon nhom hop voi can nha. Khong dung DOM de chay duoc ca trong service worker.
var NH = (() => {
const goc = t => String(t ?? '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/[‐-―−－]/g, '-').replace(/[^a-z0-9,&/+.-]+/g, ' ').replace(/\s+/g, ' ').trim();
const CHU = {'Bình Tân': 'binh tan', 'Tân Phú': 'tan phu', 'Tân Bình': 'tan binh', 'Gò Vấp': 'go vap', 'Phú Nhuận': 'phu nhuan', 'Bình Thạnh': 'binh thanh', 'Thủ Đức': 'thu duc', 'Bình Chánh': 'binh chanh', 'Hóc Môn': 'hoc mon', 'Nhà Bè': 'nha be', 'Củ Chi': 'cu chi', 'Cần Giờ': 'can gio'};
const QUAN = [...Array.from({length: 12}, (_, i) => 'Quận ' + (i + 1)), ...Object.keys(CHU)];
const KHU = {'tay sai gon': ['Bình Tân', 'Tân Phú', 'Quận 6', 'Bình Chánh'], 'nam sai gon': ['Quận 7', 'Nhà Bè', 'Quận 8', 'Bình Chánh'], 'dong sai gon': ['Thủ Đức'], 'phu my hung': ['Quận 7'], 'thao dien': ['Thủ Đức'], 'cho lon': ['Quận 5', 'Quận 6', 'Quận 10', 'Quận 11']};
const KHAC = /\b(ha noi|da nang|binh duong|dong nai|bien hoa|long an|vung tau|can tho|nha trang|da lat|lam dong|hai phong|tay ninh|binh phuoc|tien giang|phan thiet|quy nhon|phu quoc|hue)\b/;
function doc(ten) { // {loai: 'bds' | 'cudan' | 'khac', quan: [], tp, tinh, thue: '' | 'thue' | 'ban', canho}
  const t = goc(ten), q = new Set();
  for (const m of t.matchAll(/(?:^|[^a-z])(?:quan|q)[. ]*((?:1[0-2]|[1-9])(?![\d])(?:\s*[-,&/+]\s*(?:(?:quan|q)[. ]*)?(?:1[0-2]|[1-9])(?!\d))*)/g)) (m[1].match(/\d+/g) || []).forEach(x => q.add('Quận ' + x));
  for (const [k, v] of Object.entries(CHU)) if (new RegExp(`(?:^|[^a-z])${v}(?![a-z])`).test(t)) q.add(k);
  for (const [k, v] of Object.entries(KHU)) if (t.includes(k)) v.forEach(x => q.add(x));
  if (q.has('Quận 2') || q.has('Quận 9')) q.add('Thủ Đức');
  const tp = /\b(tp ?\.? ?hcm|tphcm|hcm|ho chi minh|sai gon|saigon)\b/.test(t), nhaDat = /bat dong san|\bbds\b|nha dat|dat nha|nha pho|\bnha (?:ban|dep|rieng)|(?:mua|ban) nha|cho thue nha|nha cho thue|thue nha|nha nguyen can/.test(t);
  const tro = /phong tro|can ho|chung cu/.test(t), cam = /quy hoach|nha o xa hoi|nguoi hoa|hoa kieu/.test(t); // nhom hoi dap quy hoach khong phai cho dang ban nha
  const loai = cam ? 'khac' : nhaDat || tro ? 'bds' : q.size && /cu dan|\bdan\b|\bcho\b|rao vat|mua ban/.test(t.replace(/cho lon/g, ' ')) && !/spa|kho hang/.test(t) ? 'cudan' : 'khac';
  return {loai, quan: [...q], tp, tinh: KHAC.test(t) && !tp && !q.size, thue: /thue|phong tro/.test(t) ? (/\bban\b/.test(t) ? '' : 'thue') : /\bban\b/.test(t) ? 'ban' : '', canho: tro && !/nha|dat\b|bat dong san|\bbds\b/.test(t.replace(/phong tro|can ho|chung cu/g, ' '))};
}
// muc: 1 dung quan, 2 toan thanh pho, 3 cu dan trong quan, 0 khong hop
function hop(n, tin) {
  const d = doc(n.ten), q = tin.quan;
  if (n.dat === 'khong') return 0;
  if (n.dat === 'tp') return 2; if (n.dat) return n.dat === q || n.dat === 'Thủ Đức' && /^Quận [29]$/.test(q) ? 1 : 0;
  if (d.loai === 'khac' || d.tinh) return 0;
  if (tin.thue ? d.thue === 'ban' : d.thue === 'thue' || d.canho) return 0;
  const trung = q && (d.quan.includes(q) || /^Quận [29]$/.test(q) && d.quan.length === 1 && d.quan[0] === 'Thủ Đức');
  if (d.loai === 'cudan') return trung ? 3 : 0;
  return d.quan.length ? (trung ? 1 : 0) : d.tp ? 2 : 0;
}
const NGAY = 864e5, TOI = 8, IT = 5;
function chon(dsNhom, tin, nhatKy = {}, toi = TOI) { // tra ve moi nhom hop, nhom duoc chon san dung truoc
  const bay = Date.now(), ds = Object.entries(dsNhom).map(([id, n]) => {
    const k = nhatKy[id] || {}, can = k.can?.[tin.ma] || 0;
    return {id, ten: n.ten, muc: hop(n, tin), rong: doc(n.ten).quan.length || 99, hop: +!(tin.thue && doc(n.ten).thue === 'thue'), luc: k.luc || 0, can: bay - can < 7 * NGAY ? can : 0, chon: false};
  }).filter(n => n.muc);
  const xep = (a, b) => a.muc - b.muc || a.luc - b.luc || a.hop - b.hop || a.rong - b.rong || a.ten.localeCompare(b.ten, 'vi'); ds.sort(xep); // lau chua dang thi len truoc
  let dem = 0; const lay = (muc, den) => ds.forEach(n => { if (n.muc === muc && !n.can && dem < den) { n.chon = true; dem++; } });
  lay(1, toi); lay(2, Math.min(IT, toi)); // du nhom dung quan thi thoi, thieu moi them nhom toan thanh pho
  return [...ds.filter(n => n.chon), ...ds.filter(n => !n.chon)].map(({rong, luc, hop, ...n}) => n);
}
const url = id => `https://www.facebook.com/groups/${id}/`;
const QUET = 'https://www.facebook.com/groups/joins/', CU = 7 * NGAY;
return {goc, doc, hop, chon, url, QUAN, QUET, CU, TOI, NHAN: {1: 'đúng quận', 2: 'toàn TP.HCM', 3: 'nhóm cư dân'}};
})();
