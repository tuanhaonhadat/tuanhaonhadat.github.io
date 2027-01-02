// Chatbot truc san o trang chu (tren nut goi) va trang tung can: nguoi may dong day, lau lau tu go loi moi. Bam vao thi mo khung nhu cau (de-xuat.js) de tim them; o trang tung can thi sang trang chu mo khung do
(() => {
const el = (t, c, x) => { const d = document.createElement(t); if (c) d.className = c; if (x != null) d.textContent = x; return d; };
const nho = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
const h = document.querySelector('#nhucau'), can = document.querySelector('[data-can]'); let cho = document.querySelector('.noi2');
if (!cho && can) { cho = el('div', 'noi2 botle'); document.body.append(cho); } // trang tung can: o duoi da co thanh gia va Zalo
if (cho && (window.moNhuCau || can)) {
  const b = el('div', 'bot'), nut = el('button', 'ro'), bong = el('div', 'loi'), mau = el('span', 'mau'), go = el('span', 'go'), dong = el('button', 'dg', '×');
  nut.type = dong.type = 'button'; nut.setAttribute('aria-label', 'Tìm thêm nhà ở khu vực hoặc tiêu chí khác'); dong.setAttribute('aria-label', 'Ẩn lời mời'); mau.setAttribute('aria-hidden', 'true'); go.setAttribute('aria-hidden', 'true'); bong.hidden = true;
  nut.innerHTML = '<svg viewBox="0 0 64 64" aria-hidden="true"><g class="nguoi"><path d="M32 13V7" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle class="den" cx="32" cy="6" r="3.6" fill="#ff5a66"/><rect x="13" y="13" width="38" height="27" rx="12" fill="#fff"/><rect x="18" y="18" width="28" height="17" rx="8" fill="#141a3c"/><g class="mat" fill="#7fe3ff"><circle cx="26" cy="25" r="3.2"/><circle cx="38" cy="25" r="3.2"/></g><path d="M28 30.5q4 3 8 0" stroke="#7fe3ff" stroke-width="2" stroke-linecap="round" fill="none"/><rect x="21" y="43" width="22" height="14" rx="7" fill="#fff"/><path d="M32 53.5l-3.4-3.3a2 2 0 0 1 3.4-2 2 2 0 0 1 3.4 2z" fill="#c91f2b"/><path d="M19 46q-5 2-5 7" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/><path class="tay" d="M45 47q6-1 7-8" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/></g></svg>';
  bong.append(mau, go, dong); b.append(bong, nut); cho.prepend(b);
  const it = matchMedia('(prefers-reduced-motion:reduce)').matches; let hen, rieng = ''; const tat = {}, khoa = () => rieng ? 'bot_im_gan' : 'bot_im', im = () => { try { return tat[khoa()] || !!sessionStorage.getItem(khoa()); } catch (e) { return tat[khoa()]; } }; // rieng: loi moi rieng cua trang ban do khi phong gan; tat loi nay khong tat loi kia
  const sau = (ms, viec) => { clearTimeout(hen); hen = setTimeout(viec, ms); };
  const an = () => { bong.hidden = true; if (!im()) sau(25000, noiMoi); };
  const noiMoi = () => {
    if (im()) return; if (document.hidden || document.querySelector('dialog[open]')) return sau(3000, noiMoi);
    const chu = rieng || (can ? 'Căn này chưa ưng? Bạn muốn tìm thêm nhà ở khu vực khác hoặc với tiêu chí khác, hãy ấn vào tôi nhé!' : nho('nhu_cau') ? 'Bạn muốn tìm thêm nhà ở khu vực khác hoặc với tiêu chí khác? Hãy ấn vào tôi nhé!' : 'Bạn đang tìm nhà? Hãy ấn vào tôi, gõ nhu cầu là tôi chọn căn cho bạn nhé!');
    mau.textContent = chu; go.textContent = it ? chu : ''; bong.hidden = false; let i = it ? chu.length : 0;
    const tiep = () => { if (i < chu.length) { go.textContent = chu.slice(0, ++i); sau(38, tiep); } else sau(10000, an); }; tiep();
  };
  nut.onclick = bong.onclick = () => { an(); if (window.moNhuCau) window.moNhuCau(true); else location.href = '/trangchu/#timthem'; };
  dong.onclick = e => { e.stopPropagation(); tat[khoa()] = true; clearTimeout(hen); bong.hidden = true; try { sessionStorage.setItem(khoa(), '1'); } catch (x) {} };
  h?.addEventListener('close', () => { if (!im()) sau(2500, noiMoi); });
  window.doiLoiBot = t => { if (t === rieng) return; rieng = t; clearTimeout(hen); bong.hidden = true; sau(t ? 500 : 8000, noiMoi); };
  sau(can ? 8000 : 2500, noiMoi); // trang tung can: de khach xem nha truoc da
}
})();
