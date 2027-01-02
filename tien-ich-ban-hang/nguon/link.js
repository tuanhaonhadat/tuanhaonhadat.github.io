// Lay link bai vua dang: chi doc trang (trang ca nhan Threads, Instagram, muc Dang ban cua Marketplace, nhom vua dang), khong bam gi ngoai viec mo trang do.
// Link gui ve muc Bao cao cua dung nguoi da bam dang (ai = dau van tay ma vao, tinh tren trang ban do; tien ich khong giu ma vao).
var LK = (() => {
const {goc, thay, doi, cho} = TH, chu = s => goc(String(s || '').normalize('NFKC')).replace(/[^a-z0-9]+/g, ' ').trim(), khoaT = t => chu(t).slice(0, 85).trim();
const nhomId = () => (location.pathname.match(/\/groups\/([\w.-]+)/) || [])[1] || '';
const quanh = (a, k) => { for (let p = a, i = 0; p && i < 24; p = p.parentElement, i++) { const x = p.innerText || ''; if (x.length > 6000) return false; if (chu(x).includes(k)) return true; } return false; }; // tieu de nam cung khoi voi link
const ds = q => [...document.querySelectorAll(q)];
// Moi noi: [cac the a can xem, link rut tu the a, cach biet dung bai]. Link da ghi cho bai cu (bo) thi bo qua, vi dang lai can cu se trung tieu de.
const NHOM = a => { const g = nhomId(), m = g && a.href.match(/(?:set=(?:pcb|gm)\.|\/(?:posts|permalink)\/)(\d{9,})/); return m ? `https://www.facebook.com/groups/${g}/posts/${m[1]}/` : ''; };
const TREN = {
  threads: ['a[href*="/post/"]', a => /^\/@[\w.]+\/post\/[\w-]+\/?$/.test(a.pathname) ? 'https://www.threads.com' + a.pathname.replace(/\/$/, '') : '', quanh],
  ig: ['a[href*="/p/"],a[href*="/reel/"]', a => { const m = a.pathname.match(/\/(p|reel)\/([\w-]+)/); return m ? `https://www.instagram.com/${m[1]}/${m[2]}/` : ''; }, (a, k) => chu(a.querySelector('img')?.alt).includes(k)],
  fb: ['a[href*="target_id="],a[href*="/marketplace/item/"]', a => { const m = a.href.match(/(?:[?&]target_id=|\/marketplace\/item\/)(\d{9,})/); return m ? `https://www.facebook.com/marketplace/item/${m[1]}/` : ''; }, quanh],
  nhom: ['a[href*="set=pcb."],a[href*="set=gm."],a[href*="/posts/"],a[href*="/permalink/"]', NHOM, quanh],
  khac: ['a[href]', a => a.host === location.host && a.pathname.length > 12 ? a.origin + a.pathname : '', (a, k) => chu(a.textContent).includes(k.slice(0, 50))]
};
const tren = (noi, k, bo = new Set()) => { try { if (k.length < 12) return ''; const [q, lay, dung] = TREN[noi] || TREN.khac; for (const a of ds(q)) { const l = lay(a); if (l && !bo.has(l) && dung(a, k)) return l; } } catch (e) {} return ''; };
const daCo = async () => { const {linkDang = [], linkCu = []} = await chrome.storage.local.get(['linkDang', 'linkCu']); return new Set([...linkCu, ...linkDang.map(x => x.link).filter(Boolean)]); };
function moTrang(noi) { // sang trang co danh sach bai cua minh, di trong trang nen khong mat khung tien ich
  if (noi === 'fb' && !/\/you\/selling/.test(location.pathname)) ds('a[href*="/marketplace/you/selling"]')[0]?.click();
  if (noi === 'ig' || noi === 'threads') {
    const d = ds('[role=dialog]').filter(thay).pop(), x = d && ds('svg').find(s => /^(dong|close)$/.test(goc(s.getAttribute('aria-label'))) && thay(s)); if (x) (x.closest('[role=button],button') || x.parentElement).click();
    ds('a[href^="/"]').find(a => /^\/@?[\w.]+\/?$/.test(a.pathname) && !a.closest('[role=dialog]') && /^(trang ca nhan|profile)$/.test(goc(a.querySelector('svg')?.getAttribute('aria-label') || a.textContent)))?.click();
  }
}
const gui = e => new Promise(k => { try { chrome.runtime.sendMessage({viec: 'ghiLink', e}, () => { void chrome.runtime.lastError; k(); }); } catch (x) { k(); } });
async function ghi(noi, t, v, nhom = '') { // ghi ngay la da dang, tim thay link thi bo sung sau
  if (!v.ai) return ''; const e = {id: 'L' + crypto.randomUUID().replace(/-/g, '').slice(0, 16), noi, nhom, gid: noi === 'nhom' ? nhomId() : '', ma: t.ma || '', td: String(t.tieuDe || '').slice(0, 150), luc: Date.now(), link: '', web: t.link || '', ai: v.ai};
  try {
    await gui(e); const bo = await daCo(), k = khoaT(e.td), thuN = () => e.link = tren(noi, k, bo); if (!thuN()) { if (noi !== 'nhom') { await cho(1500); moTrang(noi); } await doi(thuN, noi === 'nhom' ? 12000 : /^(ig|threads|fb)$/.test(noi) ? 30000 : 8000); }
    if (e.link) await gui(e);
  } catch (x) {} return e.link;
}
async function timLai(noi) { // mo lai trang ca nhan, nhom...: bo sung link con thieu trong 3 ngay qua
  const {linkDang = []} = await chrome.storage.local.get('linkDang'), bo = await daCo(); for (const e of linkDang.slice().reverse()) if (!e.link && e.noi === noi && Date.now() - e.luc < 3 * 864e5 && (noi !== 'nhom' || e.gid === nhomId())) { const link = tren(noi, khoaT(e.td), bo); if (link) { bo.add(link); e.link = link; await gui(e); } }
}
return {ghi, timLai, tren, khoaT};
})();
