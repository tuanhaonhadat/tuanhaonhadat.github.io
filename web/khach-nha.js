// Ban do cua khach (trang /): hien nguon nha, an khi phong to gan, nut an hien, robot loc nha. Trang agent, admin khong dung tep nay.
// Chi doc web/nha.json (du lieu da cong khai tren trang tin). Toa do v trong do da lam tron ve o khoang 300 m tu luc dung trang, khong phai vi tri that:
// tuyet doi khong doi sang toa do that o day hay o .tu-dang/soan.js.
const GAN = 16; // tu muc nay ban do hien ro ten hem: an nha
const nho = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; };
const gonGia = n => n.g.replace(/^Nhỉnh (\d+)\s*(.*)$/, '$1 $2+').replace(/^Khoảng /, '').replace('triệu/tháng', 'tr');
const nap = u => new Promise((k, h) => { const s = document.createElement('script'); s.src = u; s.onload = k; s.onerror = h; document.head.append(s); });

export async function mo({map, L, el, bao, moQH, moPhieu, ban}) {
  const lop = L.layerGroup(), nut = el('button'), nhan = el('span'), dong = el('div', null, 'khdong'); let hien = nho('kh_an_nha') !== '1', loc = null, ds = [];
  nut.id = 'annha'; nut.type = 'button'; nut.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5M6 10v10h12V10"/><path class="gach" d="M3 3l18 18"/></svg>'; nut.append(nhan);
  dong.setAttribute('role', 'status'); dong.hidden = true;
  const d = await fetch('/web/nha.json', {cache:'no-cache'}).then(r => { if (!r.ok) throw Error('nha.json ' + r.status); return r.json(); });
  ds = [...d.can, ...d.thue.map(n => ({...n, thue:1}))].filter(n => n.v);
  if (!ds.length) return;
  const ghim = new Map(ds.map(n => {
    const a = el('a', gonGia(n), 'gia kg' + (n.thue ? ' thue' : n.h ? ' hot' : '')); a.href = n.u; a.target = '_blank'; a.rel = 'noopener'; a.dataset.k = n.k; a.title = n.t + '. ' + n.g; a.setAttribute('aria-label', a.title + ', mở trang nhà');
    return [n.k, L.marker(n.v, {icon:L.divIcon({className:'o', html:a, iconSize:null}), keyboard:false, riseOnHover:true, zIndexOffset:n.h ? 300 : 0})];
  }));
  const ve = () => {
    document.body.classList.toggle('xa', map.getZoom() < 14);
    const gan = map.getZoom() >= GAN, kq = loc ? ds.filter(n => loc.co.has(n.k)) : ds, co = new Set(hien && !gan ? kq.map(n => n.k) : []);
    ghim.forEach((m, k) => { if (co.has(k) !== lop.hasLayer(m)) co.has(k) ? lop.addLayer(m) : lop.removeLayer(m); });
    nhan.textContent = hien ? 'Ẩn nhà' : 'Hiện nhà'; nut.classList.toggle('tat', !hien); nut.title = hien ? 'Ẩn nguồn nhà, chỉ xem quy hoạch' : 'Hiện nguồn nhà';
    const o = []; const b = (t, f, c) => { const x = el('button', t, c); x.type = 'button'; x.onclick = f; return x; };
    if (hien && gan) o.push(b('Nhà ẩn khi phóng to gần. Thu nhỏ để xem lại', () => map.setZoom(GAN - 1)));
    else if (hien && loc) o.push(b(`${kq.length} căn: ${loc.chu}`, () => window.moNhuCau?.(false)), b('×', () => boLoc(), 'x'));
    if (o[1]) o[1].setAttribute('aria-label', 'Bỏ lọc, xem tất cả nhà');
    dong.replaceChildren(...o); dong.hidden = !o.length;
  };
  const boLoc = () => { loc = null; ve(); };
  const bat = x => { hien = x; nho('kh_an_nha', x ? '0' : '1'); ve(); };
  nut.onclick = () => bat(!hien);
  lop.addTo(map); map.on('zoomend', ve); document.querySelector('#nut').append(nut); document.body.append(dong); ve();
  if (hien) bao(`${ds.length} căn, màu xanh là cho thuê, màu đỏ là căn Hot. Vị trí gần đúng, bấm vào giá để xem nhà.`, 7000);

  // ---- robot: khach go nhu nhan tin, loc ngay tren ban do. Khong gui gi ve may chu
  await nap('/web/de-xuat.js?v=' + ban); const T = window.TimNha, theoK = new Set(ds.map(n => n.k));
  const h = el('dialog'), tren = el('header'), td = el('h2', 'Robot tìm nhà'), x = el('button', '×'), o = el('textarea'), goiY = el('div', null, 'chip'), hieu = el('p'), kqD = el('div', null, 'kq'), xem = el('button', '', 'xem'), duoi = el('footer');
  h.id = 'robot'; td.id = 'robottd'; h.setAttribute('aria-labelledby', 'robottd'); x.type = xem.type = 'button'; x.setAttribute('aria-label', 'Đóng'); o.rows = 2; o.maxLength = 500; o.placeholder = 'Ví dụ: mua nhà Tân Phú dưới 5 tỷ, 3 phòng ngủ, hẻm xe hơi'; o.setAttribute('aria-label', 'Nhu cầu tìm nhà'); hieu.setAttribute('role', 'status');
  ['Nhà dưới 3 tỷ', 'Tân Bình dưới 6 tỷ', 'Hẻm xe hơi dưới 8 tỷ', 'Thuê nhà dưới 15 triệu'].forEach(t => { const b = el('button', t); b.type = 'button'; b.onclick = () => { o.value = t; tim(); }; goiY.append(b); });
  tren.append(td, x); duoi.append(xem); h.append(tren, o, goiY, hieu, kqD, duoi); document.body.append(h);
  const the = n => {
    const a = el('a', null, 'cn'), c = el('div'); a.href = n.u; a.target = '_blank'; a.rel = 'noopener';
    if (n.i) { const i = el('img'); i.src = n.u + 'hinh/' + n.i; i.loading = 'lazy'; i.alt = ''; i.width = 96; i.height = 84; a.append(i); } else a.append(el('span', 'Chưa có hình', 'ko'));
    c.append(el('b', n.g), el('span', n.t), el('small', [n.p && n.p + ' phòng ngủ', n.n].filter(Boolean).join(', '))); a.append(c); return a;
  };
  let tam = null;
  const tim = () => {
    const nc = o.value.trim(), k = T.doc(nc); kqD.replaceChildren(); tam = null; duoi.hidden = false; goiY.hidden = !!nc;
    if (!nc) { hieu.textContent = 'Bạn cứ gõ như nhắn tin: khu vực, giá, số phòng ngủ. Nhà được lọc ngay khi bạn gõ.'; xem.textContent = `Xem tất cả ${ds.length} căn`; return; }
    if (!T.coY(k)) { hieu.textContent = 'Robot chưa hiểu. Bạn ghi thêm khu vực hoặc giá, ví dụ: Tân Bình dưới 6 tỷ.'; duoi.hidden = true; return; }
    const {kq} = T.tra(d, k), chu = T.yNghia(k).join(', ');
    hieu.textContent = chu + '. ' + (!kq.ds.length ? 'Chưa có căn nào hợp.' : k.gia ? T.noi(kq, k.gia, k.thue) : kq.khac ? `Ở ${kq.khac} chưa có căn hợp, đây là các căn ở khu khác.` : `Có ${kq.ds.length} căn.`);
    if (!kq.ds.length) { const z = el('a', 'Nhắn Zalo nhờ tìm', 'nt'), g = el('button', 'Gửi yêu cầu tìm nhà', 'nt v'); z.href = 'https://zalo.me/0899507868'; z.target = '_blank'; z.rel = 'noopener'; g.type = 'button'; g.onclick = () => { h.close(); document.querySelector('#nhap').click(); }; kqD.append(z, g); duoi.hidden = true; return; }
    let i = 0; const them = el('button', 'Xem thêm', 'nt v'); them.type = 'button'; them.onclick = () => { const c = kq.ds.slice(i, i += 10).map(the); them.before(...c); if (i > 10) c[0]?.focus(); them.hidden = i >= kq.ds.length; }; kqD.append(them); them.onclick();
    tam = {co:new Set(kq.ds.map(n => n.k).filter(y => theoK.has(y))), chu, nc:nc.replace(/(?:\+?84|0)(?:[ .-]?\d){9}/, '').trim()}; duoi.hidden = !tam.co.size; xem.textContent = `Xem ${tam.co.size} căn trên bản đồ`;
  };
  let cho; o.oninput = () => { clearTimeout(cho); cho = setTimeout(tim, 250); };
  o.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); clearTimeout(cho); tim(); o.blur(); } };
  x.onclick = () => h.close(); h.onclick = e => { if (e.target === h) h.close(); };
  xem.onclick = () => {
    clearTimeout(cho); tim(); if (o.value.trim() && !tam) return; loc = tam; if (tam) nho('nhu_cau', JSON.stringify({nc:tam.nc})); h.close(); moQH(false);
    const p = ds.filter(n => !loc || loc.co.has(n.k)).map(n => n.v); map.fitBounds(p, {padding:[60, 130], maxZoom:GAN - 2, animate:false}); bat(true);
  };
  window.moNhuCau = moi => { if (moi && !loc) { o.value = ''; try { o.value = JSON.parse(nho('nhu_cau'))?.nc || ''; } catch (e) {} } tim(); h.showModal(); h.scrollTop = 0; if (matchMedia('(hover:hover)').matches) { o.focus(); o.select(); } };
  document.body.append(el('div', null, 'noi2')); await nap('/web/bot.js?v=' + ban);
}
