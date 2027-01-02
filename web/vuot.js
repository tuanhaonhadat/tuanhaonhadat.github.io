// Vuot trai phai de doi hinh, dung chung cho trang tung can (nha.js) va trang ban do (ban-do.js). Keo bang chuot cung duoc.
// o: khung nhan vuot. hinh(): phan dang hien, chay theo ngon tay. di(1) hinh sau, di(-1) hinh truoc. duoc(): luc nay co cho vuot khong (dang phong to, chi co 1 hinh thi khong).
export function vuot(o, {hinh, di, duoc}) {
  let id = null, x0 = 0, y0 = 0, t0 = 0, dx = 0, keo = false, chanBam = false; const it = matchMedia('(prefers-reduced-motion:reduce)').matches, ngon = new Set();
  const phong = () => (window.visualViewport?.scale || 1) > 1.05; // khach dang chum hai ngon de phong to trang
  const dat = (e, x, ms) => { if (!e) return; e.style.transition = ms && !it ? `transform ${ms}ms ease-out,opacity ${ms}ms ease-out` : 'none'; e.style.transform = x ? `translateX(${x}px)` : ''; e.style.opacity = x && ms ? '.2' : ''; };
  const bo = () => { if (keo) dat(hinh(), 0, 160); id = null; keo = false; dx = 0; };
  o.addEventListener('pointerdown', e => {
    ngon.add(e.pointerId); chanBam = false; if (ngon.size > 1) { bo(); return; }
    if (e.button || e.target.closest('button') || phong() || !duoc()) return;
    id = e.pointerId; x0 = e.clientX; y0 = e.clientY; t0 = e.timeStamp; dx = 0; keo = false;
  });
  o.addEventListener('pointermove', e => {
    if (e.pointerId !== id) return; dx = e.clientX - x0;
    if (!keo) { if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(e.clientY - y0) * 1.2) return; keo = true; try { o.setPointerCapture(id); } catch (x) {} }
    dat(hinh(), dx, 0);
  });
  const xong = e => {
    ngon.delete(e.pointerId); if (e.pointerId !== id) return; const co = keo, d = dx, nhanh = Math.abs(d) / Math.max(1, e.timeStamp - t0) > .45;
    if (!co || e.type === 'pointercancel') { bo(); return; }
    id = null; keo = false; dx = 0; chanBam = true; setTimeout(() => { chanBam = false; }, 350);
    if (Math.abs(d) < 60 && !(nhanh && Math.abs(d) > 24)) { dat(hinh(), 0, 160); return; }
    const h = d < 0 ? 1 : -1, rong = innerWidth * .6; dat(hinh(), -h * rong, 130);
    setTimeout(() => { if (!duoc()) { dat(hinh(), 0, 0); return; } di(h); const m = hinh(); dat(m, h * rong, 0); m?.getBoundingClientRect(); requestAnimationFrame(() => dat(m, 0, 180)); }, it ? 0 : 130);
  };
  o.addEventListener('pointerup', xong); o.addEventListener('pointercancel', xong);
  addEventListener('pointerup', e => ngon.delete(e.pointerId)); addEventListener('pointercancel', e => ngon.delete(e.pointerId));
  o.addEventListener('click', e => { if (chanBam) { chanBam = false; e.stopPropagation(); e.preventDefault(); } }, true); // vua vuot xong thi khong tinh la bam dong hay bam phong to
  o.addEventListener('dragstart', e => e.preventDefault());
}
