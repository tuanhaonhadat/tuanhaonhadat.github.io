const $ = i => document.getElementById(i);
chrome.storage.local.get(['dsNhom', 'quetLuc', 'trang']).then(({dsNhom = {}, quetLuc, trang = 'agent'}) => {
  const ds = Object.values(dsNhom), bds = ds.filter(n => n.dat ? n.dat !== 'khong' : NH.doc(n.ten).loai === 'bds').length;
  $('tt').textContent = quetLuc ? `${ds.length} nhóm, trong đó ${bds} nhóm nhà đất. Quét ngày ${new Date(quetLuc).toLocaleDateString('vi-VN')}.` : 'Chưa quét. Tiện ích đọc tên các nhóm bạn đã tham gia, rồi tự chọn nhóm theo quận của từng căn.';
  $('bd').href = 'https://tuanhaonhadat.github.io/' + trang;
});
$('ban').textContent = 'Bản ' + chrome.runtime.getManifest().version;
$('quet').onclick = async () => { await chrome.runtime.sendMessage({viec: 'quet'}); close(); };
// Nguoi duoc gan the, luu khi go xong
for (const [i, k] of [['the', 'theNguoi'], ['theig', 'theIG']]) {
  let hen; chrome.storage.local.get(k).then(r => { $(i).value = r[k] || ''; });
  $(i).oninput = () => { clearTimeout(hen); hen = setTimeout(() => chrome.storage.local.set({[k]: $(i).value.trim()}).then(() => { $('thetb').textContent = $(i).value.trim() ? 'Đã lưu. Không tìm thấy hoặc trùng tên thì bài vẫn đăng, chỉ thiếu thẻ.' : 'Đã lưu. Không gắn thẻ ai.'; }), 400); };
}
// Loat bai dang dang, hoac ket qua loat vua xong
const TEN = {fb: 'Facebook Marketplace', nhom: 'nhóm Facebook', chotot: 'Chợ Tốt', bds: 'Batdongsan', guland: 'Guland', moso: 'Moso', alonhadat: 'Alonhadat', ig: 'Instagram', threads: 'Threads'};
const ve = async () => {
  const {hang: h, hangCu: c} = await chrome.storage.local.get(['hang', 'hangCu']), kq = (h || c)?.kq || [], hong = kq.filter(x => !x.ok), cu = !h && c && Date.now() - c.luc < 3 * 864e5; $('hang').hidden = !h && !cu; $('dung').hidden = !h; if (!h && !cu) return;
  document.querySelector('#hang h2').textContent = h ? 'Loạt bài đang đăng' : 'Loạt bài gần nhất'; const loi = hong.length ? '\nChưa đăng được: ' + hong.slice(-3).map(x => `${x.ten} (${x.lyDo || 'không rõ'})`).join('; ') : '';
  $('hangtt').textContent = h ? `${TEN[h.noi]}: đã đăng ${kq.length - hong.length}/${h.ds.length} căn.\n` + (h.cho === 'xong' ? `Đang đăng: ${h.ds[h.i].ten}.` : `Kế tiếp: ${h.ds[h.i].ten}, lúc ${new Date(h.luc).toLocaleString('vi-VN', {hour: '2-digit', minute: '2-digit', second: '2-digit', ...(new Date(h.luc).toDateString() === new Date().toDateString() ? {} : {day: '2-digit', month: '2-digit'})})}.`) + loi : `${TEN[c.noi]}: đã đăng ${kq.length - hong.length}/${c.tong} căn` + (c.dung ? ', dừng vì hỏng liên tiếp.' : '.') + loi;
};
ve(); chrome.storage.onChanged.addListener(ve); $('dung').onclick = () => chrome.runtime.sendMessage({viec: 'dungHang'});
// Khoang nghi giua hai bai, dung chung cho nhom va loat nhieu can
chrome.storage.local.get('nghi').then(({nghi = [180, 360]}) => { $('na').value = nghi[0]; $('nb').value = nghi[1]; });
$('na').oninput = $('nb').oninput = () => { const a = +$('na').value, b = +$('nb').value, duoc = a >= 5 && b >= a; if (duoc) chrome.storage.local.set({nghi: [a, b]}); $('ntb').textContent = !duoc ? 'Chưa lưu: số đầu từ 5 trở lên và không lớn hơn số sau.' : a < 30 ? 'Đã lưu. Nghỉ dưới 30 giây dễ bị trang hạn chế tài khoản.' : 'Đã lưu. Loạt bài đang chạy vẫn giữ khoảng nghỉ cũ.'; };
