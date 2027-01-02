(() => { // xem hinh lon
const ds = [...document.querySelectorAll('#hinh img')], x = document.getElementById('xem'); if (!x || !ds.length) return;
const to = x.querySelector('img'), so = document.createElement('span'); let i = 0; so.className = 'so'; so.setAttribute('role', 'status'); if (ds.length > 1) to.after(so); x.tabIndex = -1;
const mo = k => { i = (k + ds.length) % ds.length; to.src = ds[i].src; to.alt = ds[i].alt; so.textContent = `${i + 1}/${ds.length}`; if (!x.open) { x.showModal(); x.focus(); } [1, -1].forEach(d => { new Image().src = ds[(i + d + ds.length) % ds.length].src; }); };
ds.forEach((a, k) => a.parentNode.addEventListener('click', () => mo(k)));
x.addEventListener('click', e => { const d = e.target.dataset.d; if (d === '0' || e.target === x) x.close(); else if (d) mo(i + +d); });
x.addEventListener('keydown', e => { if (e.key === 'ArrowRight') mo(i + 1); if (e.key === 'ArrowLeft') mo(i - 1); });
import('/web/vuot.js?v=1').then(m => m.vuot(x, {hinh:() => to, di:d => mo(i + d), duoc:() => x.open && ds.length > 1})).catch(() => {});
})();
