// Doc #nha=... tren link, roi go vao form tra cuu nhu nguoi dung tu lam. Khong goi thang may chu cua So.
(async () => {
  const m = location.hash.match(/^#nha=(.+)$/); if (!m) return;
  let n; try { n = JSON.parse(decodeURIComponent(m[1])); } catch (e) { return; }
  const cho = ms => new Promise(r => setTimeout(r, ms));
  const doi = async (f, giay = 15) => { for (let i = 0; i < giay * 5; i++) { const x = f(); if (x) return x; await cho(200); } return null; };
  const hien = e => e.offsetParent !== null;
  const gon = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/^\s*(phuong|xa|thi tran|dac khu|quan|huyen|thi xa|thanh pho|tp\.?)\s+/, '').replace(/^0+(?=\d)/, '').replace(/\s+/g, ' ').trim();
  const chu = (t, goc = document) => [...goc.querySelectorAll('div,span,button,li')].filter(e => hien(e) && e.textContent.trim() === t).pop();
  const o = t => [...document.querySelectorAll('input')].find(e => hien(e) && e.placeholder === t);
  const go = (e, v) => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(e, v); e.dispatchEvent(new Event('input', {bubbles: true})); };
  const bam = e => { for (const t of ['mousedown', 'mouseup', 'click']) e.dispatchEvent(new MouseEvent(t, {bubbles: true, cancelable: true, view: window})); };
  const bao = t => {
    let b = document.getElementById('bao-nha');
    if (!b) { b = document.createElement('div'); b.id = 'bao-nha'; b.style.cssText = 'position:fixed;left:50%;top:14px;transform:translateX(-50%);z-index:99999;max-width:min(520px,90vw);padding:12px 18px;border-radius:12px;background:#111;color:#fff;font:600 15px/1.45 system-ui,sans-serif;cursor:pointer'; b.title = 'Bấm để tắt'; b.onclick = () => b.remove(); document.body.append(b); }
    b.textContent = t;
  };
  const soKq = () => (document.body.innerText.match(/Kết quả tìm kiếm \((\d+)\)/i) || [])[1];
  const timKiem = async () => { // nut co luc chua kip nhan, bam lai toi da 3 lan
    for (let i = 0; i < 3; i++) {
      const b = await doi(() => [...document.querySelectorAll('button')].filter(e => hien(e) && !e.disabled && e.textContent.trim() === 'Tìm kiếm').pop(), 8);
      if (b) b.click();
      const k = await doi(soKq, 9); if (k) return Number(k);
    }
    return 0;
  };
  const lo = [n.to && `tờ ${n.to}`, n.thua && `thửa ${n.thua}`, n.phuong && `phường ${n.phuong}`].filter(Boolean).join(', ');

  const muc = await doi(() => chu('Tra cứu TTQH thửa đất'), 40);
  if (!muc) return;
  bao('Đang tự điền ' + (lo || 'tọa độ') + '…');
  // Man hinh hep: menu phai nam ngoai mep. Mo no truoc khi thao tac, xong thi thu lai va keo trang het lech ngang
  const menu = mo => {
    if (innerWidth >= 768) return;
    const t = document.querySelector('.toggle-btn.right'); if (t && t.classList.contains('open') !== mo) (t.querySelector('.toggle div') || t).click();
    if (!mo) document.querySelectorAll('.app-layout, .app-layout *').forEach(e => { if (e.scrollLeft && !e.matches('input')) e.scrollLeft = 0; });
  };
  await cho(800); menu(true); await cho(innerWidth < 768 ? 700 : 0); bam(muc);
  if (!await doi(() => o('Nhập số tờ'))) return bao('Trang của Sở đã đổi giao diện, bạn tự điền giúp: ' + lo);

  if (n.to && n.thua && n.phuong) {
    // Phuong ghi kem quan ("Binh Hung Hoa A, Quan Binh Tan") la phuong cu; khong kem quan la phuong moi
    const [phuong, quan] = String(n.phuong).split(',').map(x => x.trim());
    const chon = async (nhan, ten) => {
      const mo = await doi(() => chu(nhan), 10); if (!mo) return false;
      await cho(300); bam(mo);
      const tim = await doi(() => o('Nhập từ khoá...'), 5); if (!tim) return false;
      const k = tim.closest('div').parentElement;
      const e = await doi(() => [...k.querySelectorAll('*')].find(e => !e.children.length && hien(e) && e.textContent.trim() !== nhan && gon(e.textContent) === gon(ten)), 8);
      if (e) bam(e); else document.body.click();
      await cho(600); return !!e;
    };
    if (quan) { bam(chu('Phường/Xã Cũ')); await cho(500); }
    const dung = quan ? await chon('Chọn Quận/Huyện', quan) && await chon('Chọn Phường/Xã', phuong) : await chon('Chọn Phường/Xã mới', phuong);
    if (dung) {
      go(o('Nhập số tờ'), n.to); go(o('Nhập số thửa'), n.thua); await cho(300);
      const so = await timKiem();
      if (so) {
        await cho(500);
        const dong = [...document.querySelectorAll('span')].find(e => hien(e) && /^Tờ .* - Thửa /.test(e.textContent.trim()));
        if (so === 1 && dong) bam(dong);
        if (so === 1) { await cho(600); menu(false); setTimeout(() => menu(false), 1500); }
        return bao(so === 1 ? `Đã tìm thấy ${lo}. Đối chiếu diện tích trước khi dùng.` : `Có ${so} thửa cùng số ${lo}. Bấm chọn thửa đúng phường cũ, đúng diện tích.`);
      }
    }
  }

  // Phuong cu hoac chua co so to, so thua: tra theo toa do can nha (o vuong 1 m quanh diem)
  if (!n.x || !n.y) return bao('Không tìm thấy ' + lo + ' trên trang của Sở.');
  bam(chu('Toạ độ') || chu('Tọa độ'));
  const hang = () => [...document.querySelectorAll('input[type=number]')].filter(hien);
  if (!await doi(() => hang().length >= 8, 8)) return bao(`Bạn tự điền tọa độ giúp: ${n.x},${n.y}`);
  const x = +n.x, y = +n.y, d = 0.5;
  [[x - d, y - d], [x - d, y + d], [x + d, y + d], [x + d, y - d]].flat().forEach((v, i) => go(hang()[i], v.toFixed(2)));
  await cho(300); menu(false);
  // Khong bam Tim kiem: tim theo toa do phia So hay treo; ban do da tu bay toi diem nay
  bao('Đã đưa tới vị trí ghim của căn nhà' + (lo ? ` (chưa tra được ${lo})` : '') + '. Bấm vào thửa đất trên bản đồ để hiện đúng thông tin thửa.');
})();
