// Ham dung chung tren cac trang dang tin: doc nhan o, dien o, chon muc, gan hinh
var TH = (() => {
const goc = t => String(t ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/[*:()]/g, ' ').replace(/\s+/g, ' ').trim();
const thay = e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
const cho = ms => new Promise(k => setTimeout(k, ms));
async function doi(f, ms = 5000) { const h = Date.now() + ms; for (;;) { const r = f(); if (r) return r; if (Date.now() > h) return null; await cho(120); } }
const O_NHAP = 'input:not([type=hidden]):not([type=file]):not([type=checkbox]):not([type=radio]):not([type=submit]),textarea,select,[contenteditable=true],[role=textbox],[role=combobox]';
function nhan(e) { // moi chu dang dat ten cho o nay, ro nhat dung truoc
  const r = [e.getAttribute('aria-label'), ...(e.getAttribute('aria-labelledby') || '').split(/\s+/).filter(Boolean).map(i => document.getElementById(i)?.textContent), ...[...(e.labels || [])].map(l => l.textContent), e.getAttribute('placeholder'), e.getAttribute('aria-placeholder'), e.getAttribute('name')];
  const l = e.closest('label'); if (l) r.push(l.textContent);
  let p = e.parentElement; for (let i = 0; p && i < 4; i++, p = p.parentElement) { if (p.querySelectorAll(O_NHAP).length > 2) break; r.push(p.textContent); }
  return r.map(goc).filter(x => x && x.length < 90);
}
function timO(ten, loc = () => true, goc0 = document) { // ten: danh sach ten co the co, uu tien tu dau
  const ds = [...goc0.querySelectorAll(O_NHAP)].filter(e => thay(e) && !e.disabled && !e.readOnly | e.getAttribute('role') === 'combobox' && loc(e)).map(e => [e, nhan(e)]);
  for (const t of ten.map(goc)) for (const khop of [x => x === t, x => x.startsWith(t + ' '), x => (' ' + x + ' ').includes(' ' + t + ' ')]) { const r = ds.filter(([, n]) => n.some(khop)); if (r.length) return r[0][0]; }
  return null;
}
async function dien(e, v) {
  v = String(v); e.focus(); await cho(60);
  if (e.isContentEditable) {
    const s = getSelection(); s.selectAllChildren(e); await cho(150);
    const d = new DataTransfer(); d.setData('text/plain', v);
    if (e.dispatchEvent(new ClipboardEvent('paste', {clipboardData: d, bubbles: true, cancelable: true}))) document.execCommand('insertText', false, v); // dan truoc: chen thang thi Facebook mat xuong dong
    await cho(600); return goc(e.innerText).slice(0, 20) === goc(v).slice(0, 20) || goc(e.innerText).includes(goc(v.split('\n')[0]).slice(0, 20));
  }
  const dat = Object.getOwnPropertyDescriptor(e.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype, 'value').set;
  dat.call(e, v); e.dispatchEvent(new InputEvent('input', {bubbles: true, inputType: 'insertText', data: v})); e.dispatchEvent(new Event('change', {bubbles: true})); await cho(200);
  const so = x => String(x).replace(/\D/g, ''); return e.value === v || !!so(v) && so(e.value) === so(v) || goc(e.value).startsWith(goc(v).slice(0, 20));
}
const bam = e => { const o = {bubbles: true, cancelable: true, view: window, button: 0}; for (const k of ['pointerdown', 'mousedown', 'pointerup', 'mouseup']) e.dispatchEvent(new (k[0] === 'p' ? PointerEvent : MouseEvent)(k, o)); e.click(); };
async function chon(e, ten) { // mo danh sach roi bam dung mot muc
  if (e.tagName === 'SELECT') { const m = [...e.options].find(x => ten.some(t => goc(x.textContent) === goc(t))); if (!m) return false; e.value = m.value; e.dispatchEvent(new Event('change', {bubbles: true})); return true; }
  if (ten.some(t => goc(e.value || '') === goc(t))) return true;
  const cu = new Set(document.querySelectorAll('body *')), trong = e.tagName === 'INPUT' ? e : e.querySelector('input'); // muc moi hien ra sau khi mo danh sach
  if (trong) trong.focus(); bam(trong || e); const MUC = '[role=option],[role=menuitemradio],[role=menuitem],[role=radio],li,label';
  const m = await doi(() => { const ds = [...document.querySelectorAll(MUC)].filter(x => thay(x) && !x.contains(e) && !x.closest('nav,header')); for (const t of ten) { const r = ds.filter(x => goc(x.textContent) === goc(t)); if (r.length) return r[r.length - 1]; }
    const la = [...document.querySelectorAll('body *')].filter(x => !cu.has(x) && !x.childElementCount && thay(x)); for (const t of ten) { const r = la.filter(x => goc(x.textContent) === goc(t)); if (r.length === 1) return r[0]; } }, 3000);
  if (!m) { document.activeElement?.dispatchEvent(new KeyboardEvent('keydown', {key: 'Escape', bubbles: true})); return false; }
  bam(m); await cho(400); return true;
}
function tep(anh) { return anh.map((u, i) => { const [d, b] = u.split(','), k = (d.match(/image\/[\w+]+/) || ['image/jpeg'])[0]; return new File([Uint8Array.from(atob(b), c => c.charCodeAt(0))], `hinh-${i + 1}.${k.slice(6).replace('jpeg', 'jpg')}`, {type: k}); }); }
function ganHinh(anh, goc0 = document) {
  const o = [...goc0.querySelectorAll('input[type=file]')].filter(e => !e.disabled && (!e.accept || /image|\.jpe?g|\.png/i.test(e.accept))), e = o.find(x => x.multiple) || o[0]; if (!e) return false;
  const d = new DataTransfer(); tep(anh).slice(0, e.multiple ? 20 : 1).forEach(f => d.items.add(f)); e.files = d.files; e.dispatchEvent(new Event('input', {bubbles: true})); e.dispatchEvent(new Event('change', {bubbles: true})); return true;
}
function bang(tieuDe) { // khung noi cua tien ich, tach kieu khoi trang
  const g = document.createElement('div'); g.id = 'thbh-' + Math.random().toString(36).slice(2, 7); g.style.cssText = 'all:initial;position:fixed;right:16px;bottom:16px;z-index:2147483647';
  const s = g.attachShadow({mode: 'open'}); s.innerHTML = `<style>*{box-sizing:border-box}section{width:320px;max-height:min(76vh,640px);overflow:auto;background:#fff;color:#14183a;border:1px solid #c9cede;border-radius:14px;box-shadow:0 10px 36px #0003;font:15px/1.45 system-ui,sans-serif;padding:14px 16px 16px}header{display:flex;align-items:center;gap:8px;position:sticky;top:-14px;background:#fff;padding:6px 0;margin:-6px 0 4px}h2{flex:1;margin:0;font-size:17px}header button{width:36px;height:36px;border:0;border-radius:8px;background:none;font-size:22px;cursor:pointer;color:inherit}header button:hover{background:#eef0f5}label{display:block;margin:10px 0 0;font-size:13px;font-weight:600;color:#5a5f78}input,textarea,select{display:block;width:100%;margin-top:3px;padding:8px 10px;border:1px solid #c9cede;border-radius:8px;font:15px/1.4 system-ui,sans-serif;color:#14183a;background:#fff}textarea{min-height:90px;resize:vertical}.h{display:flex;gap:8px}.h label{flex:1;min-width:0}.n{width:100%;min-height:44px;margin-top:10px;border:1px solid #c9cede;border-radius:10px;background:#fff;color:#14183a;font:600 15px system-ui,sans-serif;cursor:pointer}.n.c{background:#cc1f2f;border-color:#cc1f2f;color:#fff}.n:disabled{opacity:.5}.n:focus-visible,input:focus-visible,textarea:focus-visible,header button:focus-visible{outline:3px solid #14183a55;outline-offset:1px}p{margin:10px 0 0;font-size:14px;color:#5a5f78;white-space:pre-line}p.l{color:#9c1420}ul{margin:10px 0 0;padding:0;list-style:none;font-size:14px}li{display:flex;gap:8px;align-items:center;padding:4px 0;border-top:1px solid #eef0f5}li span{flex:1}li button{border:0;background:none;color:#cc1f2f;font:600 14px system-ui;cursor:pointer;padding:6px}details{margin-top:10px;font-size:14px}summary{cursor:pointer;font-weight:600;padding:8px 0}.cn{display:flex;gap:10px;align-items:flex-start;margin:0;padding:8px 0;border-top:1px solid #eef0f5;font-size:14px;font-weight:400;color:#14183a;cursor:pointer}.cn input{width:20px;height:20px;margin:0;flex:none}.cn span{min-width:0;overflow-wrap:anywhere}.cn small{display:block;color:#5a5f78}.an>:not(header){display:none}</style><section><header><h2></h2><button type="button" aria-label="Thu gọn">–</button></header></section>`;
  const k = s.querySelector('section'); s.querySelector('h2').textContent = tieuDe; s.querySelector('header button').onclick = e => { const a = k.classList.toggle('an'); e.target.textContent = a ? '+' : '–'; e.target.setAttribute('aria-label', a ? 'Mở rộng' : 'Thu gọn'); };
  document.documentElement.append(g); const t = (n, c, cls) => { const x = document.createElement(n); if (c != null) x.textContent = c; if (cls) x.className = cls; return x; };
  return {g, k, t, nut(c, f, chinh) { const b = t('button', c, 'n' + (chinh ? ' c' : '')); b.type = 'button'; b.onclick = async () => { b.disabled = true; try { await f(b); } finally { b.disabled = false; } }; k.append(b); return b; },
    o(c, v, dai, vao = k) { const l = t('label', c), i = t(dai ? 'textarea' : 'input'); i.value = v ?? ''; l.append(i); vao.append(l); return i; }, hang() { const h = t('div', null, 'h'); k.append(h); return h; }, p(c, loi) { const x = t('p', c, loi ? 'l' : ''); k.append(x); return x; }};
}
return {goc, thay, cho, doi, nhan, timO, dien, chon, bam, tep, ganHinh, bang, O_NHAP};
})();
