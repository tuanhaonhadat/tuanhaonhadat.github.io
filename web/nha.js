(() => { // xem hinh lon
const ds = [...document.querySelectorAll('#hinh img')], x = document.getElementById('xem'); if (!x || !ds.length) return;
const to = x.querySelector('img'); let i = 0;
const mo = k => { i = (k + ds.length) % ds.length; to.src = ds[i].src; to.alt = ds[i].alt; if (!x.open) x.showModal(); };
ds.forEach((a, k) => a.parentNode.addEventListener('click', () => mo(k)));
x.addEventListener('click', e => { const d = e.target.dataset.d; if (d === '0' || e.target === x) x.close(); else if (d) mo(i + +d); });
x.addEventListener('keydown', e => { if (e.key === 'ArrowRight') mo(i + 1); if (e.key === 'ArrowLeft') mo(i - 1); });
})();
