const $ = i => document.getElementById(i);
chrome.storage.local.get(['nhom', 'trang']).then(({nhom = [], trang = 'agent'}) => { $('nhom').value = nhom.join('\n'); $('bd').href = 'https://tuanhaonhadat.github.io/' + trang; });
$('ban').textContent = 'Bản ' + chrome.runtime.getManifest().version;
$('luu').onclick = async () => {
  const d = $('nhom').value.split(/\s+/).filter(Boolean), ok = [], hong = [];
  d.forEach(u => { const m = u.match(/facebook\.com\/groups\/([\w.-]+)/); m ? ok.push('https://www.facebook.com/groups/' + m[1] + '/') : hong.push(u); });
  const nhom = [...new Set(ok)]; await chrome.storage.local.set({nhom}); $('nhom').value = [...nhom, ...hong].join('\n');
  $('tb').textContent = `Đã lưu ${nhom.length} nhóm.` + (hong.length ? ` ${hong.length} dòng không phải link nhóm Facebook, bạn xem lại.` : '');
};
