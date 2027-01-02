// Dung chung cho trang ban do va trang quan ly: o nhap mat khau hoac ma, va hop dat mat khau cho tai khoan admin chinh
const tao = (t, c, css) => { const e = document.createElement(t); if (c) e.textContent = c; if (css) e.style.cssText = css; return e; };
export const giuKhoa = k => { try { k.khoa && localStorage.setItem('ma_khoa', k.khoa); } catch (e) {} }; // tien ich dung de ghi link bai dang dung nguoi
export function hienAn(i) { // nut hien hoac an chu trong o mat khau
  const b = tao('button', 'Hiện', 'position:absolute;right:4px;top:50%;transform:translateY(-50%);width:auto;min-width:52px;height:44px;margin:0;padding:0 8px;border:0;background:none;color:#0b57d0;font:inherit;font-size:15px;font-weight:600;cursor:pointer'), v = tao('span', '', 'position:relative;display:block');
  b.type = 'button'; b.setAttribute('aria-label', 'Hiện mật khẩu'); b.onclick = e => { e.preventDefault(); const h = i.type === 'password'; i.type = h ? 'text' : 'password'; b.textContent = h ? 'Ẩn' : 'Hiện'; b.setAttribute('aria-label', h ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'); i.focus(); };
  i.replaceWith(v); v.append(i, b); i.style.paddingRight = '64px'; return v;
}
export const saiMk = (m, l) => m.trim().length < 10 ? 'Mật khẩu cần ít nhất 10 ký tự.' : /^[\d\s.+-]+$/.test(m) || /^(.)\1+$/.test(m.trim()) ? 'Mật khẩu toàn số hoặc một ký tự lặp lại thì dễ đoán, bạn thêm chữ vào.' : m !== l ? 'Hai lần nhập chưa giống nhau.' : '';
const soCccd = s => s.replace(/[\s.]/g, ''), saiCccd = s => /^0\d{11}$/.test(soCccd(s)) ? '' : 'Số CCCD phải đủ 12 số, bắt đầu bằng số 0.', saiOtp = s => /^\D*(\d\D*){6}$/.test(s) ? '' : 'Mã OTP gồm 6 số.';
const NUT = 'width:100%;min-height:46px;margin-top:14px;border:0;border-radius:10px;background:#cc1f2f;color:#fff;font:inherit;font-weight:700;cursor:pointer', PHU = 'width:100%;min-height:44px;margin-top:8px;border:1px solid #dfe2ec;border-radius:10px;background:#fff;color:inherit;font:inherit;font-weight:600;cursor:pointer';
function khung(td, mo, thoat) { // hop co nhieu buoc; lam(nut, chu, viec) chay mot viec va bao loi tai cho
  const d = tao('dialog', '', 'max-height:calc(100dvh - 24px);overflow:auto;border:0;border-radius:16px;padding:22px;width:min(440px,calc(100vw - 24px));box-sizing:border-box;color:#14183a;background:#fff;font:500 15px/1.5 Quicksand,system-ui,sans-serif'), f = tao('form'), l = tao('p', '', 'margin:10px 0 0;color:#b51a16'), t = tao('button', 'Thoát', PHU);
  d.id = 'hopmk'; f.noValidate = true; l.setAttribute('role', 'alert'); t.type = 'button'; f.append(tao('h2', td, 'margin:0 0 8px;font-size:19px'), tao('p', mo, 'margin:0')); d.append(f); document.body.append(d);
  let ban = false; const dong = () => { d.close(); d.remove(); };
  t.onclick = () => { if (!ban) { dong(); thoat(); } }; d.oncancel = e => { e.preventDefault(); t.click(); };
  const o = (cha, nhan, ten, ac, {an = true, so} = {}) => { const a = tao('label', nhan, 'display:block;margin-top:12px;font-weight:600'), i = tao('input', '', 'display:block;width:100%;box-sizing:border-box;min-height:46px;margin-top:6px;padding:8px 12px;border:1px solid #c9cede;border-radius:10px;font:inherit;font-size:17px;color:#14183a;background:#fff'); i.type = an ? 'password' : 'text'; i.name = ten; i.autocomplete = ac; i.maxLength = 100; i.autocapitalize = 'none'; i.spellcheck = false; if (so) i.inputMode = 'numeric'; a.append(i); if (an) hienAn(i); cha.append(a); return i; };
  const buoc = () => { const b = tao('div'); b.hidden = true; f.append(b); return b; };
  const lam = async (n, sai, viec) => { if (ban) return; const s = sai(); l.textContent = s; if (s) return; ban = true; const c = n.textContent; n.disabled = t.disabled = true; n.textContent = 'Đang làm…'; try { await viec(); } catch (e) { l.textContent = e.message === 'MA_SAI' ? 'Phiên đăng nhập đã hết, bạn tải lại trang.' : e.message + '.'; } ban = n.disabled = t.disabled = false; n.textContent = c; };
  return {d, f, l, o, buoc, lam, dong, mo: () => { f.append(l, t); d.showModal(); }};
}
// Noi bot Telegram: dan token -> bam Start -> nhan OTP. Xong thi hien o OTP trong phan "cuoi"
function phanBot(H, hoi, truoc, cuoi) {
  const a = H.buoc(), b = H.buoc(); a.hidden = false;
  const bot = H.o(a, 'Token bot Telegram (BotFather đưa)', 'bot', 'off'), n1 = tao('button', 'Nối bot', NUT); n1.type = 'button'; a.append(n1);
  const lk = tao('a', 'Mở bot và bấm Start', 'display:block;margin-top:12px;padding:11px;border:1px solid #0b57d0;border-radius:10px;color:#0b57d0;text-align:center;font-weight:700;text-decoration:none'); lk.target = '_blank'; lk.rel = 'noopener';
  const n2 = tao('button', 'Đã bấm Start, gửi mã OTP', NUT), kh = tao('details', '', 'margin-top:12px'); n2.type = 'button'; kh.append(tao('summary', 'Không nối được?', 'cursor:pointer')); const id = H.o(kh, 'ID Telegram của bạn (dãy số)', 'id', 'off', {an: false, so: 1}); b.append(lk, n2, kh);
  n1.onclick = () => H.lam(n1, () => truoc() || (bot.value.trim() ? '' : 'Bạn chưa dán token bot.'), async () => { const k = await hoi('ndMkBot', bot.value.trim()); bot.value = ''; lk.href = k.lien; lk.textContent = `Mở @${k.bot} và bấm Start`; b.hidden = false; cuoi.hidden = true; lk.scrollIntoView({block: 'nearest'}); });
  n2.onclick = () => H.lam(n2, () => '', async () => { await hoi('ndMkNoi', id.value.trim()); cuoi.hidden = false; cuoi.querySelector('input').focus(); });
}
let dang = null; const motLan = f => dang ||= new Promise(f).finally(() => { dang = null; });
// Lan dau: dat mat khau, ghi so CCCD, noi Telegram. Tra ve {ma, khoa}
export const caiMatKhau = hoi => motLan((duoc, hong) => {
  const H = khung('Đặt mật khẩu đăng nhập', 'Mật khẩu này thay cho mã đăng nhập, không cần gửi hình CCCD. Máy mới phải nhập thêm số CCCD và mã OTP gửi qua Telegram, mỗi máy chỉ hỏi một lần.', () => hong(new Error('MA_SAI')));
  const ten = tao('input'); ten.type = 'text'; ten.autocomplete = 'username'; ten.value = 'Tuấn Hào Nhà Đất'; ten.hidden = true; H.f.append(ten);
  const m = H.o(H.f, 'Mật khẩu mới, ít nhất 10 ký tự', 'moi', 'new-password'), n = H.o(H.f, 'Nhập lại mật khẩu mới', 'lai', 'new-password'), c = H.o(H.f, 'Số CCCD của bạn', 'cccd', 'off', {so: 1}), cuoi = H.buoc(), sai = () => saiMk(m.value, n.value) || saiCccd(c.value);
  phanBot(H, hoi, sai, cuoi); H.f.append(cuoi);
  const otp = H.o(cuoi, 'Mã OTP trong Telegram', 'otp', 'one-time-code', {an: false, so: 1}), b = tao('button', 'Đặt mật khẩu', NUT); cuoi.append(b);
  H.f.onsubmit = e => { e.preventDefault(); if (cuoi.hidden) return; H.lam(b, () => sai() || saiOtp(otp.value), async () => { const k = await hoi('ndDatMk', m.value, '', soCccd(c.value), otp.value); giuKhoa(k); H.dong(); duoc(k); }); }; H.mo();
});
// May moi: dung mat khau roi, hoi them so CCCD va OTP de luu may nay. Tra ve {ma, khoa}
export const xacMinh = (hoi, ve) => motLan((duoc, hong) => {
  const H = khung('Xác minh thiết bị mới', 'Máy này chưa từng đăng nhập. Xác minh xong, các lần sau chỉ cần mật khẩu.', () => hong(new Error('MA_SAI')));
  const c = H.o(H.f, 'Số CCCD của bạn', 'cccd', 'off', {so: 1}), g = tao('button', 'Gửi mã OTP qua Telegram', NUT), cuoi = H.buoc(); H.f.insertBefore(g, cuoi);
  const otp = H.o(cuoi, 'Mã OTP trong Telegram', 'otp', 'one-time-code', {an: false, so: 1}), b = tao('button', 'Lưu thiết bị này và đăng nhập', NUT); b.type = 'button'; cuoi.append(b);
  const het = e => { if (/nhập lại mật khẩu/.test(e.message) && !/Đã gửi/.test(e.message)) { H.dong(); hong(e); } throw e; };
  const gui = () => H.lam(g, () => saiCccd(c.value), async () => { await hoi('ndVeCccd', ve, soCccd(c.value)).catch(het); cuoi.hidden = false; otp.value = ''; setTimeout(() => otp.focus()); }).then(() => { if (!cuoi.hidden) g.textContent = 'Gửi lại mã'; });
  const luu = () => H.lam(b, () => saiOtp(otp.value), async () => { const k = await hoi('ndVeOtp', ve, otp.value).catch(het); giuKhoa(k); H.dong(); duoc(k); });
  b.onclick = luu; g.type = 'button'; g.onclick = gui; H.f.onsubmit = e => e.preventDefault(); H.f.onkeydown = e => { if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); e.target === otp ? luu() : gui(); } }; H.mo();
});
export const doiMatKhau = hoi => motLan((duoc, hong) => {
  const H = khung('Đổi mật khẩu', 'Đổi xong, các máy khác bị thoát ra và phải xác minh lại.', () => hong(new Error('')));
  const cu = H.o(H.f, 'Mật khẩu đang dùng', 'cu', 'current-password'), m = H.o(H.f, 'Mật khẩu mới, ít nhất 10 ký tự', 'moi', 'new-password'), n = H.o(H.f, 'Nhập lại mật khẩu mới', 'lai', 'new-password'), b = tao('button', 'Đổi mật khẩu', NUT); H.f.append(b);
  H.f.onsubmit = e => { e.preventDefault(); H.lam(b, () => cu.value ? saiMk(m.value, n.value) : 'Bạn chưa nhập mật khẩu đang dùng.', async () => { const k = await hoi('ndDatMk', m.value, cu.value); giuKhoa(k); H.dong(); duoc(k); }); }; H.mo();
});
export const doiTelegram = hoi => motLan((duoc, hong) => {
  const H = khung('Đổi bot hoặc Telegram nhận OTP', 'Dùng khi bạn đổi token bot hoặc đổi tài khoản Telegram.', () => hong(new Error('')));
  const cu = H.o(H.f, 'Mật khẩu đang dùng', 'cu', 'current-password'), cuoi = H.buoc(); phanBot(H, hoi, () => cu.value ? '' : 'Bạn chưa nhập mật khẩu đang dùng.', cuoi); H.f.append(cuoi);
  const otp = H.o(cuoi, 'Mã OTP trong Telegram', 'otp', 'one-time-code', {an: false, so: 1}), b = tao('button', 'Lưu Telegram mới', NUT); cuoi.append(b);
  H.f.onsubmit = e => { e.preventDefault(); if (!cuoi.hidden) H.lam(b, () => saiOtp(otp.value), async () => { await hoi('ndMkTg', cu.value, otp.value); H.dong(); duoc(); }); }; H.mo();
});
