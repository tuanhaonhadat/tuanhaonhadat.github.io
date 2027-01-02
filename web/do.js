// Do muc khach quan tam tren trang cong khai: an danh, khong luu ten, so dien thoai, dia chi mang. Dia chi nhan so lieu: MAY_DO (de trong thi khong gui gi)
// Moi dong gui: [ma can, the hien tren man hinh, bam vao the, xem trang can, bam xem gia, bam goi hoac Zalo, so giay o lai, chia se, xem hinh lon, tinh vay, tong so lan bam]. Moi nguoi moi can chi tinh 1 lan mot ngay (tru so giay va tong so lan bam)
(() => {
const MAY_DO = 'https://script.google.com/macros/s/AKfycbwcoTARU8x9L-eAONOQAyhTvhoRJKf0ujtdj9NB5Aihv7d93uwe185fNFhplrKxzbbE/exec';
const kho = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; };
const phien = (k, v) => { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) {} return null; };
// khach tu dau toi: link dang bai co ?tu=facebook; khong co thi doan theo trang gioi thieu
const q = new URLSearchParams(location.search).get('tu'), NG = ['facebook', 'zalo', 'tiktok', 'youtube', 'google', 'chiase', 'khac'];
let nguon = phien('do_nguon');
if (q && NG.includes(q)) nguon = q;
if (!nguon) { const r = document.referrer, m = [[/facebook|fb\.|instagram/, 'facebook'], [/zalo/, 'zalo'], [/tiktok/, 'tiktok'], [/youtu/, 'youtube'], [/google|bing|coccoc/, 'google']].find(x => x[0].test(r)); nguon = m ? m[1] : 'khac'; }
phien('do_nguon', nguon);
const can = document.querySelector('[data-can]')?.dataset.can, moi = {}, COT = {hien:1, bam:2, xem:3, gia:4, goi:5, giay:6, chia:7, hinh:8, vay:9, luot:10};
const khongDo = !MAY_DO || navigator.webdriver || kho('ma_vao') || new URLSearchParams(location.search).has('khongdo'); // may cua admin, agent thi khong tinh
const ngay = new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10), da = (() => { try { const d = JSON.parse(kho('do_ngay') || '{}'); return d.n === ngay ? d : {n:ngay, d:{}}; } catch (e) { return {n:ngay, d:{}}; } })();
const ghi = (k, viec, so = 1) => {
  if (khongDo || !/^[0-9a-f]{12}$/.test(k || '')) return;
  if (viec !== 'giay' && viec !== 'luot') { const t = k + viec; if (da.d[t]) return; da.d[t] = 1; kho('do_ngay', JSON.stringify(da)); }
  (moi[k] ||= [k, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])[COT[viec]] += so;
};
let tu = document.visibilityState === 'visible' ? Date.now() : 0, tong = 0;
const gui = () => {
  if (can && tu) { const s = Math.min(Math.round((Date.now() - tu) / 1000), 300 - tong); if (s > 0) { tong += s; ghi(can, 'giay', s); } } tu = 0;
  const d = Object.values(moi); if (!d.length) return; for (const k in moi) delete moi[k];
  const t = JSON.stringify({n:nguon, d:d.slice(0, 80)}); if (!navigator.sendBeacon?.(MAY_DO, t)) fetch(MAY_DO, {method:'POST', mode:'no-cors', keepalive:true, body:t}).catch(() => {});
};
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') gui(); else tu = Date.now(); });
addEventListener('pagehide', gui);
if (can) ghi(can, 'xem');
// the can tren trang chu va danh sach
if (!khongDo && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(ds => ds.forEach(x => { if (x.isIntersecting) { ghi(x.target.dataset.k, 'hien'); io.unobserve(x.target); } }), {threshold:.5});
  const theo = g => g.querySelectorAll?.('.can[data-k]').forEach(c => io.observe(c)); theo(document);
  const l = document.querySelector('#hot'); if (l) new MutationObserver(() => theo(l)).observe(l, {childList:true});
}
const hop = document.getElementById('hoigia'), gc = document.getElementById('guicho');
const quan = viec => { ghi(can, viec); ghi(can, 'luot'); }; // moi lan bam vao viec to ra quan tam: viec do tinh 1 lan mot ngay, tong so lan bam thi cong het
// ---- Chia se cho nguoi than. Dien thoai: mo bang chia se cua may (co Zalo, Messenger, Facebook... may nao cai gi hien nay). May tinh va trinh duyet trong ung dung: bang chon rieng
const linkGui = can && `${location.origin}${location.pathname}?tu=chiase`, tinGui = gc?.dataset.tin || document.title, dt = matchMedia('(pointer:coarse)').matches;
const moGui = async () => {
  ghi(can, 'luot');
  if (navigator.share && dt) try { await navigator.share({title:tinGui, text:tinGui, url:linkGui}); ghi(can, 'chia'); return; } catch (e) { if (e.name === 'AbortError') return; }
  gc.querySelector('[role=status]').textContent = ''; gc.showModal();
};
const guiKenh = async k => {
  const o = gc.querySelector('[role=status]'), u = encodeURIComponent(linkGui), chu = encodeURIComponent(tinGui); quan('chia');
  if (k === 'facebook') open('https://www.facebook.com/sharer/sharer.php?u=' + u, '_blank', 'noopener');
  else if (k === 'telegram') open(`https://t.me/share/url?url=${u}&text=${chu}`, '_blank', 'noopener');
  else { // Zalo va Messenger khong nhan link san tu trang web tren may tinh: chep san roi mo ung dung de dan
    const ok = await window.saoChepNoiDung?.(k === 'chep' ? linkGui : tinGui + '\n' + linkGui), ten = k === 'zalo' ? 'Zalo' : 'Messenger';
    if (k === 'messenger' && dt) location.href = 'fb-messenger://share/?link=' + u; else if (k !== 'chep') open(k === 'zalo' ? (dt ? 'https://zalo.me/' : 'https://chat.zalo.me/') : 'https://www.messenger.com/', '_blank', 'noopener');
    o.textContent = ok ? (k === 'chep' ? 'Đã chép link, bạn dán vào nơi muốn gửi.' : `Đã chép sẵn link. Trong ${ten}, bạn chọn người thân rồi dán vào khung chat.`) : 'Chưa chép được. Bạn giữ vào thanh địa chỉ để chép link nhé.';
  }
};
document.addEventListener('click', e => {
  const a = e.target.closest('a,button'); if (!a) return;
  if (a.matches('.can[data-k]')) ghi(a.dataset.k, 'bam');
  if (!can) return;
  if (a.matches('[data-xemgia]')) { quan('gia'); hop?.showModal(); }
  else if (a.matches('[data-guicho]')) moGui();
  else if (a.matches('[data-kenh]')) guiKenh(a.dataset.kenh);
  else if (a.closest('#hinh')) quan('hinh');
  else if (a.matches('[data-dong]')) a.closest('dialog')?.close();
  else if (/^tel:|zalo\.me/.test(a.getAttribute('href') || '')) { quan('goi'); if (a.matches('[data-chep]')) window.saoChepNoiDung?.(a.dataset.chep); }
});
[hop, gc].forEach(h => h?.addEventListener('click', e => { if (e.target === h) h.close(); }));
if (can) document.querySelector('#vay form')?.addEventListener('change', e => { if (e.isTrusted) quan('vay'); }); // khach tu sua so tinh vay
// ---- Binh luan cua nguoi xem: may loc link, so dien thoai, tu tho tuc; loi bi giu lai thi chu trang xem trong Sheet. Moi chu deu ghi bang textContent
if (!MAY_DO) return;
const el = (t, chu, cls) => { const e = document.createElement(t); if (chu != null) e.textContent = chu; if (cls) e.className = cls; return e; };
const mot = (b, kem) => { const d = el('div', null, 'bl'), p = el('p', b.nd); d.append(el('b', b.ten || 'Khách xem nhà'), el('span', [b.y, b.ngay.split('-').reverse().join('/')].filter(Boolean).join(', '), 'nho')); if (b.nd) d.append(p); if (kem) d.append(kem); return d; };
const lay = () => fetch(MAY_DO + '?bl=1', {credentials:'omit'}).then(r => r.json()).then(g => g.bl || []).catch(() => []);
const o = document.getElementById('binhluan'), chu = document.getElementById('blchu');
if (o && can) {
  o.hidden = false; const ds = o.querySelector('[data-ds]'), f = o.querySelector('form'), bao = o.querySelector('[role=status]');
  lay().then(a => { const c = a.filter(b => b.k === can); ds.replaceChildren(...(c.length ? c.map(b => mot(b)) : [el('p', 'Chưa có bình luận. Bạn là người đầu tiên nhận xét căn này nhé.', 'nho')])); });
  f.onsubmit = async e => {
    e.preventDefault(); const nd = f.nd.value.trim(), y = f.querySelector('[name=y]:checked')?.value || '', nut = f.querySelector('.bt');
    if (!nd && !y) { bao.textContent = 'Bạn chọn một nhận xét hoặc viết vài chữ rồi gửi nhé.'; return; }
    nut.disabled = true; bao.textContent = 'Đang gửi…';
    try {
      const k = await (await fetch(MAY_DO, {method:'POST', credentials:'omit', body:JSON.stringify({bl:1, k:can, ten:f.ten.value.trim(), nd, y, w:f.website.value})})).json();
      if (k.ok === 'hien') { if (!ds.querySelector('.bl')) ds.replaceChildren(); ds.prepend(mot(k.b)); f.reset(); bao.textContent = 'Cảm ơn bạn, bình luận đã hiện.'; }
      else if (k.ok === 'cho') { f.reset(); bao.textContent = 'Cảm ơn bạn. Bình luận có link hoặc số điện thoại nên Tuấn Hào sẽ xem trước khi hiện.'; }
      else bao.textContent = 'Hôm nay đã nhận nhiều bình luận, bạn thử lại sau nhé.';
    } catch (x) { bao.textContent = 'Chưa gửi được, bạn kiểm tra mạng rồi thử lại.'; }
    nut.disabled = false;
  };
}
if (chu) lay().then(async a => { // trang chu: 6 binh luan moi nhat co loi viet, bam vao thi mo can
  const c = a.filter(b => b.nd && b.nd.length > 9).slice(0, 6); if (!c.length) return;
  const m = new Map([...document.querySelectorAll('.can[data-k]'), ...(document.querySelector('#hotnua')?.content.querySelectorAll('.can[data-k]') || [])].map(x => [x.dataset.k, x]));
  chu.querySelector('[data-ds]').replaceChildren(...c.map(b => { const t = m.get(b.k); let l = null; if (t) { l = el('a', t.querySelector('h3').textContent); l.href = t.getAttribute('href'); } return mot(b, l); })); chu.hidden = false;
});
})();
