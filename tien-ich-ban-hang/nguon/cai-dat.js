const $ = i => document.getElementById(i);
chrome.storage.local.get(['dsNhom', 'quetLuc', 'trang']).then(({dsNhom = {}, quetLuc, trang = 'agent'}) => {
  const ds = Object.values(dsNhom), bds = ds.filter(n => n.dat ? n.dat !== 'khong' : NH.doc(n.ten).loai === 'bds').length;
  $('tt').textContent = quetLuc ? `${ds.length} nhóm, trong đó ${bds} nhóm nhà đất. Quét ngày ${new Date(quetLuc).toLocaleDateString('vi-VN')}.` : 'Chưa quét. Tiện ích đọc tên các nhóm bạn đã tham gia, rồi tự chọn nhóm theo quận của từng căn.';
  $('bd').href = 'https://tuanhaonhadat.github.io/' + trang;
});
$('ban').textContent = 'Bản ' + chrome.runtime.getManifest().version;
$('quet').onclick = async () => { await chrome.runtime.sendMessage({viec: 'quet'}); close(); };
