// Ban do cua khach (trang /): hien nguon nha, an khi phong to gan, nut an hien, robot loc nha. Trang agent, admin khong dung tep nay.
// Chi doc web/nha.json (du lieu da cong khai tren trang tin). Toa do v trong do da lam tron ve o khoang 300 m tu luc dung trang, khong phai vi tri that:
// tuyet doi khong doi sang toa do that o day hay o .tu-dang/soan.js.
const GAN = 16; // tu muc nay ban do hien ro ten hem: an nha
const nho = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; };
const gonGia = n => n.g.replace(/^Nhỉnh (\d+)\s*(.*)$/, '$1 $2+').replace(/^Khoảng /, '').replace('triệu/tháng', 'tr');
const nap = u => new Promise((k, h) => { const s = document.createElement('script'); s.src = u; s.onload = k; s.onerror = h; document.head.append(s); });

export async function mo({map, L, el, bao, moQH, moPhieu, ban, hinh, thuong, khoang, khoangThue, DS_CU, DS_MOI}) {
  const lop = L.layerGroup(), nut = el('button'), nhan = el('span'), dong = el('div', null, 'khdong'); let hien = nho('kh_an_nha') !== '1', loc = null, ds = [];
  nut.id = 'annha'; nut.type = 'button'; nut.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5M6 10v10h12V10"/><path class="gach" d="M3 3l18 18"/></svg>'; nut.append(nhan);
  dong.setAttribute('role', 'status'); dong.hidden = true;
  const d = await fetch('/web/nha.json', {cache:'no-cache'}).then(r => { if (!r.ok) throw Error('nha.json ' + r.status); return r.json(); });
  ds = [...d.can, ...d.thue.map(n => ({...n, thue:1}))].filter(n => n.v);
  if (!ds.length) return;
  const ghim = new Map(ds.map(n => {
    const a = el('a', gonGia(n), 'gia kg' + (n.thue ? ' thue' : n.h ? ' hot' : '')); a.href = n.u; a.target = '_blank'; a.rel = 'noopener'; a.dataset.k = n.k; a.title = n.t + '. ' + n.g; a.setAttribute('aria-label', a.title + ', mở trang nhà');
    const xe = n.c ?? (n.x ? 'Xe hơi' : ''), tt = el('div', null, 'tt'); tt.setAttribute('aria-hidden', 'true');
    [[xe], [n.r], [n.p && 'ngu', n.p]].forEach(([t, so]) => { if (!hinh[t]) return; const s = el('span'); s.innerHTML = '<svg viewBox="0 0 24 24">' + hinh[t] + '</svg>'; if (so) s.append(String(so)); tt.append(s); });
    if (tt.childNodes.length) { a.classList.add('co'); a.append(tt); a.title += '. ' + [xe, n.r && 'đường ' + n.r.toLowerCase(), n.p && n.p + ' phòng ngủ'].filter(Boolean).join(', '); a.setAttribute('aria-label', a.title + ', mở trang nhà'); }
    return [n.k, L.marker(n.v, {icon:L.divIcon({className:'o', html:a, iconSize:null}), keyboard:false, riseOnHover:true, zIndexOffset:n.h ? 300 : 0})];
  }));
  // ---- o tim, bo loc, bang mau khung gia
  const {taoLoc} = await import('/web/loc-khach.js?v=' + ban), hop = n => (!loc || loc.co.has(n.k)) && bl.test(n);
  const xemHet = () => { const p = ds.filter(hop).map(n => n.v); if (p.length) map.fitBounds(p, {paddingTopLeft:[40, 200], paddingBottomRight:[60, 150], maxZoom:GAN - 2, animate:false}); bat(true); };
  const bl = taoLoc({el, thuong, map, ds, khoang, khoangThue, xem:xemHet, doi:() => { loc = null; if (!hien) bat(true); else ve(); }});
  const mau = el('details', null, 'maukg'), ul = el('ul'); mau.open = nho('kh_mau') !== '0'; mau.ontoggle = () => nho('kh_mau', mau.open ? '1' : '0'); [['#e5322d', 'Căn Hot'], ['', 'Bình thường'], ['#1557b0', 'Cho thuê']].forEach(([m, t]) => { const l = el('li'), i = el('i'); if (m) i.style.background = m; l.append(i, t); ul.append(l); }); mau.append(el('summary', 'Màu khung giá'), ul);
  const LOI_GAN = 'Bạn muốn kiểm tra nhà xem có bị quy hoạch tuyến metro nào? Hãy ấn vào tôi, gõ địa chỉ và tên đường bạn muốn kiểm tra để tôi tra cứu cho bạn nhé!'; // chu cua chu trang
  const ve = () => {
    document.body.classList.toggle('xa', map.getZoom() < 14); document.body.classList.toggle('ganqh', map.getZoom() >= GAN); // phong gan la chi xem quy hoach: css an o tim, bang mau, nut ky gui, nut agent
    const gan = map.getZoom() >= GAN, kq = ds.filter(hop), chu = loc ? loc.chu : bl.chu(), co = new Set(hien && !gan ? kq.map(n => n.k) : []);
    ghim.forEach((m, k) => { if (co.has(k) !== lop.hasLayer(m)) co.has(k) ? lop.addLayer(m) : lop.removeLayer(m); });
    nhan.textContent = hien ? 'Ẩn nhà' : 'Hiện nhà'; nut.classList.toggle('tat', !hien); nut.title = hien ? 'Ẩn nguồn nhà, chỉ xem quy hoạch' : 'Hiện nguồn nhà';
    const o = []; const b = (t, f, c) => { const x = el('button', t, c); x.type = 'button'; x.onclick = f; return x; };
    if (hien && gan) o.push(b('Nhà ẩn khi phóng to gần. Thu nhỏ để xem lại', () => map.setZoom(GAN - 1)));
    else if (hien && chu) o.push(b(`${kq.length ? kq.length + ' căn' : 'Chưa có căn nào'}: ${chu}`, () => loc ? window.moNhuCau?.(false) : xemHet()), b('×', () => boLoc(), 'x'));
    if (o[1]) o[1].setAttribute('aria-label', 'Bỏ lọc, xem tất cả nhà');
    dong.replaceChildren(...o); dong.hidden = !o.length; window.doiLoiBot?.(gan ? LOI_GAN : '');
  };
  const boLoc = () => { loc = null; bl.xoa(); ve(); };
  const bat = x => { hien = x; nho('kh_an_nha', x ? '0' : '1'); ve(); };
  nut.onclick = () => bat(!hien);
  lop.addTo(map); map.on('zoomend', ve); document.querySelector('#nut').append(nut); bl.khung.append(dong, mau); document.body.append(bl.khung); ve();
  const chao = () => hien && map.getZoom() < GAN && bao(`${ds.length} căn đang bán và cho thuê. Vị trí gần đúng, bấm vào giá để xem nhà.`, 7000);

  // ---- robot: khach go nhu nhan tin, loc ngay tren ban do. Chi khi khach ghi so dien thoai roi bam nut thi so va nhu cau moi gui ve (Cho duyet, Telegram)
  await nap('/web/de-xuat.js?v=' + ban); const T = window.TimNha, theoK = new Set(ds.map(n => n.k));
  const h = el('dialog'), tren = el('header'), td = el('h2', 'Robot Tuấn Hào'), x = el('button', '×'), o = el('textarea'), goiY = el('div', null, 'chip'), hieu = el('p'), kqD = el('div', null, 'kq'), xem = el('button', '', 'xem'), duoi = el('footer'), gs = el('button', '', 'nt gs'), gb = el('p', null, 'gb'), hoiD = el('div', null, 'hoi'), goD = el('div', null, 'go'), nutGui = el('button', 'Gửi');
  h.id = 'robot'; h.tabIndex = -1; td.id = 'robottd'; h.setAttribute('aria-labelledby', 'robottd'); x.type = xem.type = gs.type = 'button'; gs.hidden = true; gb.setAttribute('role', 'status'); x.setAttribute('aria-label', 'Đóng'); o.rows = 2; o.maxLength = 500; nutGui.type = 'button'; hoiD.hidden = true; hoiD.setAttribute('role', 'log'); const VD_DC = 'Ví dụ: 272 Tôn Thất Hiệp, phường 12, quận 11', VD = 'Tìm nhà hoặc hỏi tôi, ví dụ: Tân Phú dưới 5 tỷ'; o.placeholder = VD; o.setAttribute('aria-label', 'Nhu cầu tìm nhà hoặc câu hỏi về metro'); hieu.setAttribute('role', 'status');
  { const b = el('button', 'Nhà tôi có dính metro không?'); b.type = 'button'; b.onclick = () => { o.value = b.textContent; guiCau(); }; goiY.append(b); }
  ['Nhà dưới 3 tỷ', 'Tân Bình dưới 6 tỷ', 'Hẻm xe hơi dưới 8 tỷ', 'Thuê nhà dưới 15 triệu'].forEach(t => { const b = el('button', t); b.type = 'button'; b.onclick = () => { o.value = t; tim(); }; goiY.append(b); });
  tren.append(td, x); duoi.append(xem); goD.append(o, nutGui); h.append(tren, hoiD, goD, el('p', 'Muốn được gọi lại thì ghi kèm số điện thoại rồi bấm nút gửi số. Câu hỏi khác do Gemini của Google trả lời giúp, trang bỏ số điện thoại ra trước khi chuyển đi.', 'rieng'), gs, gb, goiY, hieu, kqD, duoi); document.body.append(h);
  const the = n => {
    const a = el('a', null, 'cn'), c = el('div'); a.href = n.u; a.target = '_blank'; a.rel = 'noopener';
    if (n.i) { const i = el('img'); i.src = n.u + 'hinh/' + n.i; i.loading = 'lazy'; i.alt = ''; i.width = 96; i.height = 84; a.append(i); } else a.append(el('span', 'Chưa có hình', 'ko'));
    c.append(el('b', n.g), el('span', n.t), el('small', [n.p && n.p + ' phòng ngủ', n.n, n.r && 'đường ' + n.r.toLowerCase()].filter(Boolean).join(', '))); a.append(c); return a;
  };
  let tam = null, daGui = '', dangGui = '';
  const LOI_GUI = 'Chưa gửi được. Bạn bấm gửi lại, hoặc nhắn Zalo 0899507868 giúp nhé.', DA_NHAN = 'Tuấn Hào đã nhận được số điện thoại và nhu cầu của bạn.';
  const veGui = k => { const c = o.value.trim(); gs.hidden = !k.sdt || daGui === c; gs.disabled = !!dangGui; gs.textContent = dangGui ? 'Đang gửi…' : 'Gửi số ' + k.sdt + ' cho Tuấn Hào'; if (dangGui !== c) gb.textContent = daGui && daGui === c ? DA_NHAN : ''; };
  const gui = async () => { // tra ve loi can bao cho khach, '' la khong co gi de gui
    const c = o.value.trim(), k = T.doc(c); if (!k.sdt || daGui === c || dangGui) return '';
    dangGui = c; gb.textContent = ''; veGui(k); let bt;
    try {
      const r = T.coY(k) ? T.tra(d, k) : null;
      await T.guiKhach(k, ['Khách gõ ở robot trên bản đồ quy hoạch.', 'Nhu cầu: ' + c, T.coY(k) && 'Tóm tắt: ' + T.yNghia(k).join(', '), 'Số điện thoại: ' + k.sdt, ...(r?.trung ? ['Căn khách đang xem:', ...r.kq.ds.slice(0, 3).map(n => location.origin + n.u)] : ['Trên trang chưa có căn hợp hẳn.'])].filter(Boolean).join('\n'), c);
      daGui = c; bt = DA_NHAN;
    } catch (e) { bt = LOI_GUI; }
    dangGui = ''; veGui(T.doc(o.value)); gb.textContent = o.value.trim() === c ? bt : ''; return bt;
  };
  gs.onclick = gui;
  // ---- hoi nha co dinh metro khong: robot hoi dia chi, tinh tren may khach (hoi-metro.js), moi nhan Zalo
  const {taoHoi} = await import('/web/hoi-metro.js?v=' + ban), hoi = taoHoi({thuong, DS_CU, DS_MOI}), lopHoi = L.layerGroup().addTo(map); let dang = false, luot = 0;
  const cuon = b => requestAnimationFrame(() => { h.scrollTop = Math.max(0, b.offsetTop - tren.offsetHeight - 8); });
  const veDuong = v => {
    lopHoi.clearLayers(); const q = {pane:'markerPane', interactive:false};
    L.polyline(v.duong, {...q, color:'#fff', weight:11, opacity:.9}).addTo(lopHoi); L.polyline(v.duong, {...q, color:'#7a1fd1', weight:6}).addTo(lopHoi); L.polyline([v.tu, v.den], {...q, color:'#111', weight:3, dashArray:'4 6'}).addTo(lopHoi);
    const n = el('button', `${v.ten}: gần nhất ${v.cach} ×`, 'nhanhoi'); n.type = 'button'; n.setAttribute('aria-label', 'Bỏ đường đang xem'); n.onclick = () => lopHoi.clearLayers();
    L.marker([v.tu[0], L.latLngBounds(v.duong.flat()).extend(v.den).getCenter().lng], {icon:L.divIcon({className:'o', html:n, iconSize:null}), keyboard:false, zIndexOffset:2000}).addTo(lopHoi);
    h.close(); moQH(false); map.fitBounds(L.latLngBounds(v.duong.flat()).extend(v.den), {paddingTopLeft:[40, 130], paddingBottomRight:[70, 150], maxZoom:GAN, animate:false});
  };
  const dap = (r, cau) => {
    const b = el('div', null, 'bb'); r.chu.forEach(c => b.append(c.b ? el('b', c.b) : c.nho ? el('small', c.nho) : el('p', c)));
    const sdt = T.doc(cau).sdt, day = el('div', null, 'nb'), nut1 = (t, f, c) => { const x = el('button', t, c); x.type = 'button'; x.onclick = f; return x; };
    if (sdt) { const g = nut1('Gửi số ' + sdt + ' và câu hỏi cho Tuấn Hào', async () => { g.disabled = true; g.textContent = 'Đang gửi…'; try { await T.guiKhach({...T.doc(cau), gia:0, pn:0, thue:false, yeuCau:'Kiểm tra quy hoạch', diaChi:cau.replace(/(?:\+?84|0)(?:[ .-]?\d){9}/, '').trim().slice(0, 120)}, ['Khách hỏi robot trên bản đồ quy hoạch.', 'Câu hỏi: ' + cau, 'Số điện thoại: ' + sdt, 'Robot đã trả lời: ' + r.chu.map(c => c.b || c.nho || c).join(' ')].join('\n'), cau); g.textContent = 'Tuấn Hào đã nhận được'; } catch (e) { g.disabled = false; g.textContent = 'Chưa gửi được, bấm gửi lại'; } }, 'do'); day.append(g); }
    if (!r.nut.some(n => n.zalo)) r.nut.push({zalo:1}); // cau nao cung moi khach ve Zalo
    r.nut.forEach(n => {
      if (n.zalo) { const a = el('a', 'Nhắn Zalo Tuấn Hào', 'zl'); a.href = 'https://zalo.me/0899507868'; a.target = '_blank'; a.rel = 'noopener'; day.append(a);
        if (r.xong || r.ai) a.onclick = () => { navigator.clipboard?.writeText(r.ai ? `Chào Tuấn Hào Nhà Đất, tôi muốn hỏi: ${cau}` : `Chào Tuấn Hào Nhà Đất, nhờ kiểm tra chuyên sâu quy hoạch metro cho nhà: ${cau}`).then(() => bao('Đã chép sẵn câu hỏi. Vào Zalo bạn dán vào ô tin nhắn rồi gửi.', 7000)).catch(() => {}); }; }
      else if (n.ve) day.append(nut1('Xem trên bản đồ', () => veDuong(n.ve)));
      else if (n.lai) day.append(nut1('Hỏi địa chỉ khác', () => { o.value = ''; o.focus(); }));
      else day.append(nut1(n.chon, () => n.lay ? noi(n.chon, async () => n.lay(), cau) : noi(n.hoi)));
    });
    if (day.childNodes.length) b.append(day); return b;
  };
  const truoc = []; let soLieu = ''; // may luot vua noi va ket qua metro gan nhat, de Gemini hieu cau hoi tiep
  const traLoi = async c => {
    let r = hoi.la(c, dang) ? await hoi.tra(c) : {mo:1};
    if (r.mo) {
      const k = T.doc(c), sl = [`Nguồn nhà trên trang: ${d.can.length} căn bán, ${d.thue.length} căn cho thuê.`];
      if (T.coY(k)) { const x = T.tra(d, k).kq.ds.slice(0, 6); sl.push(x.length ? 'Căn gần với nhu cầu:\n' + x.map(n => `${n.t}. Giá: ${n.g}`).join('\n') : 'Chưa có căn nào hợp nhu cầu này.'); }
      if (soLieu) sl.push('Kết quả đo metro vừa báo cho khách: ' + soLieu); if (hoi.hoiMetro(c)) sl.push(await hoi.tomTat());
      try { r = {chu:(await T.hoiAI({cau:c, truoc:truoc.slice(-4), soLieu:sl.join('\n\n')})).split(/\n+/).filter(Boolean), nut:[{zalo:1}], ai:1}; }
      catch (e) { r = {chu:['Câu này để Tuấn Hào Nhà Đất trả lời trực tiếp cho chính xác. Bạn nhắn Zalo giúp nhé.', 'Tôi cũng kiểm tra được nhà có gần metro không, bạn chỉ cần gửi số nhà, tên đường, phường, quận.'], nut:[{zalo:1}], ai:1}; }
    }
    return r;
  };
  const noi = async (cau, f, goc) => {
    const l = ++luot, k = el('div', cau, 'kb'), cho = el('div', 'Đang kiểm tra…', 'bb'); hoiD.hidden = false; hoiD.append(k, cho); dang = true; o.value = ''; o.placeholder = VD_DC; tim(); cuon(k);
    let b; try { const r = await (f ? f() : traLoi(cau)), chu = r.chu.map(c => c.b || c.nho || c).join(' '); truoc.push([goc || cau, chu]); if (r.xong) soLieu = chu; b = dap(r, goc || cau); } catch (e) { console.error(e); b = dap({chu:['Chưa tải được dữ liệu metro. Bạn kiểm tra mạng rồi gửi lại, hoặc nhắn Tuấn Hào giúp nhé.'], nut:[{zalo:1}]}, goc || cau); }
    cho.replaceWith(b); if (l === luot) cuon(k); if (matchMedia('(hover:hover)').matches && h.open) o.focus({preventScroll:true});
  };
  const laNha = c => { // cau tim nha thi loc nha ngay, con lai robot tra loi
    const k = T.doc(c), t = thuong(c); if (hoi.la(c, dang)) return false; if (/\b(vay|lai suat|tra gop|thu tuc|giay to|le phi|dong thue|cong chung|sang ten|phap ly|hoa hong|dat coc)\b/.test(t)) return false;
    return T.coY(k) ? !!(k.gia || k.pn || !hoi.cauHoi(c)) : !!k.sdt && !/[a-z]{3}/.test(t);
  };
  const guiCau = () => { clearTimeout(cho); const c = o.value.trim(); if (c && !laNha(c)) { noi(c); return; } if (c) { dang = false; o.placeholder = VD; } tim(); o.blur(); };
  nutGui.onclick = guiCau;
  const tim = () => {
    const nc = o.value.trim(), k = T.doc(nc); kqD.replaceChildren(); tam = null; duoi.hidden = false; goiY.hidden = !!nc; veGui(k); hieu.hidden = false; const nhaDay = nc && laNha(nc); hoiD.hidden = nhaDay || !hoiD.childNodes.length;
    if (nc ? !nhaDay : dang) { gs.hidden = duoi.hidden = true; goiY.hidden = true; hieu.hidden = !nc; hieu.textContent = 'Bấm Gửi để robot trả lời.'; if (nc && hoi.la(nc, dang)) hoi.tai().catch(() => {}); return; }
    if (!nc) { hieu.textContent = 'Bạn cứ gõ như nhắn tin: khu vực, giá, số phòng ngủ. Nhà được lọc ngay khi bạn gõ. Muốn biết nhà mình có dính metro không thì hỏi luôn ở đây.'; xem.textContent = `Xem tất cả ${ds.length} căn`; return; }
    if (!T.coY(k)) { hieu.textContent = k.sdt ? 'Bạn ghi thêm khu vực hoặc giá để robot lọc nhà luôn.' : 'Robot chưa hiểu. Bạn ghi thêm khu vực hoặc giá, ví dụ: Tân Bình dưới 6 tỷ.'; duoi.hidden = true; return; }
    const {kq} = T.tra(d, k), chu = T.yNghia(k).join(', ');
    hieu.textContent = chu + '. ' + (!kq.ds.length ? 'Chưa có căn nào hợp.' : k.gia ? T.noi(kq, k.gia, k.thue) : kq.khac ? `Ở ${kq.khac} chưa có căn hợp, đây là các căn ở khu khác.` : `Có ${kq.ds.length} căn.`);
    if (!kq.ds.length) { const z = el('a', 'Nhắn Zalo nhờ tìm', 'nt'), g = el('button', 'Gửi yêu cầu tìm nhà', 'nt v'); z.href = 'https://zalo.me/0899507868'; z.target = '_blank'; z.rel = 'noopener'; g.type = 'button'; g.onclick = () => { h.close(); document.querySelector('#nhap').click(); }; kqD.append(z, g); duoi.hidden = true; return; }
    let i = 0; const them = el('button', 'Xem thêm', 'nt v'); them.type = 'button'; them.onclick = () => { const c = kq.ds.slice(i, i += 10).map(the); them.before(...c); if (i > 10) c[0]?.focus(); them.hidden = i >= kq.ds.length; }; const zl = el('a', 'Nhắn Zalo Tuấn Hào tư vấn căn phù hợp', 'nt'); zl.href = 'https://zalo.me/0899507868'; zl.target = '_blank'; zl.rel = 'noopener'; kqD.append(them, zl); them.onclick();
    tam = {co:new Set(kq.ds.map(n => n.k).filter(y => theoK.has(y))), chu, nc:nc.replace(/(?:\+?84|0)(?:[ .-]?\d){9}/, '').trim()}; duoi.hidden = !tam.co.size; xem.textContent = `Xem ${tam.co.size} căn trên bản đồ`;
  };
  let cho; o.oninput = () => { clearTimeout(cho); cho = setTimeout(tim, 250); };
  o.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); guiCau(); } };
  x.onclick = () => h.close(); h.onclick = e => { if (e.target === h) h.close(); };
  xem.onclick = () => {
    clearTimeout(cho); dang = false; tim(); if (o.value.trim() && !tam) return; gui().then(t => t && bao(t, 7000)); bl.xoa(); loc = tam; if (tam) nho('nhu_cau', JSON.stringify({nc:tam.nc})); h.close(); moQH(false); xemHet();
  };
  window.moNhuCau = moi => {
    const gan = moi && map.getZoom() >= GAN; // dang xem gan: mo san phan kiem tra metro theo dia chi
    if (gan) { dang = true; o.value = ''; o.placeholder = VD_DC; } else if (moi && !hoiD.childNodes.length) { dang = false; o.placeholder = VD; if (loc) o.value = loc.nc; }
    if (!gan && moi && !loc) { o.value = ''; try { o.value = JSON.parse(nho('nhu_cau'))?.nc || ''; } catch (e) {} } tim(); if (gan && !hoiD.childNodes.length) { hieu.hidden = false; hieu.textContent = 'Bạn gõ số nhà, tên đường, phường, quận rồi bấm Gửi. Tôi sẽ cho biết nhà có gần tuyến metro nào không.'; }
    h.showModal(); h.scrollTop = 0; if (matchMedia('(hover:hover)').matches) { o.focus(); o.select(); } else h.focus(); };
  document.body.append(el('div', null, 'noi2')); await nap('/web/bot.js?v=' + ban); ve();
  // khach vua vao la mo robot luon; dang mo form (?dangky) thi khong chen vao
  if (document.querySelector('#phieu').hidden && !document.querySelector('dialog[open]') && !/bot|crawl|spider|lighthouse/i.test(navigator.userAgent)) { h.addEventListener('close', chao, {once:true}); window.moNhuCau(true); } else chao();
}
