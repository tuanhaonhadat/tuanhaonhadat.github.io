// De xuat nha theo tui tien: trang Mua nha phu hop va popup nhu cau o trang chu. Nhu cau luu tren may khach (localStorage); chi khi khach ghi so dien thoai roi bam tim thi nhu cau va so dien thoai moi gui ve may chu (o Cho duyet trang admin, Telegram cua Tuan Hao).
(() => {
const $ = s => document.querySelector(s), el = (t, c, x) => { const d = document.createElement(t); if (c) d.className = c; if (x != null) d.textContent = x; return d; };
const nho = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} return null; };
const ty = n => (n / 1e9).toLocaleString('vi-VN', { maximumFractionDigits: 2 }) + ' tỷ';
let hua; const tai = () => hua ||= fetch('/web/nha.json', { cache: 'no-cache' }).then(r => { if (!r.ok) throw 0; return r.json(); }).catch(e => { hua = null; throw e; });

// Gia cong khai la khoang 1 ty (vi du "Nhinh 5 ty"), y la so giua. Lay can co so giua khong qua tui tien, gan tui tien nhat truoc
const tim = (d, n) => {
  const kq = loc(d, n); if (kq.ds.length || !n.quan) return kq;
  const khac = loc(d, { ...n, quan: '' }); return khac.ds.length ? { ...khac, khac: tenQ(d, n.quan) || 'khu này' } : kq;
};
const tenQ = (d, q) => d.quan[q] || d.quanthue?.[q];
const loc = (d, { gia, quan, xe, pn, thue, dt }) => { // nha ban tinh bang ty, nha thue tinh bang trieu mot thang
  const g = gia ? gia / (thue ? 1e6 : 1e9) : Infinity, ds = ((thue ? d.thue : d.can) || []).filter(n => (!quan?.length || [].concat(quan).includes(n.q)) && (!xe || n.x) && (!pn || n.p >= pn) && (!dt || parseFloat(n.d) >= dt * .8));
  const vua = ds.filter(n => n.y <= g).sort((a, b) => b.y - a.y || b.h - a.h || !!b.i - !!a.i);
  return vua.length ? { ds: vua, hon: false } : { ds: ds.filter(n => n.y <= g * 1.2).sort((a, b) => a.y - b.y), hon: true };
};
const the = n => {
  const a = el('a', 'can'), h = el('div', 'h'), t = el('div', 'the'), c = el('div'), chip = el('span', 'chip');
  a.href = n.u; a.dataset.k = n.k;
  if (n.i) { const i = el('img'); i.src = n.u + 'hinh/' + n.i; i.width = 960; i.height = 720; i.loading = 'lazy'; i.alt = n.t; h.append(i); } else h.append(el('div', 'kh', 'Chưa có hình'));
  if (n.h) t.append(el('span', 'd', 'Hot')); if (n.n) t.append(el('span', '', n.n)); h.append(t);
  [n.d && n.d + ' m²', n.a && n.a + ' tầng', n.p && n.p + ' phòng ngủ'].filter(Boolean).forEach(x => chip.append(el('span', '', x)));
  const b = el('span', 'bt', 'Xem nhà'); b.style.marginTop = 'auto';
  c.append(el('h3', '', n.t), el('span', 'nho', n.o), el('span', 'gia', n.g), chip, b); a.append(h, c); return a;
};
// Ve danh sach vao khung, moi lan 6 can
const ve = (khung, kq, loi, trong) => {
  const l = el('div', 'luoi'), p = el('p', 'nho', loi); khung.replaceChildren(p);
  if (!kq.ds.length) { const t = el('div', 'trong'), z = el('a', 'bt d', 'Nhắn Zalo tìm giúp'); z.href = 'https://zalo.me/0899507868'; t.append(el('h3', '', 'Chưa có căn nào khớp'), el('p', '', trong), z); khung.append(t); return; }
  let i = 0; const nut = el('button', 'bt v', 'Xem thêm căn'), o = el('div'); nut.type = 'button'; o.style.cssText = 'text-align:center;margin-top:26px';
  const them = () => { const d = kq.ds.slice(i, i += 6).map(the); l.append(...d); if (i > 6) d[0]?.focus(); o.hidden = i >= kq.ds.length; };
  nut.onclick = them; o.append(nut); them(); khung.append(l, o);
};

const tien = (gia, thue) => thue ? (gia / 1e6).toLocaleString('vi-VN', { maximumFractionDigits: 1 }) + ' triệu một tháng' : ty(gia);
const noi = (kq, gia, thue) => !kq.ds.length ? '' : (kq.khac ? `Ở ${kq.khac} chưa có căn vừa tiền, đây là các căn ở khu khác. ` : '') + (kq.hon ? `Chưa có căn dưới ${tien(gia, thue)}, các căn này cao hơn một chút, có thể còn thương lượng.` : `${kq.ds.length} căn ${thue ? 'cho thuê' : 'đang bán'} vừa mức ${tien(gia, thue)}. Giá hiện là giá gần đúng.`);

// ---- trang Mua nha phu hop
const hop = $('#nhahop');
if (hop) {
  const khung = hop.querySelector('[data-ds]'), q = hop.querySelector('select'), nut = $('#xemnha'); let cu = '', cho;
  const chay = async () => {
    const gia = window.GIA_HOP || 0, k = gia + '|' + q.value; if (k === cu) return; cu = k;
    if (!gia) { hop.hidden = true; if (nut) nut.hidden = true; return; }
    try {
      const d = await tai(); if (k !== cu) return;
      if (q.options.length < 2) Object.entries(d.quan).forEach(([a, b]) => q.add(new Option(b, a)));
      const kq = tim(d, { gia, quan: q.value }); hop.hidden = false;
      ve(khung, kq, noi(kq, gia), 'Bạn thử chọn khu vực khác, hoặc nhắn Tuấn Hào tìm căn phù hợp.');
      if (nut) { nut.hidden = !kq.ds.length; nut.textContent = `Xem ${kq.ds.length} căn phù hợp`; }
    } catch (e) { cu = ''; hop.hidden = true; if (nut) nut.hidden = true; }
  };
  document.addEventListener('gia-phu-hop', () => { clearTimeout(cho); cho = setTimeout(chay, 350); });
  q.onchange = chay; chay();
}

// ---- trang chu: popup nhu cau, khach chi go chu
// Doc cau khach viet: mua hay thue, khu vuc, gia toi da, so phong, xe hoi, dien tich, so dien thoai, von va thu nhap
const bo = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase();
const KHU = [['binhtan', 'Bình Tân', 'binh tan|le van quoi|tinh lo 10|huong lo 2|ma lo|ten lua|an lac|binh tri dong|binh hung hoa'], ['tanphu', 'Tân Phú', 'tan phu|luy ban bich|tan son nhi|thoai ngoc hau|tay thanh|phu tho hoa'], ['tanbinh', 'Tân Bình', 'tan binh|bay hien|hoang van thu|cong hoa|bau cat'], ['quan11', '', 'dam sen|lanh binh thang'], ['quan6', '', 'phu lam|ba hom|hau giang'], ['govap', 'Gò Vấp', 'go vap|gv'], ['phunhuan', 'Phú Nhuận', 'phu nhuan|(?<!\\d ?)pn'], ['binhthanh', 'Bình Thạnh', 'binh thanh'], ['thuduc', 'Thủ Đức', 'thu duc'], ['binhchanh', 'Bình Chánh', 'binh chanh|vo van van|vinh loc'], ['hocmon', 'Hóc Môn', 'hoc mon'], ['nhabe', 'Nhà Bè', 'nha be'], ['cuchi', 'Củ Chi', 'cu chi'], ['cangio', 'Cần Giờ', 'can gio']].map(([k, t, r]) => [k, t || 'Quận ' + k.slice(4), new RegExp(`(?<![a-z0-9])(?:${r})(?![a-z0-9])`)]);
const docCau = chu => {
  let t = ' ' + bo(chu).replace(/[–—~]/g, '-').replace(/\s+/g, ' ') + ' ', m; const v = x => +x.replace(',', '.'), k = { quan: [], tenq: [], gia: 0, co: 0, thu: 0 };
  if (m = t.match(/(?<!\d)(?:\+?84|0)(?:[ .-]?\d){9}(?!\d)/)) { k.sdt = m[0].replace(/\D/g, '').replace(/^84/, '0'); t = t.replace(m[0], ' ; '); }
  if (m = t.match(/(?<![\d.,])(\d{1,2}(?:[.,]\d+)?)\s*m?\s*[x*×]\s*(\d{1,2}(?:[.,]\d+)?)\s*m?(?![a-z\d])/)) { k.dt = Math.round(v(m[1]) * v(m[2])); t = t.replace(m[0], ' ; '); } else if (m = t.match(/(\d{2,4})\s*(?:m2|m vuong|met vuong)/)) { k.dt = +m[1]; t = t.replace(m[0], ' ; '); }
  if (m = t.match(/(?<!\d)(\d{1,2})\s*(?:pn|phong ngu|phong|ngu)(?![a-z])(?! ?(?:tam|ve sinh|khach|wc|tro))/)) { k.pn = +m[1]; t = t.replace(m[0], ' ; '); }
  t = t.replace(/(\d+)\s*t[yi]\s*ruoi/g, '$1.5 ty').replace(/(\d+)\s*t[yi]\s*(\d{1,3})\s*(?:trieu|tr)(?![a-z])/g, (_, a, b) => +a + b / 1000 + ' ty').replace(/(\d+)\s*t[yi]\s*(\d{1,3})(?![\d.,]*\s*(?:-|(?:t[yi]|tr|trieu|cu|pn|phong|ngu|lau|tang|tam|can|m|m2|x|wc|xet|sec)(?![a-z])|\d))/g, '$1.$2 ty');
  let ban = 0, thue = 0;
  for (m of t.matchAll(/(\d+(?:[.,]\d+)?)\s*(ty|ti|trieu|tr|cu)(?![a-z])/g)) {
    const tr = t.slice(0, m.index).split(/[;.\n]|, /).pop().slice(-26), g = v(m[1]) * (m[2][0] === 't' && m[2][1] !== 'r' ? 1e9 : 1e6);
    if (/(?:thu nhap|luong)[a-z ]*$/.test(tr)) k.thu = g; else if (/(?:von|san co|co san|dang co|tra truoc)[a-z ]*$/.test(tr)) k.co = g; else if (/(?:vay|coc)[a-z ]*$/.test(tr)) continue; else if (g >= 3e8) ban = Math.max(ban, g); else thue = Math.max(thue, g);
  }
  k.thue = !ban && !k.co && (thue > 0 || (/(?<![a-z])(?:thue|mat bang)(?![a-z])/.test(t) && !/(?<![a-z])mua(?![a-z])/.test(t))); k.gia = k.thue ? thue : ban;
  for (m of t.matchAll(/(?<![a-z])(?:quan|q)[. ]*(1[0-2]|[1-9])(?!\d)((?:\s*(?:,|\/|-|&|va|hoac|hay)\s*(?:quan|q)?[. ]*(?:1[0-2]|[1-9])(?![\d.]|\s*(?:t[yi]|tr|cu|m|x|tang|lau)(?![a-z])))*)/g)) [m[1], ...(m[2].match(/\d+/g) || [])].forEach(s => { if (!k.quan.includes('quan' + s)) { k.quan.push('quan' + s); k.tenq.push('Quận ' + s); } });
  KHU.forEach(([a, b, r]) => { if (r.test(t) && !k.quan.includes(a)) { k.quan.push(a); k.tenq.push(b); } });
  if (/(?<![a-z])(?:xe hoi|hxh|o ?to)(?![a-z])/.test(t)) k.xe = true;
  return k;
};
const muc = $('#dexuat'), h = $('#nhucau');
if (muc && h?.showModal && h.querySelector('form')?.nc) {
  const f = h.querySelector('form'), xong = h.querySelector('[data-xong]'), khung = muc.querySelector('[data-ds]'), loi = f.querySelector('[role=alert]'), hieu = f.querySelector('[data-hieu]'), LAI = 13, NAM = 25, ZALO = xong.querySelector('[data-zalo]').href;
  const MAY = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? location.origin : 'https://script.google.com/macros/s/AKfycbx8nNGugU1TfGqV950tcdXf5IOvLRKz_SXYqwRYAQe4rEV7IIZFBK3o4tzA3ZUWFN4/exec';
  // chi noi von thi tinh gia nhu trang Mua nha phu hop: tra toi da 40% thu nhap, vay toi da 70% gia nha, chua 0,65% thue phi
  const giaMua = ({ co, thu }) => { const r = LAI / 1200, n = NAM * 12, vay = Math.min(thu * .4 * (1 - (1 + r) ** -n) / r, co * .7 / .3065); return Math.floor((co + vay) / 1.0065 / 1e7) * 1e7; };
  const doc = nc => { const k = docCau(nc); if (!k.gia && !k.thue && k.co) { k.theoVon = true; k.gia = giaMua(k); } return k; };
  const yNghia = k => [k.thue ? 'Thuê nhà' : 'Mua nhà', ...k.tenq, k.gia && (k.theoVon ? 'khoảng ' : 'tối đa ') + tien(k.gia, k.thue), k.pn && `từ ${k.pn} phòng ngủ`, k.xe && 'xe hơi vào tới nhà', k.dt && `khoảng ${k.dt} m²`].filter(Boolean);
  const coY = k => k.quan.length || k.gia || k.pn || k.xe || k.dt;
  f.nc.addEventListener('input', () => { const k = doc(f.nc.value); loi.textContent = ''; if (f.nc.value) lai.hidden = true; hieu.replaceChildren(...(coY(k) || k.sdt ? [...yNghia(k), k.sdt && 'SĐT ' + k.sdt].filter(Boolean).map(x => el('span', '', x)) : [])); });
  const td = h.querySelector('h2'), tdGoc = td.textContent, lai = el('button', 'dunglai'); lai.type = 'button'; lai.hidden = true; hieu.before(lai);
  const mo = them => { them = them === true; const truoc = f.nc.value.trim() || nho('nhu_cau')?.nc || ''; lai.hidden = !(them && truoc); lai.textContent = 'Dùng lại và sửa: ' + truoc; lai.onclick = () => { lai.hidden = true; f.nc.value = truoc; f.nc.dispatchEvent(new Event('input')); f.nc.focus(); }; td.textContent = them && truoc ? 'Bạn muốn tìm thêm nhà thế nào?' : tdGoc; if (them) f.nc.value = ''; f.hidden = false; xong.hidden = true; loi.textContent = ''; if (!them && !f.nc.value) f.nc.value = nho('nhu_cau')?.nc || ''; f.nc.dispatchEvent(new Event('input')); tai().catch(() => {}); if (!h.open) h.showModal(); h.scrollTop = 0; };
  const tra = (d, k) => { const kq = loc(d, k); if (kq.ds.length) return { kq, trung: !kq.hon }; const r = k.quan.length ? loc(d, { ...k, quan: [] }) : kq; return { kq: r.ds.length ? { ...r, khac: k.tenq.join(', ') } : kq, trung: false }; };
  const hien = (kq, k, cuon) => {
    muc.querySelector('h2').textContent = 'Nhà phù hợp với bạn'; muc.querySelector('[data-mo]').textContent = 'Sửa nhu cầu';
    ve(khung, kq, 'Bạn cần: ' + yNghia(k).join(', ') + '. ' + (k.gia ? noi(kq, k.gia, k.thue) : kq.ds.length ? (kq.khac ? `Ở ${kq.khac} chưa có căn hợp, đây là các căn ở khu khác.` : `Có ${kq.ds.length} căn hợp nhu cầu.`) : ''), 'Bạn nhắn Tuấn Hào để tìm căn phù hợp.');
    const z = khung.querySelector('.trong a'); if (z) { const b = el('button', 'bt d', 'Nhờ Tuấn Hào tìm giúp'); b.type = 'button'; b.onclick = mo; z.replaceWith(b); }
    else if (kq.ds.length) { const p = el('p', 'nho'), b = el('button', 'bt v', 'Gửi nhu cầu này qua Zalo'); b.type = 'button'; b.onclick = () => { soan(f.nc.value || nho('nhu_cau')?.nc || '', k, kq, true); sangZalo(); if (!h.open) h.showModal(); }; p.style.cssText = 'text-align:center;margin-top:18px'; p.append(b); khung.append(p); }
    if (cuon) muc.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  };
  const tinO = xong.querySelector('textarea'), bao = xong.querySelector('[role=status]'); let daGui = '';
  const soan = (nc, k, kq, trung) => {
    const can = trung && kq ? kq.ds.slice(0, 3).map(c => location.origin + c.u) : [];
    tinO.value = [`Chào Tuấn Hào, tôi đang tìm nhà ${k.thue ? 'để thuê' : 'để mua'}.`, 'Nhu cầu: ' + nc, coY(k) && 'Tóm tắt: ' + yNghia(k).join(', '), k.sdt && 'Số điện thoại của tôi: ' + k.sdt, ...(can.length ? ['Căn tôi thấy trên trang:', ...can] : ['Trên trang chưa có căn hợp, nhờ bạn tìm giúp.'])].filter(Boolean).join('\n');
    f.hidden = true; xong.hidden = false; h.scrollTop = 0; bao.textContent = ''; return tinO.value;
  };
  const chep = () => { tinO.focus({ preventScroll: true }); tinO.select(); tinO.setSelectionRange(0, tinO.value.length); let ok = false; try { ok = document.execCommand('copy'); } catch (e) {} if (!ok) window.saoChepNoiDung?.(tinO.value); };
  // Zalo khong cho trang web dien san chu vao khung chat, nen chep san roi mo dung khung chat cua Tuan Hao
  const sangZalo = () => { if (!h.open) h.showModal(); chep(); window.open(ZALO, '_blank', 'noopener'); };
  const gui = async (k, tin, nc) => { // khach co ghi so dien thoai: vao o Cho duyet cua trang admin, cung duong voi form Gui yeu cau
    if (daGui === tin) return; let ma = ''; try { ma = localStorage.getItem('ma_khach') || ''; } catch (e) {}
    if (!ma) { ma = 'KHACH' + [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, '0')).join('').toUpperCase(); try { localStorage.setItem('ma_khach', ma); } catch (e) {} }
    const a = { yeu_cau: k.thue ? 'Tìm thuê nhà' : 'Tìm mua nhà', dia_chi: k.tenq.join(', ') || nc.slice(0, 80), mo_ta: tin, sdt_dau_chu: k.sdt, [k.thue ? 'gia_thue' : 'gia_ty']: k.gia ? +(k.gia / (k.thue ? 1e6 : 1e9)).toFixed(3) : '', so_phong_ngu: k.pn || '' };
    try { const r = await (await fetch(MAY, { method: 'POST', credentials: 'omit', keepalive: true, body: JSON.stringify({ ten: 'themNha', ma, a: [a] }) })).json(); if (r.loi) throw 0; daGui = tin; bao.textContent = 'Tuấn Hào đã nhận được nhu cầu và số điện thoại của bạn.'; } catch (x) { bao.textContent = 'Trang chưa tự gửi được, bạn gửi qua Zalo giúp nhé.'; }
  };
  f.onsubmit = async e => {
    e.preventDefault(); const nc = f.nc.value.trim(), k = doc(nc);
    if (nc.length < 5) { loi.textContent = 'Bạn ghi vài chữ về căn nhà đang tìm, ví dụ khu vực và giá.'; f.nc.focus(); return; }
    nho('nhu_cau', { nc: nc.replace(/(?:\+?84|0)(?:[ .-]?\d){9}/, '').trim() });
    let r = null; try { r = tra(await Promise.race([tai(), new Promise((_, x) => setTimeout(x, 2500))]), k); } catch (x) {}
    const co = r?.trung && coY(k); if (r && coY(k)) hien(r.kq, k, false);
    const tin = soan(nc, k, r?.kq, co);
    if (co) { h.close(); muc.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); } else sangZalo();
    if (k.sdt) gui(k, tin, nc);
  };
  f.nc.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && matchMedia('(hover:hover)').matches) { e.preventDefault(); f.requestSubmit(); } });
  xong.querySelector('[data-zalo]').onclick = chep;
  xong.querySelector('[data-thay]').onclick = () => { h.close(); muc.scrollIntoView(); };
  h.addEventListener('close', () => { if (!nho('nhu_cau')) nho('nhu_cau_dong', Date.now()); });
  h.addEventListener('click', e => { if (e.target === h || e.target.closest('[data-dong]')) h.close(); });
  muc.querySelector('[data-mo]').onclick = mo;
  // ---- chatbot truc san tren nut goi: nguoi may dong day, lau lau tu go loi moi, bam vao thi mo lai khung de tim them
  const cho = $('.noi2');
  if (cho) {
    const b = el('div', 'bot'), nut = el('button', 'ro'), bong = el('div', 'loi'), mau = el('span', 'mau'), go = el('span', 'go'), dong = el('button', 'dg', '×');
    nut.type = dong.type = 'button'; nut.setAttribute('aria-label', 'Tìm thêm nhà ở khu vực hoặc tiêu chí khác'); dong.setAttribute('aria-label', 'Ẩn lời mời'); mau.setAttribute('aria-hidden', 'true'); go.setAttribute('aria-hidden', 'true'); bong.hidden = true;
    nut.innerHTML = '<svg viewBox="0 0 64 64" aria-hidden="true"><g class="nguoi"><path d="M32 13V7" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle class="den" cx="32" cy="6" r="3.6" fill="#ff5a66"/><rect x="13" y="13" width="38" height="27" rx="12" fill="#fff"/><rect x="18" y="18" width="28" height="17" rx="8" fill="#141a3c"/><g class="mat" fill="#7fe3ff"><circle cx="26" cy="25" r="3.2"/><circle cx="38" cy="25" r="3.2"/></g><path d="M28 30.5q4 3 8 0" stroke="#7fe3ff" stroke-width="2" stroke-linecap="round" fill="none"/><rect x="21" y="43" width="22" height="14" rx="7" fill="#fff"/><path d="M32 53.5l-3.4-3.3a2 2 0 0 1 3.4-2 2 2 0 0 1 3.4 2z" fill="#c91f2b"/><path d="M19 46q-5 2-5 7" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/><path class="tay" d="M45 47q6-1 7-8" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/></g></svg>';
    bong.append(mau, go, dong); b.append(bong, nut); cho.prepend(b);
    const it = matchMedia('(prefers-reduced-motion:reduce)').matches; let hen, im = false; try { im = !!sessionStorage.getItem('bot_im'); } catch (e) {}
    const sau = (ms, viec) => { clearTimeout(hen); hen = setTimeout(viec, ms); };
    const an = () => { bong.hidden = true; if (!im) sau(25000, noiMoi); };
    const noiMoi = () => {
      if (im) return; if (document.hidden || document.querySelector('dialog[open]')) return sau(3000, noiMoi);
      const chu = nho('nhu_cau') ? 'Bạn muốn tìm thêm nhà ở khu vực khác hoặc với tiêu chí khác? Hãy ấn vào tôi nhé!' : 'Bạn đang tìm nhà? Hãy ấn vào tôi, gõ nhu cầu là tôi chọn căn cho bạn nhé!';
      mau.textContent = chu; go.textContent = it ? chu : ''; bong.hidden = false; let i = it ? chu.length : 0;
      const tiep = () => { if (i < chu.length) { go.textContent = chu.slice(0, ++i); sau(38, tiep); } else sau(10000, an); }; tiep();
    };
    nut.onclick = bong.onclick = () => { an(); mo(true); };
    dong.onclick = e => { e.stopPropagation(); im = true; clearTimeout(hen); bong.hidden = true; try { sessionStorage.setItem('bot_im', '1'); } catch (x) {} };
    h.addEventListener('close', () => { if (!im) sau(2500, noiMoi); });
    sau(2500, noiMoi);
  }
  const cu = nho('nhu_cau')?.nc, kc = cu && doc(cu);
  if (kc && coY(kc)) tai().then(d => hien(tra(d, kc).kq, kc), () => {});
  // da dong thi hom sau moi hoi lai; may tim kiem thi khong hien
  if (!cu && !/bot|crawl|spider|lighthouse/i.test(navigator.userAgent) && Date.now() - (nho('nhu_cau_dong') || 0) > 864e5) setTimeout(() => { if (!document.querySelector('dialog[open]')) mo(); }, 900);
}
})();