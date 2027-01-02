// Trang admin, muc Cho duyet: tu soan cau tra loi cho khach tim nha (khoang gia dang co, link cac can) va bang chia se. Chi dung du lieu cong khai web/nha.json
const nap = u => new Promise((k, h) => { const s = document.createElement('script'); s.src = u; s.onload = k; s.onerror = h; document.head.append(s); });
let hua; const tai = ban => hua ||= Promise.all([window.TimNha || nap('/web/de-xuat.js?v=' + ban), fetch('/web/nha.json', {cache:'no-cache'}).then(r => { if (!r.ok) throw Error('nha.json'); return r.json(); })]).then(x => x[1]).catch(e => { hua = null; throw e; });
const gia = n => n.g.replace('Nhỉnh', 'hơn').replace('Khoảng', 'khoảng').replace('Dưới', 'dưới'), hoa = t => t[0].toUpperCase() + t.slice(1);

// n: {yeu_cau, mo_ta, dia_chi, gia (ty hoac trieu), pn}
export function soan(T, d, n) {
  const chu = (String(n.mo_ta || '').match(/Nhu cầu: (.*)/) || [, n.mo_ta || ''])[1], k = T.doc(chu), kd = T.doc(n.dia_chi || '');
  k.thue = /thuê/i.test(n.yeu_cau || ''); if (kd.quan.length) { k.quan = kd.quan; k.tenq = kd.tenq; }
  k.gia = n.gia > 0 ? n.gia * (k.thue ? 1e6 : 1e9) : 0; k.theoVon = false; if (n.pn > 0) k.pn = +n.pn;
  const khu = k.quan.length ? 'ở ' + k.tenq.join(', ') : '', loc = x => T.loc(d, x), rong = {pn:0, xe:false, dt:0};
  // noi dan tung buoc toi khi co can; ghi ro da noi dieu gi
  const thu = [[k, ''], [{...k, ...rong}, k.pn || k.xe || k.dt ? `Chưa có căn đúng đủ tiêu chí${khu && ' ' + khu}, nên tính cả các căn khác trong khu. ` : ''], [{...k, quan:[]}, khu && `Chưa có căn hợp ${khu}, nên tính cả khu khác. `], [{...k, ...rong, quan:[]}, 'Chưa có căn đúng đủ tiêu chí, nên tính cả các căn khác. ']];
  const [dk, noi] = thu.find(([x]) => loc({...x, gia:0}).ds.length) || [k, ''], tat = [...loc({...dk, gia:0}).ds].sort((a, b) => a.y - b.y), vua = k.gia ? loc(dk) : {ds:[...tat].sort((a, b) => b.h - a.h), hon:false};
  const dau = `Chào bạn, Tuấn Hào Nhà Đất đã nhận nhu cầu của bạn: ${T.yNghia(k).join(', ')}.`, cuoi = 'Bạn muốn xem căn nào hoặc đổi khu vực, mức giá thì nhắn lại Tuấn Hào nhé: 0899507868.';
  if (!tat.length) return [dau, 'Hiện chưa có căn phù hợp. Khi có căn mới, Tuấn Hào sẽ báo bạn.', cuoi].join('\n');
  const khung = l => { const x = [...l].sort((a, b) => a.y - b.y), a = gia(x[0]), b = gia(x[x.length - 1]); return a === b ? a : `từ ${a} đến ${b}`; }, hop = vua.ds.length && !vua.hon, o = (dk.quan.length ? ' ' + khu : '') + (dk.pn ? ` từ ${dk.pn} phòng ngủ` : ''), ds = (hop ? vua.ds : tat).slice(0, 5), t = T.yNghia({...k, quan:[], tenq:[], pn:0, xe:false, dt:0})[1];
  const than = noi + (hop ? `Hiện có ${vua.ds.length} căn${o}${k.gia ? ' trong mức ' + t : ''}, giá ${khung(vua.ds)}.` : `Mức ${t} hiện chưa có căn${o}. Hàng đang có giá ${khung(tat)}, tổng ${tat.length} căn.`);
  return [dau, than, hop ? 'Bạn xem thử các căn này:' : 'Các căn gần mức của bạn nhất:', ...ds.map((x, i) => `${i + 1}. ${hoa(gia(x))}: ${x.t}\n${location.origin}${x.u}`), cuoi].join('\n');
}
export const soanTu = async (ban, n) => { const d = await tai(ban); return soan(window.TimNha, d, n); };

// Bang chia se: nhan Zalo dung so khach, bang chia se cua may, hoac chep. Tra ve ham ghi trang thai luu
export function chiaSe({chu, sdt, ten, el}) {
  document.querySelector('#chiase')?.remove();
  const h = el('dialog'), dau = el('header'), x = el('button', '×'), o = el('textarea'), luu = el('p', 'Đang lưu câu trả lời…', 'luu'), tt = el('p', null, 'tt'), so = String(sdt || '').replace(/\D/g, '').replace(/^84(?=\d{9}$)/, '0');
  h.id = 'chiase'; h.setAttribute('aria-label', 'Chia sẻ câu trả lời'); dau.append(el('h2', 'Chia sẻ câu trả lời'), x); x.type = 'button'; x.setAttribute('aria-label', 'Đóng'); x.onclick = () => h.close(); h.onclose = () => h.remove();
  o.value = chu; o.rows = 9; o.setAttribute('aria-label', 'Nội dung chia sẻ'); luu.setAttribute('role', 'status'); tt.setAttribute('role', 'status');
  const chep = () => { o.focus({preventScroll:true}); o.select(); o.setSelectionRange(0, o.value.length); let ok = false; try { ok = document.execCommand('copy'); } catch (e) {} if (!ok) navigator.clipboard?.writeText(o.value).catch(() => {}); o.blur(); return ok || !!navigator.clipboard; };
  const nut = (t, c, f) => { const b = el('button', t, c); b.type = 'button'; b.onclick = f; return b; }, ds = [];
  if (/^0\d{9}$/.test(so)) { const a = el('a', `Nhắn Zalo ${ten ? ten + ' ' : ''}${so}`, 'z'); a.href = 'https://zalo.me/' + so; a.target = '_blank'; a.rel = 'noopener'; a.onclick = () => { tt.textContent = chep() ? 'Đã chép nội dung. Trong khung chat Zalo, nhấn giữ rồi chọn Dán.' : 'Máy không cho chép, bạn tự chép nội dung ở trên.'; }; ds.push(a); }
  else ds.push(el('p', 'Khách không để lại số điện thoại nên không mở Zalo trực tiếp được.', 'ko'));
  if (navigator.share) ds.push(nut('Chia sẻ qua ứng dụng khác', ds[0].tagName === 'A' ? '' : 'z', () => navigator.share({text:o.value}).then(() => { tt.textContent = 'Đã mở bảng chia sẻ.'; }, e => { if (e.name !== 'AbortError') tt.textContent = chep() ? 'Máy chưa mở được bảng chia sẻ. Nội dung đã chép, bạn dán vào ứng dụng muốn gửi.' : 'Chưa chia sẻ được.'; })));
  ds.push(nut('Chép nội dung', '', () => { tt.textContent = chep() ? 'Đã chép, bạn dán vào Messenger, Facebook hay ứng dụng khác.' : 'Máy không cho chép, bạn tự chép nội dung ở trên.'; }));
  h.append(dau, luu, o, ...ds, tt); document.body.append(h); h.showModal(); h.scrollTop = 0;
  return loi => { luu.textContent = loi ? 'Chưa lưu được câu trả lời: ' + loi + '. Bạn vẫn chia sẻ được, rồi đóng bảng này và bấm trả lời lại.' : 'Đã lưu. Khách cũng xem được ở mục Tin của tôi.'; luu.classList.toggle('hong', !!loi); };
}
