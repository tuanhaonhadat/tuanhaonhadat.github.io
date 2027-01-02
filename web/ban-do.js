// Code chung cua 3 trang: / (khach), /agent, /admin. Chi sua o day va web/ban-do.css; index.html, agent.html, admin.html chi la khung.
// Moi lan sua: tang BAN ben duoi va ghi dung so do vao ban.txt
document.body.insertAdjacentHTML('afterbegin', `<div id="map"></div>
<div id="dau">
  <div id="hang">
    <input id="tim" type="search" placeholder="Tìm nhà" aria-label="Tìm nhà">
    <select id="tt" aria-label="Lọc trạng thái"></select>
    <button id="moloc" aria-expanded="false" aria-controls="bang" aria-label="Bộ lọc"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 7h16M7 12h10M10 17h4"/></svg><span class="t">Bộ lọc</span><span id="dem"></span></button>
  </div>
  <div id="bang" role="group" aria-label="Bộ lọc" hidden>
    <div id="cacloc"></div>
    <p id="ghichu"></p>
    <div class="c"><button id="xoa">Xóa lọc</button><button id="xem">Xem</button></div>
    <button id="thoat">Thoát mã trên máy này</button>
  </div>
  <div id="day">
    <div id="loc" role="group" aria-label="Lọc theo giá"></div>
    <button id="trai" class="mui" aria-label="Xem khoảng giá trước" hidden>‹</button>
    <button id="phai" class="mui" aria-label="Xem khoảng giá sau" hidden>›</button>
  </div>
</div>
<details id="chumau" class="kh" open><summary>Màu khung giá</summary><ul>
  <li><i style="background:#e5322d"></i>Căn Hot</li>
  <li><i style="background:#e5322d;color:#ffe14d;font:700 11px/1 sans-serif;display:grid;place-items:center">★</i>Căn Hot đạt đủ 100% tiêu chí</li>
  <li class="kh"><i style="background:none;box-shadow:none;font:12px/1 sans-serif;display:grid;place-items:center">🤡</i>Nên đăng bài kéo khách</li>
  <li><i style="background:linear-gradient(90deg,#e0c8f5,#7920b6)"></i>Sắp tới hạn 60 ngày chưa bán được, bấm vào xem lý do</li>
  <li><i style="background:#ffb300"></i>Có căn tương tự rẻ hơn, nên gọi chủ</li>
  <li><i style="background:#fff;box-shadow:inset 0 0 0 1px #8b9297"></i>Bình thường</li>
  <li><i style="background:#1557b0"></i>Cho thuê</li>
  <li><i style="background:#4a5157"></i>Đã bán, đã cho thuê</li>
</ul></details>
<div id="dauu" class="us"><a class="tc" href="/trangchu/">Trang chủ</a><button type="button" id="dangky">Đăng ký làm agent</button><a href="agent">Vào trang agent</a></div>
<div id="nut">
  <a id="vetc" class="kh" href="/trangchu/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5M6 10v10h12V10"/></svg>Trang chủ</a>
  <a id="quanly" class="kh" href="/quanly/" hidden>Quản lý</a>
  <button id="timkh" class="kh" hidden>Tìm cho khách</button>
  <button id="vitri" aria-label="Vị trí của tôi" title="Vị trí của tôi"><svg viewBox="0 0 24 24"><path d="M21 3 3 10.5l7.5 3L13.5 21z"/></svg></button>
  <button id="tatca" aria-label="Xem tất cả nhà" title="Xem tất cả nhà"><svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>
  <button id="tailai" aria-label="Tải lại từ Google Sheet" title="Tải lại từ Google Sheet"><svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 1 0-2 6M20 4v7h-7"/></svg></button>
  <button id="moqh" aria-label="Quy hoạch metro, ranh phường" title="Quy hoạch metro, ranh phường" aria-expanded="false" aria-controls="bangqh"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 9 5-9 5-9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5"/></svg></button>
  <button id="vetinh" aria-label="Ảnh vệ tinh" title="Ảnh vệ tinh" aria-pressed="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m8.5 11.5 4-4 4 4-4 4zM9.5 4.5 7 7 3.5 3.5 6 1zM20.5 15.500 18 18l3.500 3.500L24 19zM8.200 5.800l3 3M15.300 12.800l3.500 3.500M4 14a6 6 0 0 0 6 6M4 18a2 2 0 0 0 2 2"/></svg></button>
</div>
<div id="bangqh" role="group" aria-label="Quy hoạch, ranh phường" hidden></div>
<button id="nhap"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg><span class="kh">Nhập hàng</span><span class="us">Ký gửi bán, cho thuê, thẩm định giá, kiểm tra quy hoạch</span></button>
<button id="cho" hidden></button>
<button id="nhac" hidden></button>
<button id="nutbl" hidden></button>
<section id="bangcho" aria-label="Tin chờ duyệt" hidden></section>
<form id="phieu" role="dialog" aria-labelledby="tieude" novalidate hidden>
  <header><h2 id="tieude">Nhập hàng</h2><button type="button" id="dongphieu" aria-label="Đóng">×</button></header>
  <div class="than">
    <label class="kh kd">Dán tin nhà để tự điền<textarea id="dan" rows="4" placeholder="Dán cả tin vào đây, ví dụ:&#10;12.5 Lê Lợi 60 3 4 15 5.2 tỷ&#10;Kết cấu, pháp lý, SĐT, tọa độ…"></textarea></label>
    <p class="phu kh kd" id="ketqua" role="status" style="grid-column:span 6">Dòng đầu nên theo thứ tự: địa chỉ, diện tích, số tầng, ngang, dài, giá.</p>
    <label class="us kdk">Bạn muốn<select name="u_yeucau"><option value="Ký gửi bán">Ký gửi bán nhà</option><option value="Ký gửi cho thuê">Ký gửi cho thuê nhà</option><option>Thẩm định giá</option><option value="Kiểm tra quy hoạch">Kiểm tra quy hoạch metro/đường sắt</option><option>Tìm mua nhà</option><option>Tìm thuê nhà</option><option>Hỗ trợ vay ngân hàng</option><option value="Hỗ trợ giấy tờ nhà đất">Hỗ trợ giấy tờ: sang tên, hoàn công, tách thửa</option></select></label>
    <p class="phu us" id="ghidv" style="grid-column:span 6" hidden></p>
    <label class="kh nh">Loại hàng<select name="loai_tin"><option value="Bán">Nhà bán</option><option value="Cho thuê">Nhà cho thuê</option></select></label>
    <div id="anhform" class="nh" role="group" aria-label="Hình ảnh"></div>
    <label class="kdk"><span class="kh">Địa chỉ</span><span class="us"><span class="nh" id="nhandc">Địa chỉ nhà (số nhà, hẻm)</span><span class="hh">Khu vực hoặc địa chỉ</span></span><input name="dia_chi" autocomplete="off"></label>
    <label class="ct us nh">Tên đường<input name="u_duong" autocomplete="off"></label>
    <label class="us r3 nh">Phường<input name="u_phuong" list="dsuphuong" autocomplete="off"></label>
    <label class="us r3 nh">Tên phường này là<select name="u_loai"><option value="cu">Phường cũ</option><option value="moi">Phường mới</option></select></label>
    <label class="us nh">Quận<input name="u_quan" list="dsquan" autocomplete="off"></label>
    <p class="phu us nh noiph" id="noiphk" role="status" hidden></p>
    <label class="r3 khq nh">Số tờ<input name="so_to" autocomplete="off"></label>
    <label class="r3 khq nh">Số thửa<input name="so_thua" autocomplete="off"></label>
    <label class="ct r3 bn"><span id="nhangia">Giá (tỷ)</span><input name="gia_ty" inputmode="decimal" autocomplete="off"></label>
    <label class="r3 th"><span id="nhanthue">Giá thuê (triệu/tháng)</span><input name="gia_thue" inputmode="decimal" autocomplete="off"></label>
    <label class="r3 kh nh">Tình trạng<select name="trang_thai"><option>Đang bán</option><option>Đã bán</option></select></label>
    <label class="r3 kh nh">Mã căn<input name="ma_can" autocomplete="off" placeholder="Số seri sổ"></label>
    <label class="ct r3 nh">Hướng<input name="huong" list="dshuong" autocomplete="off"></label>
    <label class="r3 kh nh">Tên chủ nhà<input name="ten_chu_nha" autocomplete="off"></label>
    <label class="r3 kh nh">SĐT chủ nhà<input name="sdt_chu_nha" inputmode="tel" autocomplete="off"></label>
    <label class="r3"><span class="kh">Tên đầu chủ</span><span class="us"><span class="nh">Tên chủ nhà</span><span class="hh">Họ tên</span></span><input name="ten_dau_chu" autocomplete="off"></label>
    <label class="r3"><span class="kh">SĐT đầu chủ</span><span class="us">Số điện thoại</span><input name="sdt_dau_chu" inputmode="tel" autocomplete="off"></label>
    <label class="r3 dkk">Năm sinh<input name="nam_sinh" inputmode="numeric" maxlength="4" autocomplete="off"></label>
    <label class="r3 dkk">Số căn cước công dân<input name="so_cccd" inputmode="numeric" autocomplete="off"></label>
    <label class="dkk">Số chứng chỉ môi giới (nếu có)<input name="chung_chi" autocomplete="off"></label>
    <label class="kh nh">Tọa độ<input name="toado" autocomplete="off" placeholder="10.7769000, 106.7009000"></label>
    <button type="button" id="cham" class="kh nh">Chọn vị trí trên bản đồ</button>
    <label class="ct r2 nh">Diện tích (m²)<input name="dien_tich_m2" autocomplete="off" placeholder="27.1/35"></label>
    <label class="ct r2 nh">Ngang (m)<input name="ngang" inputmode="decimal" autocomplete="off"></label>
    <label class="ct r2 nh">Dài (m)<input name="dai" inputmode="decimal" autocomplete="off"></label>
    <label class="ct r2 nh">Số tầng<input name="so_tang" inputmode="decimal" autocomplete="off"></label>
    <label class="ct r2 nh">Phòng ngủ<input name="so_phong_ngu" inputmode="numeric" autocomplete="off"></label>
    <label class="ct r2 nh">Toilet<input name="so_wc" inputmode="numeric" autocomplete="off"></label>
    <input type="hidden" name="dt_san">
    <div id="cactang" class="th nh" role="group" aria-label="Diện tích sàn mỗi tầng" hidden></div>
    <label class="r3 th nh">Toilet nằm ở<select name="vi_tri_wc"><option value="">Chọn</option><option>Trong phòng</option><option>Ngoài phòng</option><option>Cả trong và ngoài phòng</option></select></label>
    <label class="r3 th nh">Lề trước nhà (m)<input name="le_truoc" inputmode="decimal" autocomplete="off"></label>
    <label class="ct r3 nh"><span class="us">Đường trước nhà</span><span class="kh">Xe hơi hay xe máy</span><select name="u_xe"><option value="">Chọn</option><option>Xe hơi</option><option>Xe máy</option></select></label>
    <label class="ct r3 nh">Đường thông hay cụt<select name="u_thong"><option value="">Chọn</option><option>Thông</option><option>Cụt</option></select></label>
    <p class="phu us kdk" style="grid-column:span 6">Tên, số điện thoại và hình sổ chỉ người quản lý trang xem được. Sau khi duyệt, các môi giới của trang xem được thông tin căn nhà để hỗ trợ bạn.</p>
    <datalist id="dshuong"></datalist><datalist id="dsquan"></datalist><datalist id="dsphuong"></datalist><datalist id="dspmoi"></datalist><datalist id="dsuphuong"></datalist>
    <label class="kh nh">Kết cấu<input name="ket_cau" autocomplete="off"></label>
    <label class="kh nh">Pháp lý<input name="phap_ly" autocomplete="off"></label>
    <input name="phuong" hidden>
    <label class="kh nh">Sổ ghi tên phường<select name="p_loai"><option value="">Chưa rõ</option><option value="cu">Phường cũ</option><option value="moi">Phường mới</option></select></label>
    <label class="r3 kh nh">Phường cũ<input name="p_cu" list="dsphuong" autocomplete="off" placeholder="Ví dụ: 5, Quận 11"></label>
    <label class="r3 kh nh">Phường mới<input name="p_moi" list="dspmoi" autocomplete="off"></label>
    <p class="phu kh nh noiph" id="noiph" role="status" hidden></p>
    <label class="r3 kh nh">Đường trước nhà<input name="duong" autocomplete="off" placeholder="Ví dụ: 2.5m, xe máy"></label>
    <label class="r3 kh nh">Lộ giới<input name="lo_gioi" autocomplete="off" placeholder="Ví dụ: 12 m"></label>
    <label class="kh nh">Quy hoạch<input name="quy_hoach" autocomplete="off"></label>
    <label class="ct kdk"><span class="kh">Mô tả</span><span class="us">Ghi chú thêm</span><textarea name="mo_ta" rows="3"></textarea></label>
    <input name="xn_hot" hidden>
    <section id="hotform" class="kh nh" aria-label="Đánh giá căn Hot"></section>
  </div>
  <footer><p id="loi" role="alert" hidden></p>
    <label class="dy">Lời nhắn hoặc lý do từ chối (người gửi xem được)<textarea name="ly_do" rows="4"></textarea></label>
    <div class="dy"><button type="button" id="capma">Cấp mã agent</button><button type="button" class="nho" id="traloi">Trả kết quả quy hoạch, không lên bản đồ</button><button type="button" class="nho" id="tuchoi">Từ chối</button></div>
    <button id="luu">Lưu vào Sheet</button></footer>
</form>
<svg id="tam" viewBox="0 0 24 24" hidden><path d="M12 24C7 17 4 13.500 4 9a8 8 0 0 1 16 0c0 4.500-3 8-8 15z" fill="#e5322d"/><circle cx="12" cy="9" r="3" fill="#fff"/></svg>
<div id="ghim" hidden><p>Kéo bản đồ để mũi ghim chỉ đúng căn nhà</p><div><button id="thoi">Quay lại</button><button id="datday">Đặt ở đây</button></div></div>
<form id="cong" novalidate hidden>
  <div><h2>Kiểm Tra Quy Hoạch</h2>
  <label>Mã hoặc mật khẩu<input id="ma" type="password" autocomplete="current-password" autocapitalize="none" spellcheck="false" aria-describedby="loima"></label>
  <p id="loima" role="alert" hidden></p>
  <button id="vao">Vào</button>
  <p>Trang này dành cho người đã có mã: agent, user và admin. Chưa có mã thì <a href="./?dangky">đăng ký làm agent</a>. <a href="./">Về trang chính</a></p></div>
</form>
<section id="the" hidden aria-live="polite"></section>
<div id="xemanh" role="dialog" aria-label="Xem ảnh" hidden></div>
<div id="bao" role="status" hidden></div>`);
{
const $ = id => document.getElementById(id);
// Mot file dung cho 3 trang: / (khach, khong ma), /agent, /admin. Quyen that do may chu quyet dinh, trang chi an hien nut.
const TRANG = (location.pathname.match(/\/(agent|admin)(?:\.html)?\/?$/) || [, 'user'])[1], KHACH = TRANG === 'user';
document.body.dataset.trang = TRANG;
document.title = {user:'Kiểm Tra Quy Hoạch', agent:'So Sánh Giá Nhà', admin:'Tuấn Hào Nhà Đất'}[TRANG]; document.querySelector('#cong h2').textContent = document.title;
let quyen = KHACH ? 'user' : 'agent', cho = [], dangDuyet = null;
const so = v => parseFloat(String(v ?? '').replace(',', '.'));
const thuong = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase();
// Tung khoang 1 ty, tu 1 den 15 ty. Gia dung moc (vd 4 ty) tinh vao khoang tren (4-5 ty).
const KHOANG = [['Tất cả', 0, 1e9], ...Array.from({length:14}, (_, i) => [`${i + 1}–${i + 2} tỷ`, i + 1, i + 2])];
// Dong hien trong the, dung thu tu nay; mo ta va anh nam duoi cung
const NHAN = {ma_can:'Mã căn', loai_tin:'Loại', tt:'Trạng thái', don_gia:'Đơn giá', dien_tich_m2:'Diện tích', kich_thuoc:'Kích thước', so_tang:'Số tầng', so_phong_ngu:'Số phòng ngủ', so_wc:'Số toilet', vi_tri_wc:'Toilet nằm ở', dt_san:'Diện tích sàn', le_truoc:'Lề trước nhà', ket_cau:'Kết cấu', phap_ly:'Pháp lý', lo_gioi:'Lộ giới', quy_hoach:'Quy hoạch', ten_dau_chu:'Đầu chủ', sdt_dau_chu:'SĐT đầu chủ', ten_chu_nha:'Chủ nhà', sdt_chu_nha:'SĐT chủ nhà', cap_nhat:'Cập nhật', ngay_dang:'Ngày đăng', cap_nhat_gia:'Cập nhật giá', lien_he:'Liên hệ chủ', nguoi_nhap:'Người nhập', mo_ta_day_du:'Mô tả'};
// Loc gia cho thue, tinh bang trieu moi thang
const KHOANG_THUE = [['Tất cả', 0, 1e9], ['Dưới 5 triệu', 0, 5], ['5–10 triệu', 5, 10], ['10–15 triệu', 10, 15], ['15–20 triệu', 15, 20], ['20–30 triệu', 20, 30], ['30–50 triệu', 30, 50], ['50–100 triệu', 50, 100], ['Từ 100 triệu', 100, 1e9]];
const laThue = n => String(n.loai_tin || '').normalize('NFC').trim() === 'Cho thuê';
let loaiXem = ''; const dungLoai = n => !loaiXem || (loaiXem === 'Hot' ? n.tt === 'Hot' : loaiXem === 'He' ? n.he > 0 : laThue(n) === (loaiXem === 'Cho thuê')); const dsKhoang = () => loaiXem === 'Cho thuê' ? KHOANG_THUE : KHOANG;
const LOAI = [['so', 'Hình sổ'], ['nha', 'Hình nhà'], ['quy_hoach', 'Hình quy hoạch']];
const BAN_KINH = 1700; // met
// Loc tu - den: [cot trong Sheet, nhan]
const DAI = [['dien_tich_m2', 'Diện tích (m²)'], ['ngang', 'Ngang (m)'], ['dai', 'Dài (m)'], ['so_tang', 'Số tầng'], ['so_phong_ngu', 'Số phòng ngủ']];
let xepKh = null, locKh = null; // dang chi hien cac can hop mot khach (muc Tim cho khach)
let nha = [], khoang = 0, trangThai = '', dangChon = null, hen;

const map = L.map('map', {zoomControl:false}).setView([10.8, 106.65], 13);
L.control.zoom({position:'bottomright'}).addTo(map); L.control.scale({position:'bottomleft', imperial:false, maxWidth:110}).addTo(map); // thuoc do ti le
// DNS mot so nha mang tra sai dia chi tile.openstreetmap.org nen ban do trang: tu chuyen sang nguon khac cung du lieu, nho 1 ngay
const NGUON = ['https://tile.openstreetmap.org/{z}/{x}/{y}.png', 'https://tile.openstreetmap.de/{z}/{x}/{y}.png', 'https://{s}.tile.openstreetmap.fr/osmfr/{z}/{x}/{y}.png'];
let nguon = 0, lucDoi = 0, choDoi = 3000; try { const [i, luc] = (localStorage.getItem('nguon_bd') || '').split(' '); if (NGUON[i] && Date.now() - luc < 864e5) nguon = +i; } catch (e) {}
function doiNguon() {
  if (navigator.onLine === false || Date.now() - lucDoi < choDoi) return;
  if (lucDoi) choDoi = Math.min(choDoi * 2, 60000); lucDoi = Date.now(); nguon = (nguon + 1) % NGUON.length;
  try { localStorage.setItem('nguon_bd', nguon + ' ' + lucDoi); } catch (e) {}
  nen.setUrl(NGUON[nguon]);
}
const nen = L.tileLayer(NGUON[nguon], {maxZoom:19, referrerPolicy:'strict-origin-when-cross-origin', attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
// Anh ve tinh Esri, them lop ten duong. Nho lua chon tren tung may
const ESRI = 'https://server.arcgisonline.com/ArcGIS/rest/services/';
const anhVT = L.tileLayer(ESRI + 'World_Imagery/MapServer/tile/{z}/{y}/{x}', {maxZoom:19, attribution:'Ảnh: Esri, Maxar, Earthstar Geographics'}), tenVT = L.tileLayer(ESRI + 'Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}', {maxZoom:19, zIndex:2});
let veTinh = false;
function doiNen(vt) {
  veTinh = vt; [nen, anhVT, tenVT].forEach(l => l.remove()); (vt ? [anhVT, tenVT] : [nen]).forEach(l => l.addTo(map));
  const b = $('vetinh'), t = vt ? 'Về bản đồ thường' : 'Ảnh vệ tinh'; b.setAttribute('aria-pressed', vt); b.title = t;
  document.documentElement.classList.toggle('vt', vt); try { localStorage.setItem('nen_vt', vt ? '1' : '0'); } catch (e) {}
}
$('vetinh').onclick = () => { doiNen(!veTinh); vePhuong(); };
try { if (localStorage.getItem('nen_vt') === '1') doiNen(true); } catch (e) {}
// O ban do tai hong hay treo thi Leaflet bo trang luon: tu tai lai, gian dan, toi da 6 lan moi o
function vaBanDo(tuDau) {
  if (document.hidden) return;
  const nay = Date.now(); let hu = 0;
  const lopNen = veTinh ? anhVT : nen;
  for (const k in lopNen._tiles) {
    const o = lopNen._tiles[k].el; if (o.classList.contains('leaflet-tile-loaded')) continue;
    if (tuDau) o.lan = 0;
    if (!o.luc) o.luc = nay;
    const hong = o.complete && !o.naturalWidth, lan = o.lan || 0; if (hong || nay - o.luc > 9000) hu++;
    if (lan < 6 && nay - o.luc > (hong ? 1500 : 12000) * (lan + 1)) { o.lan = lan + 1; o.luc = nay; const u = o.src; o.src = ''; o.src = u; }
  }
  if (hu > 1 && !veTinh) doiNguon();
}
setInterval(vaBanDo, 1000);
const moLai = () => { if (!document.hidden) { map.invalidateSize({pan:false}); vaBanDo(true); } };
document.addEventListener('visibilitychange', moLai); addEventListener('pageshow', moLai); addEventListener('online', moLai);
const lop = L.layerGroup().addTo(map);
try { if (localStorage.getItem('chu_mau') === '0') $('chumau').open = false; } catch (e) {} // nho lua chon thu gon tren tung may
$('chumau').ontoggle = () => { try { localStorage.setItem('chu_mau', $('chumau').open ? '1' : '0'); } catch (e) {} };

function bao(t, lau = 4000) { $('bao').textContent = t; $('bao').hidden = false; clearTimeout(hen); hen = setTimeout(() => $('bao').hidden = true, lau); }
function el(ten, chu, cls) { const e = document.createElement(ten); if (chu != null) e.textContent = chu; if (cls) e.className = cls; return e; }
const giaChu = n => n.gia_hien_thi || (laThue(n) ? String(n.gia_thue).replace('.', ',') + ' triệu/tháng' : String(n.gia_ty).replace('.', ',') + ' tỷ');

function veLoc() {
  const lx = el('select'); lx.setAttribute('aria-label', 'Loại hàng'); [['', 'Bán và cho thuê'], ['Bán', 'Nhà bán'], ['Cho thuê', 'Cho thuê'], ['Hot', 'Căn Hot'], ...(!KHACH ? [['He', '🤡 Nên đăng bài']] : [])].forEach(([v, t]) => lx.add(new Option(t, v))); lx.value = loaiXem;
  lx.onchange = () => { loaiXem = lx.value; khoang = 0; trangThai = ''; if (dangChon) dong(); veLoc(); $('loc').scrollLeft = 0; ve(); xemHet(); };
  $('loc').replaceChildren(lx, ...dsKhoang().map((k, i) => {
    const b = el('button', k[0]); b.setAttribute('aria-pressed', i === khoang);
    b.onclick = () => {
      khoang = i;
      [...$('loc').querySelectorAll('button')].forEach((c, j) => c.setAttribute('aria-pressed', j === i));
      $('loc').scrollLeft = b.offsetLeft - ($('loc').clientWidth - b.offsetWidth) / 2; ve();
    };
    return b;
  }));
  const s = $('tt'); s.replaceChildren(new Option('Mọi trạng thái', ''));
  [...new Set(nha.filter(dungLoai).map(n => n.tt).filter(Boolean))].forEach(t => s.add(new Option(t, t)));
  s.value = trangThai; if (s.selectedIndex < 0) s.value = trangThai = '';
  mui();
}
function mui() {
  const l = $('loc'); $('trai').hidden = l.scrollLeft < 4; $('phai').hidden = l.scrollLeft + l.clientWidth > l.scrollWidth - 4;
}
function dangLoc() {
  return DAI.map(([k]) => {
    let a = so($('tu-' + k).value), b = so($('den-' + k).value);
    if (isNaN(a) && isNaN(b)) return null;
    if (a > b) [a, b] = [b, a];
    return [k, isNaN(a) ? -Infinity : a, isNaN(b) ? Infinity : b];
  }).filter(Boolean);
}
function hien() {
  if (locKh) return [...locKh];
  const [, a, b] = dsKhoang()[khoang], loc = dangLoc(), tim = timNha($('tim').value);
  const ds = tim.ds.filter(n => {
    const g = so(loaiXem === 'Cho thuê' ? n.gia_thue : n.gia_ty);
    return dungLoai(n) && (!khoang || (g >= a && g < b)) && (!trangThai || n.tt === trangThai);
  });
  const kq = ds.filter(n => loc.every(([k, tu, den]) => { const v = so(n[k]); return v >= tu && v <= den; }));
  const thieu = ds.filter(n => loc.some(([k]) => isNaN(so(n[k])))).length;
  $('moloc').classList.toggle('co', loc.length > 0);
  $('dem').textContent = loc.length ? loc.length : ''; $('dem').hidden = !loc.length;
  $('xem').textContent = `Xem ${kq.length} căn`;
  $('ghichu').textContent = thieu ? `${thieu} căn bị ẩn vì chưa nhập số liệu này trong Sheet.` : 'Có thể chỉ nhập một ô, ví dụ ngang từ 4.';
  return kq;
}
// ---- O tim nha: so nha (12/5 hoac 12.5), ten duong, dien tich (<40m2, >40m2), gia (<5 ty) ----
const gonDiaChi = t => thuong(t).replace(/(\d[a-z]?)\.(?=\d)/g, '$1/').replace(/\s+/g, ' ').trim();
function tachDiaChi(n) {
  const dau = gonDiaChi(n.dia_chi).split(',')[0].trim(), m = dau.match(/^(?:so (?:nha )?)?(\d+[a-z]?(?:\/\d+[a-z]?)*) (.+)$/);
  return m ? {so_nha:m[1], duong:m[2]} : {so_nha:'', duong:dau};
}
function coChu(chu, q) { // khop tu dau mot tu; dang go do dang van khop, rieng so phai khop tron
  for (let i = chu.indexOf(q); i >= 0; i = chu.indexOf(q, i + 1)) {
    const sau = chu[i + q.length] || ' ';
    if ((!i || /[^a-z0-9]/.test(chu[i - 1])) && (/[^a-z0-9]/.test(sau) || /[a-z]$/.test(q))) return true;
  }
  return false;
}
function timNha(nhap) {
  let q = thuong(nhap).replace(/²/g, '2').replace(/≤/g, '<=').replace(/≥/g, '>='), ds = nha;
  const dk = [];
  q = q.replace(/(<=?|>=?|\b(?:duoi|tren)(?=\s*[\d.,]+\s*(?:m|ty)))\s*(\d+(?:[.,]\d+)?)\s*(m2|m(?![a-z0-9])|ty)?/g, (_, d, v, dv) => {
    dk.push([dv === 'ty' ? 'gia_ty' : 'dien_tich_m2', d === 'duoi' ? '<' : d === 'tren' ? '>' : d, so(v)]); return ' ';
  }).replace(/[<>=]/g, ' ').replace(/\s+/g, ' ').trim();
  dk.forEach(([k, d, v]) => ds = ds.filter(n => { const x = so(n[k]); return d === '<' ? x < v : d === '>' ? x > v : d === '<=' ? x <= v : x >= v; }));
  if (!q) return {ds, co:dk.length > 0};
  const g = gonDiaChi(q), m = g.match(/^(?:so (?:nha )?)?(\d+[a-z]?(?:\/\d+[a-z]?)*)(?: (.*))?$/);
  const theoDuong = (ds, t) => { const t2 = t.replace(/^(?:duong|d\.?) /, ''); return ds.filter(n => { const d = tachDiaChi(n).duong; return coChu(d, t) || coChu(d, t2); }); };
  if (m && m[1].length < 9) {
    const sn = ds.filter(n => tachDiaChi(n).so_nha.startsWith(m[1])), kq = m[2] ? theoDuong(sn, m[2]) : sn;
    const dung = kq.filter(n => tachDiaChi(n).so_nha === m[1]);
    if (kq.length) return {ds:dung.length ? dung : kq, co:true, dung:dung.length === 1 ? dung[0] : null};
  }
  // khong phai so nha: ten duong truoc, roi phuong/quan, sau cung moi den cac muc khac
  for (const f of [ds => theoDuong(ds, g), ds => ds.filter(n => coChu(gonDiaChi(n.dia_chi), g)),
    ds => ds.filter(n => thuong([...Object.keys(NHAN).map(k => n[k]), n.gia_ty, giaChu(n)].join(' ')).includes(q))]) {
    const kq = f(ds); if (kq.length) return {ds:kq, co:true};
  }
  return {ds:[], co:true};
}
let henTim;
function denKetQua() { // dua ban do toi ket qua; go dung so nha thi mo luon the
  clearTimeout(henTim);
  const t = timNha($('tim').value); if (!t.co) return;
  const ds = hien();
  if (!ds.length) return bao(t.ds.length ? `Có ${t.ds.length} căn khớp nhưng đang bị bộ lọc giá, trạng thái hoặc Bộ lọc ẩn đi` : 'Không tìm thấy căn nào', 6000);
  if (t.dung && ds.includes(t.dung)) {
    moBang(false); map.setView([t.dung.la, t.dung.ln], 17, {animate:false});
    dangChon = t.dung; ve(); moThe(t.dung);
    if (innerWidth < 700) map.panBy([0, innerHeight * .25], {animate:false});
    return;
  }
  if (dangChon) { dong(); ve(); }
  xemHet(); bao(`Tìm thấy ${ds.length} căn`);
}
function moBang(mo) { $('bang').hidden = !mo; $('moloc').setAttribute('aria-expanded', mo); if (mo && dangChon) { dong(); ve(); } }
// Hinh nho duoi gia: xe hoi/xe may, thong/cut, so phong ngu (hinh Tabler Icons, giay phep MIT). Khong co thong tin thi bo trong
const HINH = {
  'Xe hơi':'<path d="M5 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M15 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M5 17h-2v-6l2 -5h9l4 5h1a2 2 0 0 1 2 2v4h-2m-4 0h-6m-6 -6h15m-6 0v-5"/>',
  'Xe máy':'<path d="M2 16a3 3 0 1 0 6 0a3 3 0 1 0 -6 0M16 16a3 3 0 1 0 6 0a3 3 0 1 0 -6 0M7.5 14h5l4 -4h-10.5m1.5 4l4 -4M13 6h2l1.5 3l2 4"/>',
  'Thông':'<path d="M21 17h-18M6 10l-3 -3l3 -3M3 7h18M18 20l3 -3l-3 -3"/>',
  'Cụt':'<path d="M4 8a1 1 0 0 1 1 -1h14a1 1 0 0 1 1 1v7a1 1 0 0 1 -1 1h-14a1 1 0 0 1 -1 -1zM7 16v4M7.5 16l9 -9M13.5 16l6.5 -6.5M4 13.5l6.5 -6.5M17 16v4M5 20h4M15 20h4M17 7v-2M7 7v-2"/>',
  ngu:'<path d="M5 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M22 17v-3h-20M2 8v9M12 14h10v-2a3 3 0 0 0 -3 -3h-7z"/>'};
function xeThong(n) { // {xe, thong}: o Duong ghi rieng tung muc thi theo o do, khong thi doc tin; khong ro thi ''
  // Nho ket qua theo tung can; o Duong hoac mo ta doi chu thi doc lai. De gon trong mot ham vi .tu-dang/soan.js chep rieng ham nay
  const nho = xeThong.nho ||= new WeakMap(), c = nho.get(n); if (c && c.duong === n.duong && c.mo_ta === n.mo_ta) return c.kq;
  const muc = String(n.duong || '').normalize('NFKC').split(',').map(x => thuong(x).trim()), cuoi = m => muc.filter(x => m.test(x)).pop() || '';
  let t = [muc.join(', '), thuong(String(n.mo_ta || '').normalize('NFKC'))].join('\n').replace(/\bo to\b|\boto\b/g, 'xe hoi').replace(/\bhxh\b/g, 'hem xe hoi').replace(/\bhxm\b/g, 'hem xe may');
  const x0 = cuoi(/^(?:(?:duong|hem) )?xe (?:hoi|may)$/), d0 = cuoi(/^(?:(?:duong|hem) )?(?:thong|cut)$/);
  // "mot sec ra hem xe hoi", "cach duong xe hoi 50m": noi ve duong khac, khong phai duong truoc nha
  const k = t.replace(/\b(?:cach|ra|gan|sat|toi|den|giap)\s+(?:duong|hem)\s+xe hoi[^.,;\n]*/g, ' ');
  const xe = x0 ? (/hoi/.test(x0) ? 'Xe hơi' : 'Xe máy')
    : /xe hoi[^.,;\n]{0,15}(?:khong|chua) (?:the )?(?:vao|toi|den|di|lot)|(?:khong|chua) (?:the )?(?:vao|di|lot) (?:duoc |lot )?xe hoi/.test(k) ? 'Xe máy'
    : /(?:hem|duong|ngo)[^.;,\n]{0,25}xe (?:hoi|tai)|xe (?:hoi|tai)[^.;\n]{0,45}\b(?:vao|toi|den|do cua|dau|ngu|tranh)\b|san [^.;,\n]{0,15}de duoc xe hoi|(?:^|[.,;\n])\s*xe hoi\s*(?:[.,;\n]|$)/.test(k) ? 'Xe hơi'
    : /(?:hem|duong|ngo)[^.;,\n]{0,25}xe may|xe may[^.;,\n]{0,10}\b(?:vao|toi|den) |(?:^|[.,;\n])\s*xe may\s*(?:[.,;\n]|$)/.test(k) ? 'Xe máy' : '';
  const th = t.search(/(?:(?<!giao )(?:hem|duong|ngo)|xe hoi)[^.;,\n]{0,25}(?<!giao |khong )\bthong\b(?! (?:thoang|tin|so|gio))|(?:^|[.,;\n])\s*thong\s*(?:[.,;\n]|$)/), cu = t.search(/(?<!khong |khong bi |khong phai )\bcut\b/);
  const thong = d0 ? (/thong/.test(d0) ? 'Thông' : 'Cụt') : th >= 0 && (cu < 0 || th < cu) ? 'Thông' : cu >= 0 ? 'Cụt' : '';
  const kq = Object.freeze({xe, thong}); nho.set(n, {duong:n.duong, mo_ta:n.mo_ta, kq}); return kq;
}
const soPhong = n => Math.round(so(n.so_phong_ngu)) > 0 ? Math.round(so(n.so_phong_ngu)) : 0;
const chuTomTat = n => { const {xe, thong} = xeThong(n), pn = soPhong(n); return [xe, thong && 'đường ' + thong.toLowerCase(), pn && pn + ' phòng ngủ'].filter(Boolean).join(', '); };
function hangHinh(n) {
  const {xe, thong} = xeThong(n), pn = soPhong(n), k = el('div', null, 'tt'); k.setAttribute('aria-hidden', 'true');
  [[xe], [thong], [pn && 'ngu', pn]].forEach(([h, chu]) => { if (!h) return; const s = el('span'); s.innerHTML = '<svg viewBox="0 0 24 24">' + HINH[h] + '</svg>'; if (chu) s.append(String(chu)); k.append(s); });
  return k.childNodes.length ? k : null;
}
// Giu lai ghim da ve: chi tao lai ghim co noi dung doi, chi them/bot ghim theo bo loc, doi can dang chon thi chi doi lop CSS
const nhoGhim = new WeakMap(); let dangVe = new Set();
function ghimCua(n) {
  const tt = thuong(n.tt), v = mauNhac(n), gia = giaChu(n).replace('triệu/tháng', 'tr/tháng'), {xe, thong} = xeThong(n);
  const cls = 'gia' + (laThue(n) ? ' thue' : '') + (n.muc ? ' hot' + (n.muc > 1 ? ' sao' : '') + (n.he ? ' he' : '') : tt === 'da ban' || tt === 'da cho thue' ? ' ban' : '');
  const khoa = JSON.stringify([n.la, n.ln, gia, cls, xe, thong, soPhong(n), n.dia_chi, v]), c = nhoGhim.get(n);
  if (c && c.khoa === khoa) return c;
  if (c) lop.removeLayer(c.m);
  const p = el('div', gia, cls), hh = hangHinh(n); if (hh) { p.classList.add('co'); p.append(hh); }
  if (v) n.muc ? p.style.boxShadow = `0 0 0 4px ${v.nen}, 0 3px 12px #0004` : (p.style.background = v.nen, p.style.color = v.chu); // can do sap toi han: giu nen do, them vien tim
  const z = n.he ? 600 : n.muc ? 300 + n.muc * 100 : v ? 300 : 0;
  const m = L.marker([n.la, n.ln], {icon:L.divIcon({className:'o', html:p, iconSize:null}), title:[n.dia_chi, chuTomTat(n)].filter(Boolean).join('\n'), riseOnHover:true, zIndexOffset:z});
  m.on('click', () => { moBang(false); dangChon = n; ve(); moThe(n); });
  const moi = {m, khoa, z, chon:false}; nhoGhim.set(n, moi); return moi;
}
function ve(dangGo) {
  const ds = hien(), nay = new Set(ds);
  if (dangChon && !nay.has(dangChon)) dong();
  dangVe.forEach(n => { if (!nay.has(n)) lop.removeLayer(nhoGhim.get(n).m); });
  ds.forEach(n => {
    const g = ghimCua(n), chon = n === dangChon;
    if (g.chon !== chon) {
      g.chon = chon; g.m.options.icon.options.className = 'o' + (chon ? ' chon' : ''); // de khi lop duoc go ra gan lai van dung
      g.m.getElement()?.classList.toggle('chon', chon); g.m.setZIndexOffset(chon ? 2000 : g.z);
    }
    if (!lop.hasLayer(g.m)) lop.addLayer(g.m);
  });
  dangVe = nay;
  if (dangGo !== true && nha.length && !ds.length) bao('Không có căn nào khớp bộ lọc');
}
function dong() { dangChon = null; $('the').hidden = true; $('nut').hidden = $('nhap').hidden = false; }
// Bam 2 lan moi lam, tranh bam nham
function nutHaiNhip(ten, hoi, lam, lop) {
  let chac = 0; const b = nutBam(ten, () => {
    if (Date.now() - chac < 5000) { chac = 0; return lam(b); }
    chac = Date.now(); b.textContent = hoi; b.classList.add('chac'); setTimeout(() => { b.textContent = ten; b.classList.remove('chac'); }, 5000);
  }, lop); return b;
}
function nutDaBan(n) {
  const ban = daBan(n);
  return nutHaiNhip(ban ? 'Bán lại' : 'Đã bán', 'Bấm lần nữa', b => {
    b.disabled = true; b.textContent = 'Đang lưu…'; bao('Đang lưu…', 30000);
    goi('lienHe', n.ma_can, {trang_thai:ban ? 'Đang bán' : 'Đã bán'}).then(g => { nhanGoi(g); xemCan(n.ma_can); bao(ban ? `Đã mở bán lại ${tenGon(n)}` : `Đã ghi ${tenGon(n)} đã bán, vẫn giữ trên bản đồ để tham khảo`, 6000); }, e => { b.disabled = false; bao('Chưa lưu được: ' + e.message, 8000); });
  }, 'nutban' + (ban ? ' lai' : ''));
}
// Chu nha: may chu chi gui cho admin va nguoi nhap can do. Dau chu (moi gioi nam chu nha): moi agent xem duoc
const LIEN = [['chu_nha', 'Chủ nhà'], ['dau_chu', 'Đầu chủ']];
// Nut mo Zalo theo so di dong; so ban, so thieu thi khong co nut
function nutZalo(sdt, ten, chu = 'Zalo', cls = 'zalo') {
  const s = String(sdt || '').replace(/\D/g, '').replace(/^84(?=\d{9}$)/, '0'); if (!/^0[35789]\d{8}$/.test(s)) return '';
  const a = el('a', chu, cls); a.href = 'https://zalo.me/' + s; a.target = '_blank'; a.rel = 'noopener'; a.setAttribute('aria-label', `Nhắn Zalo ${ten || s}`); return a;
}
const kemZalo = (a, sdt, ten) => { const s = el('span', null, 'kz'); s.append(a, nutZalo(sdt, ten)); return s; }; // so va nut luon nam cung dong
function khungChu(n) {
  const rieng = quyen === 'admin' || n.cua_toi; if (!rieng && !n.ten_dau_chu && !n.sdt_dau_chu) return [];
  const k = el('div', null, 'chu');
  LIEN.filter(([o]) => rieng || o === 'dau_chu').forEach(([o, nhan]) => {
    const ten = n['ten_' + o], sdt = n['sdt_' + o], p = el('p'); p.append(el('small', nhan));
    if (sdt) { const a = el('a', sdt); a.href = 'tel:' + sdt.replace(/[^\d+]/g, ''); p.append(kemZalo(a, sdt, ten), ten ? ' - ' + ten : ''); } else if (ten) p.append(ten);
    const thieu = !sdt && !ten ? 'tên và số điện thoại' : !sdt ? 'số điện thoại' : !ten ? 'tên' : '';
    if (thieu && quyen === 'admin') { if (sdt || ten) p.append(el('br')); p.append(nutBam('Thêm ' + thieu, () => moSua(n, (ten ? 'sdt_' : 'ten_') + o))); }
    else if (!sdt && !ten) p.append(el('span', 'Chưa có, bạn nhờ admin thêm giúp', 'trong'));
    if (o === 'chu_nha') p.append(el('small', 'Chỉ admin và người nhập căn này xem được'));
    k.append(p);
  });
  return [k];
}
function moThe(n) {
  const x = el('button', '×', 'dong'); x.setAttribute('aria-label', 'Đóng'); x.onclick = () => { dong(); ve(); };
  const nutDau = el('div', null, 'nutdau'), dl = el('dl');
  if (quyen === 'admin') { nutDau.append(nutBam('Sửa', () => moSua(n), 'nutsua')); if (!laThue(n)) nutDau.append(nutDaBan(n)); }
  Object.keys(NHAN).filter(k => n[k] && k !== 'mo_ta_day_du' && !/_(?:dau_chu|chu_nha)$/.test(k)).forEach(k => {
    const d = el('dd', (k === 'quy_hoach' && KHACH ? TACH_XN(n[k])[0] : n[k]) + (k === 'dien_tich_m2' ? ' m²' : k === 'le_truoc' ? ' m' : ''));
    if (k === 'nguoi_nhap') {
      if (n.sdt_nguoi_nhap) { const a = el('a', n.sdt_nguoi_nhap); a.href = 'tel:' + n.sdt_nguoi_nhap; d.append(' - ', kemZalo(a, n.sdt_nguoi_nhap, n.nguoi_nhap)); }
      else if (TRANG === 'admin') d.append(' ', nutBam('Thêm số', () => { dong(); ve(); mucCho = 'nguoi'; moCho(true); }, 'themso'));
    }
    if (k === 'dien_tich_m2' && n[k].includes('/')) { const [cn, tt] = n[k].split('/'); d.append(el('span', `Sổ công nhận ${cn.replace('.', ',')} m², thực tế sử dụng ${tt.replace('.', ',')} m². Đơn giá tính theo diện tích công nhận.`, 'phu')); }
    if (k === 'tt' && n.so_sanh) d.append(el('span', n.so_sanh, 'phu'));
    dl.append(el('dt', NHAN[k]), d);
  });
  const nut = el('div', null, 'nutt'), them = (t, u) => { const a = el('a', t); a.href = u; a.target = '_blank'; a.rel = 'noopener'; nut.append(a); };
  them('Chỉ đường', `https://www.google.com/maps/dir/?api=1&destination=${n.la},${n.ln}`);
  them('Google Maps', `https://www.google.com/maps/search/?api=1&query=${n.la},${n.ln}`);
  them('Street View', `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${n.la},${n.ln}`); // Google tu lay anh duong gan ghim nhat
  if (/^https?:\/\//i.test(n.link || '')) them('Ảnh / video', n.link);
  $('the').replaceChildren(x, ...(nutDau.childNodes.length ? [nutDau] : []), el('h1', giaChu(n)), el('p', n.dia_chi, 'dc'), ...khungChu(n), dl, ...khungHe(n), ...khungLink(n), ...khungHot(n), ...khungKhoBan(n), khungMoTa(n), ...(nhacDuoc(n) ? [khungSoSanh(n)] : []), khungQH(n), ...LOAI.map(l => khungAnh(n, l)), nut);
  $('the').hidden = false; $('the').scrollTop = 0; $('nut').hidden = true; moQH(false); $('nhap').hidden = innerWidth < 700;
}
// ---- Quy hoach: metro, duong sat (metro.json tao bang cong-cu, lay tu OpenStreetMap; tuyen co s:1 la huong tuyen so do theo quy hoach 2050), lo gioi ----
const TT = {kt:'đang chạy', xd:'đang xây', qh:'quy hoạch'}, NET = {kt:null, xd:'12 6', qh:'5 6'};
const TRANG_QH = 'https://gisxaydung.tphcm.gov.vn/tracuuttqh';
let QH = null, tuyenChon = null;
const LOP = {metro:'Tuyến metro', lrt:'Đường sắt nhẹ LRT', brt:'Xe buýt nhanh BRT', sat:'Đường sắt'}, lopQH = {}, lopGa = {};
for (const k in LOP) { lopQH[k] = L.layerGroup(); lopGa[k] = L.layerGroup(); }
map.createPane('tod').style.zIndex = 350; const veTOD = L.svg({pane:'tod', padding:.3}), lopTOD = L.layerGroup(), lopSB = L.layerGroup();
const VONG = [1000, 600, 300], THUTU = ['metro', 'lrt', 'brt', 'sat'];
map.createPane('tenga').style.cssText = 'z-index:590;pointer-events:none';
const nhoLop = (() => { try { return JSON.parse(localStorage.getItem('lop_qh')) || {}; } catch (e) { return {}; } })();
const bat = k => nhoLop[k] !== false;
const taiQH = fetch('metro.json?v=3').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(d => {
  QH = d; veQH(); if (!$('bangqh').hidden) veBangQH();
  if (dangChon) { const y = $('the').scrollTop; moThe(dangChon); $('the').scrollTop = y; }
}).catch(() => bao('Chưa tải được lớp quy hoạch, tải lại trang để thử lại'));
function veQH() {
  if (!QH) return;
  const z = map.getZoom();
  lopTOD.clearLayers().remove(); lopSB.clearLayers().remove();
  if (bat('sb') && !tuyenChon) (QH.sb || []).forEach(x => L.marker(x.p, {icon:L.divIcon({className:'sb', html:'<svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M21 15.5v-2l-7.5-4.7V4a1.5 1.5 0 0 0-3 0v4.8L3 13.5v2l7.5-2.3v4.9L8.5 19.6V21l3.5-1 3.5 1v-1.4l-2-1.5v-4.9z"/></svg>', iconSize:[24, 24]}), alt:x.n, zIndexOffset:-1000}).bindTooltip(el('span', x.n)).addTo(lopSB));
  lopSB.addTo(map);
  if (bat('tod') && z >= 11) {
    lopTOD.addTo(map);
    const cua = tuyenChon && tuyenChon.g.flat();
    [...QH.tod || []].sort((a, b) => (a.k != null) - (b.k != null)).forEach(x => {
      if (cua && !tuyenChon.ga.some(i => map.distance(QH.ga[i].p, x.p) < 450) && !cua.some(q => map.distance(q, x.p) < 60)) return;
      const khu = x.k != null && QH.khu[x.k];
      (z < 13 ? VONG.slice(0, 1) : VONG).forEach((R, i) => {
        const c = L.circle(x.p, {radius:R, renderer:veTOD, color:khu ? '#1f5fe0' : '#6b8fdc', weight:khu ? 2 : 1, opacity:khu ? .9 : .75, fillColor:'#1f5fe0', fillOpacity:khu ? .1 : i ? 0 : .03}).addTo(lopTOD);
        const d = el('div'); d.append(el('b', khu ? khu.n : `Quanh ga ${x.n}`), khu ? `Đã duyệt ranh, ${khu.ha}. Vòng quanh ga ${x.n}.` : 'Chưa công bố ranh TOD. Vòng này chỉ là phạm vi tối đa có thể xét.', el('br'), 'Ba vòng: 300 m, 600 m, 1.000 m.');
        c.bindPopup(d, {maxWidth:250});
        if (khu && !i && z >= 13) c.bindTooltip(el('span', khu.n.split(':')[0]), {permanent:true, direction:'bottom', offset:[0, 12], className:'tentod', pane:'tenga'});
      });
    });
  }
  for (const k in LOP) { lopQH[k].clearLayers().remove(); lopGa[k].clearLayers().remove(); if (bat(k)) { lopQH[k].addTo(map); lopGa[k].addTo(map); } }
  [...QH.tuyen].sort((a, b) => (a === tuyenChon) - (b === tuyenChon) || THUTU.indexOf(b.l) - THUTU.indexOf(a.l)).forEach(t => {
    if (!bat(t.l)) return;
    const mo = tuyenChon && t !== tuyenChon, day = (t === tuyenChon ? 6 : t.t === 'kt' ? 4.5 : t.l === 'lrt' || t.l === 'brt' ? 2.5 : 3) - (z < 12 ? .5 : 0), ve1 = y => L.polyline(t.g, y).addTo(lopQH[t.l]);
    if (!mo) ve1({color:'#fff', weight:day + 3, opacity:.85, interactive:false});
    ve1({color:t.m, weight:day, opacity:mo ? .35 : 1, dashArray:NET[t.t], lineCap:'butt', interactive:false});
    ve1({weight:24, opacity:0, bubblingMouseEvents:false}).bindTooltip(el('span', `${t.n} (${TT[t.t]})`), {sticky:true}).on('click', () => chonTuyen(t));
  });
  if (z < 11) return;
  QH.ga.forEach((g, i) => {
    if (!bat(g.l)) return;
    const qua = QH.tuyen.filter(t => t.ga.includes(i)), chon = qua.includes(tuyenChon);
    if (tuyenChon && !chon) return;
    const cd = L.circleMarker(g.p, {radius:(z < 13 ? 3.5 : 5.5) + (chon ? 1 : 0), weight:z < 13 ? 1.5 : 2, color:qua.length > 1 ? '#111' : '#fff', fillColor:qua.length > 1 ? '#fff' : qua[0].m, fillOpacity:1, bubblingMouseEvents:false})
      .on('click', () => chonTuyen(chon ? tuyenChon : qua[0])).addTo(lopGa[g.l]);
    const ten = `Ga ${g.n}`;
    if (z >= (chon ? 13 : 14)) cd.bindTooltip(el('span', ten), {permanent:true, direction:'right', offset:[7, 0], className:'tenga', pane:'tenga'});
    else cd.bindTooltip(el('span', `${ten} (${qua.map(t => t.n).join(', ')})`));
  });
}
map.on('zoomend', veQH);
// ---- Ranh phuong, xa (phuong.json tao bang cong-cu/ranh_phuong.py tu OpenStreetMap). d: doan ranh, p.v: vong gom chi so doan, so am la dao chieu ----
let PH = null, choPH = null, lopRanh = null, mauRanh = '';
map.createPane('ranh').style.cssText = 'z-index:340;pointer-events:none'; map.createPane('tenph').style.cssText = 'z-index:345;pointer-events:none';
const lopTenPh = L.layerGroup().addTo(map);
const taiPhuong = () => choPH || (choPH = fetch('phuong.json?v=1').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(d => {
  d.p.forEach(p => { p.g = p.v.map(v => v.flatMap((i, k) => { const q = i >= 0 ? d.d[i] : [...d.d[~i]].reverse(); return k ? q.slice(1) : q; })); p.b = L.latLngBounds(p.g.flat()); });
  PH = d; vePhuong(); if (!locKh) xepKh?.(); if (dangChon) { const y = $('the').scrollTop; moThe(dangChon); $('the').scrollTop = y; }
}).catch(() => { choPH = null; }));
function vePhuong() {
  if (!PH) return;
  const co = bat('phuong') && map.getZoom() >= 10, mau = veTinh ? '#ffe45c' : '#475569';
  if (!lopRanh || mauRanh !== mau) { if (lopRanh) lopRanh.remove(); mauRanh = mau; lopRanh = L.polyline(PH.d, {pane:'ranh', renderer:L.canvas({pane:'ranh', padding:.3}), interactive:false, color:mau, weight:veTinh ? 2.2 : 1.6, opacity:veTinh ? 1 : .75, dashArray:'5 4', smoothFactor:1}); }
  if (co) lopRanh.addTo(map); else lopRanh.remove();
  lopTenPh.clearLayers(); if (!co) return;
  const mpp = 153800 / 2 ** map.getZoom(), khung = map.getBounds(); // met moi diem anh o TP.HCM
  PH.p.forEach(p => { if (p.r * 2 / mpp > 64 && khung.contains(p.c)) L.marker(p.c, {pane:'tenph', interactive:false, keyboard:false, icon:L.divIcon({className:'tenph', html:el('span', p.n).outerHTML, iconSize:[0, 0]})}).addTo(lopTenPh); });
}
map.on('moveend', vePhuong);
const phuongTai = (la, ln) => PH ? PH.p.find(p => p.b.contains([la, ln]) && p.g.reduce((c, v) => { for (let i = 1; i < v.length; i++) { const a = v[i - 1], b = v[i]; if ((a[0] > la) !== (b[0] > la) && ln < (b[1] - a[1]) * (la - a[0]) / (b[0] - a[0]) + a[1]) c = !c; } return c; }, false)) : null;
setTimeout(taiPhuong, 1200);
// ---- Phuong cu - phuong moi (tao bang cong-cu/phuong_cu_moi.py theo nghi quyet 1685, 1278, 1111). Dang "quan:cu,cu>moi/moi;..." ----
const PHUONG_CU = '1:Bến Nghé>Sài Gòn;Đa Kao>Sài Gòn/Tân Định;Nguyễn Thái Bình>Sài Gòn/Bến Thành;Tân Định>Tân Định;Bến Thành,Phạm Ngũ Lão>Bến Thành;Cầu Ông Lãnh>Bến Thành/Cầu Ông Lãnh;Cô Giang,Cầu Kho,Nguyễn Cư Trinh>Cầu Ông Lãnh|2:Cát Lái,Thạnh Mỹ Lợi>Cát Lái;Bình Trưng Tây,Bình Trưng Đông>Bình Trưng;An Phú>Bình Trưng/An Khánh;An Khánh,An Lợi Đông,Bình An,Bình Khánh,Thảo Điền,Thủ Thiêm>An Khánh|3:1,2,3,5>Bàn Cờ;4>Bàn Cờ/Xuân Hòa;6,7,8,Võ Thị Sáu>Xuân Hòa;9,10,11,12,13,14>Nhiêu Lộc|4:12,13,16,18>Xóm Chiếu;14,15>Xóm Chiếu/Khánh Hội;6,8,9,10>Khánh Hội;2,4,5>Khánh Hội/Vĩnh Hội;1,3>Vĩnh Hội|5:1,2,3,4>Chợ Quán;5,6,7,8,9>An Đông;10,11,12,13,14,15>Chợ Lớn|6:2,5,6,9>Bình Tây;1,3,4,7,8>Bình Tiên;10,11>Bình Phú;12,13,14>Phú Lâm|7:Bình Thuận,Tân Thuận Tây,Tân Thuận Đông>Tân Thuận;Phú Thuận>Phú Thuận;Phú Mỹ>Phú Thuận/Tân Mỹ;Tân Phú>Tân Mỹ;Tân Hưng,Tân Kiểng,Tân Phong,Tân Quy>Tân Hưng|8:16>Bình Phú/Phú Định/Tân Nhựt;1,2,3,4,8,9,10,Hưng Phú,Rạch Ông>Chánh Hưng;5>Chánh Hưng/Bình Đông;11,12,13,14,15,Xóm Củi>Phú Định;6>Bình Đông;7>Bình Đông/Bình Hưng|9:Hiệp Phú,Tân Phú,Tăng Nhơn Phú A,Tăng Nhơn Phú B>Tăng Nhơn Phú;Long Thạnh Mỹ>Tăng Nhơn Phú/Long Bình;Long Bình>Long Bình;Long Phước,Trường Thạnh>Long Phước;Long Trường,Phú Hữu>Long Trường;Phước Bình,Phước Long A,Phước Long B>Phước Long|10:5,6,7,8>Diên Hồng;14>Diên Hồng/Hòa Hưng;1,2,3,4,9,10,11>Vườn Lài;12,13,15>Hòa Hưng|11:1,2,4,6,7,16>Minh Phụng;3,9,10>Bình Thới;8,12>Bình Thới/Phú Thọ;5,14>Hòa Bình;11,13,15>Phú Thọ|12:Tân Hưng Thuận,Tân Thới Nhất,Đông Hưng Thuận>Đông Hưng Thuận;Trung Mỹ Tây,Tân Chánh Hiệp>Trung Mỹ Tây;Hiệp Thành,Tân Thới Hiệp>Tân Thới Hiệp;Thạnh Xuân,Thới An>Thới An;An Phú Đông,Thạnh Lộc>An Phú Đông|Bình Tân:An Lạc,An Lạc A,Bình Trị Đông B>An Lạc;Bình Hưng Hòa B>Bình Tân;Bình Trị Đông A>Bình Tân/Bình Trị Đông;Tân Tạo>Bình Tân/Tân Tạo/Tân Vĩnh Lộc;Tân Tạo A>Tân Tạo/Tân Nhựt;Bình Trị Đông>Bình Trị Đông;Bình Hưng Hòa A>Bình Trị Đông/Bình Hưng Hòa;Bình Hưng Hòa>Bình Hưng Hòa|Bình Thạnh:1,2,3,7,15,17>Gia Định;12,14,24,26>Bình Thạnh;5,11,13>Bình Lợi Trung;19,21,22,25>Thạnh Mỹ Tây;27,28>Bình Quới;6>Bình Lợi Trung/Gia Định|Gò Vấp:1,3,4,7>Hạnh Thông;5,6>An Nhơn;10,17>Gò Vấp;15,16>An Hội Đông;8,9,11>Thông Tây Hội;12,14>An Hội Tây;13>An Hội Tây/An Hội Đông|Phú Nhuận:3,4,5,9>Đức Nhuận;1,2,7>Cầu Kiệu;15,17>Cầu Kiệu/Phú Nhuận;8,10,11,12,13,14>Phú Nhuận|Tân Bình:1,2,3>Tân Sơn Hòa;4,5,7>Tân Sơn Nhất;6,8,9>Tân Hòa;10,11,12>Bảy Hiền;13,14>Tân Bình;15>Tân Bình/Tân Sơn|Tân Phú:Sơn Kỳ>Bình Hưng Hòa/Tây Thạnh/Tân Sơn Nhì;Tây Thạnh>Tây Thạnh;Tân Sơn Nhì>Tân Sơn Nhì;Tân Quý>Tân Sơn Nhì/Phú Thọ Hòa;Tân Thành>Tân Sơn Nhì/Phú Thọ Hòa/Tân Phú;Phú Thọ Hòa>Phú Thọ Hòa;Hòa Thạnh,Phú Trung>Tân Phú;Tân Thới Hòa>Tân Phú/Phú Thạnh;Hiệp Tân,Phú Thạnh>Phú Thạnh|Thủ Đức:Hiệp Bình Chánh,Hiệp Bình Phước>Hiệp Bình;Linh Đông>Hiệp Bình/Thủ Đức;Bình Thọ,Linh Chiểu,Trường Thọ>Thủ Đức;Linh Tây>Thủ Đức/Linh Xuân;Bình Chiểu,Tam Bình,Tam Phú>Tam Bình;Linh Trung,Linh Xuân>Linh Xuân|Bình Chánh:An Phú Tây>Bình Đông/Bình Chánh;Tân Kiên>Tân Tạo/Tân Nhựt;Vĩnh Lộc A>Vĩnh Lộc;Phạm Văn Hai>Vĩnh Lộc/Tân Vĩnh Lộc;Vĩnh Lộc B>Tân Vĩnh Lộc;Bình Lợi,Lê Minh Xuân>Bình Lợi;Tân Nhựt,Tân Túc>Tân Nhựt;Bình Chánh,Tân Quý Tây>Bình Chánh;Hưng Long,Qui Đức,Đa Phước>Hưng Long;Bình Hưng,Phong Phú>Bình Hưng|Cần Giờ:Bình Khánh,Tam Thôn Hiệp>Bình Khánh;An Thới Đông>Bình Khánh/An Thới Đông;Lý Nhơn>An Thới Đông;Cần Thạnh,Long Hòa>Cần Giờ;Thạnh An>Thạnh An|Củ Chi:Phước Vĩnh An,Tân Phú Trung,Tân Thông Hội>Củ Chi;Củ Chi,Phước Hiệp,Tân An Hội>Tân An Hội;Phước Thạnh,Thái Mỹ,Trung Lập Thượng>Thái Mỹ;An Nhơn Tây,An Phú,Phú Mỹ Hưng>An Nhơn Tây;Nhuận Đức,Phạm Văn Cội,Trung Lập Hạ>Nhuận Đức;Phú Hòa Đông,Tân Thạnh Tây,Tân Thạnh Đông>Phú Hòa Đông;Bình Mỹ,Hòa Phú,Trung An>Bình Mỹ|Hóc Môn:Nhị Bình,Thới Tam Thôn,Đông Thạnh>Đông Thạnh;Hóc Môn,Tân Hiệp,Tân Xuân>Hóc Môn;Tân Thới Nhì,Xuân Thới Sơn,Xuân Thới Đông>Xuân Thới Sơn;Bà Điểm,Trung Chánh,Xuân Thới Thượng>Bà Điểm|Nhà Bè:Nhà Bè,Phú Xuân,Phước Kiển,Phước Lộc>Nhà Bè;Hiệp Phước,Long Thới,Nhơn Đức>Hiệp Phước';
const XA_MOI = new Set('Vĩnh Lộc,Tân Vĩnh Lộc,Bình Lợi,Tân Nhựt,Bình Chánh,Hưng Long,Bình Hưng,Bình Khánh,An Thới Đông,Cần Giờ,Củ Chi,Tân An Hội,Thái Mỹ,An Nhơn Tây,Nhuận Đức,Phú Hòa Đông,Bình Mỹ,Đông Thạnh,Hóc Môn,Xuân Thới Sơn,Bà Điểm,Nhà Bè,Hiệp Phước,Thạnh An'.split(','));
const DS_CU = PHUONG_CU.split('|').flatMap(x => { const [q, ds] = x.split(':'), quan = (/^(?:Bình Chánh|Hóc Môn|Nhà Bè|Củ Chi|Cần Giờ)$/.test(q) ? 'Huyện ' : 'Quận ') + q; return ds.split(';').flatMap(y => { const [c, m] = y.split('>'); return c.split(',').map(p => ({p, t:thuong(p), q:thuong(q), quan, moi:m.split('/')})); }); });
const DS_MOI = [...new Set(DS_CU.flatMap(x => x.moi))].sort((a, b) => a.localeCompare(b, 'vi')), tenMoi = m => (XA_MOI.has(m) ? 'xã ' : 'phường ') + m, tenCu = x => x.p + ', ' + x.quan;
const boPX = t => String(t || '').trim().replace(/^(?:phường|xã|thị trấn|đặc khu|p\.)\s*/i, '');
function tachPhuong(ph, dc) { // {cu} neu la phuong cu, {moi} neu la phuong moi, null neu khong biet
  const [p, q = ''] = String(ph || '').split(/,\s*/), t = thuong(boPX(p)).replace(/^0+(?=\d)/, ''); if (!t) return null;
  const k = thuong(q || quanTin(String(dc || '')) || '').replace(/^(?:quan|huyen|thanh pho|tp\.?|q\.?)\s*/, '').trim(), moi = DS_MOI.find(m => thuong(m) === t);
  if (!q && moi) return {moi};
  const cu = DS_CU.find(x => x.t === t && x.q === k) || (k === 'thu duc' && DS_CU.find(x => x.t === t && (x.q === '2' || x.q === '9')));
  return cu ? {cu} : moi ? {moi} : null;
}
function phuongNay(cu, la, ln) { // phuong cu bi chia nhieu noi thi xem ghim nam trong phuong moi nao
  if (cu.moi.length > 1 && la > 0) { const g = phuongTai(la, ln), m = g && cu.moi.find(x => x === boPX(g.n)); if (m) return [m]; }
  return cu.moi;
}
// Ten phuong doc tu so: "5, Quan 11" la phuong cu, "Hoa Binh" la phuong moi. Ten trung ca cu lan moi ma so khong ghi quan thi xem mau so
const SO_CU = /^(?:[A-ZĐ]{2}\d{6}|70\d{9}|79\d{13})$/;
const cuTheoTen = (p, dc) => { const t = thuong(boPX(p)).replace(/^0+(?=\d)/, ''), ds = DS_CU.filter(x => x.t === t), k = thuong(quanTin(String(dc || '')) || '').replace(/^quan\s*/, ''); return ds.find(x => x.q === k) || (ds.length === 1 ? ds[0] : null); };
function phuongSo(kq, dc) {
  if (!kq?.phuong) return kq;
  { const [p, q] = kq.phuong.split(/,\s*/), k = thuong(q || '').replace(/^(?:quan|huyen|thanh pho|tp\.?)\s*/, ''), ds = q && !tachPhuong(kq.phuong) ? DS_CU.filter(c => c.t === thuong(boPX(p)).replace(/^0+(?=\d)/, '')) : []; // may doc dinh chu sau ten quan ("Binh Thanh Tong") hoac thieu chu ("Phu")
    const c = ds.find(c => k.startsWith(c.q + ' ')) || cuTheoTen(p, dc); if (ds.length && c && ds.includes(c)) kq.phuong = tenCu(c); }
  let x = tachPhuong(kq.phuong, dc); if ((!x || (x.moi && SO_CU.test(kq.seri || ''))) && !kq.phuong.includes(',')) { const c = cuTheoTen(kq.phuong, dc); if (c) x = {cu:c}; }
  if (x) kq.phuong = x.cu ? (/,\s*(?:thành phố|tp)/i.test(kq.phuong) ? kq.phuong : tenCu(x.cu)) : x.moi; // so ghi thanh pho Thu Duc thi giu dung nhu so
  return kq;
}
const loaiPhuong = (v, dc) => { const x = tachPhuong(v, dc); return x ? (x.cu ? 'phường cũ ' : 'phường mới ') + v : 'phường ' + v; };
const noiMoi = ds => ds.map(tenMoi).join(' hoặc ');
const net = t => `<svg viewBox="0 0 34 12" aria-hidden="true"><path d="M0 6h34" stroke="${t.m}" stroke-width="5" ${NET[t.t] ? `stroke-dasharray="${NET[t.t]}"` : ''}/></svg>`;
const dai = t => t.c && t.c.startsWith('Mới có hình') ? `đã vẽ ${phay(t.km, 1)} km` : t.l === 'sat' ? '' : `khoảng ${phay(t.km, 1)} km`;
const soGa = t => t.ga.length && !/^Chưa có vị trí ga/.test(t.c || '') ? `${t.ga.length} ga có vị trí` : '';
function chonTuyen(t) {
  tuyenChon = t; if (!bat(t.l)) nhoLop[t.l] = true;
  if ($('bangqh').hidden) { moBang(false); if (dangChon) { dong(); ve(); } $('bangqh').hidden = false; $('moqh').setAttribute('aria-expanded', true); }
  veQH(); veBangQH();
}
function veBangQH() {
  const b = $('bangqh'), t = tuyenChon, nut = (c, cls, f) => { const x = el('button', c, cls); x.type = 'button'; x.onclick = f; return x; };
  b.classList.toggle('mot', !!t);
  if (!QH) return b.replaceChildren(el('h2', 'Quy hoạch, ranh phường'), el('p', 'Đang tải…'));
  if (t) {
    const ol = el('ol'); ol.style.setProperty('--m', t.m);
    if (soGa(t)) t.ga.forEach(i => { const g = QH.ga[i], li = el('li'), x = nut(null, '', () => { map.setView(g.p, 15, {animate:false}); if (innerWidth < 700) map.panBy([0, 110], {animate:false}); }); x.append(el('i'), el('span', g.n)); li.append(x); ol.append(li); });
    b.replaceChildren(nut('‹ Tất cả tuyến', 'lui', () => { tuyenChon = null; veQH(); veBangQH(); }), el('h2', t.n), el('p', [TT[t.t], dai(t), soGa(t)].filter(Boolean).join(', '), 'so'), ...(t.c ? [el('p', t.c)] : []), ol);
    b.scrollTop = 0; return;
  }
  const o = [el('h2', 'Quy hoạch, ranh phường')];
  { const l = el('label'), i = el('input'); i.type = 'checkbox'; i.checked = bat('phuong'); i.id = 'lopphuong';
    i.onchange = () => { nhoLop.phuong = i.checked; try { localStorage.setItem('lop_qh', JSON.stringify(nhoLop)); } catch (e) {} if (i.checked && !PH) taiPhuong().then(() => { if (!PH) bao('Chưa tải được ranh phường, thử lại sau'); }); vePhuong(); };
    l.append(i, 'Ranh phường, xã'); o.push(l); }
  for (const k in LOP) {
    const l = el('label'), i = el('input'); i.type = 'checkbox'; i.checked = bat(k); i.id = 'lop' + k;
    i.onchange = () => { nhoLop[k] = i.checked; try { localStorage.setItem('lop_qh', JSON.stringify(nhoLop)); } catch (e) {} veQH(); };
    l.append(i, LOP[k]); o.push(l);
  }
  { const l = el('label'), i = el('input'); i.type = 'checkbox'; i.checked = bat('tod'); i.id = 'loptod';
    i.onchange = () => { nhoLop.tod = i.checked; try { localStorage.setItem('lop_qh', JSON.stringify(nhoLop)); } catch (e) {} veQH(); };
    l.append(i, 'Khu TOD quanh ga');
    const l2 = el('label'), i2 = el('input'); i2.type = 'checkbox'; i2.checked = bat('sb'); i2.id = 'lopsb';
    i2.onchange = () => { nhoLop.sb = i2.checked; try { localStorage.setItem('lop_qh', JSON.stringify(nhoLop)); } catch (e) {} veQH(); };
    l2.append(i2, 'Sân bay'); o.push(l2);
    const cg = el('div', null, 'cg'); cg.append(el('i'), el('span', 'Đã duyệt ranh TOD'), el('i', null, 'd'), el('span', 'Ga chưa công bố ranh'));
    o.push(l, cg, el('p', 'Vòng 300, 600 và 1.000 m tính từ ga. Ranh TOD thật không phải hình tròn, chỉ tối đa 1.000 m.')); }
  const hop = (t) => { const x = nut(null, 't', () => { chonTuyen(t); xemTuyen(t); }); x.innerHTML = net(t); x.append(el('span', t.n)); const p = [dai(t), soGa(t)].filter(Boolean).join(', '); if (p) x.append(el('small', p)); return x; };
  [['kt', 'Đang chạy'], ['xd', 'Đang xây'], ['qh', 'Quy hoạch: metro', 'metro'], ['qh', 'Quy hoạch: đường sắt nhẹ LRT', 'lrt'], ['qh', 'Quy hoạch: xe buýt nhanh BRT', 'brt'], ['qh', 'Quy hoạch: đường sắt', 'sat']].forEach(([k, ten, l]) => o.push(el('h3', ten), ...QH.tuyen.filter(t => t.t === k && (!l || t.l === l)).sort((a, b) => (a.l > b.l) - (a.l < b.l) || a.n.localeCompare(b.n, 'vi', {numeric:true})).map(hop)));
  const p = el('p', 'Đủ 18 tuyến metro, 14 tuyến LRT và BRT theo quy hoạch TP.HCM đến năm 2050 (Quyết định 7308 ngày 31/10/2026). Hướng tuyến còn thiếu lấy theo '), a = el('a', 'bản đồ VnExpress');
  a.href = 'https://vnexpress.net/tra-cuu-nha-ban-gan-tuyen-metro-nao-trong-quy-hoach-tp-hcm-5161325.html'; a.target = '_blank'; a.rel = 'noopener'; p.append(a, ', phần còn lại từ OpenStreetMap.');
  b.replaceChildren(...o, p, el('p', 'Chỉ để tham khảo, không phải căn cứ giải tỏa. Hướng tuyến và vị trí ga còn thay đổi ở các bước sau. Ranh 168 phường, xã, đặc khu lấy từ OpenStreetMap ngày 30/12/2026.'));
}
function xemTuyen(t) {
  const hep = innerWidth < 700, h = $('bangqh').offsetHeight;
  map.fitBounds(L.latLngBounds(t.g.flat()), {paddingTopLeft:[hep ? 24 : 370, 135], paddingBottomRight:[hep ? 24 : 60, hep ? h + 110 : 60], maxZoom:15, animate:false});
}
function moQH(mo) { $('bangqh').hidden = !mo; $('moqh').setAttribute('aria-expanded', mo); if (tuyenChon) { tuyenChon = null; veQH(); } if (mo) veBangQH(); }
$('moqh').onclick = () => { const mo = $('bangqh').hidden; moBang(false); moQH(mo); };
// Khoang cach (met) tu can nha toi tuyen va ga gan nhat, tinh theo duong chim bay
function ganNhat(n, loai) {
  const kx = 111320 * Math.cos(n.la * Math.PI / 180), ky = 110574, xy = p => [(p[1] - n.ln) * kx, (p[0] - n.la) * ky];
  let tuyen = null, ga = null; const ds = [];
  QH.tuyen.filter(t => t.l === loai).forEach(t => { let gan = Infinity; for (const g of t.g) for (let i = 1; i < g.length; i++) {
    const [a, b] = xy(g[i - 1]), [c, d] = xy(g[i]), x = c - a, y = d - b, q = x * x + y * y, u = q ? Math.max(0, Math.min(1, -(a * x + b * y) / q)) : 0, m = Math.hypot(a + u * x, b + u * y);
    gan = Math.min(gan, m);
  } ds.push({m:gan, ten:t.n, tt:t.t, s:t.s}); });
  ds.sort((a, b) => a.m - b.m); tuyen = ds[0];
  QH.ga.filter(g => g.l === loai).forEach(g => { const m = Math.hypot(...xy(g.p)); if (!ga || m < ga.m) ga = {m, ten:g.n, tt:g.t}; });
  return {tuyen, ga, ds};
}
const xaT = t => t.s && t.m < 300 ? 'dưới 300 m' : 'khoảng ' + xa(t.m); // tuyen so do co the lech vai tram met
const xa = m => m < 1000 ? `${Math.max(10, Math.round(m / 10) * 10)} m` : phay(m / 1000, 1) + ' km';
// WGS84 -> VN2000 mui 3 do, kinh tuyen truc 105°45' (TP.HCM): cong quy hoach cua Thanh pho chi nhan he nay
function vn2000(la, ln) {
  const a = 6378137, f = 1 / 298.257223563, e2 = f * (2 - f), R = Math.PI / 180, s = R / 3600, B = la * R, Ln = ln * R;
  const N = a / Math.sqrt(1 - e2 * Math.sin(B) ** 2), X = N * Math.cos(B) * Math.cos(Ln), Y = N * Math.cos(B) * Math.sin(Ln), Z = N * (1 - e2) * Math.sin(B);
  const rx = -.00928836 * s, ry = .01975479 * s, rz = -.00427372 * s, k = 1 + .252906278e-6, x = (X + 191.90441429) / k, y = (Y + 39.30318279) / k, z = (Z + 111.45032835) / k;
  const x1 = x + rz * y - ry * z, y1 = -rz * x + y + rx * z, z1 = ry * x - rx * y + z, p = Math.hypot(x1, y1);
  let b = Math.atan2(z1, p * (1 - e2)); for (let i = 0; i < 6; i++) b = Math.atan2(z1 + e2 * a / Math.sqrt(1 - e2 * Math.sin(b) ** 2) * Math.sin(b), p);
  const l = Math.atan2(y1, x1) - 105.75 * R, n = a / Math.sqrt(1 - e2 * Math.sin(b) ** 2), t = Math.tan(b) ** 2, c = e2 / (1 - e2) * Math.cos(b) ** 2, A = l * Math.cos(b);
  const M = a * ((1 - e2 / 4 - 3 * e2 ** 2 / 64 - 5 * e2 ** 3 / 256) * b - (3 * e2 / 8 + 3 * e2 ** 2 / 32 + 45 * e2 ** 3 / 1024) * Math.sin(2 * b) + (15 * e2 ** 2 / 256 + 45 * e2 ** 3 / 1024) * Math.sin(4 * b) - 35 * e2 ** 3 / 3072 * Math.sin(6 * b));
  return [.9999 * (M + n * Math.tan(b) * (A ** 2 / 2 + (5 - t + 9 * c + 4 * c * c) * A ** 4 / 24)), 5e5 + .9999 * n * (A + (1 - t + c) * A ** 3 / 6 + (5 - 18 * t + t * t + 72 * c) * A ** 5 / 120)];
}
function chep(t) {
  const duoc = () => bao('Đã chép ' + t), hong = () => bao('Chưa chép được, bạn ghi tay số này: ' + t, 9000);
  navigator.clipboard ? navigator.clipboard.writeText(t).then(duoc, hong) : hong();
}
// iPhone: chep WGS84 roi goi phim tat "quyhoach" cua iOS de mo ung dung QH TP.HCM (ung dung khong co dia chi goi thang)
const IOS = /iPhone|iPad|iPod/.test(navigator.userAgent), PHIM_TAT = 'shortcuts://run-shortcut?name=quyhoach';
function nutUngDung(wgs, trangSo) {
  const k = el('div'), b = el('button', 'Kiểm tra quy hoạch'), cach = el('div', null, 'cachmo'), xong = el('button', 'Tôi đã tạo xong, mở thử'), lai = el('button', 'Cách cài'), hang = el('div', null, 'vn'), ol = el('ol');
  const daCai = () => { try { return localStorage.getItem('phim_tat') === '1'; } catch (e) { return false; } };
  const mo = () => { const di = () => location.href = PHIM_TAT; bao('Đã chép ' + wgs + '. Đang mở ứng dụng', 5000); navigator.clipboard ? navigator.clipboard.writeText(wgs).then(di, () => bao('Chưa chép được, bạn bấm nút Chép WGS84 rồi tự mở ứng dụng', 9000)) : di(); };
  [b, xong, lai].forEach(x => x.type = 'button'); b.className = 'chinh';
  ['Mở ứng dụng Phím tắt có sẵn trên iPhone, bấm dấu +.', 'Tìm tác vụ Mở ứng dụng, bấm chọn.', 'Bấm chữ Ứng dụng màu xanh, chọn QH TP.HCM.', 'Bấm tên phím tắt ở trên cùng, đổi tên thành quyhoach (viết liền, không dấu), bấm Xong.'].forEach(t => ol.append(el('li', t)));
  cach.append(el('p', 'Cài một lần để nút này tự mở ứng dụng QH TP.HCM:'), ol, xong); cach.hidden = true;
  b.onclick = () => { if (daCai()) return mo(); cach.hidden = false; cach.scrollIntoView({block:'nearest'}); };
  xong.onclick = () => { try { localStorage.setItem('phim_tat', '1'); } catch (e) {} cach.hidden = true; mo(); };
  lai.onclick = () => { cach.hidden = !cach.hidden; if (!cach.hidden) cach.scrollIntoView({block:'nearest'}); };
  hang.append(lai, trangSo); trangSo.textContent = 'Trang của Sở';
  k.append(b, el('span', 'Bấm là chép sẵn mã WGS84 và mở ứng dụng QH TP.HCM, bạn chỉ cần dán vào.', 'phu'), cach, hang);
  return k;
}
function khungQH(n) {
  const k = el('section', null, 'qh'); k.append(el('h2', 'Thửa đất, đường, quy hoạch'));
  const dl = el('dl'), tin = duongTin(n.mo_ta_day_du || n.mo_ta), dg = n.duong || tin;
  [['Số tờ', n.so_to], ['Số thửa', n.so_thua], ['Phường', n.phuong], ['Đường', dg]].forEach(([t, v]) => {
    const d = el('dd', v || 'chưa có', v ? '' : 'trong'); if (t === 'Đường' && !n.duong && v) d.append(el('span', 'theo mô tả', 'phu'));
    if (t === 'Phường') { const p = phuongTai(n.la, n.ln), x = tachPhuong(v, n.dia_chi), ten = p && boPX(p.n); if (x?.cu) d.append(el('span', 'nay đổi thành ' + noiMoi(phuongNay(x.cu, n.la, n.ln)), 'phu')); if (p && (x?.cu ? !x.cu.moi.includes(ten) : thuong(ten) !== thuong(x?.moi || boPX(v)))) d.append(el('span', `theo vị trí ghim: ${p.n} (tên mới)`, 'phu')); }
    dl.append(el('dt', t), d);
  });
  const xt = xeThong(n); [['Xe', xt.xe], ['Thông/cụt', xt.thong]].forEach(([t, v]) => dl.append(el('dt', t), el('dd', v || 'chưa có', v ? '' : 'trong')));
  k.append(dl);
  if (QH) [['metro', 'Metro'], ['lrt', 'LRT'], ['sat', 'Đường sắt']].forEach(([l, ten]) => {
    const {tuyen:t, ga:g, ds} = ganNhat(n, l), p = el('p'); if (l === 'lrt' && t.m > 2000) return;
    if (t.m > 5000) p.textContent = `${ten}: chưa thấy tuyến nào trong 5 km`;
    else { p.textContent = `${ten}: cách ${t.ten} ${xaT(t)} (${TT[t.tt]}${t.s ? ', theo sơ đồ' : ''})`; const them = l === 'metro' ? ds.slice(1).filter(x => x.m <= 1000) : []; if (them.length) p.append(el('span', `Trong 1 km còn có: ${them.map(x => `${x.ten}, ${xaT(x)}${x.s ? ' (theo sơ đồ)' : ''}`).join('; ')}`, 'phu')); if (g && g.m <= 5000) p.append(el('span', `Ga gần nhất: ${g.ten}, khoảng ${xa(g.m)} (${TT[g.tt]})`, 'phu')); }
    k.append(p);
  });
  else k.append(el('p', 'Đang tải tuyến metro, đường sắt…'));
  if (QH && QH.tod) {
    const kc = x => map.distance([n.la, n.ln], x.p), gan = QH.tod.filter(x => kc(x) <= 1000).sort((a, b) => (b.k != null) - (a.k != null) || kc(a) - kc(b))[0];
    k.append(el('p', !gan ? 'TOD: không nằm trong vòng 1.000 m của ga nào trên bản đồ (nhiều tuyến quy hoạch chưa có vị trí ga)' : `TOD: cách ga ${gan.n} khoảng ${xa(kc(gan))}. ` + (gan.k != null ? `Ga này thuộc ${QH.khu[gan.k].n} (đã duyệt ranh), cần tra xem nhà có nằm trong ranh không.` : 'Ga này chưa công bố ranh TOD.')));
  }
  const [x, y] = vn2000(n.la, n.ln).map(v => v.toFixed(2)), h = el('div', null, 'vn'), a = el('a', 'Kiểm tra quy hoạch'), cai = el('a', 'Cách để trang tự điền');
  [['X', x], ['Y', y]].forEach(([c, v]) => { const b = el('button', `Chép ${c}: ${v}`); b.type = 'button'; b.onclick = () => chep(v); h.append(b); }); // VN2000, moi truc mot o
  const wgs = n.la.toFixed(7) + ',' + n.ln.toFixed(7), hw = el('div', null, 'vn'), bw = el('button', 'Chép WGS84 ' + wgs), cham = !matchMedia('(hover:hover)').matches; // cham: dien thoai
  bw.type = 'button'; bw.onclick = () => chep(wgs); hw.append(bw);
  const du = n.so_to && n.so_thua && n.phuong, tuDong = document.documentElement.dataset.tienIch; // tienIch: tien ich Chrome da cai
  cai.href = 'tien-ich.html'; cai.target = '_blank';
  a.href = TRANG_QH + '#nha=' + encodeURIComponent(JSON.stringify({to:n.so_to, thua:n.so_thua, phuong:n.phuong, x, y})); a.target = '_blank'; a.rel = 'noopener';
  if (IOS) k.append(el('p', n.lo_gioi ? 'Tra lại quy hoạch, lộ giới:' : 'Chưa ghi lộ giới. Tra quy hoạch:'), nutUngDung(wgs, a), hw);
  else k.append(el('p', n.lo_gioi ? 'Tra lại quy hoạch, lộ giới trên trang của Sở:' : 'Chưa ghi lộ giới. Tra trên trang của Sở:'), hw);
  if (cham && !IOS) k.append(el('span', 'Dán mã WGS84 vào ứng dụng QH TPHCM để xem quy hoạch.', 'phu'));
  k.append(el('span', n.theoSo ? 'Mã VN2000 theo sổ:' : 'Mã VN2000:', 'phu'), h);
  if (!IOS) k.append(a);
  if (!tuDong && !IOS) {
    k.append(el('span', du ? `Trên trang đó bấm Tra cứu TTQH thửa đất, chọn ${/,/.test(n.phuong) ? 'Phường/Xã Cũ' : 'Phường/Xã Mới'}, phường ${n.phuong}, tờ ${n.so_to}, thửa ${n.so_thua}.` : 'Căn này chưa đủ số tờ, số thửa, phường nên chưa tra theo thửa được.', 'phu'));
    if (!cham) k.append(cai);
  }
  k.append(el('span', 'Khoảng cách tính theo đường chim bay, chỉ để tham khảo; chưa tính các tuyến chưa có hình như Tuyến 5 và đoạn Tham Lương – Tây Bắc.', 'phu'));
  return k;
}
// ---- Trang thai Hot: xem giaHot, tieuChiHot, mucHot ----
const phay = (x, le) => x.toFixed(le).replace(/\.?0+$/, m => le ? '' : m).replace('.', ',');
// So lieu da doi ra so cua tung can, va ket qua nhac goi chu. Moi lan du lieu nha doi deu goi danhGia, o do xoa het de tinh lai
let nhoSo = new WeakMap(), nhoNhac = new WeakMap();
function soCua(n) {
  let c = nhoSo.get(n);
  if (!c) { const dg = donGia(n); nhoSo.set(n, c = {gia:so(n.gia_ty), dt:so(n.dien_tich_m2), tang:so(n.so_tang), ban:daBan(n), thue:laThue(n), dg, coDg:dg > 0 && dg < Infinity}); }
  return c;
}
function locGan(n) { // loai nhanh can chac chan xa hon 1,7 km bang phep tru, con lai moi do khoang cach that
  const dLa = BAN_KINH / 111000, dLn = dLa / Math.max(.01, Math.cos(n.la * Math.PI / 180)) * 1.01, goc = [n.la, n.ln];
  return x => Math.abs(x.la - n.la) > dLa || Math.abs(x.ln - n.ln) > dLn ? Infinity : map.distance(goc, [x.la, x.ln]);
}
// Tieu chi can Hot theo bang "De xuat can hot" cua Nhiem vu CHS: 1 dieu kien so va 7 diem loai, doc tu thong tin da nhap. De gon trong mot ham vi .tu-dang/soan.js chep rieng ham nay
function tieuChiHot(n) { // [{ten, kq, chu: cau lam bang chung, xau, tot, tay}]; loai: dinh ro, chua: co nhac ma chua ro, dat: ghi ro la khong dinh, on: khong thay ghi. Nguoi nhap bam xac nhan trong form thi ghi vao cuoi o Quy hoach 'Da xac nhan: ...' va duoc uu tien
  const tu = '(?:ranh )?(?:quy hoạch|lộ giới|giải tỏa|giải toả|thu hồi|tranh chấp|kê biên|ngăn chặn|ngập(?: nước| lụt)?|(?:đường |hẻm )?đâm|nghĩa trang|nghĩa địa|mồ mả|mộ(?!\\p{L})|(?:đường )?(?:dây )?(?:điện )?cao thế|trạm (?:biến áp|biến thế|biến điện|điện))';
  const phuDinh = new RegExp(`(?<!chưa )(?:không|chưa|chẳng|hết|chống|khỏi)(?: (?:hề|bao giờ|từng|bị|có|dính|vướng|lo|sợ|nằm trong|thuộc|gần|sát))* ${tu}(?:\\s*(?:,|và|hay|hoặc|/|-)\\s*${tu})*`, 'gu');
  const xn = (String(n.quy_hoach || '').normalize('NFC').match(/đã xác nhận:([^;\n]*)/i) || [, ''])[1].toLowerCase().split(',').map(t => t.trim());
  const cau = [n.phap_ly, String(n.quy_hoach || '').normalize('NFC').replace(/;?\s*đã xác nhận:[^;\n]*/i, ''), n.lo_gioi && 'Lộ giới: ' + n.lo_gioi, n.mo_ta].flatMap(t => String(t || '').normalize('NFKC').split(/[\n;]+|\.(?=\s|$)/)).map(t => t.replace(/\s+/g, ' ').trim()).filter(Boolean);
  const ds = cau.map(goc => ({goc, t:goc.toLowerCase().replace(phuDinh, ' ')}));
  const xet = (ten, xau, tot, co, ham) => {
    const ra = (kq, chu, tay = '') => ({ten, kq, chu, xau, tot, tay}); if (xn.includes(xau)) return ra('loai', 'Đã xác nhận: ' + xau, 'xau'); if (xn.includes(tot)) return ra('dat', 'Đã xác nhận: ' + tot, 'tot');
    let chua = null, khong = null; for (const c of ds) { const k = ham(c.t); if (k === 'loai') return ra(k, c.goc); if (k) chua ||= ra(k, c.goc); else if (co.test(c.goc.toLowerCase()) && !co.test(c.t)) khong ||= ra('dat', c.goc); } return chua || khong || ra('on', '');
  };
  const so = xet('Có sổ, công chứng được', 'chưa có sổ', 'có sổ', /(?!)/, t => /giấy tay|vi bằng|(?:chưa|không) (?:có |ra )?sổ(?! (?:chung|ghi|vẽ|cấp|công nhận))(?!\p{L})/u.test(t) ? 'loai' : /sổ chung|đồng sở hữu/.test(t) ? 'chua' : '');
  if (so.kq === 'on') { const c = ds.find(c => /sổ|(?:^|[^\p{L}])(?:shr|gcn)(?!\p{L})|giấy chứng nhận|chủ quyền/u.test(c.t)); so.kq = c ? 'dat' : 'chua'; if (c) so.chu = c.goc; }
  return [so,
    xet('Đường, hẻm đâm thẳng mặt tiền', 'đường đâm', 'không đường đâm', /đâm/, t => /(?:đường|hẻm|ngõ|ngã ba)[^,]{0,15}đâm(?! (?:ra|hông|ngang|thông))(?!\p{L})|đâm (?:thẳng|trực diện|vào)|bị đâm/u.test(t) ? 'loai' : ''),
    xet('Quy hoạch, thu hồi', 'dính quy hoạch', 'không quy hoạch', /quy hoạch|thu hồi|giải t(?:ỏa|oả)|lộ giới/, t => {
      const tot = /(?:^|[^g]) ?phù hợp quy hoạch|đất ở|nhà ở|khu dân cư|khu (?:vực )?quy hoạch/.test(t) && !/không phù hợp/.test(t), mo = /chưa xác minh|chưa rõ|dự kiến|kiểm tra/.test(t), dinh = /dính|vướng|bị|cắt|nằm trong|thuộc|phạm|không phù hợp/.test(t);
      if (/quyết định thu hồi|(?:bị|sắp|diện|lệnh) (?:thu hồi|giải t(?:ỏa|oả))/.test(t)) return mo ? 'chua' : 'loai';
      if (!/quy hoạch|lộ giới/.test(t)) return '';
      if (dinh && !tot && /100 ?%|toàn bộ|nhà chính/.test(t)) return mo ? 'chua' : 'loai';
      return mo || (dinh && !tot) || /ranh quy hoạch|tháo dỡ/.test(t) ? 'chua' : '';
    }),
    xet('Cách nghĩa trang không quá 100 m', 'gần nghĩa trang', 'không gần nghĩa trang', /nghĩa (?:trang|địa)|khu mộ/, t => {
      if (!/nghĩa (?:trang|địa)|khu mộ/.test(t)) return '';
      const m = t.match(/(\d+(?:[.,]\d+)?) ?(km|m)(?!\p{L}|²|2)[^,]{0,25}(?:nghĩa|khu mộ)|(?:nghĩa (?:trang|địa)|khu mộ)[^,]{0,25}?(\d+(?:[.,]\d+)?) ?(km|m)(?!\p{L}|²|2)/u), xa = m ? parseFloat((m[1] || m[3]).replace(',', '.')) * ((m[2] || m[4]) === 'km' ? 1000 : 1) : 0;
      return xa ? (xa <= 100 ? 'loai' : '') : /(?:sát|cạnh|kế|đối diện|giáp|view|nhìn ra)[^,]{0,15}(?:nghĩa|khu mộ)/.test(t) ? 'loai' : 'chua';
    }),
    xet('Có mộ trong đất', 'có mộ', 'không có mộ', /mồ mả|mộ(?!\p{L})/u, t => /(?:có|còn)(?: \d+)?(?: (?:ngôi|cái|phần))? (?:mộ|mồ mả)(?!\p{L})/u.test(t) && !/đã (?:di dời|dời|bốc)/.test(t) ? 'loai' : ''),
    xet('Tranh chấp, kê biên, ngăn chặn', 'đang tranh chấp', 'không tranh chấp', /tranh chấp|kê biên|ngăn chặn/, t => /tranh chấp|kê biên|ngăn chặn/.test(t) ? (/đã (?:xong|giải quyết|gỡ|xóa|xoá)/.test(t) ? 'chua' : 'loai') : ''),
    xet('Ngập từ 20 cm hoặc 2 lần mỗi năm', 'hay ngập', 'không ngập', /ngập/, t => { if (!/ngập(?! tràn)(?!\p{L})/u.test(t)) return ''; const m = t.match(/ngập[^,]{0,20}?(\d+) ?(?:cm|phân)/); return m ? (+m[1] >= 20 ? 'loai' : 'chua') : /(?:hay|thường|thường xuyên|mỗi khi|cứ mưa|mùa mưa)[^,]{0,20}ngập|ngập (?:nặng|sâu|thường|hoài)/.test(t) ? 'loai' : 'chua'; }),
    xet('Điện cao thế, trạm biến áp trước nhà', 'vướng điện cao thế', 'không vướng điện cao thế', /cao thế|trạm (?:biến|điện)/, t => /cao thế (?:đi|chạy|băng|ngang|qua|sát|trên|trước)|(?:dưới|sát|có) (?:đường )?(?:dây )?(?:điện )?cao thế|trạm (?:biến áp|biến thế|biến điện|điện) (?:ngay |nằm |ở )*trước|trước (?:nhà |mặt tiền |cửa )?(?:có )?trạm (?:biến|điện)/.test(t) ? 'loai' : /cao thế|trạm (?:biến áp|biến thế|biến điện|điện)(?!\p{L})/u.test(t) ? 'chua' : ''),
    (x => (x.kq === 'on' && (x.kq = 'chua'), x))(xet('Xem nhà được, chủ chốt giá', 'chưa xem nhà được', 'xem nhà được', /(?!)/, () => ''))];
}
function giaHot(n, ban) { // so voi cum giong nhat trong 1,7 km (xem timCum); bac cuoi la ca khu, khong du giong de cham du tieu chi
  const dg = x => soCua(x).dg, g = dg(n), xa = locGan(n), gan = ban.filter(x => x !== n && xa(x) < BAN_KINH), {bac, c:giong} = timCum(n, gan);
  const tk = gan.reduce((t, x) => t + dg(x), 0) / gan.length, lk = Math.round(Math.abs(g / tk - 1) * 100), re = g < tk, khu = gan.length ? (lk ? `${re ? 'Thấp' : 'Cao'} hơn ${lk}% so với` : 'Xấp xỉ') + ` trung bình ${phay(tk, 1)} triệu/m² của cả ${gan.length} căn trong 1,7 km` : ''; // re: re hon mat bang chung, de tam tinh Hot
  if (bac > 2 || !giong.length) return {gan, re, dat:false, trong:true, chu:[khu, 'Chưa có căn nào đủ giống để chấm, chỉ tham khảo'].filter(Boolean).join('. ')};
  const tb = giong.reduce((t, x) => t + dg(x), 0) / giong.length, p = Math.abs(g / tb - 1) * 100, l = p < .05 ? '' : phay(p, 1);
  return {gan, re, tb, dat:g <= tb * (1 - MUC_HOT) + 1e-9, chu:(l ? `${g < tb ? 'Thấp' : 'Cao'} hơn ${l}% so với` : 'Xấp xỉ') + ` trung bình ${phay(tb, 1)} triệu/m² của ${giong.length} căn ${chuBac(n, bac)} trong 1,7 km` + (g > tb * (1 - MUC_HOT) + 1e-9 ? '. ' + khu : '')};
}
const DAU_HOT = {loai:['✗', 'x'], chua:['?', 'h'], dat:['✓', 'v'], on:['–', 'h']}, gonHot = t => t.length > 150 ? t.slice(0, 148).trim() + '…' : t;
function dongHot(kq, ten, chu, nut) { const [d, c] = DAU_HOT[kq], li = el('li', null, c), b = el('div'); b.append(el('b', ten), el('span', gonHot(chu))); li.append(el('i', d), b); if (nut) li.append(nut); return li; }
// 2: Hot co dau sao, da co du tra loi moi tieu chi va gia dat; 1: Hot khong sao, chua cap nhat du tieu chi hoac chua co can tuong dong, tam tinh theo mat bang 1,7 km; 0: khong Hot
function mucHot(gia, tc) {
  if (!gia || tc.some(t => t.kq === 'loai')) return 0;
  const du = tc.every(t => t.kq === 'dat'); return du && gia.dat ? 2 : (!du || gia.trong) && (gia.re || gia.dat) ? 1 : 0;
}
function tomHot(gia, tc) {
  const loai = tc.filter(t => t.kq === 'loai'), hoi = tc.filter(t => t.kq !== 'dat').length, muc = mucHot(gia, tc);
  return loai.length ? 'không đạt, dính: ' + loai.map(t => t.ten.toLowerCase()).join('; ') : !gia ? 'chưa đủ số liệu để so giá' : muc === 2 ? '★ đạt đủ tiêu chí' : muc ? 'tạm tính, ' + (hoi ? `còn ${hoi} tiêu chí chưa cập nhật` : 'chưa có căn tương đồng để so giá') : gia.trong || hoi ? 'không đạt, giá không thấp hơn mặt bằng khu vực' : 'không đạt, giá chưa thấp hơn căn tương đồng từ 7%';
}
const CHU_HOT = {loai:'', chua:'Chưa rõ, nên hỏi thêm', dat:'', on:'Không thấy ghi trong tin'};
function khungHot(n) { // chi agent va admin thay: vi sao can nay Hot hay khong, diem nao con phai hoi
  if (KHACH || laThue(n) || daBan(n) || !n.hot) return [];
  const {gia, tc} = n.hot, d = el('details', null, 'hott'), u = el('ul');
  d.append(el('summary', 'Căn Hot: ' + tomHot(gia, tc))); d.open = gia.re && n.tt !== 'Hot';
  u.append(dongHot(gia.dat ? 'dat' : gia.trong ? 'chua' : 'loai', 'Giá thấp hơn mặt bằng từ 7%', gia.chu), ...tc.map(t => dongHot(t.kq, t.ten, t.chu || CHU_HOT[t.kq])));
  d.append(u, el('p', 'Máy chấm theo thông tin đã nhập. Bấm Sửa để xác nhận các điểm dấu ? và dấu –. Đủ hết và giá đạt thì khung giá có thêm dấu ★.')); return [d];
}
// Trong form Nhap hang: may tu cham ngay khi go; bam Khong / Co de xac nhan, luu vao cuoi o Quy hoach
const TACH_XN = t => { const m = String(t || '').normalize('NFC').match(/;?\s*đã xác nhận:([^;\n]*)/i); return m ? [t.normalize('NFC').replace(m[0], '').trim(), m[1].trim()] : [String(t || ''), '']; };
const ghepXn = (q, x) => [q.trim(), x && 'Đã xác nhận: ' + x].filter(Boolean).join('; ');
let chuKyHot = '';
function veHotForm() {
  const k = $('hotform'); if (KHACH || !k || $('phieu').hidden || O.loai_tin.value === 'Cho thuê') return;
  const t = toaDo(O.toado.value), n = {la:t ? t[0] : NaN, ln:t ? t[1] : NaN, duong:chonDuong(O.duong.value, O.u_xe.value, O.u_thong.value), quy_hoach:ghepXn(O.quy_hoach.value, O.xn_hot.value)};
  for (const c of ['gia_ty', 'dien_tich_m2', 'so_tang', 'phap_ly', 'lo_gioi', 'mo_ta']) n[c] = O[c].value.trim();
  const ky = JSON.stringify(n) + nha.length; if (ky === chuKyHot) return; chuKyHot = ky;
  const c = soCua(n), thieu = [!(c.gia > 0) && 'giá', !(c.dt > 0) && 'diện tích', !t && 'vị trí'].filter(Boolean), gia = thieu.length ? null : giaHot(n, nha.filter(x => x !== dangDuyet && !laThue(x) && !soCua(x).ban && soCua(x).coDg)), tc = tieuChiHot(n), u = el('ul');
  u.append(dongHot(!gia || gia.trong ? 'chua' : gia.dat ? 'dat' : 'loai', 'Giá thấp hơn mặt bằng từ 7%', gia ? gia.chu : 'Cần nhập thêm: ' + thieu.join(', ')));
  tc.forEach((x, i) => {
    const o = el('div', null, 'kc'), tich = x.tot === 'có sổ' || x.tot === 'xem nhà được';
    (tich ? [['Có', x.tot, 'tot'], ['Không', x.xau, 'xau']] : [['Không', x.tot, 'tot'], ['Có', x.xau, 'xau']]).forEach(([chu, cau, v]) => {
      const b = el('button', chu); b.type = 'button'; b.setAttribute('aria-pressed', x.tay === v); b.setAttribute('aria-label', x.ten + ': ' + chu); b.dataset.o = i + v;
      b.onclick = () => { const con = O.xn_hot.value.split(',').map(y => y.trim()).filter(y => y && y !== x.tot && y !== x.xau); if (x.tay !== v) con.push(cau); O.xn_hot.value = con.join(', '); veHotForm(); k.querySelector(`[data-o="${i + v}"]`)?.focus(); }; o.append(b);
    });
    u.append(dongHot(x.kq, x.ten, x.chu || CHU_HOT[x.kq], o));
  });
  const h = el('h3', 'Căn Hot: ' + tomHot(gia, tc), mucHot(gia, tc) === 2 ? 'v' : gia && !mucHot(gia, tc) || tc.some(x => x.kq === 'loai') ? 'x' : ''); h.setAttribute('role', 'status');
  k.replaceChildren(h, el('p', 'Máy tự chấm theo thông tin bạn nhập. Biết chắc điểm nào thì bấm Không hoặc Có, bấm lần nữa để bỏ chọn.', 'phu'), u);
}
if (!KHACH) setInterval(veHotForm, 600); // o duoc may tu dien khong phat su kien nen xem lai deu dan, chi ve khi co thay doi
// Can nen dang bai keo khach (admin va agent thay, hinh chu he): gia re ro so voi cum giong, gia tong nhieu nguoi mua duoc, xe hoi, du hinh, khong vuong quy hoach. Lay 20 can diem cao nhat, moi quan toi da 6 can cho bai da dang
const SO_HE = 20, HE_MOI_QUAN = 6, soHinhNha = n => (n.anh || []).filter(a => a.loai === 'nha').length;
function chonHe(ds) {
  ds.forEach(n => n.he = 0); if (KHACH) return;
  const diem = n => {
    if (!n.muc || !n.hot.gia.dat || soHinhNha(n) < 5 || n.hot.tc.some(t => t.kq === 'chua' && t.chu && t.tot === 'không quy hoạch')) return 0;
    const g = so(n.gia_ty), {xe, thong} = xeThong(n), h = soHinhNha(n), re = (1 - soCua(n).dg / n.hot.gia.tb) * 100;
    return Math.min(re, 30) * 1.2 + (g <= 5 ? 22 : g <= 6.5 ? 18 : g <= 7.5 ? 11 : g <= 9 ? 4 : 0) + (xe === 'Xe hơi' ? 16 : 0) + (thong === 'Thông' ? 5 : 0) + (h >= 10 ? 8 : h >= 7 ? 6 : 3) + Math.min(soPhong(n), 4) * 1.5;
  };
  const quan = {}; let i = 0;
  for (const [n] of ds.map(n => [n, diem(n)]).filter(x => x[1]).sort((a, b) => b[1] - a[1])) { const q = quanTin(String(n.dia_chi || '')) || '?'; if (i >= SO_HE || quan[q] >= HE_MOI_QUAN) continue; quan[q] = (quan[q] || 0) + 1; n.he = ++i; }
}
function khungHe(n) {
  if (!n.he) return [];
  const d = el('section', null, 'khe'), u = el('ul'), {xe, thong} = xeThong(n), g = so(n.gia_ty);
  d.append(el('h2', `🤡 Nên đăng bài kéo khách, ưu tiên ${n.he}`));
  [n.hot.gia.chu.split('. ')[0], g <= 6.5 && `Giá tổng ${giaChu(n)}, nhiều người mua với tới`, xe === 'Xe hơi' && 'Xe hơi tới nhà' + (thong === 'Thông' ? ', đường thông' : ''), `Có ${soHinhNha(n)} hình nhà để dựng bài`, 'Chưa thấy ghi vướng quy hoạch, lộ giới'].filter(Boolean).forEach(t => u.append(el('li', t)));
  d.append(u, el('p', 'Trước khi đăng, gọi chủ xác nhận nhà còn bán và đúng giá, để khách gọi tới là có hàng thật.')); return [d];
}
// Link trang khach cua can, moi kenh mot duoi ?tu= de biet khach toi tu dau; kem so luot quan tam 30 ngay (web/do.js). Chi admin, agent
let khoCan = null, khoDo = null, lucCan = 0;
const layCan = moi => { if (moi && Date.now() - lucCan > 25000) khoCan = null; return khoCan ||= (lucCan = Date.now(), fetch('/.tu-dang/can.json', {cache:'no-cache'})).then(r => r.json()).then(d => new Map(d.can.map(c => [c.k, c]))).catch(() => { khoCan = null; return new Map(); }); };
const layDo = () => khoDo ||= fetch('/web/do.js').then(r => r.text()).then(t => { const u = (t.match(/MAY_DO = '([^']+)'/) || [])[1]; return u ? fetch(u, {credentials:'omit'}).then(r => r.json()) : null; }).catch(() => { khoDo = null; return null; });
// Trang khach giau ma can that, nen doi chieu bang ma tin, dien tich, so tang
const cungTin = (c, n) => { const dc = soNhaGiau(n); return !!dc && c.matin === maTin(dc) && /chothue$/.test(c.loai) === laThue(n) && (Math.abs(so(c.dt) - so(n.dien_tich_m2)) < 1.01 || Math.abs(so(c.dt) - so(dtDep(n.dien_tich_m2))) < .01) && (!c.tang || !so(n.so_tang) || +c.tang === so(n.so_tang)); };
// Can vua nhap chua co trang: 30 giay hoi lai mot lan, toi da 45 phut, co trang thi hien ngay khong can tai lai admin
const timTrang = async (n, moi) => [...(await layCan(moi)).values()].find(c => cungTin(c, n));
const choTrang = (n, o, xong) => { let lan = 0; const hoi = () => setTimeout(async () => { if (!o.isConnected || ++lan > 90) return; const c = document.hidden ? null : await timTrang(n, true); c ? xong(c) : hoi(); }, 30000); hoi(); };
// Muc khach quan tam mot can trong 30 ngay: viec nao cho thay khach that long hon thi nhieu diem hon
const quanTam = (g, k, bl) => {
  const s = g?.can?.[k] || [0, 0, 0, 0, 0, 0], t = g?.them?.[k] || [0, 0, 0, 0], b = bl.filter(y => y.k === k).length, diem = s[2] + t[1] + 3 * t[2] + 3 * b + 4 * s[3] + 5 * t[0] + 8 * s[4];
  const chu = [[s[2], 'lượt xem'], [t[1], 'xem hình lớn'], [t[2], 'tính vay'], [s[3], 'hỏi giá'], [t[0], 'chia sẻ cho người thân'], [s[4], 'gọi hoặc Zalo'], [b, 'bình luận']].filter(x => x[0]).map(x => x.join(' ')).join(', ');
  return {diem, muc: diem >= 30 ? 'Rất quan tâm' : diem >= 10 ? 'Quan tâm' : 'Mới xem qua', chu: chu + (s[2] ? `. Mỗi lượt ở lại trung bình ${Math.round(s[5] / s[2])} giây` : '') + (t[3] ? `. Tổng cộng ${t[3]} lần bấm` : '') + '.'};
};
function bangQuan() { // admin: xep can theo muc khach quan tam
  const o = el('div', null, 'klq'), p = el('p', 'Đang lấy số liệu…'); o.append(p);
  (async () => {
    khoDo = null; const [g, m, bl] = await Promise.all([layDo(), layCan(), layBl()]); binhLuan = bl; if (!g) { p.textContent = 'Chưa lấy được số liệu, bạn mở lại mục này sau ít phút.'; return; }
    const ds = nha.map(n => { const c = [...m.values()].find(c => cungTin(c, n)); return c && {n, ...quanTam(g, c.k, bl)}; }).filter(x => x && x.diem).sort((a, b) => b.diem - a.diem), q = g.nguon || {};
    p.textContent = ds.length ? `30 ngày qua có ${ds.length} căn được khách mở xem. Căn khách quan tâm nhiều nằm trên.` : 'Chưa có khách nào mở xem trong 30 ngày qua.';
    const ten = {facebook:'Facebook', zalo:'Zalo', tiktok:'TikTok', youtube:'YouTube', google:'Google', chiase:'Người thân chia sẻ', khac:'Vào thẳng hoặc nơi khác'}, ng = Object.entries(q).filter(x => x[1][0]).sort((a, b) => b[1][0] - a[1][0]).map(([k, v]) => `${ten[k] || k} ${v[0]}`).join(', ');
    if (ng) o.append(el('p', 'Lượt xem đến từ: ' + ng + '.'));
    ds.slice(0, 60).forEach(x => { const d = el('div', null, 'can'); d.append(nutBam(tenGon(x.n), () => toiCan(x.n), 'ten'), el('b', `${x.muc}, ${x.diem} điểm`), el('p', x.chu)); o.append(d); });
    o.append(el('p', 'Cách tính điểm: mỗi lượt xem và xem hình lớn 1 điểm, tính vay và bình luận 3, hỏi giá 4, chia sẻ 5, gọi hoặc Zalo 8. Một khách làm cùng một việc nhiều lần trong ngày chỉ tính một lần. Máy của admin và agent không tính.'));
  })();
  return [o];
}
const layBl = () => fetch('/web/do.js').then(r => r.text()).then(t => { const u = (t.match(/MAY_DO = '([^']+)'/) || [])[1]; return u ? fetch(u + '?bl=1', {credentials:'omit'}).then(r => r.json()).then(g => g.bl || []) : []; }).catch(() => []);
const dongBl = (b, them) => { const d = el('div', null, 'bl'); d.append(el('b', b.ten || 'Khách xem nhà'), el('span', [b.y, b.ngay.split('-').reverse().join('/')].filter(Boolean).join(', '))); if (b.nd) d.append(el('p', b.nd)); if (them) d.append(them); return d; };
let binhLuan = null;
async function xemBl() { // nut Binh luan o goc man hinh: tong so, co bao nhieu cai moi tu lan xem truoc
  if (KHACH) return; binhLuan = await layBl(); const b = $('nutbl'); let cu = 0; try { cu = +localStorage.getItem('bl_da_xem') || 0; } catch (e) {}
  const moi = Math.max(0, binhLuan.length - cu); b.hidden = !binhLuan.length; b.textContent = moi ? `Bình luận mới (${moi})` : `Bình luận (${binhLuan.length})`;
  b.onclick = async () => {
    try { localStorage.setItem('bl_da_xem', binhLuan.length); } catch (e) {} b.textContent = `Bình luận (${binhLuan.length})`;
    const m = await layCan(), x = el('button', '×', 'dong'), k = el('section', null, 'klk'); x.setAttribute('aria-label', 'Đóng'); x.onclick = () => { dong(); ve(); };
    k.append(...binhLuan.slice(0, 60).map(y => { const c = m.get(y.k), n = c && nha.find(n => cungTin(c, n)); return dongBl(y, n ? nutBam('Mở ' + String(n.dia_chi).split(',')[0], () => xemCan(n.ma_can)) : el('span', c ? c.ten : 'Căn đã gỡ khỏi trang')); }));
    moCho(false); moBang(false); $('the').replaceChildren(x, el('h1', 'Bình luận của người xem'), k); $('the').hidden = false; $('the').scrollTop = 0; $('nut').hidden = true;
  };
}
function khungLink(n) {
  if (KHACH) return [];
  const d = el('section', null, 'klk'), h = el('div', null, 'hn'), p = el('p', 'Đang tìm trang của căn này…'); d.append(el('h2', 'Link đăng bài kéo khách'), p, h);
  (async () => {
    const c = await timTrang(n) || (p.textContent = 'Đang chờ tạo trang cho khách, thường vài phút, chậm nhất khoảng 30 phút. Có trang là link tự hiện ở đây.', await new Promise(r => choTrang(n, p, r))), k = c.k;
    p.textContent = 'Bấm đúng kênh bạn sắp đăng để chép link, sau này biết khách tới từ đâu.';
    [['Facebook', 'facebook'], ['Zalo', 'zalo'], ['TikTok', 'tiktok'], ['YouTube', 'youtube']].forEach(([ten, tu]) => h.append(nutBam(ten, () => { const u = `https://tuanhaonhadat.github.io/${c.loai}/${c.quan}/${c.slug}/?tu=${tu}`; navigator.clipboard ? navigator.clipboard.writeText(u).then(() => bao('Đã chép link ' + ten + ', dán vào bài đăng'), () => bao('Chưa chép được: ' + u, 15000)) : bao(u, 15000); })));
    const g = await layDo(), qt = g && quanTam(g, k, binhLuan ||= await layBl()); if (qt?.diem) d.append(el('p', `30 ngày qua, ${qt.muc.toLowerCase()} (${qt.diem} điểm): ${qt.chu}`, 'so'));
    (binhLuan ||= await layBl()).filter(y => y.k === k).forEach(y => d.append(dongBl(y)));
  })();
  return [d];
}
function danhGia(ds) {
  nhoSo = new WeakMap(); nhoNhac = new WeakMap();
  const dg = n => soCua(n).dg, ban = ds.filter(x => !soCua(x).ban && soCua(x).coDg);
  ds.forEach(n => {
    n.hot = null; n.muc = 0;
    if (laThue(n)) { n.tt = thuong(n.trang_thai).trim() === 'da cho thue' ? 'Đã cho thuê' : 'Còn trống'; return; } // khong so voi gia ban
    const g = dg(n); n.don_gia = g > 0 && g < Infinity ? phay(g, 1) + ' triệu/m²' : '';
    if (soCua(n).ban) { n.tt = 'Đã bán'; return; }
    n.tt = 'Bình thường';
    if (!n.don_gia) { n.so_sanh = 'Thiếu diện tích nên chưa so sánh được'; return; }
    const gia = giaHot(n, ban), {gan} = gia; n.hot = {gia, tc:tieuChiHot(n)};
    if (!gan.length) { n.so_sanh = 'Chưa có căn nào khác trong 1,7 km để so sánh'; return; }
    n.muc = mucHot(gia, n.hot.tc); if (n.muc) n.tt = 'Hot';
    n.so_sanh = gia.chu;
  });
  chonHe(ds);
}
// ---- Nhac lien he chu nha de tu van lai gia: 60 ngay chua ban / chua cap nhat gia / chua lien he, hoac co can re hon cung dien tich, cung so tang trong 1,7 km ----
const HAN_NHAC = 60, MUC_HOT = .07; // ngay; Hot: don gia thap hon trung binh cum tu 7%
const daBan = n => thuong(n.trang_thai).trim() === 'da ban', donGia = n => so(n.gia_ty) * 1000 / so(n.dien_tich_m2);
const nhacDuoc = n => !laThue(n) && !daBan(n) && (quyen === 'admin' || !!n.cua_toi);
function docNgay(t) { // dd/MM/yyyy hoac yyyy-MM-dd
  const s = String(t || ''), a = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/), b = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  return a ? new Date(+a[3], a[2] - 1, +a[1]) : b ? new Date(+b[1], b[2] - 1, +b[3]) : null;
}
const quaNgay = d => { const h = new Date(); return Math.round((new Date(h.getFullYear(), h.getMonth(), h.getDate()) - d) / 864e5); };
const tenGon = n => String(n.dia_chi || '').split(',')[0].replace(/(?:\s+\d+(?:[.,/]\d+)?){3,}$/, '').trim() || n.ma_can;
// Can tuong tu: trong 1,7 km, cung dien tich (lech toi 3%), cung so tang, cung tam gia (lech toi 10%), cung xe hoi/xe may. Muc nao nha minh chua ghi thi bo qua, can kia chua ghi thi khong tinh la giong
// Cum so gia, luon trong 1,7 km: uu tien can giong nhat, chua du 3 can dang ban thi noi dan. [dien tich lech, so tang lech, co xet loai duong xe]. Nha minh chua ghi muc nao thi bo qua muc do
const BAC_SO = [[.1, 0, 1], [.2, 1, 1], [.3, 1, 0], [Infinity, Infinity, 0]], DU_CUM = 3, TEN_BAC = ['Rất giống nhà mình', 'Khá giống', 'Gần giống', 'Cùng khu vực'];
const bacSo = (n, x) => { const a = soCua(n), b = soCua(x), xe = xeThong(n).xe; return BAC_SO.findIndex(([d, t, x1], i) => i === 3 || Math.abs(b.dt - a.dt) <= a.dt * d + 1e-9 && (!(a.tang > 0) || Math.abs(b.tang - a.tang) <= t) && (!x1 || !xe || xeThong(x).xe === xe)); };
function timCum(n, ds) { // ds: can dang ban trong 1,7 km
  const b = ds.map(x => [x, bacSo(n, x)]); for (let i = 0; i < 4; i++) { const c = b.filter(y => y[1] <= i); if (c.length && c.length >= Math.min(DU_CUM, ds.length)) return {bac:i, c:c.map(y => y[0])}; }
  return {bac:3, c:[]};
}
const chuBac = (n, i) => { // mo ta cum bang chu
  if (i > 2) return 'cùng khu vực (chưa xét diện tích, số tầng)';
  const [d, t, x1] = BAC_SO[i], {dt, tang} = soCua(n), xe = xeThong(n).xe;
  return [`diện tích ${Math.round(dt * (1 - d))}–${Math.round(dt * (1 + d))} m²`, tang > 0 && (t ? `${Math.max(1, tang - t)}–${tang + t} tầng` : `${tang} tầng`), x1 && xe && 'đường ' + xe.toLowerCase()].filter(Boolean).join(', ');
};
const chuDuong = n => { const {xe, thong} = xeThong(n); return xe || thong ? `${xe ? xe.toLowerCase() : 'chưa ghi xe hơi hay xe máy'}, ${thong ? 'đường ' + thong.toLowerCase() : 'chưa ghi thông hay cụt'}` : 'chưa ghi đường vào'; };
function xetNhac(n) {
  const gan = [], xa = locGan(n);
  nha.forEach(x => { const s = soCua(x); if (x === n || s.thue || !(s.gia > 0)) return; const cach = xa(x); if (cach < BAN_KINH) gan.push({x, cach, bac:bacSo(n, x), coDg:s.coDg, ban:s.ban}); });
  const {bac} = timCum(n, gan.filter(g => !g.ban && g.coDg).map(g => g.x)), ca = gan.splice(0); gan.push(...ca.filter(g => g.bac <= bac).sort((a, b) => a.bac - b.bac || a.ban - b.ban || a.cach - b.cach));
  const reHon = ca.filter(g => !g.bac && !g.ban && so(g.x.gia_ty) < so(n.gia_ty)).sort((a, b) => soCua(a.x).gia - soCua(b.x).gia); // nhac goi chu chi theo can rat giong
  const cu = new Map(String(n.da_so_sanh || '').split(';').map(t => { const i = t.lastIndexOf(':'); return [t.slice(0, i), so(t.slice(i + 1))]; }));
  const moi = reHon.filter(g => !(cu.get(g.x.ma_can) <= so(g.x.gia_ty))); // da tu van voi can nay roi thi thoi, tru khi no ha gia tiep
  const dang = docNgay(n.ngay_dang) || docNgay(n.cap_nhat), gia = docNgay(n.cap_nhat_gia) || dang, goiCuoi = docNgay(n.lien_he);
  const moc = [dang, goiCuoi].filter(Boolean).sort((a, b) => b - a)[0], han = moc && new Date(moc.getFullYear(), moc.getMonth(), moc.getDate() + HAN_NHAC), ly = [];
  if (!moc) ly.push('Chưa có ngày đăng trong Sheet và chưa ghi lần liên hệ nào');
  else if (quaNgay(moc) >= HAN_NHAC) {
    if (dang) ly.push(`Đăng ${quaNgay(dang)} ngày chưa bán được`);
    if (gia && quaNgay(gia) >= HAN_NHAC) ly.push(`Giá ${quaNgay(gia)} ngày chưa cập nhật`);
    if (goiCuoi) ly.push(`Lần liên hệ chủ gần nhất cách đây ${quaNgay(goiCuoi)} ngày`);
  }
  if (moi.length) ly.push(`Có ${moi.length} căn ${chuBac(n, 0)} trong 1,7 km rẻ hơn, thấp nhất ${giaChu(moi[0].x)}`);
  const du = gan.filter(g => !g.ban && donGia(g.x) > 0 && donGia(g.x) < Infinity), tinh = du;
  const tb = tinh.length ? tinh.reduce((t, g) => t + donGia(g.x), 0) / tinh.length : 0;
  return {n, gan, reHon, moi, ly, dang, han, tb, soTinh:tinh.length, bac, nhom:chuBac(n, bac)};
}
const cachChu = m => (m < 100 ? 'dưới 0,1' : phay(m / 1000, 1)) + ' km';
const canNhac = n => nhacDuoc(n) && (TRANG === 'admin' || n.cua_toi);
const canGoi = () => nha.filter(canNhac).map(xetNhac);
function nhacGon(n) { // ban rut gon de to mau va dem, nho tron ngay; qua ngay moi thi tinh lai
  const ngay = new Date().toDateString(), c = nhoNhac.get(n); if (c && c.ngay === ngay) return c;
  const k = xetNhac(n), moi = {ngay, con:conHan(k), moi:k.moi.length, ly:k.ly.length}; nhoNhac.set(n, moi); return moi;
}
const soCanGoi = () => nha.filter(n => canNhac(n) && nhacGon(n).ly).length;
// Mau nhac tren khung gia. Tim: con duoi 30 ngay toi han 60 ngay, cang gan cang dam. Cam: co can cung co re hon va gia minh khong thap hon trung binh khu (can Hot thi khong to cam)
const TRUOC_NHAC = 30;
const conHan = k => k.han ? Math.max(0, -quaNgay(k.han)) : 0; // so ngay con lai toi han 60 ngay
function mauNhac(n) {
  if (!canNhac(n)) return null;
  const k = nhacGon(n), con = k.con;
  if (con <= TRUOC_NHAC) { const t = 1 - con / (TRUOC_NHAC + 1), l = Math.round(88 - 46 * t); return {nen:`hsl(275 70% ${l}%)`, chu:l < 62 ? '#fff' : '#111'}; }
  return k.moi && n.tt !== 'Hot' ? {nen:'#ffb300', chu:'#111'} : null;
}
// Nha sap toi han 60 ngay chua ban duoc: do lai thong tin da nhap, neu yeu to co the lam kho ban va de xuat. Trich nguyen cau trong tin lam bang chung, khong doan
function lyDoKhoBan(n, k) {
  const ra = [], them = (ten, thay, nen) => ra.push({ten, thay:[].concat(thay).filter(Boolean), nen});
  const cau = (...o) => o.flatMap(t => String(t || '').split(/[\n;]+|\.(?=\s|$)/)).map(t => t.trim()).filter(Boolean);
  const tim = (ds, co, tru) => { const da = new Set(); return ds.filter(t => { let x = thuong(t); if (tru) x = x.replace(tru, ' '); if (!co.test(x) || da.has(x)) return false; da.add(x); return true; }).slice(0, 2).map(t => t.length > 170 ? t.slice(0, 168).trim() + '…' : t); };
  const S = so(n.dien_tich_m2), g = donGia(n), tin = cau(n.mo_ta), qh = cau(TACH_XN(n.quy_hoach)[0], n.lo_gioi && 'Lộ giới: ' + n.lo_gioi), pl = cau(n.phap_ly);
  const cao = k.tb && k.bac < 3 && g > 0 ? Math.round((g / k.tb - 1) * 100) : 0, nhom = `${k.soTinh} căn ${k.nhom} trong 1,7 km`, re = k.reHon[0];
  if (cao >= 5) them('Giá', `Đơn giá ${phay(g, 1)} triệu/m², cao hơn ${cao}% so với trung bình ${nhom}`, `Tư vấn chủ về khoảng ${phay(k.tb * S / 1000, 2)} tỷ là ngang trung bình${re ? `. Căn tương tự rẻ nhất đang rao ${giaChu(re.x)}` : ''}.`);
  else if (re) them('Giá', `Có ${k.reHon.length} căn ${chuBac(n, 0)} trong 1,7 km rẻ hơn, thấp nhất ${giaChu(re.x)}`, 'Đưa chủ xem bảng so sánh bên dưới, hoặc nêu rõ điểm nhà mình hơn các căn đó để giữ giá.');
  const q = tim([...qh, ...tin], /(?:nam trong|thuoc|dinh|cat|lan)\b[^.]*(?:lo gioi|quy hoach|hem gioi)|(?:lo gioi|quy hoach)[^.]*(?:cat vao|lan vao|khong duoc cong nhan)|khong (?:duoc )?(?:so )?cong nhan|khong phu hop quy hoach|kiem tra (?:lai )?(?:quy hoach|truoc khi coc)|thao do|du kien mo|ranh quy hoach/, /khong (?:dinh|quy hoach|vuong|co)\b[^.,;]*(?:lo gioi|quy hoach)?|nam ngoai[^.,;]*|(?:on|quyet) dinh|khong lo gioi/g);
  if (q.length) them('Quy hoạch, lộ giới', q, 'Xin thông tin quy hoạch mới nhất rồi đưa khách xem ngay từ đầu. Tính giá theo phần sổ công nhận, nói rõ với khách phần không được công nhận.');
  const p = tim([...pl, ...tin], /the chap|vay ngan hang|chua giai chap|chua hoan cong|hoan cong chua xong|chua ro phan hoan cong|dang lam (?:so|hoan cong)|dat (?:trong )?lua|chua len tho cu|giay phep co thoi han|sai phep/, /da (?:xoa|giai) (?:the )?chap|ho tro [^.,;]*vay/g), pt = thuong(p.join(' '));
  if (p.length) them('Pháp lý', p, [/the chap|vay|giai chap/.test(pt) && 'Hỏi chủ dư nợ còn bao nhiêu, thống nhất trước cách giải chấp và công chứng tại ngân hàng.', /hoan cong|sai phep|lam so|thoi han/.test(pt) && 'Hỏi rõ phần chưa hoàn công, thỏa thuận ai làm và ai chịu phí trước khi nhận cọc.', /lua|tho cu/.test(pt) && 'Hỏi phí chuyển phần đất lúa lên thổ cư để trừ vào giá.'].filter(Boolean).join(' '));
  else if (!pl.length) them('Pháp lý', 'Chưa ghi tình trạng sổ, khách dễ ngại', 'Hỏi chủ về sổ, hoàn công, vay ngân hàng rồi bổ sung vào tin.');
  const {xe, thong} = xeThong(n), d = [xe === 'Xe máy' && 'Hẻm xe máy, xe hơi không vào tới nhà', thong === 'Cụt' && 'Đường cụt'].filter(Boolean);
  if (d.length) them('Đường vào nhà', d.join('. '), [xe === 'Xe máy' && 'Nhắm khách mua để ở, chỉ sẵn chỗ gửi xe hơi gần nhất, so giá với nhà hẻm xe máy.', thong === 'Cụt' && 'Chào theo hướng yên tĩnh, an ninh, ít xe qua lại.'].filter(Boolean).join(' '));
  const c = tim([...tin, ...cau(n.ket_cau)], /\b(?:da|hoi|nha|kieu) cu\b|chua son|nen son|nha cap 4|cap 4 co|xuong cap|san go|mai ton|chua thay\b.*gach|xay tren 15 nam/, /khong phai nha cap 4/g);
  if (c.length) them('Hiện trạng nhà', c, 'Sơn sửa nhẹ, dọn trống rồi chụp lại hình. Nếu nhà quá cũ thì chào theo giá đất, kèm phương án xây mới.');
  const h = tim(tin, /khong vuong|thop hau|hinh chu l\b|duong dam|co cot dien|cong dung chung/, /khong (?:bi )?(?:thop|duong dam)[^.,;]*/g); if (so(n.ngang) > 0 && so(n.ngang) < 3) h.unshift(`Ngang chỉ ${phay(so(n.ngang), 2)} m`);
  if (h.length) them('Thế đất, mặt bằng', h, 'Nói trước với khách, đưa kèm sơ đồ bố trí phòng để khách thấy vẫn ở tiện.');
  const x = tim(tin, /\bxem\b[^.]*(?:sau \d|buoi (?:toi|sang|chieu)|truoc \d+ ngay)|dang (?:co nguoi [^.]*thue|cho thue)|khong co chu o|han che t7|ban kin/, /$^/g);
  if (x.length) them('Khó dẫn khách xem', x, 'Xin chủ khung giờ xem cố định trong tuần, giữ chìa khóa nếu được, quay sẵn video cả nhà gửi khách trước.');
  const dem = l => (n.anh || []).filter(a => a.loai === l).length, a = dem('nha'), thieu = [!soPhong(n) && 'số phòng ngủ', !(so(n.so_wc) > 0) && !/\bwc\b|toilet/i.test(n.mo_ta || '') && 'số toilet', !n.huong && 'hướng nhà', !xe && 'xe hơi hay xe máy', !thong && 'đường thông hay cụt'].filter(Boolean);
  if (a < 5 || thieu.length > 1) them('Hình và tin đăng', [a < 5 && (a ? `Mới có ${a} hình nhà` : 'Chưa có hình nhà'), thieu.length > 1 && 'Tin còn thiếu: ' + thieu.join(', ')], [a < 5 && 'Chụp thêm mặt tiền, các phòng, sân thượng và đường vào.', thieu.length > 1 && 'Bấm Sửa để bổ sung phần thiếu, rồi đăng lại tin.'].filter(Boolean).join(' '));
  return ra;
}
function khungKhoBan(n) {
  if (!nhacDuoc(n)) return [];
  const k = xetNhac(n), con = conHan(k); if (con > TRUOC_NHAC) return [];
  const ds = lyDoKhoBan(n, k), d = el('details', null, 'kho'), ng = k.dang ? quaNgay(k.dang) : 0, ol = el('ol'); d.open = true;
  d.append(el('summary', 'Vì sao có thể chưa bán được'), el('p', `${k.dang ? `Đã đăng ${ng} ngày, chưa bán được. ` : ''}${con ? `Còn ${con} ngày tới hạn ${HAN_NHAC} ngày.` : `Đã tới hạn ${HAN_NHAC} ngày, nên gọi chủ.`}${ds.length ? ` Nên xem trước: ${ds.slice(0, 2).map(x => x.ten.toLowerCase()).join(', ')}.` : ''}`));
  ds.forEach(x => { const li = el('li'); li.append(el('b', x.ten)); x.thay.forEach(t => li.append(el('span', t))); li.append(el('span', 'Đề xuất: ' + x.nen, 'nen')); ol.append(li); });
  if (ds.length) d.append(ol); else d.append(el('p', 'Chưa thấy điểm trừ rõ trong thông tin đã nhập, có thể do ít khách biết tới. Đề xuất: đăng lại tin với hình mới, đổi hình đầu tiên và câu mở đầu.'));
  d.append(el('p', 'Máy chỉ xét thông tin đã nhập, chưa chắc là lý do thật. Bạn hỏi thêm vài khách đã xem nhà vì sao chưa chốt.', 'phu')); return [d];
}
function chuTuVan(k) { // tin gui chu nha: khong ghi so nha hay SDT cua can khac
  const n = k.n, dong = x => [so(x.dien_tich_m2) > 0 && phay(so(x.dien_tich_m2), 1) + ' m²', x.so_tang && x.so_tang + ' tầng', xeThong(x).xe.toLowerCase(), xeThong(x).thong && 'đường ' + xeThong(x).thong.toLowerCase(), giaChu(x) + (donGia(x) > 0 && donGia(x) < Infinity ? ` (${phay(donGia(x), 1)} triệu/m²)` : '')].filter(Boolean).join(', ');
  const cao = k.tb && k.bac < 3 && donGia(n) > k.tb ? Math.round((donGia(n) / k.tb - 1) * 100) : 0;
  return [`Chào anh/chị${(t => t && ' ' + t)(n.sdt_chu_nha || n.ten_chu_nha ? n.ten_chu_nha || '' : n.ten_dau_chu || '')}, em gửi giá các căn gần nhà ${tenGon(n)} để mình tham khảo:`, 'Nhà mình: ' + dong(n), ...k.gan.slice(0, 6).map((g, i) => `${i + 1}. Cách ${cachChu(g.cach)}: ${dong(g.x)}${g.ban ? ', đã bán' : ''}`),
    cao ? `Đơn giá nhà mình đang cao hơn trung bình khoảng ${cao}%. Anh/chị xem mình điều chỉnh giá để dễ bán hơn không ạ?` : 'Anh/chị cho em hỏi giá nhà mình hiện có thay đổi gì không ạ?'].join('\n');
}
// Mo chi tiet mot can tu danh sach hay bang so sanh; can dang bi bo loc an thi xoa bo loc
function toiCan(n) {
  moCho(false); if (!hien().includes(n)) { if (locKh) xepKh(); khoang = 0; trangThai = loaiXem = ''; $('tim').value = ''; $('xoa').onclick(); veLoc(); }
  dangChon = n; map.setView([n.la, n.ln], 17, {animate:false}); ve(); moThe(n);
}
function thanSoSanh(k) {
  const n = k.n, d = el('div', null, 'ss');
  if (k.gan.length) {
    const b = el('table'), hang = (o, cls, the = 'td') => { const r = el('tr', null, cls); o.forEach(c => { const t = el(the); if (the === 'th') t.scope = 'col'; t.append(...[].concat(c)); r.append(t); }); return r; };
    const cot = x => [phay(so(x.dien_tich_m2), 1), x.so_tang || '?', donGia(x) > 0 && donGia(x) < Infinity ? phay(donGia(x), 1) : '?'].map(t => /NaN/.test(t) ? '?' : t);
    b.append(hang(['Căn', 'Giá', 'm²', 'Tầng', 'Triệu/m²'], '', 'th'), hang([['Nhà mình', el('small', tenGon(n)), el('small', chuDuong(n))], giaChu(n), ...cot(n)], 'minh'));
    k.gan.slice(0, 6).forEach(g => b.append(hang([[nutBam(tenGon(g.x), () => toiCan(g.x), 'lk'), el('small', `cách ${cachChu(g.cach)}${g.ban ? ', đã bán' : ''}`), el('small', chuDuong(g.x)), el('small', TEN_BAC[g.bac], g.bac < 2 ? 'tu' : '')], el('span', giaChu(g.x), so(g.x.gia_ty) < so(n.gia_ty) ? 're' : ''), ...cot(g.x)])));
    d.append(b);
    if (!xeThong(n).xe) d.append(el('p', `Nhà mình chưa ghi xe hơi hay xe máy nên chưa xét mục này. Bấm Sửa, ghi vào ô Đường để so đúng hơn.`, 'phu'));
    d.append(el('p', k.bac > 2 ? 'Khu này ít hàng giống nhà mình nên bảng lấy mọi căn trong 1,7 km, chỉ để tham khảo mặt bằng giá.' : k.bac ? `Chưa đủ ${DU_CUM} căn rất giống nên đã nới ra: ${k.nhom}.` : `So với các căn ${k.nhom}.`, 'phu'));
    if (k.tb && so(n.dien_tich_m2) > 0) {
      const g = k.tb * so(n.dien_tich_m2) / 1000, l = Math.round((so(n.gia_ty) / g - 1) * 100);
      d.append(el('p', `Đơn giá trung bình ${phay(k.tb, 1)} triệu/m² của ${k.soTinh} căn ${k.nhom} đang bán trong 1,7 km. Tính theo đó nhà mình khoảng ${phay(g, 2)} tỷ, ${l ? `giá đang rao ${l > 0 ? 'cao' : 'thấp'} hơn ${Math.abs(l)}%` : 'xấp xỉ giá đang rao'}.`), el('p', 'Số tính máy móc từ các căn trên bản đồ, chưa xét hẻm rộng hay hẹp, hướng, nhà mới hay cũ.', 'phu'));
    }
  } else d.append(el('p', `Trong 1,7 km chưa có căn nào khác trên bản đồ để so sánh. Nhập thêm hàng khu này thì bảng tự có.`));
  if (n.nhat_ky_lh) { const u = el('ul'); n.nhat_ky_lh.split('\n').slice(0, 5).forEach(t => u.append(el('li', t))); d.append(el('p', 'Đã trao đổi với chủ:'), u); }
  const h = el('div', null, 'hn');
  LIEN.filter(([o]) => n['sdt_' + o]).forEach(([o, nhan], i) => { const s = n['sdt_' + o], a = el('a', `Gọi ${nhan.toLowerCase()} ${s}${n['ten_' + o] ? ' - ' + n['ten_' + o] : ''}`, i ? '' : 'chinh'); a.href = 'tel:' + s.replace(/[^\d+]/g, ''); h.append(a, nutZalo(s, n['ten_' + o], 'Zalo ' + nhan.toLowerCase(), 'zl')); });
  if (!h.childNodes.length) d.append(el('p', 'Chưa có SĐT chủ nhà hoặc đầu chủ.', 'phu'));
  h.append(nutBam('Chép tin tư vấn giá', () => { const hong = () => bao('Chưa chép được, thử lại'); navigator.clipboard ? navigator.clipboard.writeText(chuTuVan(k)).then(() => bao('Đã chép, mở Zalo rồi dán gửi đi'), hong) : hong(); })); d.append(h);
  const o = (t, goiY) => { const l = el('label', t), i = el('input'); i.autocomplete = 'off'; i.placeholder = goiY; l.append(i); d.append(l); return i; };
  const nhanTin = o('Chủ nhà nói gì', 'Ví dụ: đồng ý bớt 200 triệu'), gia = quyen === 'admin' ? o('Giá mới (tỷ), để trống nếu chưa đổi', String(n.gia_ty).replace('.', ',')) : null;
  if (gia) gia.inputMode = 'decimal'; else d.append(el('p', 'Chủ đổi giá thì ghi giá mới vào ô trên, admin sẽ sửa giá trên bản đồ.', 'phu'));
  const f = el('div', null, 'hn'), gui = ban => {
    const v = gia ? gia.value.trim().replace(/\s*tỷ$/i, '').replace(',', '.') : ''; if (v && !(/^\d+(\.\d+)?$/.test(v) && +v > 0 && +v < 1000)) { gia.focus(); return bao('Giá mới ghi bằng tỷ, ví dụ 8,5'); }
    f.querySelectorAll('button').forEach(b => b.disabled = true); bao('Đang lưu…', 30000);
    goi('lienHe', n.ma_can, {ghi_chu:nhanTin.value.trim(), gia_ty:v, da_ban:ban, so_sanh:k.reHon.map(g => g.x.ma_can + ':' + g.x.gia_ty).join(';')}).then(g => { nhanGoi(g); bao(ban ? `Đã ghi ${tenGon(n)} đã bán` : `Đã lưu. Sẽ nhắc lại sau ${HAN_NHAC} ngày, hoặc sớm hơn nếu có căn mới rẻ hơn`, 6000); }, e => { f.querySelectorAll('button').forEach(b => b.disabled = false); bao('Chưa lưu được: ' + e.message, 8000); });
  };
  f.append(nutBam('Đã liên hệ chủ, lưu lại', () => gui(false), 'chinh')); if (quyen === 'admin') f.append(nutHaiNhip('Nhà đã bán', 'Bấm lần nữa để xác nhận', () => gui(true)));
  d.append(f); return d;
}
function khungSoSanh(n) {
  const k = xetNhac(n), d = el('details', null, 'ss'); d.append(el('summary', 'So sánh giá, tư vấn chủ nhà'));
  if (k.ly.length) { d.open = true; const u = el('ul'); k.ly.forEach(t => u.append(el('li', t))); d.append(u); }
  d.append(thanSoSanh(k)); return d;
}
function bangNhac() {
  const ds = canGoi(), den = ds.filter(k => k.ly.length).sort((a, b) => (a.han || 0) - (b.han || 0)), chua = ds.filter(k => !k.ly.length).sort((a, b) => a.han - b.han), o = [];
  o.push(el('p', den.length ? `${den.length} căn cần gọi lại chủ nhà để tư vấn giá.` : ds.length ? 'Hôm nay chưa có căn nào cần gọi lại chủ nhà.' : 'Bạn chưa có nhà nào đang bán trên bản đồ.'));
  const muc = (k, mo) => {
    const d = el('div', null, 'can'), h = el('h3'), t = el('details'), n = k.n;
    h.append(nutBam(`${tenGon(n)}, ${giaChu(n)}`, () => toiCan(n), 'ten')); d.append(h);
    if (k.ly.length) { const u = el('ul'); k.ly.forEach(x => u.append(el('li', x))); d.append(u); } else d.append(el('p', `Nhắc vào ngày ${k.han.toLocaleDateString('vi-VN')}`));
    t.open = mo; t.append(el('summary', 'Bảng so sánh và ghi nhận liên hệ'), thanSoSanh(k)); d.append(t); return d;
  };
  if (ds.length) o.push(el('p', `Màu khung giá trên bản đồ: tím là sắp tới hoặc quá hạn ${HAN_NHAC} ngày chưa bán được, càng đậm càng gần, mở thẻ nhà để xem lý do; cam là có căn tương tự rẻ hơn (diện tích lệch tối đa 10%, cùng số tầng, cùng xe hơi hay xe máy); đỏ là căn Hot, có dấu ★ là đã đạt đủ 100% tiêu chí; trắng là bình thường.`));
  o.push(...den.map((k, i) => muc(k, i === 0)));
  if (chua.length) o.push(el('p', 'Chưa tới hạn:'), ...chua.map(k => muc(k, false)));
  return o;
}
// ---- Soan mo ta theo form dang tin: dong tom tat, tieu de in dam, Dac diem, Uu diem, Loi ich. Chi dung chu va so co trong tin, tin goc giu nguyen ----
const dam = t => t.normalize('NFD').replace(/[A-Za-z0-9]/g, c => { const k = c.charCodeAt(0); return String.fromCodePoint(k < 58 ? 0x1D7CE + k - 48 : k < 91 ? 0x1D468 + k - 65 : 0x1D482 + k - 97); });
const hoaDau = t => t && t[0].toUpperCase() + t.slice(1), hoaTen = t => t.toLowerCase().replace(/(^|[\s(-])(\p{L})/gu, (_, a, b) => a + b.toUpperCase());
function chuThuong(c) { // cau viet hoa het -> chu thuong, giu hoa cho ten rieng dung sau khu, duong, cong vien...
  const chu = c.match(/\p{L}/gu) || []; if (chu.length < 4 || chu.filter(x => x !== x.toLowerCase()).length < chu.length * .7) return c;
  return c.toLowerCase().replace(/(^|[^\p{L}])(khu(?! vực| dân| phố| đông| vip| an)|đường(?! thông| nhựa| cụt| xe| rộng| trước)|công viên|chợ|phường|quận|trường|bến xe|gần|ngay)\s+(\p{L}[\p{L} ]*)/gu, (_, a, b, d) => a + b + ' ' + d.split(/( (?:công viên|chợ|đường|phường|quận|trường|bến xe) )/).map((x, i) => i % 2 ? x : /^(?:gần|ngay)$/.test(b) && i === 0 ? x : hoaTen(x)).join(''));
}
function tachY(goc, n) { // {uu:[], loi:[], luu:[]}
  const k = {uu:[], loi:[], luu:[]}, SO = '\\d+(?:[.,]\\d+)?', ten = thuong(String(n.dia_chi || '').replace(/^[\d\s./a-z-]*\s/i, '').split(',')[0]).slice(0, 12).trim();
  const MA = `(?:(?:gồm|có|hiện trạng|kết cấu|nhà|tổng)\\s*:?\\s*)*(?:(?:${SO}|một|hai)?\\s*(?:trệt|lầu|lửng|tầng|tấm|pn|phòng ngủ|wc|toilet|nhà vệ sinh)|(?:dt|diện tích|ngang|dài|kích thước)?\\s*:?\\s*${SO}\\s*m?\\s*[x×*]\\s*${SO}\\s*m?|(?:dt|dtcn|diện tích|ngang|dài)\\s*:?\\s*${SO}\\s*m?[2²]?|${SO}\\s*m[2²])(?!\\p{L})`;
  const thongSo = new RegExp(`^(?:${MA}[\\s,+&–-]*)+$`, 'iu'), dauSo = new RegExp(`^(?:${MA}[\\s,+&–-]*)+(?=\\p{L})`, 'iu');
  const gia = /(?:(?:giá|chỉ|còn|mới|bán|nhỉnh|hơn|tầm|khoảng|nhanh|chào|chốt)\s*:?\s*)*\d+(?:[.,]\d+)?\s*(?:t\.?ỷ|t\.?ỉ|ty)(?!\p{L})\s*\d*/giu, giaThue = /(?:giá|(?<!cho )thuê|chỉ)?\s*:?\s*\d+(?:[.,]\d+)?\s*(?:triệu|tr)\d?\s*\/?\s*(?:tháng|th)(?!\p{L})/giu;
  const XAU = /đâm|(?:^|[^\p{L}])cụt|hạn chế|báo trước|vướng|tranh chấp|dính (?:quy hoạch|lộ giới)|nát|xuống cấp|ngập|giấy tay|vi bằng|sổ chung|tóp hậu|chưa hoàn công|(?:^|[^\p{L}])(?:không|chưa)(?!\p{L})|cần sửa|cũ(?!\p{L})|(?:^|\s)cọc\s/iu;
  const LOI = /gần|cách|kết nối|(?:hẻm|đường|hxh)[^,]*(?:thông|xe hơi|rộng)|xe hơi|ô tô|tiện|phù hợp|thích hợp|cho thuê|đầu tư|thu nhập|dòng tiền|đối diện|giáp|(?:^|\s)khu\s|ngay|chợ|trường|siêu thị|kinh doanh (?:đa|mọi|tốt)|ở ngay/iu;
  const them = (loai, c) => {
    c = c.replace(/^[\s,:.–-]+|[\s,:.–-]+$/g, '').replace(/\s+/g, ' '); if (!/\p{L}{2}/u.test(c)) return;
    if (/^(?:Hẻm|Đường|Nhà|Vị|Có|Sân|Phù|Xung|Kết|Chủ|Gần|Xem|Mua|Sổ|Pháp|Hiện|Thích|Khu|Phòng|Không|Tiện|Thuận|Ngay|Cách|Đối|Giáp|Lô|Mặt|Kinh|Xe|Nở|Giảm|Cho|Thang|Ban|Full|Tặng|Cụt|Chưa|Cần|Bao|Dân)(?!\p{L})|^\p{Lu}\p{Ll}+ \p{Ll}/u.test(c)) c = c[0].toLowerCase() + c.slice(1);
    const s = thuong(c), het = [...k.uu, ...k.loi, ...k.luu]; if (het.some(x => thuong(x).includes(s))) return;
    for (const l of ['uu', 'loi', 'luu']) { const i = k[l].findIndex(x => s.startsWith(thuong(x))); if (i >= 0 && s.length - k[l][i].length <= 8) return; if (i >= 0) { k[l][i] = c; return; } }
    k[loai].push(c);
  };
  let ep = '';
  String(goc || '').normalize('NFKC').replace(/[\p{Extended_Pictographic}\uFE0F]/gu, '\n').replace(/\.?\s*(?=(?:đặc điểm|ưu điểm|lợi ích)\s*:)/giu, '\n').split(/\n/).forEach(doan => {
    const nh = doan.match(/^\s*(đặc điểm|ưu điểm|lợi ích)\s*:\s*/i); ep = nh ? {'ư':'uu', 'l':'loi', 'đ':'bo'}[nh[1][0].toLowerCase()] : ''; if (nh) doan = doan.slice(nh[0].length); if (ep === 'bo') return;
    doan.split(/\.\s+|\.{2,}|[;!]|\.$/).forEach(cau => {
      cau = cau.trim(); if (!cau || /facebook|zalo|(?:^|[^\p{L}])(?:lh|sđt|đt|liên hệ|call|hotline)(?!\p{L})|(?:\d[ .]?){9,}|https?:|^\d+$/iu.test(cau)) return;
      if ((cau.match(/(?:^|\s)\d+(?:[.,/]\d+)?(?=\s)/g) || []).length >= 3 && ten && thuong(cau).includes(ten)) return; // dong tom tat
      if (/^(?:cần |chính chủ )?(?:bán|cho thuê)(?: gấp| nhanh)? (?:nhà|mặt bằng|căn hộ|phòng|nguyên căn)/i.test(cau) && (/t\.?ỷ|m[2²]|tháng/i.test(cau) || (ten && thuong(cau).includes(ten)) || /^\D+\d+[a-z]?(?:[./]\d+[a-z]?)*\s+\p{Lu}/u.test(cau))) return; // tieu de
      const hoa = chuThuong(cau) !== cau, y = [];
      cau = cau.replace(gia, ' ').replace(giaThue, ' ');
      (hoa ? cau.split(/\s*,(?!\d)\s*|\s+[–-]\s*|\s*[–-]\s+/) : cau.split(/\s*,(?!\d)\s*/)).forEach(p => {
        if (!hoa && y.length && (/như\s*:?/i.test(y[y.length - 1]) || (/^(?:[\p{Lu}\d][\p{L}\d.]*\s*)+$/u.test(p) && /gần|ngay|khu|chợ|giáp|đối diện|cách/i.test(y[y.length - 1])))) y[y.length - 1] += ', ' + p; else y.push(p);
      });
      const cut = y.some(p => /^(?:hẻm |đường )?cụt$/i.test(p.trim()));
      if (cut) return them('luu', y.join(', ').replace(/^cụt, hẻm/i, 'hẻm cụt'));
      y.forEach(p => {
        p = chuThuong(p.trim()).replace(/^(?:hiện trạng|vị trí|tiện ích|pháp lý)\s*:\s*/i, '').replace(/\s+:/g, ':').trim();
        if (thongSo.test(p) || (laThue(n) && /^(?:(?:toilet|wc|nhà vệ sinh)[^,]*(?:trong|ngoài)|(?:lề|vỉa hè)(?!\p{L}))/iu.test(p))) return; if (!/(?:pn|phòng ngủ|wc|toilet)\s*(?:ở |nằm )?(?:dưới|trệt|tầng|trong|ngoài|riêng|rộng|lớn)/iu.test(p)) p = p.replace(dauSo, m => /^(?:nhà|có)\s*$/i.test(m) ? m : '').trim();
        if (/^(?:thương lượng|tl|(?:quận|huyện|phường|q\.|p\.)\s*[\p{L}\d]+(?: \p{L}+){0,3}|giá|chỉ|bán|còn|nhà|hẻm|đường|hướng [\p{L} ]+|(?:hẻm|đường)(?: trước nhà| rộng)?\s*[\d.,]+\s*m)?$/iu.test(p)) return;
        them(XAU.test(p.replace(/(?:không|chưa)(?: bị| hề)? (?:ngập|vướng|dính|tranh chấp|quy hoạch|lỗi)[^,]*/giu, '')) ? 'luu' : ep || (LOI.test(p) ? 'loi' : 'uu'), p);
      });
    });
  });
  return k;
}
function soanMoTa(n) {
  const xp = tachPhuong(n.phuong || (String(n.dia_chi).match(/phường\s+([^,]+)/iu) || [])[1], n.dia_chi), nayDs = xp?.cu ? phuongNay(xp.cu, n.la, n.ln).filter(m => m !== xp.cu.p) : [], nay = nayDs.length ? 'nay đổi thành ' + noiMoi(nayDs) : '';
  const g = String(n.mo_ta || ''); if (/📍/u.test(g) && /đặc điểm/i.test(g.normalize('NFKC'))) return {form:g.trim() + (nay && !/nay (?:là|đổi|thuộc)/i.test(g.normalize('NFKC')) ? `\nPhường ${tenCu(xp.cu)} cũ, ${nay}.` : ''), luu:[], goc:''}; // da viet san theo form
  const y = tachY(g, n), t = thuong(g.normalize('NFKC')), v = x => String(x ?? '').trim().replace(',', '.').replace(/^(\d+)\.0+$/, '$1'), thue = laThue(n);
  const [p0, q0] = String(n.phuong || '').split(/,\s*/), phuong = (p0 || (String(n.dia_chi).match(/phường\s+([^,]+)/iu) || [])[1] || '').replace(/^phường\s+/i, '').trim(), quan = (q0 || quanTin(String(n.dia_chi || '')) || '').trim(), quanTen = /\d/.test(quan) ? quan : quan.replace(/^(?:quận|huyện)\s+/i, '');
  const dc = String(n.dia_chi || '').split(',')[0].replace(/(?:\s+\d+(?:[.,/]\d+)?){3,}$/, '').trim(), dt = v(n.dien_tich_m2), tang = v(n.so_tang), ng = v(n.ngang), da = v(n.dai), pn = v(n.so_phong_ngu), wc = v(n.so_wc) || (t.match(/(\d+)\s*(?:wc|toilet|nha ve sinh)\b/) || [])[1] || '';
  const gia = thue ? v(n.gia_thue) + ' triệu/tháng' : v(n.gia_ty) + ' tỷ';
  const xau = thuong(y.luu.join(' ')), xt = xeThong(n), thong = xt.thong === 'Thông', cut = xt.thong === 'Cụt', xe = xt.xe === 'Xe hơi';
  const du = dt && tang && ng && da, d1 = [dc.replace(/^\d+[a-z]?(?:\/\d+[a-z]?)+/i, x => x.replace(/\//g, '.')), ...(du ? [dt, tang, ng, da] : [dt && dt + 'm2', tang && tang + ' tầng', ng && da ? `${ng}x${da}` : ng && 'ngang ' + ng]), gia, ...(pn && wc ? [pn, wc] : [pn && pn + 'PN', wc && wc + 'WC']), thong ? 'thông' : cut ? 'cụt' : '', xe && 'xe hơi', phuong && 'phường ' + phuong.toLowerCase(), quan && (/^(?:quận|huyện)/i.test(quan) ? quan : 'quận ' + quan).toLowerCase(), nay && `(${nay})`].filter(Boolean).join(' ');
  const matTien = /(?:^|[.,;]\s*|nha |ban )(?:(?:hai|\d) )?mat tien/.test(t), noi = matTien ? 'mặt tiền' : /kinh doanh/.test(t) && !/khong kinh doanh/.test(t) ? 'kinh doanh' : /lo goc|can goc|goc 2/.test(t) ? 'lô góc' : xe ? 'hẻm xe hơi' : '';
  const cuoi = [noi, phuong && (noi && !/^\d/.test(phuong) ? phuong : 'phường ' + phuong)].filter(Boolean).join(' '), tp = [tang && tang + ' tầng', pn && pn + 'PN'].filter(Boolean).join(' ');
  const dau = dam(`${thue ? 'Cho thuê' : 'Bán'} ${(g.match(thue ? /cho thuê\s+(mặt bằng|căn hộ|phòng trọ)/i : /bán\s+(mặt bằng|căn hộ|phòng trọ)/i) || [, 'nhà'])[1].toLowerCase()} ${quanTen || dc.replace(/^[\d./]+[a-z]?(?:\/\d+[a-z]?)*\s+/i, '')}`.trim()) + (dt ? ` (${dt}${dam('m')}²)` : '') + (tp ? ' ' + dam(tp) : '') + (cuoi ? ', ' + dam(cuoi) : '') + ' - ' + (thue ? gia : v(n.gia_ty) + ' T.ỷ');
  if (!/so hong|so do|so rieng/.test(thuong(y.uu.join())) && /so hong rieng|\bshr\b/.test(thuong(n.phap_ly || ''))) y.uu.push('sổ hồng riêng');
  if (thue && so(n.le_truoc) > 0) y.uu.push(`lề trước nhà ${v(n.le_truoc)}m`); if (thue && n.vi_tri_wc) y.uu.push('toilet ' + (/^cả/i.test(n.vi_tri_wc) ? 'cả trong và ngoài phòng' : n.vi_tri_wc.toLowerCase()));
  const dd = [ng && da && `${ng} x ${da}`, dt && dt + 'm2', tp, n.huong && 'hướng ' + n.huong].filter(Boolean).join(', '), cau = a => hoaDau(a.join(', ')) + '.';
  return {form:[d1, '💎 ' + dau, dd && `📍 Đặc điểm: ${dd}.`, y.uu.length && '🌟 Ưu điểm: ' + cau(y.uu), y.loi.length && '💎 Lợi ích: ' + cau(y.loi)].filter(Boolean).join('\n'), luu:y.luu, goc:g.trim()};
}
// ---- Ban copy de dang tin: bo huong, bo ngang x dai, dien tich so dep, an phan le cua gia, tieu de dam nghieng het, so nha thanh ma tin (moi so cong 1, 9 thanh 0) ----
function dtDep(x) { // so dep: tan cung 6, 8, 9 hoac tong cac chu so chia het cho 9; uu tien len, khong qua 3% va 2m2; cau noi ro 'so ghi' thi giu dung so
  x = so(x); if (!(x > 0)) return ''; const dep = k => /[689]$/.test(k) || k % 9 === 0;
  for (let k = Math.ceil(x); k <= Math.min(x * 1.03, x + 2); k++) if (dep(k)) return String(k);
  for (let k = Math.floor(x); k >= x * .97; k--) if (dep(k)) return String(k);
  return String(Math.round(x));
}
const soNhaGiau = n => (String(n.dia_chi || '').trim().match(/^[A-Za-z]{0,2}\d[\dA-Za-z]*(?:[/.-][\dA-Za-z]+)*(?=[\s,]|$)/) || [''])[0];
const maTin = dc => dc.replace(/[/-]/g, '.').toUpperCase().replace(/\d/g, c => (+c + 1) % 10);
const tieuDeTron = t => t.split('²').map(x => x.normalize('NFKC')).join('²').replace(/D\u0336/g, 'Đ').replace(/d\u0336/g, 'đ').normalize('NFC').replace(/ {2,}/g, ' '); // go kieu chu ve chu thuong
const tieuDeTim = t => tieuDeTron(t).replace(/²/g, '2').toUpperCase(); // tieu de dang tin: chu Viet that, viet hoa cho noi, de Google va mang xa hoi tim thay
const htmlMoTa = t => { const an = x => x.replace(/[&<>]/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;'})[c]), [a, ...b] = t.split('\n'); return `<b><i>${an(tieuDeTron(a))}</i></b>` + b.map(x => '<br>' + an(x)).join(''); };
function chepMoTa(t) { // chep ca ban co dinh dang lan ban chu thuong; may khong ho tro thi chi chu thuong
  const thuongThoi = () => navigator.clipboard.writeText(t); if (!navigator.clipboard) return Promise.reject();
  if (!window.ClipboardItem || !navigator.clipboard.write) return thuongThoi();
  try { return navigator.clipboard.write([new ClipboardItem({'text/plain':new Blob([t], {type:'text/plain'}), 'text/html':new Blob([htmlMoTa(t)], {type:'text/html'})})]).catch(thuongThoi); } catch (e) { return thuongThoi(); }
}
function anGia(t, n) { // an phan le cua gia: 4.8 ty -> 4 TỶ?, 11.8 trieu/thang -> 11 TRIỆU/THÁNG?; muc giam gia va gia cu giu nguyen
  const thue = laThue(n), gt = so(n.gia_thue), chan = x => Math.floor(so(x.normalize('NFKC')) + 1e-9);
  t = t.replace(/([\d𝟎-𝟗]+(?:[.,][\d𝟎-𝟗]+)?)\s*t\.?\s*(?:ỷ|ỉ)(?!\p{L})(?:\s*\d+(?![\d.,]*\s*[\p{L}]))?\s*\??/giu, (x, a) => chan(a) > 0 ? chan(a) + ' TỶ?' : 'dưới 1 TỶ');
  return !thue || !(gt > 0) ? t : t.replace(/([\d𝟎-𝟗]+(?:[.,][\d𝟎-𝟗]+)?)\s*(?:triệu|tr)(?!\p{L})(\s*(?:\/|mỗi|một|1)?\s*tháng)?/giu, (x, a, b) => Math.abs(so(a.normalize('NFKC')) - gt) < .01 ? chan(a) + ' TRIỆU' + (b ? '/THÁNG?' : '?') : x);
}
const SO_M = /(\d+(?:[.,]\d+)?)(?=\s*(?:m(?![\p{L}\d²])|(?:-|–|đến)\s*\d+(?:[.,]\d+)?\s*m(?![\p{L}\d²])))/gu, KHONG_TRUOC = /lộ giới|cách|bên hông|hẻm hông|hẻm sau|hẻm chính|hẻm lớn|hẻm phụ|vỉa hè|hẹp|có lề \d|bản vẽ sổ chỉ|sát nhà trên sổ|sẹc|xẹt|ra (?:hẻm|đường|mặt tiền)|sau nhà|sau có hẻm|nở hậu|ban công|lối đi chung|đầu hẻm rộng/iu, CO_M = new RegExp(SO_M.source, 'iu');
function rongDuong(n) { // be rong duong truoc nha: tin ghi nhieu so thi lay so cao hon
  const ds = String(n.mo_ta || '').normalize('NFKC').normalize('NFC').split(/\.\s+|\n|\.$|\s[–-]\s?|[–]/), laDuong = x => /hẻm|đường|hxh|rộng|đầu chủ/iu.test(x) && !KHONG_TRUOC.test(x), doan = c => c.replace(/\([^)]*\)/g, '').split(/,\s+/);
  const co = c => doan(c).filter(laDuong).flatMap(x => [...x.matchAll(SO_M)].map(m => [so(m[1]), m[1], /trên\s*$/iu.test(x.slice(0, m.index))])).filter(m => m[0] >= 1 && m[0] <= 60).sort((a, b) => b[0] - a[0])[0];
  const cau = ds.filter(c => /(?:đường|hẻm)[^,.:]{0,12} trước nhà/iu.test(c)), khac = ds.filter(c => /(?:hẻm|hxh|đường)(?! trước)[^,]{0,30}\d\s*m(?![\p{L}\d²])/iu.test(c));
  for (const c of [...cau, ...khac]) { const m = co(c); if (m) return (m[2] ? 'trên ' : '') + m[1] + 'm'; }
  return '';
}
function cauDuong(than, n) { // gom moi doan ta duong thanh mot cau, bo nguon "theo so", "dau chu ghi"
  const rong = rongDuong(n), xt = xeThong(n); let tai = false, nho = false;
  const boNguon = p => p.replace(/\s*\(?(?:theo|trên|trong)\s+(?:(?:bản vẽ|sơ đồ|tin|tọa độ|trên|của)\s+)*(?:sổ|đầu chủ|bản vẽ)(?! hồng)(?: năm \d{4})?\)?/giu, '').replace(/\s*(?:và\s+)?đầu chủ (?:ghi|báo)(?: khoảng)?\s*\d+(?:[.,]\d+)?\s*m(?![\p{L}\d²])/giu, '').replace(/đầu chủ (?:ghi|báo)\s*/giu, '');
  const giu = p => {
    p = p.trim(); if (/^(?:sổ (?:ghi|công nhận)|trên sổ|phần (?:sổ )?công nhận|số nhà (?:mới|cũ)|diện tích sổ|mặt hông$)/iu.test(p)) return '';
    let q = p.replace(/^(?:đường|hẻm) trước nhà\s*:\s*/iu, ''); const dau = q !== p;
    if (/xe tải/iu.test(q) && !/tránh/iu.test(q)) tai = true; if (/xe hơi nhỏ|xe hơi mini/iu.test(q)) nho = true;
    q = boNguon(q).replace(/^và\s+|^sơ đồ sổ\s+/iu, '').trim();
    if (/^(?:hẻm|đường)(?: nhựa| xi măng| bê tông)?(?: 2 chiều)? thông(?: (?:2 đầu|tứ hướng|tứ tung|thoáng))?$/iu.test(q) || /^(?:hẻm |đường )?(?:hẻm )?(?:xe hơi|xe tải|xe hơi và xe tải|xe hơi nhỏ)(?: (?:đều )?(?:vào|đậu|đỗ|tới)(?: (?:được|thoải mái))?(?: (?:tới|tận|đến))?(?: (?:nhà|cửa))?(?: được)?)?$/iu.test(q)) return '';
    if (/^(?:khu |hẻm )?(?:(?:vực )?(?:dân trí cao|an ninh|yên tĩnh|sạch sẽ)(?:,? và )?)+$/iu.test(q)) return '';
    if (rong && (/^(?:hẻm|đường|hxh|mặt tiền đường khu dân cư)/iu.test(q) || /^(?:rộng|khoảng \d)/iu.test(q) && dau || /^rộng (?:khoảng )?\d/iu.test(q)) && !KHONG_TRUOC.test(q) && CO_M.test(q)) return '';
    if (dau && /^(?:hẻm|đường)(?! (?:thông )?ra )/iu.test(q)) return '';
    return q;
  };
  let ra = than.map(d => { const m = d.match(/^([^\p{L}\d]*(?:đặc điểm|ưu điểm|lợi ích)\s*:\s*)([\s\S]*?)\.?$/iu); if (!m || /đặc điểm/iu.test(m[1])) return d; const y = m[2].split(/,\s+/).map(giu).filter(Boolean); return y.length ? m[1] + hoaDau(y.join(', ')) + '.' : ''; }).filter(Boolean);
  const xe = xt.xe === 'Xe hơi' ? (tai ? 'xe hơi, xe tải' : nho ? 'xe hơi nhỏ' : 'xe hơi') : xt.xe === 'Xe máy' ? 'xe máy' : '', thong = xt.thong === 'Thông';
  if (!rong && !xe && !thong) return ra;
  // moi can mot cach viet: chon theo dia chi nen bam lai van ra dung cau cu
  let h = 2166136299; for (const c of String(n.dia_chi || '') + n.ma_can) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; const chon = ds => { const x = ds[h % ds.length]; h = Math.imul(h ^ (h >>> 13), 2654435761) >>> 0; return x; };
  const a = rong && xe ? chon([`đường ${rong} ${xe} tới nhà`, `đường trước nhà rộng ${rong}, ${xe} tới tận cửa`, `đường rộng ${rong}, ${xe} ra vào thuận tiện`, `trước nhà là đường ${rong}, ${xe} vào tận nơi`, `mặt đường rộng ${rong}, ${xe} ghé tận cửa`, `lối vào rộng ${rong}, ${xe} tới nhà dễ dàng`, `đường ${rong} sạch thoáng, ${xe} tới tận nhà`, `nhà nằm trên đường ${rong}, ${xe} đi lại thoải mái`, `${xe} tới tận nhà, đường rộng ${rong}`, `đường vào nhà rộng ${rong}, ${xe} tới trước cửa`])
    : rong ? chon([`đường trước nhà rộng ${rong}`, `đường rộng ${rong} sạch thoáng`, `lối vào nhà rộng ${rong}`, `trước nhà là đường ${rong}`]) : xe ? chon([`${xe} tới tận nhà`, `đường ${xe} tới nhà`, `đường trước nhà ${xe} ra vào thuận tiện`, `${xe} ghé tận cửa`, `lối vào thuận tiện, ${xe} tới trước nhà`, `đường sạch thoáng, ${xe} vào tận nơi`]) : '';
  const b = thong ? chon(['đường thông tứ hướng', 'thông ra nhiều ngả, đi đâu cũng tiện', 'đường thông thoáng bốn phía', 'thông nhiều hướng, ra vào linh hoạt', 'đường thông các ngả, di chuyển nhanh gọn', 'đường thông suốt, kết nối nhiều hướng', 'đường thông tứ phía, tiện đi lại', 'thông bốn hướng, đi làm đi chợ đều tiện']) : '';
  const c = chon(['dân trí cao, sạch sẽ, an ninh', 'khu dân trí cao, an ninh và sạch sẽ', 'hàng xóm văn minh, lối xóm sạch sẽ, an ninh tốt', 'an ninh tốt, dân trí cao, môi trường sạch sẽ', 'cư dân văn minh, đường sá sạch đẹp, sống an tâm', 'xóm giềng thân thiện, sạch sẽ, an ninh', 'khu ở yên ổn, sạch đẹp, dân trí cao', 'nếp sống văn minh, sạch sẽ, an ninh', 'không gian sống sạch sẽ, an ninh, dân trí cao', 'dân cư hiền hòa, đường phố sạch, an ninh tốt']);
  const kieu = chon([[[a, b, c]], [[a, b], [c]], [[a], [b, c]], [[c], [a, b]]]), cau = kieu.map(x => hoaDau(x.filter(Boolean).join(', '))).filter(Boolean).join('. ') + '.';
  const i = ra.findIndex(x => /lợi ích\s*:/iu.test(x)); if (i >= 0) ra[i] = ra[i].replace(/^([^:]*:\s*)/u, (_, x) => x + cau + ' '); else ra.push('💎 Lợi ích: ' + cau);
  return ra;
}
function cauKhuVuc(than, n, dau) { // them ten phuong, quan, TP.HCM va phuong moi vao dong Dac diem: chu khach hay go tren Google
  const [p0, q0] = String(n.phuong || '').split(/,\s*/), p = (p0 || (String(n.dia_chi).match(/phường\s+([^,]+)/iu) || [])[1] || '').replace(/^phường\s+/i, '').trim(), q = (q0 || quanTin(String(n.dia_chi || '')) || '').replace(/^(?:quận|huyện)\s+/i, '').trim();
  const x = p && tachPhuong(p0 ? n.phuong : p, n.dia_chi), moi = x?.cu ? phuongNay(x.cu, n.la, n.ln) : [], nay = moi.length === 1 && moi[0] !== p ? ` (nay là phường ${moi[0]})` : '';
  const quan = !q ? '' : /^\d+$/.test(q) ? 'Quận ' + q : /^(?:Bình Chánh|Hóc Môn|Nhà Bè|Củ Chi|Cần Giờ)$/.test(q) ? 'huyện ' + q : q === 'Thủ Đức' ? 'TP Thủ Đức' : 'quận ' + q, m = dau.match(/(CHO THUÊ|BÁN) (MẶT BẰNG|CĂN HỘ|PHÒNG TRỌ|NHÀ)/) || [, 'BÁN', 'NHÀ'];
  if (!p && !quan) return than;
  const c = hoaDau(m[2].toLowerCase()) + ' ' + m[1].toLowerCase() + ' tại ' + [p && 'phường ' + p + nay, quan, 'TP.HCM'].filter(Boolean).join(', '), i = than.findIndex(t => /đặc điểm\s*:/iu.test(t));
  return i < 0 ? ['📍 Đặc điểm: ' + c + '.', ...than] : than.map((t, j) => j === i ? t.replace(/^([^:]*:\s*)/u, (_, a) => a + c + '. ') : t);
}
// Cau noi bo giua moi gioi, khong dua vao bai copy: giam gia, thuong luong, chu can ban, dan khach, hoa hong, hen xem nha, ghi chu can kiem lai
const NOI_BO = new RegExp('(?<!\\p{L})(?:' + [
  'giảm(?! (?:ồn|nóng|xóc|chấn|stress))', '(?:bớt|hạ) (?:giá|thêm|mạnh|nhẹ|lộc|\\d)', 'sập (?:sàn|giá|hầm)', 'giá (?:sốc|sập|rẻ|ngộp|chốt|đầu chủ)', 'rẻ (?:nhất|hơn)', 'cắt lỗ', 'lỗ vốn', 'ngộp', 'kẹt (?:tiền|vốn|bank)', 'vỡ nợ',
  't\\.?l', 'thương lượng', 'thiện chí', '\\d+[.,]?x+ ?(?:tỷ|tỉ|ty|tr|triệu)', '(?:cần|đang) (?:bán )?gấp', 'bán (?:gấp|kín|nhanh gấp)', 'gấp bán', 'chủ (?:\\p{L}+ )?(?:cần|muốn) (?:bán|tiền|ra)',
  'a\\.?c\\.?e', 'a/c(?:/e)?', 'ae', 'anh (?:chị )?em', 'môi giới', 'mg', 'sale', 'ctv', 'cộng tác viên', 'đồng nghiệp', 'đầu chủ', 'chúc', '(?:có|trả|chia) hoa hồng', 'hoa hồng (?:\\d|cao|môi)', 'hh', 'phí (?:mg|môi|hh|hoa)', 'trích (?:hh|hoa|\\d)', 'thưởng (?:nóng|sale|ace|\\d)',
  '(?:dẫn|báo|đưa) khách', 'khách tế nhị', 'tế nhị', 'báo (?:đc|địa chỉ|trước|chủ)', 'hỗ trợ (?:dẫn|ace|24)', 'sớm (?:thu|chốt)', 'chốt', 'nguồn (?:hàng|chính|chủ|ace)', 'độc quyền', 'ký gửi', 'hđ ?(?:mg|kg|trích)', 'pass(?:word)?', 'mật khẩu', 'khóa số', '(?:có |giữ |sẵn )chìa', 'chìa khóa',
  'hẹn', 'gọi trước', 'xem nhà', 'xem trong nhà', 'inbox', 'ib', 'lh', 'liên hệ', 'alo', 'đối chiếu', 'đo lại', 'cần hỏi', 'cần xem thực tế', 'địa chỉ ghi', 'bổ sung hình', 'thêm hình', '(?:còn|có) bớt', 'cập nhật ngày', 'xem thực tế'
].join('|') + ')(?!\\p{L})', 'iu');
function boNoiBo(t) { // bo tung y trong mot dong, giu cac y con lai va viet hoa lai dau cau
  const m = t.match(/^(\P{L}*(?:(?:đặc điểm|ưu điểm|lợi ích)\s*:\s*)?)([\s\S]*)$/iu), cau = m[2].replace(/\s*\(tin ngày[^)]*\)/giu, '').split(/(?<=[.!;])\s+/);
  return m[1] + cau.map(c => {
    const y = c.split(/,\s+/), giu = y.filter(x => !NOI_BO.test(x)); if (giu.length === y.length) return c;
    return giu.length ? hoaDau(giu.join(', ').replace(/[\s,.;!]+$/, '')) + '.' : '';
  }).filter(Boolean).join(' ');
}
function chuCopy(n) {
  const dep = dtDep(n.dien_tich_m2), dt = so(n.dien_tich_m2), dc = soNhaGiau(n), ne = x => x.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
  let d = soanMoTa(n).form.split('\n').map(x => x.trim()).filter(Boolean); const i0 = d.findIndex(x => /💎/u.test(x)); if (i0 > 0) d = d.slice(i0);
  const doiDt = t => t.replace(/(\d+(?:[.,]\d+)?)\/(\d+(?:[.,]\d+)?)(\s*(?:m[2²]|𝒎²))/gu, (x, a, b, c) => dt && Math.abs(so(a) - dt) < .06 ? dep + '/' + dtDep(b) + c.replace('2', '²') : x).replace(/(?<![\d.,/])(\d+(?:[.,]\d+)?)(\s*)(m[2²]|𝒎²)/gu, (x, a, b, c, i, t0) => (dt && !/sổ|công nhận/i.test(t0.slice(Math.max(0, i - 25), i)) && Math.abs(so(a) - dt) < .06 ? dep : a) + b + c.replace('2', '²'));
  const boSo = t => dc.length > 1 && /\D/.test(dc) ? t.replace(new RegExp(`(^|[^\\d.,/])(?:số nhà |nhà số |số )?${[...dc].map(c => /[/.-]/.test(c) ? '[/.-]' : ne(c)).join('')}(?![\\d/]|[.,]\\d)`, 'giu'), '$1').replace(/[/.-]/.test(dc) ? new RegExp(`(hẻm|hxh|ngõ)\\s+${ne(dc.split(/[/.-]/)[0])}(?![\\p{L}\\d]|\\s*m(?!\\p{L})|[.,/]\\d)`, 'giu') : /(?!)/, '$1') : t;
  const HUONG = '(?:đông|tây|nam|bắc)', gon = t => t.replace(/(^|[,.:]\s*)[^,.:]*(?:hướng\s*:|chếch)[^,.(]*(?:\([^)]*\))?/giu, (x, a) => /(?:đông|tây|nam|bắc)/i.test(x) || /hướng\s*:/i.test(x) ? a : x).replace(new RegExp(`(?:(?:nhà|cửa|ban công|mặt tiền)\\s+)?hướng\\s*:?\\s*(?:chính\\s+)?${HUONG}(?:[\\s–-]*${HUONG})*(?!\\s*\\p{L})(?:\\s*\\([^)]*\\))?`, 'giu'), '')
    .replace(/(?:(?:dt|diện tích|kích thước|kt|đất|nhà)\s*:?\s*)?\d+(?:[.,]\d+)?\s*m?\s*[x×*]\s*\d+(?:[.,]\d+)?\s*m?(?![\p{L}\d²])/giu, '').replace(/(?:(?:chiều|bề|nhà|đất)\s+)?(?:ngang|dài)\s*:?\s*(?:rộng|khoảng|gần|hơn)?\s*\d+(?:[.,]\d+)?\s*(?:m(?![\p{L}\d²]))?/giu, '')
    .replace(/(nở hậu[^,.:]*?)\s*:?\s*(?:ngang )?trước \d+(?:[.,]\d+)?\s*m,?\s*(?:ngang )?sau \d+(?:[.,]\d+)?\s*m/giu, '$1').replace(/(?:ngang )?(?:mặt )?(?:trước|sau) \d+(?:[.,]\d+)?\s*m(?![\p{L}\d²])\s*(?=,|\.|nở hậu)/giu, (x, i, t) => /ngang|mặt/i.test(x) ? '' : x).replace(/(nở hậu)(?: khoảng)? \d+(?:[.,]\d+)?\s*m(?![\p{L}\d²])/giu, '$1').replace(/\(\s*\)/g, '').replace(/\s+([,.])/g, '$1').replace(/(?:,\s*){2,}/g, ', ').replace(/(:|\.|^)\s*,\s*/g, '$1 ').replace(/,\s*\./g, '.').replace(/ {2,}/g, ' ').trim();
  const dau = anGia(doiDt(boSo(d[0] || '')), n), than = d.slice(1).map(x => anGia(gon(doiDt(boSo(boNoiBo(x.normalize('NFKC').normalize('NFC'))))), n).replace(/\?(?=[.,])/g, '').replace(/^(\P{L}*)(\p{Ll})/u, (_, a, b) => a + b.toUpperCase())).filter(x => /[\p{L}\d]/u.test(x.replace(/(?:đặc điểm|ưu điểm|lợi ích)\s*:/iu, '')));
  return [tieuDeTim(dau), ...cauKhuVuc(cauDuong(than, n), n, tieuDeTim(dau)), dc && 'Mã tin: ' + maTin(dc)].filter(Boolean).join('\n');
}
function khungMoTa(n) {
  const k = el('section', null, 'mota'), {form, luu, goc} = soanMoTa(n); const dm = el('div', null, 'daumt'); dm.append(el('h2', 'Mô tả')); if (!KHACH) dm.append(nutBam('Copy mô tả', () => { chepMoTa(chuCopy(n)).then(() => bao('Đã copy mô tả, mở nơi cần đăng rồi dán'), () => bao('Chưa copy được, thử lại')); }, 'copymt')); k.append(dm); const c = form.indexOf('💎');
  if (c > 0) k.append(el('p', form.slice(0, c).trim(), 'formmt')); k.append(el('p', form.slice(Math.max(c, 0)), 'formmt dangtin'));
  if (luu.length) k.append(el('p', 'Lưu ý khi tư vấn: ' + luu.join(', ') + '.', 'luumt'));
  if (goc) { const d = el('details'); d.append(el('summary', 'Xem tin gốc'), el('p', goc, 'formmt')); k.append(d); }
  return k;
}
function moTa(n) {
  const v = x => String(x).replace('.', ','), y = [];
  if (n.ngang) y.push(`ngang ${v(n.ngang)} m`); if (n.dai) y.push(`dài ${v(n.dai)} m`); if (n.huong) y.push(`hướng ${n.huong}`);
  const d = y.join(', ');
  return [d && d[0].toUpperCase() + d.slice(1) + '.', n.mo_ta].filter(Boolean).join(' ');
}
// ---- Anh ----
const khoAnh = new Map();
// Moi lan goi may chu deu kem ma cua nguoi dung; ma sai hoac bi khoa thi quay ve man hinh nhap ma
const KHOA_MA = KHACH ? 'ma_khach' : 'ma_vao';
let maVao = ''; try { maVao = localStorage.getItem(KHOA_MA) || ''; } catch (e) {}
function maKhach() { // khach khong nhap ma: may tu giu mot ma ngau nhien de xem lai tin minh da gui
  if (maVao) return;
  maVao = 'KHACH' + [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, '0')).join('').toUpperCase();
  try { localStorage.setItem(KHOA_MA, maVao); navigator.storage?.persist?.(); } catch (e) {}
}
const thuMay = /^(localhost|127\.0\.0\.1)$/.test(location.hostname); // chay thu tren may voi may chu gia lap
const MAY_CHU = thuMay ? location.origin : 'https://script.google.com/macros/s/AKfycbx8nNGugU1TfGqV950tcdXf5IOvLRKz_SXYqwRYAQe4rEV7IIZFBK3o4tzA3ZUWFN4/exec';
const MA_MAY = (() => { // dau rieng cua trinh duyet nay, de moi ma dang nhap chi dung tren mot may
  let m = ''; try { m = localStorage.getItem('ma_may') || ''; if (!/^[0-9a-f]{32}$/.test(m)) { m = [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, '0')).join(''); localStorage.setItem('ma_may', m); navigator.storage?.persist?.(); } } catch (e) { return ''; }
  const u = navigator.userAgent, t = ds => (ds.find(x => x[0].test(u)) || [, ''])[1];
  return m + '|' + [t([[/Zalo/i, 'Zalo'], [/FBA[NV]/, 'Facebook'], [/Edg/, 'Edge'], [/coc_coc/i, 'Cốc Cốc'], [/OPR/, 'Opera'], [/Firefox|FxiOS/, 'Firefox'], [/Chrome|CriOS/, 'Chrome'], [/Safari/, 'Safari']]), t([[/iPhone/, 'iPhone'], [/iPad/, 'iPad'], [/Android/, 'Android'], [/Windows/, 'Windows'], [/Mac/, 'Mac']]), matchMedia('(display-mode: standalone)').matches && 'ứng dụng'].filter(Boolean).join(', ');
})();
async function hoiMay(ten, a) { // credentials omit: khong dinh toi tai khoan Google dang dang nhap
  let t;
  try { t = await (await fetch(MAY_CHU, {method:'POST', credentials:'omit', body:JSON.stringify({ten, ma:maVao, a, ...(!KHACH && {may:MA_MAY})})})).text(); }
  catch (e) { throw new Error('không kết nối được, kiểm tra mạng rồi thử lại'); }
  let k; try { k = JSON.parse(t); } catch (e) { throw new Error('máy chủ Google đang bận, thử lại sau ít phút'); }
  if (k.loi) throw new Error(k.loi);
  return k.ok;
}
// May chu doi so CCCD hoac phan hoi moi cho dung tiep: hoi xong thi goi lai viec dang lam. Thoat thi bo ma
const DOI = {
  CAN_CCCD: {ham: 'ndCccd', td: 'Chụp CCCD để sử dụng', mo: 'Mã đăng nhập gắn với CCCD của bạn. Hệ thống tự đọc số và đối chiếu hai mặt. Hình chỉ dùng để xác nhận người dùng, chỉ admin xem được.', nut: 'Đọc và đối chiếu', hinh: 1, sach: s => s, sai: () => ''},
  CAN_PHAN_HOI: {ham: 'ndPhanHoi', td: 'Góp ý để dùng tiếp 1 tháng', mo: 'Hạn sử dụng của bạn đã hết. Gửi góp ý về phần mềm, tài khoản sẽ tự gia hạn thêm 1 tháng cho mọi thiết bị của bạn.', nhan: 'Phần nào dùng tốt, phần nào khó dùng hoặc còn thiếu?', nut: 'Gửi và dùng tiếp', dai: 1, sach: s => s.trim(), sai: s => s.replace(/\s+/g, ' ').length >= 20 ? '' : 'Bạn viết rõ hơn một chút, ít nhất 20 chữ cái.'}
}, doiGi = e => (/CAN_CCCD|CAN_PHAN_HOI/.exec(e.message) || [])[0];
const docTep = async t => { // hinh thu nho ve JPG cho nhe; video giu nguyen, toi da 20 MB
  let b = t; if (/^image\//.test(t.type) || /\.(heic|heif)$/i.test(t.name)) { let h; try { h = await createImageBitmap(t); } catch (e) { throw new Error('máy này không đọc được hình ' + t.name + ', bạn chụp màn hình lại rồi gửi'); } const c = document.createElement('canvas'), k = Math.min(1, 1800 / Math.max(h.width, h.height)); c.width = Math.round(h.width * k); c.height = Math.round(h.height * k); const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(h, 0, 0, c.width, c.height); b = await new Promise(r => c.toBlob(r, 'image/jpeg', .85)); }
  return new Promise((r, l) => { const d = new FileReader(); d.onload = () => r(d.result.split(',')[1]); d.onerror = () => l(new Error('không đọc được ' + t.name)); d.readAsDataURL(b); });
};
let dangHoi = null;
function hoiThem(loai, gui) {
  const D = DOI[loai]; return dangHoi ||= new Promise((duoc, hong) => {
    const d = el('dialog'), f = el('form'), i = el(D.dai ? 'textarea' : 'input'), l = el('p'), b = el('button', D.nut), t = el('button', 'Dùng mã khác'), h = el('h2', D.td), n = el('label', D.nhan), xong = () => { d.close(); d.remove(); dangHoi = null; };
    d.id = 'hoithem'; if (!D.dai) i.inputMode = 'numeric'; i.autocomplete = 'off'; i.maxLength = D.dai ? 2000 : 15; i.required = !D.hinh; t.type = 'button'; l.setAttribute('role', 'alert'); n.append(i);
    d.style.cssText = 'max-height:calc(100dvh - 24px);overflow:auto;border:0;border-radius:16px;padding:22px;width:min(420px,calc(100vw - 24px));color:#14183a;background:#fff;font:500 15px/1.5 Quicksand,system-ui,sans-serif'; h.style.cssText = 'margin:0 0 8px;font-size:19px'; i.style.cssText = 'display:block;width:100%;box-sizing:border-box;min-height:46px;margin:6px 0 0;padding:8px 12px;border:1px solid #c9cede;border-radius:10px;font:inherit;font-size:18px'; if (D.dai) i.style.cssText += ';min-height:130px;font-size:16px;resize:vertical'; l.style.cssText = 'color:#9c1420;font-weight:600;min-height:22px;margin:8px 0';
    b.style.cssText = 'width:100%;min-height:46px;border:0;border-radius:10px;background:#cc1f2f;color:#fff;font:inherit;font-weight:700;cursor:pointer'; t.style.cssText = 'width:100%;min-height:44px;margin-top:8px;border:1px solid #dfe2ec;border-radius:10px;background:#fff;color:inherit;font:inherit;font-weight:600;cursor:pointer';
    const tep = el('input'), daGui = new Map(), nt = el('label', 'Hình hoặc video minh họa (không bắt buộc, tối đa 5 tệp, mỗi video 20 MB)'); tep.type = 'file'; tep.multiple = true; tep.accept = 'image/*,video/mp4,video/quicktime,video/webm'; tep.style.cssText = 'display:block;width:100%;margin-top:6px;font:inherit'; nt.style.cssText = 'display:block;margin-top:12px'; nt.append(tep);
    const mat = ['Mặt trước CCCD', 'Mặt sau CCCD'].map(x => { const a = el('label', x), c = el('input'), v = el('img'); c.type = 'file'; c.accept = 'image/*'; c.required = true; c.style.cssText = 'display:block;width:100%;margin-top:6px;font:inherit'; a.style.cssText = 'display:block;margin-top:12px;font-weight:600'; v.alt = ''; v.hidden = true; v.style.cssText = 'display:block;max-width:100%;max-height:150px;margin-top:8px;border-radius:8px'; c.onchange = () => { URL.revokeObjectURL(v.src); v.hidden = !c.files[0]; if (c.files[0]) v.src = URL.createObjectURL(c.files[0]); l.textContent = ''; }; a.append(c, v); return [a, c]; });
    const saiTep = () => { const x = [...tep.files], to = x.find(t => /^video\//.test(t.type) && t.size > 20 * 1048576), la = x.find(t => !/^(image|video)\//.test(t.type) && !/\.(heic|heif|mov|mp4)$/i.test(t.name)); return !D.dai ? '' : x.length > 5 ? 'Chỉ chọn tối đa 5 tệp.' : to ? `Video ${to.name} lớn hơn 20 MB, bạn quay ngắn lại.` : la ? `${la.name} không phải hình hay video.` : ''; }; tep.onchange = () => l.textContent = saiTep();
    f.append(h, el('p', D.mo), ...(D.hinh ? mat.map(x => x[0]) : [n]), ...(D.dai ? [nt] : []), l, b, t); d.append(f); document.body.append(d); d.oncancel = e => e.preventDefault(); d.showModal();
    t.onclick = () => { xong(); hong(new Error('MA_SAI')); };
    f.onsubmit = async e => { e.preventDefault(); const s = D.sach(i.value), sai = D.sai(s), st = saiTep(); if (sai) { l.textContent = sai; return i.focus(); } if (st) { l.textContent = st; return; } b.disabled = true; b.textContent = 'Đang lưu…'; l.textContent = ''; t.disabled = true; try { const ds = D.dai ? [...tep.files] : []; for (const [j, x] of ds.entries()) if (!daGui.has(x)) { b.textContent = `Đang gửi tệp ${j + 1}/${ds.length}…`; daGui.set(x, await gui('ndGuiTep', await docTep(x))); } if (D.hinh) { b.textContent = 'Đang đọc hình, khoảng 20 giây…'; const k = await gui(D.ham, await docTep(mat[0][1].files[0]), await docTep(mat[1][1].files[0])), v = el('button', 'Vào'); v.type = 'button'; v.style.cssText = b.style.cssText; v.onclick = () => { xong(); duoc(); }; const dg = (a, c) => { const p = el('p', a + ': '); p.style.cssText = 'margin:8px 0'; p.append(el('strong', c || 'chưa đọc được')); return p; }; f.replaceChildren(el('h2', 'Đã đối chiếu CCCD'), dg('Số CCCD', k.so), dg('Họ tên', k.ten), dg('Ngày sinh', k.ngay_sinh), v); v.focus(); return; }
      b.textContent = 'Đang lưu…'; await gui(D.ham, s, ...(D.dai ? [ds.map(x => daGui.get(x))] : [])); xong(); duoc(); } catch (x) { if (/MA_SAI|hết hạn sử dụng|máy khác/.test(x.message)) { xong(); return hong(x); } l.textContent = 'Chưa gửi được: ' + x.message + '.'; } b.disabled = t.disabled = false; b.textContent = D.nut; };
  });
}
const hoiMk = (h, ...s) => hoiMay(h, s), giuMa = k => { maVao = k.ma; try { localStorage.setItem(KHOA_MA, maVao); } catch (e) {} };
const goiHoi = (ten, a) => hoiMay(ten, a).catch(e => { if (!KHACH && /CAN_MK/.test(e.message)) return MK.then(m => m.caiMatKhau(hoiMk)).then(k => { giuMa(k); return goiHoi(ten, a); }, e => { maVao = ''; throw e; }); const d = !KHACH && doiGi(e); if (!d) throw e; return hoiThem(d, (h, ...s) => hoiMay(h, s)).then(() => goiHoi(ten, a)); });
const goi = (ten, ...a) => (KHACH && maKhach(), goiHoi(ten, a)).catch(e => {
  if (!KHACH && /hết hạn sử dụng|gắn với một máy khác/.test(e.message)) { const m = maVao; khoaTrang(e.message + '.'); try { localStorage.setItem(KHOA_MA, m); } catch (x) {} } // giu ma: gia han xong mo lai la vao duoc
  if (!/MA_SAI/.test(e.message)) throw e;
  if (!KHACH) khoaTrang(maVao ? 'Mã không đúng hoặc đã bị khóa. Nếu bạn vừa đổi mật khẩu ở máy khác thì nhập mật khẩu mới.' : '');
  throw new Error('mã không đúng hoặc đã bị khóa');
});
function khongQuyen() { // ma dung nhung khong du quyen cho trang nay: giu ma, chi duong sang trang khac
  nha = []; cho = []; dong(); ve(true); veCho();
  const a = el('a', quyen === 'khach' ? 'Mở trang chính' : 'Mở trang xem nhà'); a.href = quyen === 'khach' ? './' : 'agent';
  $('loima').replaceChildren(quyen === 'khach' ? 'Mã này chưa được cấp quyền xem nhà. ' : 'Mã này không phải mã admin. ', a);
  $('cong').hidden = $('loima').hidden = false; $('vao').disabled = false; $('vao').textContent = 'Vào';
}
function khoaTrang(t) {
  maVao = ''; try { localStorage.removeItem(KHOA_MA); } catch (e) {}
  nha = []; cho = []; khoAnh.clear(); if (dangDuyet) moPhieu(false); P.hidden = true; dong(); ve(true); veCho(); $('bangcho').hidden = true; dongAnh(); moBang(false);
  $('bangcho').replaceChildren(); $('bangcho').classList.remove('nd');
  $('cong').hidden = false; $('loima').textContent = t; $('loima').hidden = !t; $('vao').disabled = false; $('vao').textContent = 'Vào'; $('ma').focus();
}
function taiAnh(id) {
  if (!khoAnh.has(id)) { const p = goi('layAnh', id); khoAnh.set(id, p); p.catch(() => khoAnh.delete(id)); }
  return khoAnh.get(id);
}
const canhAnh = new IntersectionObserver(ds => ds.forEach(d => {
  if (!d.isIntersecting) return;
  canhAnh.unobserve(d.target);
  taiAnh(d.target.dataset.id).then(u => { const i = el('img'); i.src = u; i.alt = d.target.getAttribute('aria-label'); d.target.replaceChildren(i); }, () => d.target.textContent = 'Lỗi tải, bấm để thử lại');
}));
// Hinh admin tai ve mang san dau mo, cung kieu chu, co chu va do nghieng voi luc mo hinh lon (#xemanh .dau). File goc khong doi
const khoDau = new Map();
function dongDau(a, u) {
  if (!khoDau.has(a.id)) { const p = veDau(u); khoDau.set(a.id, p); p.then(() => setTimeout(() => khoDau.delete(a.id), 180000), () => khoDau.delete(a.id)); }
  return khoDau.get(a.id);
}
async function veDau(u) {
  await document.fonts.load('700 23px Quicksand', 'Tuấn Hào Nhà Đất').catch(() => {});
  const i = new Image(); i.src = u; await i.decode();
  const w = i.naturalWidth, h = i.naturalHeight, c = el('canvas'), g = c.getContext('2d'), s = Math.max(w, h) / 520, W = 300, H = 190;
  c.width = w; c.height = h; g.drawImage(i, 0, 0);
  g.scale(s, s); g.font = '700 23px Quicksand,"Segoe UI",sans-serif'; g.textAlign = 'center'; g.fillStyle = 'rgba(255,255,255,.42)'; g.strokeStyle = 'rgba(0,0,0,.22)'; g.lineWidth = .7;
  const nx = Math.ceil(w / s / W / 2) + 1, ny = Math.ceil(h / s / H / 2) + 1;
  for (let y = -ny; y <= ny; y++) for (let x = -nx; x <= nx; x++) { g.save(); g.translate(w / s / 2 + x * W, h / s / 2 + y * H); g.rotate(-24 * Math.PI / 180); g.fillText('Tuấn Hào Nhà Đất', 0, 5); g.strokeText('Tuấn Hào Nhà Đất', 0, 5); g.restore(); }
  const r = c.toDataURL('image/jpeg', .92); c.width = c.height = 0;
  if (r.length < 1000) throw new Error('không đóng dấu được hình');
  return r;
}
// Tai het hinh nha: dien thoai mo bang chia se (Luu n hinh vao Anh), may tinh luu tung file vao Downloads
async function taiHet(n, ds, nut) {
  const ten = String(n.dia_chi || n.ma_can).split(',')[0].replace(/[\\/:*?"<>|]+/g, '-').trim(); let xong = 0, sau = `Tải hết ${ds.length} hình`; const dau = TRANG === 'admin' && quyen === 'admin';
  nut.disabled = true; dangGui++;
  try {
    const lay = a => taiAnh(a.id).catch(() => taiAnh(a.id)).then(u => dau ? dongDau(a, u) : u).then(u => {
      nut.textContent = `Đang tải ${++xong}/${ds.length}`;
      const [d, b] = u.split(','), kieu = (d.match(/image\/[\w+]+/) || ['image/jpeg'])[0];
      return {b, kieu};
    }).catch(() => null);
    const f = (await Promise.all(ds.map(lay))).map((x, i) => x && new File([Uint8Array.from(atob(x.b), c => c.charCodeAt(0))], `${ten} - ${i + 1}.${x.kieu.slice(6).replace('jpeg', 'jpg')}`, {type:x.kieu})).filter(Boolean);
    const thieu = ds.length - f.length, them = thieu ? `, ${thieu} hình bị lỗi, bạn bấm lại để tải tiếp` : '';
    if (!f.length) return bao('Không tải được hình, kiểm tra mạng rồi thử lại');
    if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({files:f})) {
      try { await navigator.share({files:f}); if (thieu) bao(`Đã tải ${f.length} hình${them}`, 8000); }
      catch (e) { if (e.name === 'NotAllowedError') { sau = 'Bấm lần nữa để lưu'; bao(`Đã tải xong ${f.length} hình, bấm lần nữa để lưu vào máy`, 8000); } else if (e.name !== 'AbortError') throw e; } // mang cham: dien thoai doi cham lai moi cho luu
      return;
    }
    for (const x of f) { const a = el('a'); a.href = URL.createObjectURL(x); a.download = x.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); await new Promise(k => setTimeout(k, 250)); }
    bao(`Đã tải ${f.length} hình vào thư mục Tải xuống${them}`, 8000);
  } catch (e) { bao('Không lưu được hình: ' + e.message, 8000); }
  finally { dangGui--; nut.disabled = false; nut.textContent = sau; }
}
function khungAnh(n, [loai, ten]) {
  const k = el('section', null, 'anh'), l = el('div', null, 'luoi'), ds = (n.anh || []).filter(a => a.loai === loai);
  k.dataset.loai = loai; k.tabIndex = -1; k.onpointerdown = () => mucDan = {n, loai};
  ds.forEach((a, i) => {
    const b = el('button', 'Đang tải…'); b.type = 'button'; b.dataset.id = a.id; b.setAttribute('aria-label', `${ten} ${i + 1}`);
    b.onclick = () => xemAnh(ds, i); l.append(b); canhAnh.observe(b);
  });
  if (loai === 'nha' && ds.length) { const t = el('button', `Tải hết ${ds.length} hình`, 'doclai taihet'); t.type = 'button'; t.onclick = () => taiHet(n, ds, t); l.append(t); }
  if (quyen !== 'admin') { if (!ds.length) l.append(el('span', loai === 'so' && !n.cua_toi ? 'Chỉ admin và người nhập căn này xem được' : 'Chưa có')); k.append(el('h2', ten + (ds.length ? ` (${ds.length})` : '')), l); return k; }
  const nh = el('label', '+ Thêm ảnh'), f = el('input'); f.type = 'file'; f.accept = 'image/*'; f.multiple = true; f.setAttribute('aria-label', 'Thêm ' + ten.toLowerCase());
  f.onchange = () => themAnh(n, loai, [...f.files]); nh.append(f); l.append(nh);
  if (loai === 'so' && ds.length) { const d = el('button', 'Đọc lại hình sổ', 'doclai'); d.type = 'button'; d.onclick = () => { d.disabled = true; docLaiSo(n).finally(() => d.disabled = false); }; l.append(d); }
  k.append(el('h2', ten + (ds.length ? ` (${ds.length})` : '')), l); return k;
}
// VN-2000 -> WGS84: do dan nguoc ham vn2000, hoi tu sau vai vong
function tuVn2000(x, y) {
  let la = x / 110600, ln = 105.75 + (y - 5e5) / 109300;
  for (let i = 0; i < 12; i++) { const [a, b] = vn2000(la, ln); la += (x - a) / 110600; ln += (y - b) / 109300; }
  return [la, ln];
}
// Tam thua dat tu bang goc ranh tren so. dt: cac dien tich de so (tren so, trong tin). chac: dien tich tinh tu cac goc khop mot trong so do; kin: doc du goc, goc cuoi trung goc dau
function tamSo(kq, dt) {
  if (!kq || !kq.xs || !kq.ys) return null;
  const xs = [...kq.xs], ys = [...kq.ys], giua = a => [...a].sort((p, q) => p - q), g = a => { const s = giua([...new Set(a)]); return (s[(s.length - 1) >> 1] + s[s.length >> 1]) / 2; }; // so giua, it bi keo lech khi doc sai mot goc
  if (xs.length === ys.length && xs.length >= 3) {
    const n = xs.length, x0 = xs[0], y0 = ys[0]; let s = 0, cx = 0, cy = 0;
    for (let i = 0; i < n; i++) { const j = (i + 1) % n, a = xs[i] - x0, b = ys[i] - y0, c = xs[j] - x0, d = ys[j] - y0, k = a * d - c * b; s += k; cx += (a + c) * k; cy += (b + d) * k; }
    const S = Math.abs(s / 2), chac = [].concat(dt).some(d => d > 0 && Math.abs(S - d) <= Math.max(.8, d * .04)), kin = n > 3 && xs[0] === xs[n - 1] && ys[0] === ys[n - 1];
    if (s && (chac || kin)) return {x:x0 + cx / (3 * s), y:y0 + cy / (3 * s), chac, kin};
  }
  return {x:g(xs), y:g(ys), chac:false};
}
// Bang in nho, doc thieu goc: gop cac lan doc, bo so chi thay mot lan, lay giua khung. Khung phai co cung co voi dien tich nha
function tamGan(kqs, dt) {
  const gom = k => {
    const d = new Map(); kqs.forEach(q => new Set(q[k] || []).forEach(v => d.set(v, (d.get(v) || 0) + 1)));
    const a = [...d], l = a.filter(x => x[1] > 1); return (l.length > 2 ? l : a).map(x => x[0]).sort((p, q) => p - q);
  };
  const x = gom('xs'), y = gom('ys'), S = Math.max(0, ...dt); if (x.length < 3 || y.length < 3 || !S) return null;
  const w = x[x.length - 1] - x[0], h = y[y.length - 1] - y[0];
  return w * h >= S * .6 && w * h <= S * 6 ? {x:(x[0] + x[x.length - 1]) / 2, y:(y[0] + y[y.length - 1]) / 2, chac:false, gan:true} : null;
}
const docVn = t => { const m = String(t || '').match(/^\s*(1[12]\d{5}(?:\.\d+)?)\s*,\s*([56]\d{5}(?:\.\d+)?)\s*$/); return m && [+m[1], +m[2]]; };
const dtTin = v => String(v || '').split('/').map(so).filter(x => x > 0), dtSo = ds => ds.map(k => so(k.dien_tich_m2)).filter(x => x > 0);
const XA_SO = 3000; // dien tich khop thi tin bang toa do tren so, tru khi cach ghim dang co qua 3 km
async function nenAnh(file, to = 1600) { // thu ve toi da 1600px de nhe ma van doc duoc chu tren so
  const b = await createImageBitmap(file, {imageOrientation:'from-image'}), t = Math.min(1, to / Math.max(b.width, b.height)), c = el('canvas');
  c.width = Math.round(b.width * t); c.height = Math.round(b.height * t);
  const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(b, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', .8).split(',')[1];
}
let hangGui = Promise.resolve(), dangGui = 0, mucDan = null;
addEventListener('beforeunload', e => { if (dangGui) e.preventDefault(); });
function themAnh(n, loai, files) {
  files = files.filter(f => f.type.startsWith('image/'));
  if (!files.length) return bao('Không có ảnh nào để thêm');
  guiAnh(n, files.map(f => [loai, f]));
}
const timCan = ma => nha.find(x => x.ma_can === ma) || cho.find(x => x.ma_can === ma);
const maDoi = new Map(); // ma tam -> so seri, cho cac luot gui anh con xep hang
async function lanLuot(ds, viec, cung = 5) { // chay toi da 5 viec cung luc cho nhanh ma khong lam nghen may chu
  let i = 0; await Promise.all(Array.from({length:Math.min(cung, ds.length)}, async () => { while (i < ds.length) { const k = i++; await viec(ds[k], k); } }));
}
async function cacManh(f) { // cat hinh thanh 9 manh chong nhau, phong to: bang toa do in nho moi doc duoc
  const b = await createImageBitmap(typeof f === 'string' ? await (await fetch('data:image/jpeg;base64,' + f)).blob() : f, {imageOrientation:'from-image'}), ra = [];
  for (const y of [.25, .5, 0]) for (const x of [.5, .25, 0]) {
    const w = b.width / 2, h = b.height / 2, t = 2000 / Math.max(w, h), c = el('canvas'); c.width = Math.round(w * t); c.height = Math.round(h * t);
    const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(b, b.width * x, b.height * y, w, h, 0, 0, c.width, c.height);
    ra.push(c.toDataURL('image/jpeg', .82).split(',')[1]); c.width = c.height = 0;
  }
  b.close(); return ra;
}
const soNha = t => (String(t || '').match(/\d[\d\p{L}/.-]*/u) || [''])[0].replace(/\./g, '/').toUpperCase();
// Diem tin cay cua mot hinh: trang co dung so nha cua can thi hon trang khac (don tu, trang bia, hinh lan)
const diemSo = (k, dc) => (soNha(dc) && soNha(k.dia_chi) === soNha(dc) ? 4 : 0) + (k.so_thua ? 1 : 0) + (k.so_to ? 1 : 0) + (k.xs ? 1 : 0);
const chonVi = (kqs, dt) => { const vs = kqs.map(k => tamSo(k, dt)).filter(Boolean); return vs.find(x => x.chac) || vs.find(x => x.kin); };
// Chua co bang toa do day du thi cat manh, phong to hai hinh dang tin nhat roi doc lai
async function docManh(hinh, kqs, dt, dc) {
  const them = [], thu = hinh.map((f, i) => [f, kqs[i] ? diemSo(kqs[i], dc) : 0]).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 2);
  for (const [f] of thu) {
    await lanLuot(await cacManh(f), async m => { if (chonVi(them, dt)?.chac || (them.length > 2 && tamGan(them, dt))) return; try { const k = await goi('docSo', m); if (k.xs) them.push(k); } catch (e) {} });
    const v = chonVi(them, dt); if (v) return v; if (tamGan(them, dt)) break;
  }
  return tamGan([...kqs.filter(Boolean), ...them], dt) || tamSo(them[0] || kqs.find(k => k?.xs), dt);
}
const KHOA_SO = 'so_da_doc', soDaDoc = () => { try { return JSON.parse(localStorage.getItem(KHOA_SO)) || []; } catch (e) { return []; } };
// Doc hinh so cua can da co: dien so to, so thua, phuong vao o trong, doi ma tam thanh so seri, dat ghim theo bang VN2000. Tra ve {moi, luuY}
async function docSoCan(c, hinh, im) {
  const kqs = [], ra = [], noi = t => im || bao(t + '. Đừng đóng trang', 120000), cuMa = c.ma_can, tam = /^BT\d+$/i.test(cuMa); let loi = '', trung = '';
  noi(`Đang đọc ${hinh.length} hình sổ: mã căn, số tờ, số thửa, phường`);
  await lanLuot(hinh, async (f, i) => { try { kqs[i] = phuongSo(await goi('docSo', typeof f === 'string' ? f : await nenAnh(f, 3000)), c.dia_chi); } catch (e) { loi = e.message; } });
  const co = kqs.filter(Boolean), hang = [...co].sort((a, b) => diemSo(b, c.dia_chi) - diemSo(a, c.dia_chi)), dt = [...dtSo(co), ...dtTin(c.dien_tich_m2)], tim = k => (hang.find(q => q[k]) || {})[k] || '';
  const seri = tim('seri'), dien = {}; for (const k of ['so_to', 'so_thua', 'phuong']) if (!c[k] && tim(k)) dien[k] = tim(k);
  const ghi = async n => { // ghi tung phan ngay khi doc xong, lo dong trang giua chung van con
    const k = await goi('capSo', c.ma_can, n);
    if (k.ma !== c.ma_can) { maDoi.set(c.ma_can, k.ma); if (dangDuyet === c && O.ma_can.value === c.ma_can) O.ma_can.value = k.ma; c.ma_can = k.ma; ra.unshift('mã căn ' + k.ma); }
    if (k.trung) trung = `số seri ${seri} đã có ở căn khác nên giữ mã ${c.ma_can}`;
  };
  const ve1 = () => { if (cho.includes(c)) veCho(); else { danhGia(nha); ve(); } if (dangChon === c) { const y = $('the').scrollTop; moThe(c); $('the').scrollTop = y; } };
  if ((tam && seri) || Object.keys(dien).length) try {
    await ghi({seri:tam ? seri : '', ...dien});
    for (const k in dien) { c[k] = dien[k]; ra.push(k === 'phuong' ? loaiPhuong(dien[k], c.dia_chi) : {so_to:'số tờ', so_thua:'số thửa'}[k] + ' ' + dien[k]); if (dangDuyet === c && !O[k].value.trim()) O[k].value = dien[k]; }
    ve1();
  } catch (e) { loi = e.message; }
  let v = chonVi(co, dt); if (!v?.chac && co.length && !KHACH) { noi('Đang phóng to bảng tọa độ trên sổ, khoảng 20 giây'); try { v = await docManh(hinh, kqs, dt, c.dia_chi) || v; } catch (e) {} }
  const t = v && tuVn2000(v.x, v.y), xa = t && c.la > 0 ? Math.round(map.distance(t, [c.la, c.ln])) : 0;
  const dung = t && (v.chac ? xa <= XA_SO : !c.vn2000 && ((v.kin && xa <= 300) || (v.gan && xa <= (tam ? 1000 : 50))));
  if (dung) try {
    const td = c.la > 0 ? c.la.toFixed(7) + ', ' + c.ln.toFixed(7) : '';
    await ghi({x:v.x, y:v.y, lat:t[0], lng:t[1]});
    if (dangDuyet === c && O.toado.value === td) O.toado.value = t[0].toFixed(7) + ', ' + t[1].toFixed(7);
    Object.assign(c, {vn2000:v.x.toFixed(2) + ',' + v.y.toFixed(2), la:t[0], ln:t[1], lat:String(t[0]), lng:String(t[1]), theoSo:true});
    ra.push('ghim theo VN2000 trên sổ' + (xa > 1 ? `, dời ${xa} m` : '') + (v.gan ? ' (bảng mờ, có thể lệch vài mét)' : '')); ve1();
  } catch (e) { loi = e.message; }
  if (!loi && !KHACH) try { localStorage.setItem(KHOA_SO, JSON.stringify([...new Set([...soDaDoc(), ...(c.anh || []).filter(a => a.loai === 'so').map(a => a.id)])].slice(-600))); } catch (e) {}
  const luuY = [loi && 'Lỗi khi đọc sổ: ' + loi, trung && 'Lưu ý: ' + trung, !KHACH && t && !dung && !c.vn2000 && `Tọa độ trên sổ chưa dùng vì ${xa > 50 ? `cách ghim ${xa >= 1000 ? (xa / 1000).toFixed(1).replace('.', ',') + ' km' : xa + ' m'}` : 'đọc chưa đủ góc'}${v.chac ? '' : ', diện tích chưa khớp'}, bạn kiểm tra lại`,
    !KHACH && !t && !c.vn2000 && 'Chưa đọc được bảng tọa độ, bạn chụp gần bảng đó rồi thêm vào Hình sổ', seri && !tam && !c.ma_can.startsWith(seri) && `Số seri trên sổ là ${seri}, khác mã căn ${c.ma_can}`, !KHACH && tam && !seri && 'Chưa đọc được số seri sổ, bạn thêm hình trang có số seri'].filter(Boolean);
  return {moi:ra.length ? 'Đọc từ sổ: ' + ra.join(', ') : '', luuY:luuY.join('. ')};
}
const cauSo = k => [k.moi, k.luuY].filter(Boolean).join('. ');
const hinhSoCua = c => Promise.all((c.anh || []).filter(a => a.loai === 'so').map(async a => (await taiAnh(a.id)).split(',')[1]));
// Mo trang admin: can nao da co hinh so ma chua duoc doc (them tu ban cu, dong trang giua chung) thi tu doc bu
let daQuet = false;
// Dien thoai hay giu trang mo nhieu ngay: quay lai trang ma da co ban moi thi tu tai lai, tru khi dang nhap do
const BAN = '20270103-32';
map.attributionControl.setPrefix('Bản ' + BAN.slice(6, 8) + '/' + BAN.slice(4, 6) + BAN.slice(8));
async function xemBan() {
  if (document.hidden || thuMay) return;
  try {
    const b = (await (await fetch('ban.txt?t=' + Date.now(), {cache:'no-store'})).text()).trim();
    if (!/^\d{8}-\d+$/.test(b) || b === BAN || dangGui || dangDocSo || !$('phieu').hidden ) return;
    const [cu, luc] = (sessionStorage.getItem('ban') || '').split(' '); if (cu === b && Date.now() - luc < 60000) return; // vua thu ma may chu con dua ban cu: doi 1 phut
    await Promise.all(['js', 'css'].map(x => fetch('web/ban-do.' + x, {cache:'reload'}))); // code nam o file rieng: lay ban moi truoc roi moi tai lai trang
    sessionStorage.setItem('ban', b + ' ' + Date.now()); location.replace(location.pathname + '?v=' + b + '-' + Date.now());
  } catch (e) {}
}
document.addEventListener('visibilitychange', xemBan); addEventListener('pageshow', xemBan); addEventListener('online', xemBan);
function quetSo() {
  if (daQuet || TRANG !== 'admin' || quyen !== 'admin') return; daQuet = true;
  const da = new Set(soDaDoc()), ds = nha.filter(c => /^BT\d+$/i.test(c.ma_can) && (c.anh || []).some(a => a.loai === 'so' && !da.has(a.id))).sort((a, b) => !!a.vn2000 - !!b.vn2000);
  for (const n of ds) hangGui = hangGui.then(async () => { try { const c = timCan(maDoi.get(n.ma_can) || n.ma_can); if (!c) return; const k = await docSoCan(c, await hinhSoCua(c), true); if (k.moi) bao(`${c.dia_chi}. ${cauSo(k)}`, 15000); } catch (e) {} });
}
function docLaiSo(n) { // nut Doc lai hinh so tren the nha: dung hinh da luu
  dangGui++;
  return hangGui = hangGui.then(async () => {
    try {
      n.ma_can = maDoi.get(n.ma_can) || n.ma_can; const c = timCan(n.ma_can) || n;
      bao(cauSo(await docSoCan(c, await hinhSoCua(c))) || 'Đã đọc lại hình sổ, không có gì mới', 20000);
    } catch (e) { bao('Chưa đọc được sổ: ' + e.message, 9000); } finally { dangGui--; }
  });
}
// Admin luu nha xong thi nhac may chu tao trang cho khach ngay; cho gui xong het anh. Khong nhac duoc thi lich tu dong van lam
let henTrang = 0;
function taoTrang(cho = 4000) {
  if (TRANG !== 'admin' || quyen !== 'admin') return;
  clearTimeout(henTrang);
  henTrang = setTimeout(async () => {
    if (dangGui) return taoTrang();
    try { const r = await goi('taoTrang'); if (r === 'cho') taoTrang(22000); else if (r === 'ok' && $('bao').hidden) bao('Đang tạo trang cho khách, vài phút nữa là chọn gửi được', 7000); } catch (e) {}
  }, cho);
}
function guiAnh(n, ds) { // ds: [loai, File hoac base64]; cac luot gui xep hang noi nhau
  if (!n.ma_can) return bao('Căn này chưa có mã căn trong Sheet nên chưa gắn ảnh được');
  dangGui++;
  return hangGui = hangGui.then(async () => {
    n.ma_can = maDoi.get(n.ma_can) || n.ma_can;
    const hong = []; let xong = 0, loiCuoi = '';
    for (const [loai, f] of ds) {
      const ten = LOAI.find(l => l[0] === loai)[1];
      bao(`Đang gửi ảnh ${xong + hong.length + 1}/${ds.length} vào ${ten}. Đừng đóng trang`, 120000);
      try {
        const b = typeof f === 'string' ? f : await nenAnh(f, loai === 'so' ? 2600 : 1600), a = await goi('luuAnh', n.ma_can, loai, b), c = timCan(n.ma_can) || n;
        khoAnh.set(a.id, Promise.resolve('data:image/jpeg;base64,' + b)); (c.anh ||= []).push(a); xong++; if (dangDuyet === c) veAnhForm(); else if (cho.includes(c)) veCho();
        if (dangChon === c) { const y = $('the').scrollTop; moThe(c); $('the').scrollTop = y; }
      } catch (e) { hong.push(ten); loiCuoi = e.message || 'không đọc được file ảnh'; }
    }
    dangGui--;
    const c = timCan(n.ma_can);
    const hs = ds.filter(([l, f]) => l === 'so' && !docXong.has(f)).map(d => d[1]), tt = c && hs.length ? cauSo(await docSoCan(c, hs)) : '';
    if (c) n.ma_can = c.ma_can;
    const muc = [...new Set(ds.map(d => LOAI.find(l => l[0] === d[0])[1]))].join(', ');
    bao((hong.length ? `Đã lưu ${xong}/${ds.length} ảnh của ${n.ma_can}. Cần thêm lại ${hong.length} ảnh ở ${[...new Set(hong)].join(', ')}. Lỗi: ${loiCuoi}` : `Đã lưu ${xong} ảnh vào ${muc} của ${n.ma_can}`) + (tt && '. ' + tt), hong.length || tt ? 20000 : 5000);
    if (xong && ds.some(d => d[0] === 'nha')) taoTrang(7000);
  });
}
function xemAnh(ds, i) {
  const h = $('xemanh'), nut = (t, c, nhan, f) => { const b = el('button', t, c); b.setAttribute('aria-label', nhan); b.onclick = e => { e.stopPropagation(); f(); }; return b; };
  const di = x => xemAnh(ds, (i + x + ds.length) % ds.length), im = el('img'); im.alt = 'Ảnh ' + (i + 1);
  im.onclick = e => { e.stopPropagation(); h.classList.toggle('to'); };
  h.className = ''; h.hidden = false; h.onclick = dongAnh;
  // Dau mo chi phu tren man hinh trang admin, chi cho hinh nha; file anh goc khong doi nen agent va khach khong thay. Luc admin tai ve thi dongDau() ve dau vao hinh
  let khung = im; if (TRANG === 'admin' && quyen === 'admin' && ds[i].loai === 'nha') { khung = el('div', null, 'dau'); khung.append(im); }
  h.replaceChildren(khung, nut('×', 'x', 'Đóng ảnh', dongAnh), ...(ds.length > 1 ? [nut('‹', 't', 'Ảnh trước', () => di(-1)), nut('›', 'p', 'Ảnh sau', () => di(1))] : []));
  if (ds.length > 1) { const so = el('span', `${i + 1}/${ds.length}`, 'so'); so.setAttribute('role', 'status'); h.append(so); [1, -1].forEach(x => taiAnh(ds[(i + x + ds.length) % ds.length].id).catch(() => {})); } // tai truoc hinh ke ben de vuot khong phai cho
  h.di = ds.length > 1 ? di : null; h.querySelector('.x').focus();
  taiAnh(ds[i].id).then(u => im.src = u, e => bao('Không tải được ảnh: ' + e.message));
}
import('/web/vuot.js?v=1').then(m => m.vuot($('xemanh'), {hinh:() => $('xemanh').firstElementChild, di:x => $('xemanh').di?.(x), duoc:() => { const h = $('xemanh'); return !h.hidden && !!h.di && !h.classList.contains('to'); }})).catch(() => {}); // vuot trai phai doi hinh
function dongAnh() { $('xemanh').hidden = true; $('xemanh').replaceChildren(); }
addEventListener('paste', e => { // dan anh (Ctrl+V) vao can dang mo, dung muc vua bam
  const f = [...(e.clipboardData?.files || [])];
  if (!f.length) return;
  if (dangDuyet) { const m = document.activeElement?.closest?.('#anhform .anh')?.dataset.loai || mucDan?.loai; e.preventDefault(); return m ? themAnh(dangDuyet, m, f) : bao('Bấm vào mục ảnh rồi dán lại'); }
  if (!$('phieu').hidden) { // dang o form Nhap hang
    if (e.clipboardData.types.includes('text/plain')) return;
    e.preventDefault();
    const m = document.activeElement?.closest?.('#anhform .anh')?.dataset.loai || mucForm, a = f.filter(x => x.type.startsWith('image/'));
    return m ? a.length && chonAnh(m, a) : bao('Bấm + Thêm ở mục ảnh cần thêm, hoặc bấm vào tên mục rồi dán lại', 7000);
  }
  if (!dangChon || quyen !== 'admin') return;
  e.preventDefault();
  const loai = document.activeElement?.closest?.('.anh')?.dataset.loai || (mucDan?.n === dangChon && mucDan.loai);
  loai ? themAnh(dangChon, loai, f) : bao('Bấm vào mục Hình sổ, Hình nhà hoặc Hình quy hoạch rồi dán lại', 7000);
});
function xemHet() { const d = hien(); if (d.length) map.fitBounds(d.map(n => [n.la, n.ln]), {padding:[70, 130], maxZoom:17, animate:false}); }
function kichThuoc(n) { // chua co cot ngang/dai thi tach tu "4x12.5"
  const m = String(n.kich_thuoc || '').match(/([\d.,]+)\s*m?\s*[x×*]\s*([\d.,]+)/i) || [];
  const ngang = n.ngang || m[1] || '', dai = n.dai || m[2] || '';
  return {ngang, dai, kich_thuoc:n.kich_thuoc || (ngang && dai ? `${ngang}x${dai}` : '')};
}
function theoSo(n) { // co toa do tren so thi ghim theo so, tru khi lech qua xa (doc sai hoac khac he toa do)
  const v = docVn(n.vn2000), t = v && tuVn2000(...v);
  return t && (!(n.la > 0) || map.distance(t, [n.la, n.ln]) < 300) ? {...n, la:t[0], ln:t[1], theoSo:true} : n;
}
function nhan(ds) {
  const tong = ds.length;
  nha = ds.map(n => theoSo({...n, la:so(n.lat), ln:so(n.lng), ...kichThuoc(n)})).filter(n => Math.abs(n.la) <= 90 && Math.abs(n.ln) <= 180);
  danhGia(nha); nha.forEach(n => n.mo_ta_day_du = moTa(n)); $('timkh').hidden = quyen === 'user'; locKh = null; xepKh?.();
  dong(); veLoc(); ve(); xemHet();
  bao(nha.length < tong ? `${tong - nha.length} căn bị sai tọa độ, chưa hiện được` : `Đã tải ${nha.length} căn`);
}
function nhanGoi(g) { // {quyen, ten, ds: nha da duyet, cho: tin cho duyet hoac tin cua minh}
  quyen = g.quyen; cho = TRANG === 'agent' ? g.cho.filter(n => n.cua_toi) : g.cho; // trang agent: chi hang cua chinh ma dang dung, ke ca ma admin
  if (!KHACH && (quyen === 'khach' || (TRANG === 'admin' && quyen !== 'admin'))) return khongQuyen();
  cho = cho.map(n => theoSo({...n, la:so(n.lat), ln:so(n.lng), ...kichThuoc(n)}));
  $('cong').hidden = true; if (!KHACH) nhan(g.ds); veCho(); return true;
}
const MK = KHACH ? null : import('/web/mat-khau.js?v=1'); MK?.then(m => m.hienAn($('ma')), () => {});
let daMo = false;
function tai() {
  return goi('layDuLieu', 1).then(g => { const vao = nhanGoi(g); if (vao) xemBl(); if (vao && TRANG === 'admin') { if (!daMo) { daMo = true; moCho(true); } setTimeout(quetSo, 2500); } }, e => {
    if (KHACH) return bao('Chưa tải được tin bạn đã gửi: ' + e.message);
    if (!$('cong').hidden) { if ($('loima').hidden) { $('loima').textContent = 'Chưa vào được: ' + e.message; $('loima').hidden = false; } $('vao').disabled = false; $('vao').textContent = 'Vào'; }
    else bao('Không đọc được Sheet: ' + e.message);
  });
}
$('cong').onsubmit = e => {
  e.preventDefault(); const v = $('ma').value.trim(); $('loima').hidden = true;
  if (!v) { $('loima').textContent = 'Bạn chưa nhập mã hoặc mật khẩu.'; $('loima').hidden = false; return $('ma').focus(); }
  $('vao').disabled = true; $('vao').textContent = 'Đang kiểm tra…'; maVao = '';
  hoiMay('ndVao', [v]).then(k => k.ve ? MK.then(m => m.xacMinh(hoiMk, k.ve)) : k).then(k => { maVao = k.ma; MK.then(m => m.giuKhoa(k)); return tai().then(() => { if (!$('cong').hidden) return; $('ma').value = ''; try { localStorage.setItem(KHOA_MA, maVao); navigator.storage?.persist?.(); } catch (e) {} }); },
    e => khoaTrang(/MA_SAI/.test(e.message) ? 'Mã hoặc mật khẩu không đúng, hoặc bạn chưa xác minh xong.' : 'Chưa vào được: ' + e.message + '.'));
};
$('thoat').onclick = () => dangGui ? bao('Đang gửi ảnh, chờ xong rồi thoát') : khoaTrang('');
$('tim').oninput = () => { ve(true); clearTimeout(henTim); henTim = setTimeout(denKetQua, 600); };
$('tim').onkeydown = e => { if (e.key === 'Enter') denKetQua(); };
if (innerWidth > 700) $('tim').placeholder = 'Tìm nhà: 12/5, Lê Lợi, <40m2';
$('cacloc').replaceChildren(...DAI.map(([k, t]) => {
  const d = el('div', null, 'd'), o = (id, g) => { const i = el('input'); i.id = id + k; i.inputMode = 'decimal'; i.autocomplete = 'off'; i.placeholder = g; i.setAttribute('aria-label', `${t} ${g}`); i.oninput = () => ve(); return i; };
  d.append(el('span', t), o('tu-', 'từ'), el('span', '–'), o('den-', 'đến')); return d;
}));
$('moloc').onclick = () => { moQH(false); moBang($('bang').hidden); };
$('xoa').onclick = () => { $('cacloc').querySelectorAll('input').forEach(i => i.value = ''); ve(); };
$('xem').onclick = () => { moBang(false); xemHet(); };
$('tt').onchange = () => { trangThai = $('tt').value; ve(); };
$('loc').onscroll = mui; addEventListener('resize', mui); document.fonts?.ready.then(mui);
$('loc').addEventListener('wheel', e => { if (!e.deltaX && e.deltaY) { $('loc').scrollLeft += e.deltaY; e.preventDefault(); } }, {passive:false});
$('trai').onclick = () => $('loc').scrollBy({left:-300, behavior:'smooth'});
$('phai').onclick = () => $('loc').scrollBy({left:300, behavior:'smooth'});
$('tatca').onclick = () => { if (locKh) { xepKh(); ve(); } xemHet(); };
$('tailai').onclick = tai;
$('vitri').onclick = () => map.locate({setView:true, maxZoom:16});
let toi; map.on('locationfound', e => { toi?.remove(); toi = L.circleMarker(e.latlng, {radius:8, color:'#fff', weight:3, fillColor:'#1a73e8', fillOpacity:1}).addTo(map); });
map.on('locationerror', () => bao('Trình duyệt chưa cho phép lấy vị trí'));
map.on('click', () => { moBang(false); moQH(false); if (dangChon) { dong(); ve(); } });
addEventListener('keydown', e => {
  if (!$('xemanh').hidden) { if (e.key === 'Escape') dongAnh(); else if (e.key === 'ArrowRight') $('xemanh').di?.(1); else if (e.key === 'ArrowLeft') $('xemanh').di?.(-1); return; }
  if (e.key === 'Escape' && !$('phieu').hidden) return moPhieu(false); if (e.key === 'Escape') { moCho(false); moBang(false); moQH(false); } if (e.key === 'Escape' && dangChon) { dong(); ve(); } });

// ---- Nhap hang ----
const P = $('phieu'), O = P.elements, SO = ['gia_ty', 'dien_tich_m2', 'ngang', 'dai', 'so_tang', 'so_phong_ngu', 'so_wc', 'gia_thue', 'le_truoc'];
let trung = '';
function moPhieu(mo) {
  if (mo) { moBang(false); moQH(false); moCho(false); if (dangChon) { dong(); ve(); } }
  else if (dangDuyet) ketDuyet();
  P.hidden = !mo; $('nhap').hidden = mo;
  (mo ? KHACH || dangDuyet ? $('dongphieu') : $('dan') : $('nhap')).focus();
}
// ---- Loai tin: nha ban, cho thue; trang khach suy ra tu dich vu. HOI: yeu cau khong gan voi mot can nha cu the ----
const HOI = ['Tìm mua nhà', 'Tìm thuê nhà', 'Hỗ trợ vay ngân hàng', 'Hỗ trợ giấy tờ nhà đất', 'Đăng ký làm agent'];
let loaiTay = false; // nguoi nhap da tu chon loai thi khong doi theo tin dan
const yeuCau = () => dangSua ? '' : dangDuyet ? dangDuyet.yeu_cau || '' : KHACH ? O.u_yeucau.value : '';
function capLoai() {
  const yc = yeuCau(); if (KHACH) O.loai_tin.value = /thuê/.test(yc) ? 'Cho thuê' : 'Bán';
  const thue = O.loai_tin.value === 'Cho thuê', t = O.trang_thai, i = Math.max(0, t.selectedIndex), moi = thue ? ['Còn trống', 'Đã cho thuê'] : ['Đang bán', 'Đã bán'];
  document.body.classList.toggle('thue', thue); document.body.classList.toggle('hoi', HOI.includes(yc)); document.body.classList.toggle('dk', yc === 'Đăng ký làm agent');
  const qh = KHACH && yc === 'Kiểm tra quy hoạch', doi = qh !== document.body.classList.contains('qhoach'); document.body.classList.toggle('qhoach', qh); if (doi) veAnhForm();
  $('nhandc').textContent = qh ? 'Địa chỉ (số nhà, tên đường)' : 'Địa chỉ nhà (số nhà, hẻm)';
  if (KHACH) $('tieude').textContent = yc === 'Đăng ký làm agent' ? yc : 'Gửi yêu cầu';
  if (t.options[0].value !== moi[0]) { t.replaceChildren(...moi.map(x => new Option(x))); t.selectedIndex = i; }
  $('nhangia').textContent = {'Tìm mua nhà':'Ngân sách (tỷ)', 'Thẩm định giá':'Giá mong muốn (tỷ), nếu có', 'Hỗ trợ vay ngân hàng':'Số tiền cần vay (tỷ)', 'Hỗ trợ giấy tờ nhà đất':'Giá nhà (tỷ), nếu có'}[yc] || 'Giá (tỷ)';
  $('nhanthue').textContent = yc === 'Tìm thuê nhà' ? 'Ngân sách (triệu/tháng)' : 'Giá thuê (triệu/tháng)';
  const g = {'Kiểm tra quy hoạch':'Thêm hình sổ rồi bấm nút đọc sổ để máy tự điền, hoặc tự gõ các ô bên dưới.', 'Thẩm định giá':'Giá tham khảo theo thị trường quanh nhà, không phải chứng thư thẩm định giá.', 'Tìm mua nhà':'Ghi khu vực, ngân sách và nhu cầu, ví dụ số phòng, hẻm xe hơi.', 'Tìm thuê nhà':'Ghi khu vực, ngân sách và nhu cầu, ví dụ để ở hay kinh doanh.', 'Đăng ký làm agent':'Các thông tin này chỉ admin xem, chỉ dùng để xét duyệt agent. Duyệt xong, admin gửi mã vào trang agent qua số điện thoại của bạn.'}[yc] || ''; $('ghidv').textContent = g; $('ghidv').hidden = !g;
  veTang(); goiYDuong();
}
function veTang() { // moi tang mot o dien tich san, gop lai vao o an dt_san
  const k = $('cactang'), n = O.loai_tin.value === 'Cho thuê' ? Math.min(20, Math.ceil(so(O.so_tang.value)) || 0) : 0, cu = {};
  k.hidden = n < 2; if (n < 2) { k.replaceChildren(); return; }
  for (const m of O.dt_san.value.matchAll(/Tầng (\d+): ([\d.,]+)/g)) cu[m[1]] = m[2];
  k.replaceChildren(el('p', 'Diện tích sàn mỗi tầng (m²)'), ...Array.from({length:n}, (_, i) => {
    const l = el('label', i ? 'Tầng ' + (i + 1) : 'Tầng 1 (trệt)'), o = el('input'); o.inputMode = 'decimal'; o.autocomplete = 'off'; o.dataset.tang = i + 1; o.value = cu[i + 1] || '';
    o.oninput = gopTang; l.append(o); return l;
  }));
}
function gopTang() { O.dt_san.value = [...$('cactang').querySelectorAll('input')].filter(o => o.value.trim()).map(o => `Tầng ${o.dataset.tang}: ${o.value.trim()} m²`).join(', '); }
O.loai_tin.onchange = () => { loaiTay = true; capLoai(); }; O.u_yeucau.onchange = capLoai; O.so_tang.addEventListener('input', veTang);
// ---- O cho duyet (admin), Tin cua toi (agent, khach), quan ly nguoi dung (admin) ----
let mucCho = 'tin', maMoi = null, ndDoi = false;
const ndTai = () => { if (ndDoi && ($('bangcho').hidden || mucCho !== 'nguoi')) { ndDoi = false; tai(); } }; // doi so nguoi dung xong thi nap lai the nha
if (TRANG === 'admin') { addEventListener('message', e => { if (e.origin === location.origin && e.data === 'nd-doi') ndDoi = true; }); addEventListener('storage', e => { if (e.key === KHOA_MA && e.newValue && maVao) maVao = e.newValue; }); }
const choDuyet = n => !n.kiem_duyet || n.kiem_duyet === 'Chờ duyệt';
function veCho() {
  const sl = KHACH ? cho.length : cho.filter(choDuyet).length; $('cho').hidden = !quyen || (KHACH && !cho.length);
  $('cho').textContent = (KHACH ? 'Tin của tôi' : 'Chờ duyệt') + (sl ? ` (${sl})` : '');
  const sn = KHACH || !quyen ? 0 : soCanGoi(); $('nhac').hidden = KHACH || !quyen || !nha.length; $('nhac').classList.toggle('co', sn > 0);
  $('nhac').textContent = 'Nhắc gọi chủ' + (sn ? ` (${sn})` : ''); if (sn && $('bangcho').hidden) bao(`Có ${sn} căn cần gọi lại chủ nhà để tư vấn giá`, 6000);
  if (!$('bangcho').hidden) veBangCho();
}
function moCho(mo) {
  $('bangcho').hidden = !mo; if (!mo) { maMoi = null; ndTai(); return; }
  moBang(false); moQH(false); if (dangChon) { dong(); ve(); } veBangCho();
}
$('cho').onclick = () => { if (mucCho === 'nhac' || mucCho === 'khach') mucCho = 'tin'; moCho($('bangcho').hidden); };
$('nhac').onclick = () => { mucCho = 'nhac'; $('bao').hidden = true; moCho(true); };
const nutBam = (t, f, cls) => { const b = el('button', t, cls); b.type = 'button'; b.onclick = f; return b; };
// Doi chieu phuong trong Sheet voi hinh so: chi doc va bao, khong ghi gi
const KHOA_DC = 'doi_chieu_phuong'; let dcKq = {}, dcChay = 0, dcDung = false; try { dcKq = JSON.parse(localStorage.getItem(KHOA_DC)) || {}; } catch (e) {}
const idSo = n => (n.anh || []).filter(a => a.loai === 'so').map(a => a.id);
function soPhuong(n) { // nhom: '' chua doc, khop, cu (so ghi phuong cu cua dung phuong moi dang ghi), khac, trong (Sheet bo trong), mo (khong doc duoc)
  const k = dcKq[n.ma_can]; if (!k || k.i !== idSo(n).join()) return {nhom:''}; if (!k.p) return {nhom:'mo'}; k.p = phuongSo({phuong:k.p}, n.dia_chi).phuong;
  const a = tachPhuong(k.p, n.dia_chi), b = tachPhuong(n.phuong, n.dia_chi); if (!n.phuong) return {nhom:'trong', p:k.p};
  if (a && b ? (a.cu ? a.cu === b.cu : !!b.moi && a.moi === b.moi) : thuong(k.p) === thuong(n.phuong)) return {nhom:'khop', p:k.p};
  return {nhom:(a?.cu && b?.moi && a.cu.moi.includes(b.moi)) || (b?.cu && a?.moi && b.cu.moi.includes(a.moi)) ? 'cu' : 'khac', p:k.p};
}
async function doiChieu() {
  if (dcChay) return; const ds = nha.filter(n => n.ma_can && idSo(n).length && !soPhuong(n).nhom); dcChay = ds.length; dcDung = false; veBangCho();
  await lanLuot(ds, async n => {
    if (dcDung) return; let p = '', hong = 0;
    for (const id of idSo(n)) try { const k = phuongSo(await goi('docSo', (await taiAnh(id)).split(',')[1]), n.dia_chi); if (k.phuong && (!p || tachPhuong(k.phuong, n.dia_chi))) p = k.phuong; if (p && tachPhuong(p, n.dia_chi)) break; } catch (e) { hong++; }
    if (p || !hong) { dcKq[n.ma_can] = {p, i:idSo(n).join()}; try { localStorage.setItem(KHOA_DC, JSON.stringify(dcKq)); } catch (e) {} } // loi mang thi lan sau doc lai
    dcChay--; if (mucCho === 'phuong' && !$('bangcho').hidden) { const y = $('bangcho').scrollTop; veBangCho(); $('bangcho').scrollTop = y; }
  }, 4);
  dcChay = 0; if (mucCho === 'phuong' && !$('bangcho').hidden) veBangCho();
}
function bangPhuong() {
  const co = nha.filter(n => n.ma_can && idSo(n).length), kq = co.map(n => ({n, ...soPhuong(n)})), nhom = t => kq.filter(k => k.nhom === t), con = nhom('').length;
  const o = [el('p', `Đọc tên phường trên hình sổ rồi so với phường đang ghi. Trang chỉ báo chỗ khác, không tự sửa. Có ${co.length} căn có hình sổ, ${nha.length - co.length} căn chưa có.`)];
  if (dcChay) o.push(el('p', `Đang đọc, còn ${con} căn. Đừng đóng trang.`), nutBam('Dừng', () => { dcDung = true; }));
  else if (con) o.push(nutBam(con === co.length ? 'Bắt đầu đối chiếu' : `Đọc ${con} căn còn lại`, doiChieu));
  if (con < co.length) o.push(el('p', `Khớp sổ: ${nhom('khop').length} căn.`));
  [['khac', 'Khác phường trên sổ'], ['cu', 'Sổ ghi tên khác, nhưng cùng một nơi'], ['trong', 'Đang bỏ trống phường'], ['mo', 'Chưa đọc được phường, cần thêm hình trang sổ ghi địa chỉ thửa đất']].forEach(([t, ten]) => {
    const ds = nhom(t); if (!ds.length) return; o.push(el('h3', `${ten} (${ds.length})`));
    ds.forEach(({n, p}) => { const d = el('div', null, 'can'); d.append(nutBam(tenGon(n), () => toiCan(n), 'ten'), el('p', `Đang ghi: ${n.phuong || 'trống'}${p ? '. Sổ ghi: ' + p : ''}`)); o.push(d); });
  });
  return o;
}
function veBangCho() {
  const h = el('header'), ad = TRANG === 'admin', x = nutBam('×', () => moCho(false)); x.setAttribute('aria-label', 'Đóng');
  h.append(el('h2', ad ? 'Quản trị' : KHACH ? 'Tin của tôi' : mucCho === 'khach' ? 'Tìm nhà cho khách' : mucCho === 'nhac' ? 'Nhắc gọi chủ nhà' : 'Hàng chờ duyệt của tôi'), x); const o = [h];
  if (ad) {
    const t = el('div', null, 'tab');
    [['tin', `Chờ duyệt (${cho.length})`], ['khach', 'Tìm cho khách'], ['nhac', `Gọi chủ (${soCanGoi()})`], ['quan', 'Khách quan tâm'], ['phuong', 'Phường'], ['nguoi', 'Người dùng']].forEach(([k, ten]) => { const b = nutBam(ten, () => { mucCho = k; maMoi = null; veBangCho(); ndTai(); }); b.setAttribute('aria-pressed', mucCho === k); t.append(b); });
    o.push(t);
  }
  if (mucCho === 'khach' && !KHACH) o.push(...bangKhach());
  else if (mucCho === 'nhac') o.push(...bangNhac());
  else if (ad && mucCho === 'nguoi') o.push(...bangNguoi());
  else if (ad && mucCho === 'quan') o.push(...bangQuan());
  else if (ad && mucCho === 'phuong') o.push(...bangPhuong());
  else if (!cho.length) o.push(el('p', ad ? 'Không có tin nào chờ duyệt.' : KHACH ? 'Bạn chưa gửi tin nào.' : quyen === 'admin' ? 'Bạn không có hàng nào chờ duyệt. Hàng nhập bằng mã admin lên bản đồ ngay.' : 'Bạn không có hàng nào chờ duyệt.'));
  else cho.slice().reverse().forEach(n => {
    const k = ad ? nutBam('', () => moDuyet(n), 'tin') : el('div', null, 'tin'), dong = (t, c) => t && k.append(el('span', t, c));
    k.append(el('b', n.dia_chi));
    if (!HOI.includes(n.yeu_cau) || n.gia_ty || n.gia_thue) dong([(n.gia_ty || n.gia_thue) && giaChu(n), n.dien_tich_m2 && n.dien_tich_m2 + ' m²', n.kich_thuoc, (n.anh || []).length + ' ảnh'].filter(Boolean).join(', '));
    if (ad) { dong(n.yeu_cau === 'Đăng ký làm agent' ? ['SĐT ' + n.sdt_dau_chu, 'sinh năm ' + n.nam_sinh, n.chung_chi ? 'chứng chỉ ' + n.chung_chi : 'chưa có chứng chỉ', n.cap_nhat].join(', ') : [n.yeu_cau, 'người gửi: ' + (n.yeu_cau ? [n.ten_chu_nha || n.ten_dau_chu || 'khách', n.sdt_chu_nha || n.sdt_dau_chu].filter(Boolean).join(' ') : [n.nguoi_nhap, n.sdt_nguoi_nhap].filter(Boolean).join(' - ')), n.cap_nhat].filter(Boolean).join(', ')); dong(n.trung_ma && 'Trùng số seri sổ với ' + n.trung_ma, 'tta'); }
    else { dong([n.yeu_cau, n.ma_can].filter(Boolean).join(', ')); dong(n.kiem_duyet || 'Đã duyệt', 'tta'); if (n.kiem_duyet === 'Đã trả lời') dong(n.quy_hoach && 'Kết quả quy hoạch: ' + n.quy_hoach, 'ldo'); dong(n.ly_do && (n.kiem_duyet === 'Đã trả lời' ? 'Trả lời: ' : 'Lời nhắn: ') + n.ly_do, 'ldo'); k.querySelectorAll('.ldo').forEach(noiLink); }
    o.push(k);
    if (ad) { const [t, sd] = n.yeu_cau ? [n.ten_chu_nha || n.ten_dau_chu, n.sdt_chu_nha || n.sdt_dau_chu] : [n.nguoi_nhap, n.sdt_nguoi_nhap], z = nutZalo(sd, t, 'Zalo ' + (t || 'người gửi')); if (z) { const d = el('div', null, 'zd'); d.append(z); o.push(d); } }
  });
  const nd = ad && mucCho === 'nguoi', B = $('bangcho'); B.classList.toggle('nd', nd);
  if (nd && !maMoi && B.querySelector('iframe') && !B.querySelector('.maoi')) return B.querySelector('.tab').replaceWith(o[1]); // giu nguyen ho so dang mo trong khung
  B.replaceChildren(...o);
}
function bangNguoi() { // dung chung trang /quanly/#nguoidung nen ho so, quyen, ma va du lieu luon khop
  const o = [], f = el('iframe'); f.src = '/quanly/?nhung=1#nguoidung'; f.title = 'Quản lý người dùng'; f.allow = 'clipboard-write';
  if (maMoi) { const m = el('div', null, 'maoi'), link = new URL(maMoi.quyen, location.href).href; m.append(`Mã của ${maMoi.ten}${maMoi.sdt ? `, gửi tới số ${maMoi.sdt}` : ''}`, el('b', maMoi.ma), nutBam('Chép link và mã', () => { const t = `${link}\nMã: ${maMoi.ma}`; navigator.clipboard ? navigator.clipboard.writeText(t).then(() => bao('Đã chép link và mã'), () => bao('Chưa chép được, bạn ghi tay')) : bao('Chưa chép được, bạn ghi tay'); })); o.push(m); }
  o.push(f); return o;
}
let dangSua = false; // dang sua can da len ban do, dung chung form voi luc duyet
function moSua(n, o) {
  dangSua = true; moDuyet(n); if (dangDuyet !== n) { dangSua = false; return; }
  document.body.classList.add('sua'); if (daBan(n)) O.trang_thai.value = 'Đã bán';
  $('tieude').textContent = 'Sửa ' + n.ma_can; $('luu').textContent = 'Lưu thay đổi';
  if (o) { O[o].scrollIntoView({block:'center'}); O[o].focus(); }
}
function luuSua() {
  const d = dangDuyet, n = layForm(true, true); if (!n) return;
  const nut = $('luu'); nut.disabled = true; bao('Đang lưu…', 30000);
  goi('suaNha', d.ma_can, n).then(g => {
    nut.disabled = false; moPhieu(false); if (!nhanGoi(g)) return; xemCan(g.ma); bao(`Đã lưu thay đổi ${g.ma}`, 5000); taoTrang(7000);
  }, e => { nut.disabled = false; $('bao').hidden = true; loiO(null, 'Chưa lưu được: ' + e.message); });
}
function xemCan(ma) { const m = nha.find(x => x.ma_can === ma); if (!m) return; dangChon = m; ve(); if (dangChon) moThe(m); }
let nhapDo = null; // form dang go do, tra lai sau khi duyet xong
const oForm = () => [...O].filter(e => e.name);
function moDuyet(n) {
  if (dangNen || dangDocSo) return bao('Đang xử lý ảnh trong form nhập, chờ vài giây rồi mở lại');
  nhapDo = oForm().map(e => [e, e.value]); dangDuyet = n; document.body.classList.add('duyet');
  O.loai_tin.value = laThue(n) ? 'Cho thuê' : 'Bán'; O.dt_san.value = ''; O.so_tang.value = ''; capLoai();
  for (const k in TEN_O) O[k].value = n[k] || (k === 'trang_thai' ? O.trang_thai.options[0].value : '');
  for (const k of ['nam_sinh', 'so_cccd', 'chung_chi']) O[k].value = n[k] || '';
  if (O.trang_thai.selectedIndex < 0) O.trang_thai.selectedIndex = 0; veTang();
  [O.quy_hoach.value, O.xn_hot.value] = TACH_XN(n.quy_hoach); chuKyHot = '';
  O.u_xe.value = O.u_thong.value = ''; goiYDuong();
  O.ly_do.value = ''; O.toado.value = n.la > 0 ? n.la.toFixed(7) + ', ' + n.ln.toFixed(7) : '';
  $('tieude').textContent = 'Duyệt ' + n.ma_can; $('luu').textContent = 'Duyệt, đưa lên bản đồ'; $('traloi').hidden = !n.yeu_cau || /^(?:Ký gửi|Đăng ký)/.test(n.yeu_cau); $('traloi').textContent = n.yeu_cau === 'Kiểm tra quy hoạch' ? 'Trả kết quả quy hoạch, không lên bản đồ' : 'Trả lời và chia sẻ cho người gửi'; tuSoan(true);
  loiO(); trung = ''; baoSo(''); veAnhForm(); moPhieu(true); P.querySelector('.than').scrollTop = 0;
}
// Khach tim nha: tu soan cau tra loi tu hang dang co. Ban da sua chu thi khong ghi de
let soanCu = '', henSoan;
const noiLink = e => e.replaceChildren(...e.textContent.split(/(https:\/\/tuanhaonhadat\.github\.io\/[^\s]*)/).map((t, i) => { if (i % 2 === 0) return t; const a = el('a', 'Xem nhà'); a.href = t; a.target = '_blank'; a.rel = 'noopener'; return a; })); // chi noi link cua chinh trang nay
async function tuSoan(moi) {
  const n = dangDuyet; if (moi) soanCu = ''; if (!n || !/^Tìm (?:mua|thuê) nhà$/.test(n.yeu_cau || '')) return;
  try {
    const m = await import('/web/tra-loi.js?v=' + BAN), t = await m.soanTu(BAN, {yeu_cau:n.yeu_cau, mo_ta:O.mo_ta.value, dia_chi:O.dia_chi.value, gia:so(laThue(n) ? O.gia_thue.value : O.gia_ty.value), pn:so(n.so_phong_ngu)});
    if (dangDuyet === n && ['', soanCu.trim()].includes(O.ly_do.value.trim())) O.ly_do.value = soanCu = t;
  } catch (e) { console.error(e); if (moi && dangDuyet === n) bao('Chưa tự soạn được câu trả lời, bạn tự ghi giúp nhé', 6000); }
}
['mo_ta', 'dia_chi', 'gia_ty', 'gia_thue'].forEach(k => O[k].addEventListener('input', () => { if (dangDuyet) { clearTimeout(henSoan); henSoan = setTimeout(tuSoan, 500); } }));
function ketDuyet() {
  dangDuyet = null; dangSua = false; document.body.classList.remove('duyet', 'sua'); if (nhapDo) { O.loai_tin.value = nhapDo.find(x => x[0] === O.loai_tin)[1]; capLoai(); nhapDo.forEach(([e, v]) => e.value = v); } nhapDo = null; capLoai();
  $('tieude').textContent = 'Nhập hàng'; $('luu').textContent = CHU_LUU; loiO(); trung = ''; veAnhForm();
}
function xuLy(viec) {
  const d = dangDuyet; let n = {ly_do:O.ly_do.value.trim()};
  if (viec === 'tu_choi') { if (!n.ly_do) return loiO('ly_do', 'Ghi lý do để người gửi biết cần sửa gì.'); }
  else if (viec !== 'cap_ma') { n = layForm(viec === 'duyet', viec === 'duyet'); if (!n) return; n.ly_do = O.ly_do.value.trim(); if (viec === 'tra_loi') { if (d.yeu_cau === 'Kiểm tra quy hoạch' ? !n.quy_hoach : !n.ly_do) return d.yeu_cau === 'Kiểm tra quy hoạch' ? loiO('quy_hoach', 'Ghi kết quả vào ô Quy hoạch trước.') : loiO('ly_do', 'Ghi câu trả lời vào ô Lời nhắn trước.'); } }
  const nut = [$('luu'), $('traloi'), $('tuchoi'), $('capma')], mo = k => nut.forEach(b => b.disabled = k); mo(true); bao('Đang lưu…', 30000);
  // tra loi: mo bang chia se ngay, luu chay ngam phia sau
  const cs = viec === 'tra_loi' ? import('/web/tra-loi.js?v=' + BAN).then(m => m.chiaSe({el, ten:d.ten_dau_chu, sdt:n.sdt_dau_chu || d.sdt_dau_chu || d.sdt_chu_nha, chu:[d.yeu_cau === 'Kiểm tra quy hoạch' && n.quy_hoach && 'Kết quả kiểm tra quy hoạch: ' + n.quy_hoach, n.ly_do].filter(Boolean).join('\n')})).catch(() => () => {}) : Promise.resolve(() => {});
  goi('duyetNha', d.ma_can, viec, n).then(g => {
    mo(false); moPhieu(false); nhanGoi(g); taoTrang();
    if (g.maCap) { mucCho = 'nguoi'; maMoi = {ten:d.ten_dau_chu, ma:g.maCap, quyen:'agent', sdt:d.sdt_dau_chu}; }
    moCho(true);
    if (viec === 'duyet') { const m = nha.find(x => x.ma_can === g.ma); if (m) map.setView([m.la, m.ln], 17, {animate:false}); }
    bao({duyet:`Đã duyệt ${g.ma}, đã lên bản đồ`, tra_loi:'Đã trả lời người gửi', tu_choi:'Đã từ chối tin này', cap_ma:'Đã tạo mã, bạn gửi link và mã cho người đăng ký'}[viec], 5000);
    cs.then(f => f());
  }, e => { mo(false); $('bao').hidden = true; loiO(null, 'Chưa lưu được: ' + e.message); cs.then(f => f(e.message)); });
}
$('traloi').onclick = () => xuLy('tra_loi'); $('tuchoi').onclick = () => xuLy('tu_choi'); $('capma').onclick = () => xuLy('cap_ma');
function seriTin(t) { // so seri so trong mo ta: 2 chu + 6 hoac 8 so; viet roi thi phai in hoa
  const S = '(\\d{8}|\\d{6})(?!\\d|[ .]\\d)', d = '(?:^|[^\\p{L}\\d])';
  const m = t.match(new RegExp(d + '([a-z]{2})' + S, 'iu')) || [...t.matchAll(new RegExp(d + '([A-Z]{2})[ .]{1,2}' + S, 'gu'))].find(k => !/^(LH|DT|TK|TP)$/.test(k[1]));
  return m ? (m[1] + m[2]).toUpperCase() : '';
}
function toaDo(t) { // "lat, lng" hoac link Google Maps day du
  t = String(t); let m = t.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/) || t.match(/(-?\d{1,3}\.\d{3,})\s*[,;\s]\s*(-?\d{1,3}\.\d{3,})/);
  if (!m) return null;
  let a = +m[1], b = +m[2]; if (a > 100 && b < 24) [a, b] = [b, a];
  return a > 6 && a < 24 && b > 101 && b < 118 ? [a, b] : null;
}
function ketCau(t) {
  if (/BTCT|bê tông cốt thép/i.test(t)) return 'BTCT';
  const m = t.match(/(?:bán\s+)?kiên cố/i); if (m) return /^bán/i.test(m[0]) ? 'Bán kiên cố' : 'Kiên cố';
  return (t.match(/kết cấu\s*:\s*([^\n]+)/i) || [])[1]?.trim();
}
// "3.99 tỷ", "3tỷ990tr", "3 tỷ 99", "giá 3990 triệu" -> chuoi so ty
function giaTin(t) {
  const ds = [];
  for (const m of t.matchAll(/(\d+(?:[.,]\d+)?)\s*(?:tỷ|tỉ|ty)(?!\p{L})(?:[ \t]*(\d{1,3})(?![\d.,]*[ \t]*(?:m|x|×|\*|p|l|t[aầ]|%|\/)|\d)[ \t]*(triệu|tr)?)?/giu)) {
    let g = so(m[1]);
    if (m[2] && !/[.,]/.test(m[1])) g += m[3] ? +m[2] / 1000 : +('0.' + m[2]);
    ds.push([g, t.slice(Math.max(0, m.index - 18), m.index)]);
  }
  for (const m of t.matchAll(/(?:giá|còn)[^\d\n]{0,12}(\d[.,]?\d{3}|[5-9]\d\d)\s*(?:triệu|tr)(?!\p{L})/giu)) ds.push([+m[1].replace(/\D/g, '') / 1000, 'giá']);
  const ro = ds.filter(([, truoc]) => !/(?:giảm|cọc|vay|thuê|lỗ|bớt|thương lượng)[^\p{L}]*$/iu.test(truoc));
  const g = (ro.find(([, x]) => /còn[^\p{L}]*(?:lại)?[^\p{L}]*$/iu.test(x)) || ro.find(([, x]) => /giá/i.test(x)) || ro[0] || [])[0];
  return g ? String(+g.toFixed(3)) : '';
}
const QUAN = ['Bình Tân', 'Tân Phú', 'Tân Bình', 'Gò Vấp', 'Phú Nhuận', 'Bình Thạnh', 'Thủ Đức', 'Bình Chánh', 'Hóc Môn', 'Nhà Bè', 'Củ Chi', 'Cần Giờ'];
function quanTin(t) {
  const m = t.match(/(?:^|[^\p{L}\d])(?:quận|q\.?)\s*(1[0-2]|[1-9])(?!\d)/iu); if (m) return 'Quận ' + m[1];
  const c = thuong(t.normalize('NFC'));
  return QUAN.find(q => { // bo qua "gan Tan Phu", "giap Go Vap"
    const k = thuong(q); for (let i = c.indexOf(k); i >= 0; i = c.indexOf(k, i + 1))
      if (!/[a-z]/.test(c[i - 1] || ' ') && !/[a-z]/.test(c[i + k.length] || ' ') && !/(?:gan|giap|sat|qua|sang|den|ra|duong|cho|ve)[\s:]*$/.test(c.slice(0, i))) return true;
    return false;
  });
}
const goc = x => x.replace(/^\d+[a-z]?(?:[./]\d+[a-z]?)+/i, y => y.replace(/\./g, '/'));
// Duong truoc nha theo tin: "hẻm 2.5m" -> 2.5m; "đường xe máy" -> xe máy. Bo qua "lộ giới 12m", "cách 50m ra mặt tiền"
function duongTin(t) {
  t = String(t || '').normalize('NFKC'); let m;
  const loai = '(?:trước nhà|hiện hữu|nhựa|bê tông|btxm|bt|xi măng|xe hơi|xe tải|ô tô|oto|xe máy|xe ba gác|ba gác|thông|cụt|rộng|khoảng|tầm|gần)';
  for (m of t.matchAll(new RegExp(`(?:^|[^\\p{L}])(?:đường|hẻm|hẽm|ngõ|hxh|hxm)(?:[\\s,:]+${loai})*[\\s,:]*(\\d{1,2}(?:[.,]\\d+)?)\\s*m(\\d{1,2})?(?![\\p{L}\\d²])`, 'giu')))
    if (m[2] !== '2' || parseFloat(m[1]) < 10) return m[1].replace(',', '.') + (m[2] ? '.' + m[2] : '') + 'm'; // "40m2" la dien tich
  m = t.match(/(?:đường|hẻm|hẽm|ngõ)[^\n.;\d]{0,20}?(xe máy|xe hơi|xe tải|ô tô|ba gác)/iu);
  if (m) return m[1].toLowerCase().replace('ô tô', 'xe hơi').replace(/^ba gác/, 'xe ba gác');
  return /(?:^|[^\p{L}])hxm(?!\p{L})/iu.test(t) ? 'xe máy' : /(?:^|[^\p{L}])hxh(?!\p{L})/iu.test(t) ? 'xe hơi' : '';
}
function tachTin(t) {
  // NFKC: doi chu kieu (in dam Unicode) va m² ve chu thuong
  t = t.normalize('NFKC').replace(/\r/g, ''); const o = {}, S = '(\\d+(?:[.,]\\d+)?)', bo = new Set(); // bo: dong da dung het, khong dua vao mo ta
  const dong = t.split('\n').map(d => d.replace(/^[^\p{L}\d+(]+/u, '').trim()).filter(Boolean);
  let m, i, duoiTin = [];
  // Dong tom tat: dia chi, dien tich, so tang, ngang, dai, gia
  const dau = new RegExp(`^(.+?)[\\s,;-]+${S}(?:\\/\\d+(?:[.,]\\d+)?)?\\s*(?:m2|m)?\\s+${S}\\s*(?:tầng|t)?\\s+${S}\\s*m?\\s*(?:x\\s*)?\\s${S}\\s*m?\\s+(\\d+(?:[.,]\\d+)?\\s*(?:tỷ|tỉ|ty).*)$`, 'iu');
  i = dong.findIndex(d => m = d.match(dau));
  if (i >= 0) {
    o.dia_chi = goc(m[1].replace(/^(?:địa chỉ|đ\/?c)\s*:?\s*/i, '')); [o.dien_tich_m2, o.so_tang, o.ngang, o.dai] = m.slice(2, 6); { const tt = m[0].slice(m[1].length).match(/^[\s,;-]+\d+(?:[.,]\d+)?\/(\d+(?:[.,]\d+)?)/); if (tt) o.dien_tich_m2 += '/' + tt[1].replace(',', '.'); } o.gia_ty = giaTin(m[6]); bo.add(i);
    const duoi = m[6].replace(/^\d+(?:[.,]\d+)?\s*(?:tỷ|tỉ|ty)/iu, ' '), pw = duoi.match(/^\s+(\d{1,2})\s+(\d{1,2})(?![\d.,/]|\s*(?:m|tr|%))/iu); if (pw) [o.so_phong_ngu, o.so_wc] = [pw[1], pw[2]];
    const ph = duoi.match(/(?:^|\s)phường\s+(\p{L}[\p{L} ]*?|\d{1,2})(?=\s+(?:quận|q\.?|huyện)(?!\p{L})|\s*[,.;]|\s*$)/iu), qu = duoi.match(/(?:^|\s)(quận|huyện)\s+(\d{1,2}|\p{L}[\p{L} ]*?)(?=\s*[,.;]|\s*$)/iu), hd = x => x.trim().toLowerCase().replace(/(^|\s)(\p{L})/gu, (_, a, b) => a + b.toUpperCase());
    if (ph) o.phuong = hd(ph[1]) + (qu ? ', ' + hd(qu[0]) : ''); duoiTin = [/(?:^|\s)thông(?!\s*(?:tin|thoáng))/i.test(duoi) && 'đường thông', /(?:^|\s)cụt(?!\p{L})/iu.test(duoi) && 'đường cụt', /xe hơi|ô tô|oto/i.test(duoi) && 'đường xe hơi'].filter(Boolean);
  } else {
    i = dong.findIndex(d => m = d.match(/^(?:địa chỉ|đ\/?c|vị trí)\s*:\s*(.+)$/i));
    if (i < 0) i = dong.findIndex(d => m = d.match(/^(?:bán\s+|cho thuê\s+)?(?:gấp\s+)?(?:nhà\s+)?(?:nguyên căn\s+)?((?:số (?:nhà )?)?\d+[a-z]?(?:[./]\d+[a-z]?)*\s+(?!(?:tỷ|tỉ|ty|tr|triệu|m|x|pn|phòng|tầng|lầu|trệt|ngủ|wc|toilet|mặt|căn|sẹc)(?!\p{L}))\p{L}[^\n]*)$/iu));
    if (i >= 0) {
      const d = goc(m[1].replace(/^số (?:nhà )?/i, '')).split(/\s+[-–|]\s+|\s*(?:,|\s)\s*(?=(?:giá|dt|diện tích|ngang|kích thước|\d+(?:[.,]\d+)?\s*(?:m|x|tỷ|tỉ|ty)(?!\p{L})))/iu)[0].replace(/[\s,.;-]+$/, '');
      if (d) { o.dia_chi = d; if (goc(dong[i]).replace(/^[^:]*:\s*/, '').length <= d.length + 2) bo.add(i); }
    }
  }
  const T = dong.join('\n');
  if (o.dia_chi && !quanTin(o.dia_chi)) { const q = quanTin(dong.filter((_, j) => j !== i).join('\n')); if (q) o.dia_chi += ', ' + q; }
  if (!o.gia_ty) { const g = giaTin(T); if (g) o.gia_ty = g; }
  // Tin cho thue: khong co gia ty, va co "cho thue" o dau tin hoac gia theo thang ("15tr/tháng", "15tr5/th")
  const thang = T.match(/(\d+(?:[.,]\d+)?)\s*(?:triệu|tr|củ)\s*(\d)?\s*(?:\/|một|mỗi|hàng|1)?\s*(?:tháng|th)(?!\p{L})/iu);
  if (!/\d\s*(?:tỷ|tỉ|ty)(?!\p{L})/iu.test(T) && (thang || /cho thuê/i.test(dong.slice(0, 2).join(' ')))) {
    o.loai_tin = 'Cho thuê'; delete o.gia_ty;
    const g = thang || T.match(/(?:giá|thuê)[^\d\n]{0,15}(\d+(?:[.,]\d+)?)\s*(?:triệu|tr|củ)(\d)?(?!\p{L})/iu); if (g) o.gia_thue = String(so(g[1]) + (g[2] ? +g[2] / 10 : 0));
    if (m = T.match(/(?:^|[^\p{L}])(?:lề|vỉa hè)[^\d\n]{0,20}(\d+(?:[.,]\d+)?)\s*m(?!\p{L}|2)/iu)) o.le_truoc = m[1].replace(',', '.');
    const w = [...T.matchAll(/(?:wc|toilet|vệ sinh)\s*(?:riêng\s*|nằm\s*|ở\s*|bên\s*)*(trong|ngoài)/giu)].map(x => x[1].toLowerCase()), wt = w.includes('trong'), wn = w.includes('ngoài');
    if (wt || wn) o.vi_tri_wc = wt && wn ? 'Cả trong và ngoài phòng' : wt ? 'Trong phòng' : 'Ngoài phòng';
  }
  // "4x12,5m", "4m2 x 12m" (4,2 m), "ngang 4m dài 12.5m"
  const met = (a, b) => b ? `${a}.${b}` : a.replace(',', '.');
  if (!o.ngang) {
    if (m = T.match(/(?:^|[^\d.,/])(\d{1,2}(?:[.,]\d+)?)(?:\s*m(\d{1,2})?)?\s*[x×*]\s*(\d{1,3}(?:[.,]\d+)?)(?:m(\d{1,2})(?!\d))?/iu)) [o.ngang, o.dai] = [met(m[1], m[2]), met(m[3], m[4])];
    else {
      if (m = T.match(/(?:^|[^\p{L}])ngang\s*:?\s*(\d+(?:[.,]\d+)?)(?:m(\d{1,2})(?!\d))?/iu)) o.ngang = met(m[1], m[2]);
      if (m = T.match(/(?:^|[^\p{L}])dài\s*:?\s*(\d+(?:[.,]\d+)?)(?:m(\d{1,2})(?!\d))?/iu)) o.dai = met(m[1], m[2]);
    }
  }
  if (!o.dien_tich_m2) {
    m = T.match(/(?:diện tích|dt|dtcn|công nhận|cn)[^\d\n]{0,20}(\d+(?:[.,]\d+)?)\s*m(?:2|vuông|\s+vuông)(?!\d|\s*[x×*])/iu);
    if (!m) for (const x of T.matchAll(/(\d+(?:[.,]\d+)?)\s*m(?:2|\s*vuông)(?!\d|\s*[x×*])/giu)) if (!/(?:sàn|dtsd|sử dụng|triệu\/|[x×*])[^\d\n]{0,6}$/iu.test(T.slice(Math.max(0, x.index - 14), x.index))) { m = x; break; }
    if (m) o.dien_tich_m2 = m[1].replace(',', '.');
  }
  // 1 tret 1 lung = 2 tang; khong tinh ham, san thuong; bo dong noi ve quy hoach, xay moi
  const nhaCo = dong.filter(d => !/quy hoạch|được xây|xây được|xây dựng tối đa|cho xây/i.test(d)).join('\n').replace(/(?:dưới|ở)\s+(?:tầng\s+)?trệt/giu, ' ');
  const dem = ten => { const x = nhaCo.match(new RegExp(`(?:^|[^\\p{L}\\d])(?:(\\d+)\\s*)?${ten}(?!\\p{L})`, 'iu')); return x ? +(x[1] || 1) : 0; };
  if (!o.so_tang) {
    const tret = dem('trệt'), tren = dem('lầu') + dem('lửng');
    if (tret) o.so_tang = String(1 + tren);
    else if (m = nhaCo.match(/(\d+)\s*(?:tầng|tấm)(?!\p{L})/iu)) o.so_tang = m[1];
    else if (tren) o.so_tang = String(1 + tren);
    else if (/cấp\s*4/i.test(nhaCo)) o.so_tang = '1';
  }
  if (!o.so_phong_ngu && (m = T.match(/(\d+)\s*(?:pn|phòng\s+ngủ|p\.?\s*ngủ|ngủ)(?!\p{L})/iu) || T.match(/(?:pn|phòng ngủ)\s*:\s*(\d+)/i))) o.so_phong_ngu = m[1];
  if (!o.so_wc && (m = T.match(/(\d+)\s*(?:wc|toilet|nhà vệ sinh|phòng vệ sinh|vệ sinh|phòng tắm)(?!\p{L})/iu))) o.so_wc = m[1];
  if (seriTin(T)) o.ma_can = seriTin(T);
  else if (m = T.match(/mã\s*(?:căn|nhà|hàng|số|tin)?\s*:\s*([a-z]{1,4}\d{2,})/i)) o.ma_can = m[1].toUpperCase();
  dong.forEach((d, j) => {
    const ai = /chủ nhà|chính chủ/i.test(d) && !/đầu chủ/i.test(d) ? 'chu_nha' : 'dau_chu'; // dong ghi ro chu nha thi vao o chu nha, con lai la dau chu
    if (o['sdt_' + ai] || !(m = d.match(/(?:^|[^\d.,])((?:\+?84|0)(?:[ .-]{0,2}\d){9})(?!\d)/))) return;
    o['sdt_' + ai] = m[1].replace(/\D/g, '').replace(/^84/, '0');
    const c = d.replace(m[1], ' ').replace(/(?:đầu chủ|chủ nhà|chính chủ|liên hệ|điện thoại|số|zalo|call|sđt|đt|lh|đc)(?!\p{L})/giu, ' ').replace(/[^\p{L}\s]/gu, ' ').trim().replace(/\s+/g, ' ');
    if (c && c.length <= 30 && c.split(' ').length <= 4) o['ten_' + ai] = c;
    if (!c || o['ten_' + ai]) bo.add(j);
  });
  if (!o.ten_dau_chu && (m = T.match(/(?:facebook|fb)\s*:\s*(\p{Lu}\p{L}*(?: \p{Lu}\p{L}*){1,4})/iu))) o.ten_dau_chu = m[1].split(' ').slice(-2).join(' '); // "Facebook: Nguyễn Văn A" -> "Văn A"
  if (!o.ten_dau_chu) dong.forEach((d, j) => { if (!o.ten_dau_chu && (m = d.match(/^(?:tên\s+)?đầu chủ\s*:?\s*(\p{L}[\p{L} ]{1,29})(?=[,.;\-–\d]|$)/iu))) { o.ten_dau_chu = m[1].trim(); if (m[0].length === d.length) bo.add(j); } });
  if (m = T.match(/hướng\s*(?:nhà|cửa|chính)?\s*:?\s*((?:đông|tây)[ \t-]*(?:nam|bắc)|đông|tây|nam|bắc|đn|đb|tn|tb)(?!\p{L})/iu)) {
    const v = m[1].toLowerCase(), g = {'đn':'Đông Nam', 'đb':'Đông Bắc', tn:'Tây Nam', tb:'Tây Bắc'};
    o.huong = g[v] || v.replace(/[\s-]+/g, ' ').replace(/(^| )(.)/g, (_, a, b) => a + b.toUpperCase());
  }
  const kc = ketCau(T) || (nhaCo.match(/(?:\d+\s*)?trệt(?:[\s,+]*(?:\d+\s*)?(?:lửng|lầu|sân thượng|st)(?!\p{L}))*/iu) || nhaCo.match(/(?:nhà\s+)?cấp 4/i) || [])[0]; if (kc) o.ket_cau = kc.replace(/[\s,;+-]*\d+\s*(?:pn|phòng ngủ|wc|toilet)(?!\p{L})/giu, '').trim();
  // Phap ly, quy hoach: lay ca dong co nhac toi
  const lay = (nhan, tu) => {
    const ds = []; dong.forEach((d, j) => { if (bo.has(j)) return; const n = d.match(nhan); if (n) { ds.push(n[1]); bo.add(j); } else if (tu.test(d)) {
      const y = d.split(/[,.;](?=\s|$)|\s+[-–|]\s+/u), c = y.filter(x => tu.test(x)); ds.push(...c); if (c.length === y.filter(x => x.trim()).length) bo.add(j); } });
    return ds.map(x => x.trim().replace(/[.,;]+$/, '')).filter(Boolean).join('. ');
  };
  const pl = lay(/^(?:pháp lý|giấy tờ)\s*:\s*(.+)$/i, /(?:^|[^\p{L}])(?:shr|sổ (?:hồng|đỏ|riêng|chung)|vi bằng|giấy tay|hoàn công|pháp lý)(?!\p{L})/iu); if (pl) o.phap_ly = pl;
  const qh = lay(/^(?:quy hoạch|qh)\s*:\s*(.+)$/i, /quy hoạch|lộ giới|(?:^|[^\p{L}])qh(?!\p{L})/iu); if (qh) o.quy_hoach = qh;
  if (m = T.match(/lộ giới[^\d\n]{0,20}(\d+(?:[.,]\d+)?)\s*m(?!\p{L}|2|²)/iu)) o.lo_gioi = m[1].replace('.', ',') + ' m';
  if (m = T.match(/(?:^|[^\p{L}])tờ\s*(?:bản đồ\s*)?(?:số\s*)?:?\s*(\d{1,4})(?!\d)/iu)) o.so_to = m[1];
  if (m = T.match(/(?:^|[^\p{L}])thửa\s*(?:đất\s*)?(?:số\s*)?:?\s*(\d{1,5})(?!\d)/iu)) o.so_thua = m[1];
  if (!o.phuong && (m = T.match(/(?:^|[^\p{L}])(?:[Pp]hường|PHƯỜNG|P\.)\s*(\d{1,2}(?!\d)|(?!Ngủ|Khách)\p{Lu}\p{L}*(?: \p{Lu}\p{L}*){0,3})/u))) o.phuong = m[1].replace(/ (?:Quận|Q|Huyện|TP|Tp|Thành [Pp]hố)(?!\p{L}).*$/u, '');
  if (o.phuong && !o.phuong.includes(',') && (m = T.match(/(?:^|[^\p{L}])((?:[Qq]uận|[Hh]uyện) (?:\d{1,2}(?!\d)|\p{Lu}\p{Ll}*(?: \p{Lu}\p{Ll}*){0,2}))/u))) o.phuong += ', ' + m[1][0].toUpperCase() + m[1].slice(1); // phuong cu ghi kem quan
  const dg = duongTin(T); if (dg) o.duong = dg;
  const td = toaDo(T); if (td) o.toado = td.map(x => (+x).toFixed(7)).join(', ');
  if (dong.some(d => /^đã bán(?!\p{L})/iu.test(d))) o.trang_thai = 'Đã bán';
  if (o.loai_tin && dong.some(d => /^đã cho thuê(?!\p{L})/iu.test(d))) o.trang_thai = 'Đã cho thuê';
  const mt = dong.filter((d, j) => !bo.has(j) && !/^(?:kết cấu|hướng(?: nhà| cửa)?|số tầng|tọa độ|toạ độ|diện tích|dt|kích thước|giá(?: bán)?|ngang|dài|(?:số )?phòng ngủ|pn|mã(?: căn| nhà| hàng)?)\s*:/iu.test(d) && !/^(?:wgs\s*84|đã bán)\W*$/iu.test(d)
    && !/^(?:mã\s*(?:căn|nhà)?\s*:?\s*)?[a-z]{2}\d{3,}$/i.test(d) && !/^(?:tọa độ|toạ độ|vị trí)?\W*(?:https?:\S+|\d+\.\d{3,}\s*[,;\s]\s*\d+\.\d{3,})\W*$/iu.test(d));
  const conLai = thuong(mt.join(' ')); duoiTin.filter(x => !conLai.includes(thuong(x).split(' ').slice(1).join(' '))).forEach(x => mt.push(hoaDau(x)));
  if (mt.length) o.mo_ta = mt.map(d => d.replace(/[\s.,;:]+$/, '')).join('. ') + '.';
  return o;
}
const TEN_O = {dia_chi:'địa chỉ', gia_ty:'giá', trang_thai:'tình trạng', ma_can:'mã căn', huong:'hướng', ten_dau_chu:'tên đầu chủ', sdt_dau_chu:'SĐT đầu chủ', ten_chu_nha:'tên chủ nhà', sdt_chu_nha:'SĐT chủ nhà', toado:'tọa độ', dien_tich_m2:'diện tích', ngang:'ngang', dai:'dài', so_tang:'số tầng', so_phong_ngu:'phòng ngủ', so_wc:'toilet', gia_thue:'giá thuê', dt_san:'diện tích sàn', vi_tri_wc:'vị trí toilet', le_truoc:'lề trước nhà', ket_cau:'kết cấu', phap_ly:'pháp lý', so_to:'số tờ', so_thua:'số thửa', phuong:'phường', duong:'đường', lo_gioi:'lộ giới', quy_hoach:'quy hoạch', mo_ta:'mô tả'};
const GOI_Y = $('ketqua').textContent;
let tuDien = {}; // gia tri may da dien; o nao ban da tu sua thi khong ghi de
$('dan').oninput = () => {
  const t = $('dan').value, o = t.trim() ? tachTin(t) : {};
  if (!loaiTay && t.trim()) { O.loai_tin.value = o.loai_tin || 'Bán'; capLoai(); }
  const an = O.loai_tin.value === 'Cho thuê' ? ['gia_ty', ...(so(O.so_tang.value || o.so_tang) >= 2 ? [] : ['dt_san'])] : ['gia_thue', 'dt_san', 'vi_tri_wc', 'le_truoc'];
  for (const k in TEN_O) {
    const mac = k === 'trang_thai' ? O.trang_thai.options[0].value : '', cu = O[k].value;
    if (cu.trim() && cu !== mac && cu !== tuDien[k]) continue;
    O[k].value = o[k] || mac; if (o[k]) tuDien[k] = O[k].value; else delete tuDien[k];
  }
  const co = Object.keys(TEN_O).filter(k => O[k].value.trim() && k !== 'trang_thai'), thieu = Object.keys(TEN_O).filter(k => !O[k].value.trim() && !an.includes(k)); veTang(); goiYDuong();
  $('ketqua').textContent = !t.trim() ? GOI_Y : co.length ? `Đã điền ${co.length} ô. ` + (thieu.length ? `Tin chưa có: ${thieu.map(k => TEN_O[k]).join(', ')}. ` : '') + 'Xem lại trước khi lưu.' : 'Chưa đọc được thông tin nào trong tin này.';
};
// ---- Anh chon san trong form, gui sau khi luu ----
let anhMoi = {so:[], nha:[], quy_hoach:[]}, mucForm = '', dangNen = 0, luotForm = 0;
function veAnhForm() {
  const d = dangDuyet; if (d) return $('anhform').replaceChildren(el('p', [d.yeu_cau, d.trung_ma && 'Trùng số seri sổ với ' + d.trung_ma, 'Người nhập: ' + d.nguoi_nhap + (d.sdt_nguoi_nhap ? ' - ' + d.sdt_nguoi_nhap : '')].filter(Boolean).join('. ')), ...LOAI.map(l => { const k = khungAnh(d, l); k.querySelector('h2').textContent = ({so:'Sổ', nha:'Nhà', quy_hoach:'Quy hoạch'})[l[0]]; return k; }));
  $('anhform').replaceChildren(el('p', 'Hình ảnh'), ...LOAI.filter(l => !KHACH || (l[0] !== 'quy_hoach' && !(l[0] === 'nha' && document.body.classList.contains('qhoach')))).map(([loai, ten]) => {
    const k = el('section', null, 'anh'), l = el('div', null, 'luoi'), nh = el('label', '+ Thêm'), f = el('input');
    k.dataset.loai = loai; k.onpointerdown = () => mucForm = loai;
    f.type = 'file'; f.accept = 'image/*'; f.multiple = true; f.setAttribute('aria-label', 'Thêm ' + ten.toLowerCase());
    f.onchange = () => chonAnh(loai, [...f.files]); nh.append(f); l.append(nh);
    anhMoi[loai].forEach((b, i) => {
      const x = el('button'), im = el('img'); x.type = 'button'; x.title = 'Bỏ ảnh này'; x.setAttribute('aria-label', `Bỏ ${ten.toLowerCase()} ${i + 1}`);
      im.src = 'data:image/jpeg;base64,' + b; im.alt = ''; x.append(im, el('span', '×'));
      x.onclick = () => { anhMoi[loai].splice(i, 1); veAnhForm(); }; l.append(x);
    });
    k.append(el('h3', ({so:'Sổ', nha:'Nhà', quy_hoach:'Quy hoạch'})[loai] + (anhMoi[loai].length ? ` (${anhMoi[loai].length})` : '')), l); return k;
  }));
  if (KHACH && anhMoi.so.length) { const b = el('button', dangDocSo ? 'Đang đọc sổ…' : 'Tự động đọc sổ và điền vào ô'); b.type = 'button'; b.id = 'docnut'; b.disabled = !!dangDocSo; b.onclick = () => { if (anhMoi.so.every(x => daDocSo.has(x))) daDocSo.clear(); docHinhSo(luotForm); }; $('anhform').append(b); }
}
// Up hinh so trong form: may chu doc chu tren hinh roi dien vao o. O nao ban da tu go thi giu nguyen.
const O_SO = {so_to:'số tờ', so_thua:'số thửa', phuong:'phường'}, daDocSo = new Set();
const kqTheo = new Map(); let kqSo = []; // ket qua doc tung hinh so trong form: dien tich va bang toa do co the nam o hai trang
let dangDocSo = 0, coTuSo = {}, vnSo = null, seriSo = '', choDoc = 0, docXong = new Set(); // vnSo: toa do lay tu so, kem gia tri da dien vao o
const anhDoc = new Map(); // ban net hon cua hinh so, chi de may doc chu
function dienToaDo(kq, san) {
  const v = typeof san === 'object' ? san : tamSo(kq, [...dtSo(kqSo), ...dtTin(O.dien_tich_m2.value)]); if (!v || (vnSo && (vnSo.chac || !(v.chac || (v.gan || v.kin) && !vnSo.tot)))) return;
  const t = tuVn2000(v.x, v.y), cu = toaDo(O.toado.value), o = O.toado.value;
  if (cu && map.distance(t, cu) > (v.chac ? XA_SO : 300)) { vnSo = vnSo || {xa:Math.round(map.distance(t, cu)), v:''}; return; }
  if (!v.chac && o.trim() && o !== tuDien.toado && !(vnSo && o === vnSo.gt)) { vnSo = {giu:true, v:''}; return; } // so doc chua chac thi giu cho ban da chon
  O.toado.value = t[0].toFixed(7) + ', ' + t[1].toFixed(7); delete tuDien.toado;
  vnSo = {gt:O.toado.value, v:v.x.toFixed(2) + ',' + v.y.toFixed(2), chac:v.chac, tot:v.gan || v.kin};
}
function baoSo(t) { let p = $('docso'); if (!p) { p = el('p'); p.id = 'docso'; p.setAttribute('role', 'status'); $('anhform').after(p); } p.textContent = t; p.hidden = !t; }
// Trang khach: dua so lieu tren so vao cac o khach thay, chi dien o dang trong
let daDien = new Set();
function dienKhach(kq) {
  const d = (k, v, ten) => { if (v && !O[k].value.trim()) { O[k].value = v; daDien.add(ten); } }, qh = document.body.classList.contains('qhoach');
  if (kq.dia_chi) {
    kq.dia_chi = kq.dia_chi.replace(/[\s,]+(?:khu\s*phố|kp|tổ(?:\s*dân\s*phố)?|ấp)\.?\s*\d+[\p{L}]?(?=\s*(?:,|$))/giu, '');
    const m = kq.dia_chi.match(/^(?:số\s*(?:nhà\s*)?)?(\d[\p{L}\d/.-]*)[\s,]+(?:đường\s+)?(.+)$/iu);
    if (qh) d('dia_chi', kq.dia_chi, 'địa chỉ'); else if (m) { d('dia_chi', m[1], 'địa chỉ'); d('u_duong', m[2], 'tên đường'); } else d('u_duong', kq.dia_chi, 'tên đường');
  }
  if (kq.phuong && !O.u_phuong.value.trim()) {
    const [p, q] = kq.phuong.split(/,\s*/); d('u_phuong', p, 'phường'); d('u_quan', q, 'quận');
    O.u_loai.value = q || (!tachPhuong(p)?.moi && SO_CU.test(kq.seri || '')) ? 'cu' : 'moi'; // so seri 6 so la mau so cu, ghi phuong cu
  }
  d('dien_tich_m2', kq.dien_tich_m2, 'diện tích');
}
async function docHinhSo(luot) {
  if (dangDocSo) return; dangDocSo = 1; let loi = ''; if (KHACH) { daDien = new Set(); veAnhForm(); }
  baoSo('Đang đọc hình sổ, khoảng vài giây mỗi hình…');
  for (let b; luot === luotForm && (Object.keys(O_SO).some(k => !coTuSo[k]) || !vnSo?.chac || !seriSo) && (b = anhMoi.so.find(x => !daDocSo.has(x)));) {
    daDocSo.add(b);
    try {
      const kq = await goi('docSo', anhDoc.get(b) || b); phuongSo(kq, [O.dia_chi.value, O.u_quan.value, kq.dia_chi].join(', '));
      if (luot !== luotForm) break;
      docXong.add(b); kqSo.push(kq); kqTheo.set(b, kq); if (KHACH) dienKhach(kq); kqSo.forEach(dienToaDo);
      if (kq.seri && !seriSo) { seriSo = kq.seri; if (!O.ma_can.value.trim()) O.ma_can.value = seriSo; }
      for (const k in O_SO) if (kq[k] && !coTuSo[k]) { coTuSo[k] = 1; if (!O[k].value.trim() || O[k].value === tuDien[k]) { if (k !== 'phuong') daDien.add(O_SO[k]); O[k].value = kq[k]; delete tuDien[k]; } }
    } catch (e) { loi = e.message; }
  }
  if (!KHACH && luot === luotForm && kqSo.length && !vnSo?.chac && !vnSo?.xa) try {
    baoSo('Đang phóng to bảng tọa độ trên sổ, khoảng 20 giây…');
    const v = await docManh(anhMoi.so.map(b => anhDoc.get(b) || b), anhMoi.so.map(b => kqTheo.get(b)), [...dtSo(kqSo), ...dtTin(O.dien_tich_m2.value)], O.dia_chi.value);
    if (v && luot === luotForm) dienToaDo(null, v);
  } catch (e) {}
  dangDocSo = 0; if (KHACH) veAnhForm();
  if (luot !== luotForm) { if (anhMoi.so.length && !KHACH) docHinhSo(luotForm); return; }
  const co = Object.keys(O_SO).filter(k => coTuSo[k]), thieu = Object.keys(O_SO).filter(k => !coTuSo[k]);
  if (KHACH) {
    const qh = document.body.classList.contains('qhoach'), dien = [...daDien].filter(x => qh ? x !== 'diện tích' : !/^số t/.test(x));
    const con = Object.entries({dia_chi:'địa chỉ', u_phuong:'phường', ...(qh ? {so_to:'số tờ', so_thua:'số thửa'} : {})}).filter(([k]) => !O[k].value.trim()).map(x => x[1]);
    if (dien.length) loiO();
    return baoSo((dien.length ? `Đã điền ${dien.join(', ')}. Bạn so lại với sổ trước khi gửi. ` : loi ? `Chưa đọc được sổ: ${loi}. ` : '') + (con.length ? `Chưa đọc được ${con.join(', ')}, bạn tự gõ hoặc thêm hình rõ hơn rồi bấm đọc lại.` : dien.length ? '' : 'Các ô đã có thông tin nên máy giữ nguyên.'));
  }
  baoSo((co.length ? `Đã đọc từ hình sổ: ${co.map(k => k === 'phuong' ? loaiPhuong(O[k].value, O.dia_chi.value) : `${O_SO[k]} ${O[k].value}`).join(', ')}. ` : '') + (thieu.length ? `Chưa đọc được ${thieu.map(k => O_SO[k]).join(', ')}${loi ? ` (${loi})` : ''}, bạn thử hình rõ hơn hoặc tự gõ. ` : '')
    + (!seriSo ? (O.ma_can.value.trim() ? '' : 'Chưa đọc được số seri sổ để làm mã căn, bạn gõ giúp. ') : O.ma_can.value.trim().toUpperCase() === seriSo ? `Mã căn theo số seri sổ: ${seriSo}. ` : `Trên hình sổ máy đọc số seri là ${seriSo}, khác ô Mã căn, bạn so lại. `)
    + (!vnSo ? '' : vnSo.xa ? `Tọa độ trên sổ cách tọa độ đang có ${vnSo.xa} m nên chưa dùng, bạn kiểm tra lại. ` : vnSo.giu ? 'Sổ có tọa độ, nhưng máy giữ vị trí bạn đã chọn. ' : vnSo.chac ? 'Tọa độ lấy theo bảng VN2000 trên sổ, diện tích khớp. ' : 'Tọa độ lấy theo bảng VN2000 trên sổ, có thể lệch vài mét, bạn xem lại vị trí trên bản đồ. ')
    + (O.duong.value.trim() ? `Đường đang ghi ${O.duong.value} theo mô tả, bạn so lại với sơ đồ trên sổ.` : 'Ô Đường: bạn xem số mét trên sơ đồ sổ rồi gõ vào.'));
}
async function chonAnh(loai, files) {
  const luot = luotForm; let hong = 0; dangNen++;
  for (const f of files) {
    bao('Đang chuẩn bị ảnh…', 60000);
    try { const b = await nenAnh(f, loai === 'so' ? 2600 : 1600); if (loai === 'so') anhDoc.set(b, await nenAnh(f, 3000)); if (luot !== luotForm) break; anhMoi[loai].push(b); } catch (e) { hong++; }
  }
  dangNen--; veAnhForm();
  if (loai === 'so' && luot === luotForm && anhMoi.so.length && !KHACH) docHinhSo(luot);
  bao(hong ? `${hong} file không đọc được, hãy chọn ảnh JPG hoặc PNG` : `Đã chọn ${files.length} ảnh cho ${LOAI.find(l => l[0] === loai)[1]}`, hong ? 8000 : 3000);
}
veAnhForm();
function loiO(ten, t) { $('loi').textContent = t; $('loi').hidden = !t; [...O].forEach(e => e.removeAttribute('aria-invalid')); if (ten) { O[ten].setAttribute('aria-invalid', true); O[ten].focus(); } }
function chonGhim(mo) {
  P.hidden = mo; $('tam').toggleAttribute('hidden', !mo); $('ghim').hidden = !mo; $('nut').hidden = mo; $('dau').hidden = mo;
  mo ? lop.remove() : lop.addTo(map);
}
P.addEventListener('input', () => { if (!$('loi').hidden) { $('loi').hidden = true; [...O].forEach(e => e.removeAttribute('aria-invalid')); } });
$('nhap').onclick = () => moPhieu(true);
$('dongphieu').onclick = () => { const m = dangSua && dangDuyet.ma_can; moPhieu(false); if (m) xemCan(m); };
$('cham').onclick = () => { const t = toaDo(O.toado.value); chonGhim(true); if (t) map.setView(t, 18, {animate:false}); };
$('thoi').onclick = () => chonGhim(false);
$('datday').onclick = () => { const c = map.getCenter(); O.toado.value = c.lat.toFixed(7) + ', ' + c.lng.toFixed(7); chonGhim(false); };
// O chon xe, thong/cut ghi them vao o Duong; chon moi thi thay muc cu
const chonDuong = (chu, xe, thong) => [...chu.split(',').map(x => x.trim()).filter(x => x && !(xe && /^(?:(?:duong|hem) )?xe (?:hoi|may)$/.test(thuong(x))) && !(thong && /^(?:(?:duong|hem) )?(?:thong|cut)$/.test(thuong(x)))), xe.toLowerCase(), thong && 'đường ' + thong.toLowerCase()].filter(Boolean).join(', ');
function goiYDuong() { // chua chon thi cho thay may dang doc duoc gi tu tin
  const x = KHACH ? {} : xeThong({duong:O.duong.value, mo_ta:O.mo_ta.value}); O.u_xe.options[0].textContent = x.xe ? x.xe + ' (theo tin)' : 'Chọn'; O.u_thong.options[0].textContent = x.thong ? x.thong + ' (theo tin)' : 'Chọn';
}
for (const o of [O.u_xe, O.u_thong]) for (const e of ['pointerdown', 'focus']) o.addEventListener(e, goiYDuong);
for (const o of [O.duong, O.mo_ta]) o.addEventListener('input', goiYDuong);
function layForm(batGia, batToaDo) { // kiem form; thieu thi bao loi va tra ve undefined
  loiO();
  const n = {};
  for (const k of ['dia_chi', 'trang_thai', 'ket_cau', 'phap_ly', 'so_to', 'so_thua', 'phuong', 'duong', 'lo_gioi', 'quy_hoach', 'mo_ta', 'ma_can', 'huong', 'ten_dau_chu', 'sdt_dau_chu', 'ten_chu_nha', 'sdt_chu_nha', 'loai_tin', 'dt_san', 'vi_tri_wc']) n[k] = O[k].value.trim();
  if (!KHACH) { const x = tachPhuong(n.phuong, n.dia_chi); if (x) n.phuong = x.cu ? (n.phuong.includes(',') ? n.phuong : tenCu(x.cu)) : x.moi; }
  if (!KHACH) n.duong = chonDuong(n.duong, O.u_xe.value, O.u_thong.value);
  if (!KHACH && n.loai_tin !== 'Cho thuê') n.quy_hoach = ghepXn(n.quy_hoach, O.xn_hot.value);
  const thue = n.loai_tin === 'Cho thuê', hoi = HOI.includes(yeuCau());
  if (KHACH && hoi && !n.dia_chi && !/^Tìm/.test(yeuCau())) n.dia_chi = 'Chưa ghi khu vực';
  if (KHACH && yeuCau() === 'Đăng ký làm agent') { n.dia_chi = 'Đăng ký làm agent: ' + n.ten_dau_chu; n.mo_ta = ''; for (const k of ['nam_sinh', 'so_cccd', 'chung_chi']) n[k] = O[k].value.trim(); n.so_cccd = n.so_cccd.replace(/[\s.-]/g, ''); }
  if (!n.ket_cau) n.ket_cau = ketCau(n.mo_ta) || '';
  const qhk = document.body.classList.contains('qhoach');
  if (!n.dia_chi && !(qhk && n.so_to && n.so_thua)) return loiO('dia_chi', qhk ? 'Bạn nhập địa chỉ, hoặc nhập đủ số tờ và số thửa.' : hoi ? 'Bạn chưa nhập khu vực.' : 'Bạn chưa nhập địa chỉ.');
  if (KHACH) {
    const v = k => O[k].value.trim(), phuong = v('u_phuong').replace(/^(?:phường|p\.)\s*/i, ''), quan = v('u_quan').replace(/^q\.?\s*(?=\d)/i, 'Quận ');
    n.yeu_cau = v('u_yeucau'); batGia = /^Ký gửi/.test(n.yeu_cau);
    if (!hoi) {
    if (!qhk && !v('u_duong')) return loiO('u_duong', 'Bạn chưa nhập tên đường.');
    if (!phuong) return loiO('u_phuong', 'Bạn chưa nhập phường.');
    if (v('u_loai') === 'cu' && !quan) return loiO('u_quan', 'Phường cũ cần ghi thêm quận.');
    }
    if (n.yeu_cau === 'Đăng ký làm agent' && !n.ten_dau_chu) return loiO('ten_dau_chu', 'Bạn chưa nhập họ tên.');
    if (n.sdt_dau_chu.replace(/\D/g, '').length < 9) return loiO('sdt_dau_chu', 'Bạn nhập số điện thoại để chúng tôi liên hệ.');
    if (n.yeu_cau === 'Đăng ký làm agent') {
      if (!/^\d{4}$/.test(n.nam_sinh) || +n.nam_sinh < 1920 || +n.nam_sinh > new Date().getFullYear() - 18) return loiO('nam_sinh', 'Năm sinh ghi đủ 4 số, từ 18 tuổi trở lên.');
      if (!/^\d{12}$/.test(n.so_cccd)) return loiO('so_cccd', 'Số căn cước công dân phải đủ 12 số.');
    }
    if (!hoi) {
    n.dia_chi = [qhk ? n.dia_chi || `Tờ ${n.so_to} thửa ${n.so_thua}` : n.dia_chi + ' ' + v('u_duong').replace(/^đường\s+(?!số|\d)/i, ''), 'Phường ' + phuong, quan].filter(Boolean).join(', ');
    n.phuong = v('u_loai') === 'cu' ? phuong + ', ' + quan : phuong; // phuong cu ghi kem quan, giong cach doc hinh so
    n.duong = [v('u_xe'), v('u_thong') && 'đường ' + v('u_thong').toLowerCase()].filter(Boolean).join(', ');
    }
  }
  for (const k of SO) {
    if (k === (thue ? 'gia_ty' : 'gia_thue') || (k === 'le_truoc' && !thue)) { n[k] = ''; continue; }
    const kep = k === 'dien_tich_m2' && O[k].value.trim().replace(/,/g, '.').match(/^(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)$/); // cong nhan / thuc te
    if (kep && +kep[1] > 0 && +kep[2] > 0) { n[k] = +kep[1] + '/' + +kep[2]; continue; }
    const v = O[k].value.trim().replace(',', '.');
    if (v && !(/^\d+(\.\d+)?$/.test(v) && (+v > 0 || k === 'le_truoc'))) return loiO(k, k === 'dien_tich_m2' ? 'Ghi số, ví dụ 35, hoặc công nhận/thực tế như 27.1/35.' : 'Ô này chỉ ghi số, ví dụ 3.99.');
    n[k] = v && +v;
  }
  if (thue) { const x = [...$('cactang').querySelectorAll('input')].find(o => o.value.trim() && !(so(o.value) > 0 && /^\d+(?:[.,]\d+)?$/.test(o.value.trim()))); if (x) { loiO(null, 'Diện tích sàn chỉ ghi số, ví dụ 60.'); x.focus(); return; } if (parseFloat(O.so_tang.value) < 2 || !O.so_tang.value.trim()) n.dt_san = ''; }
  if (batGia && thue && !n.gia_thue) return loiO('gia_thue', 'Bạn chưa nhập giá thuê.');
  if (batGia && !thue && !n.gia_ty) return loiO('gia_ty', 'Bạn chưa nhập giá.');
  if (n.gia_ty >= 1000) return loiO('gia_ty', 'Giá tính bằng tỷ, ví dụ 3.99.');
  const t = toaDo(O.toado.value);
  if (!t && (batToaDo || O.toado.value.trim())) return loiO('toado', O.toado.value.trim() ? 'Không đọc được tọa độ. Dán dạng 10.7769000, 106.7009000 hoặc chọn trên bản đồ.' : 'Bạn chưa có tọa độ. Dán vào hoặc chọn trên bản đồ.');
  [n.lat, n.lng] = t || ['', ''];
  n.vn2000 = dangDuyet ? (t && dangDuyet.la > 0 && map.distance(t, [dangDuyet.la, dangDuyet.ln]) < 1 ? dangDuyet.vn2000 : '') : vnSo && vnSo.gt === O.toado.value ? vnSo.v : '';
  const dau = t => thuong(t).split(',')[0].trim(), cu = nha.find(x => x !== dangDuyet && laThue(x) === thue && dau(x.dia_chi) === dau(n.dia_chi));
  if (cu && trung !== n.dia_chi) { trung = n.dia_chi; return loiO('dia_chi', `Địa chỉ này đã có (${cu.ma_can}). Vẫn muốn thêm thì bấm lần nữa.`); }
  if (dangDuyet) return n;
  if (dangNen) return loiO(null, 'Ảnh đang được chuẩn bị, chờ vài giây rồi bấm Lưu lại.');
  if (dangDocSo && !n.ma_can && !choDoc) { choDoc = 1; return loiO(null, KHACH ? 'Máy đang đọc hình sổ, chờ vài giây rồi bấm gửi lại.' : 'Máy đang đọc hình sổ để lấy mã căn. Chờ dòng chữ xanh báo xong rồi bấm Lưu, hoặc bấm Lưu lần nữa để máy tự đánh số.'); }
  return n;
}
P.onsubmit = e => {
  e.preventDefault();
  if (dangSua) return luuSua();
  if (dangDuyet) return xuLy(yeuCau() === 'Đăng ký làm agent' ? 'cap_ma' : HOI.includes(yeuCau()) ? 'tra_loi' : 'duyet');
  const n = layForm(true, !KHACH); if (!n) return;
  if (KHACH && !HOI.includes(yeuCau()) && !dangDocSo && anhMoi.so.some(x => !daDocSo.has(x))) { // khach chua bam doc so: doc truoc khi gui de co so seri, toa do
    $('luu').disabled = true; $('luu').textContent = 'Đang đọc hình sổ…';
    return docHinhSo(luotForm).finally(() => { $('luu').disabled = false; $('luu').textContent = CHU_LUU; P.requestSubmit(); });
  }
  const nutLuu = $('luu'), xong = () => { nutLuu.disabled = false; nutLuu.textContent = CHU_LUU; };
  nutLuu.disabled = true; nutLuu.textContent = 'Đang gửi…';
  const duoc = kq => {
    const anh = LOAI.flatMap(([l]) => anhMoi[l].map(b => [l, b]));
    xong(); trung = ''; tuDien = {}; P.reset(); O.dt_san.value = ''; loaiTay = false; $('dan').oninput(); capLoai(); anhMoi = {so:[], nha:[], quy_hoach:[]}; mucForm = ''; luotForm++; daDocSo.clear(); anhDoc.clear(); kqSo = []; kqTheo.clear(); coTuSo = {}; vnSo = null; seriSo = ''; choDoc = 0; baoSo(''); veAnhForm(); moPhieu(false);
    khoang = 0; loaiXem = ''; trangThai = ''; $('tim').value = ''; $('cacloc').querySelectorAll('input').forEach(i => i.value = '');
    if (!nhanGoi(kq)) return;
    const m = nha.find(x => x.ma_can === kq.ma);
    if (m) { map.setView([m.la, m.ln], 17, {animate:false}); dangChon = m; ve(); moThe(m); }
    if (quyen === 'admin') bao(`Đã lưu ${kq.ma} vào Sheet`); else { bao(`Đã gửi ${kq.ma}, đang chờ admin duyệt`, 7000); moCho(true); }
    if (anh.length) guiAnh(m || {ma_can:kq.ma}, anh);
    taoTrang(7000);
  };
  const hong = er => { xong(); loiO(null, 'Chưa lưu được: ' + er.message); };
  goi('themNha', n).then(duoc, hong);
};
const CHU_LUU = {user:'Gửi thông tin', agent:'Gửi', admin:'Lưu vào Sheet'}[TRANG]; $('luu').textContent = CHU_LUU;
['Đông', 'Tây', 'Nam', 'Bắc', 'Đông Nam', 'Đông Bắc', 'Tây Nam', 'Tây Bắc'].forEach(h => $('dshuong').append(new Option(h)));
[...Array.from({length:12}, (_, i) => 'Quận ' + (i + 1)), ...QUAN.map(q => (/Bình Chánh|Hóc Môn|Nhà Bè|Củ Chi|Cần Giờ/.test(q) ? 'Huyện ' : 'Quận ') + q)].forEach(q => $('dsquan').append(new Option(q)));
// O phuong cu va phuong moi trong form lien ket nhau: chon cu thi hien moi, chon moi thi hien cac phuong cu de bam
DS_CU.forEach(x => $('dsphuong').append(new Option('nay là ' + x.moi.join(' hoặc '), tenCu(x)))); DS_MOI.forEach(m => { $('dsphuong').append(new Option('phường mới', m)); $('dspmoi').append(new Option(m)); });
const goiCu = m => DS_CU.filter(x => x.moi.includes(m)), nutPh = (t, f) => { const b = el('button', t); b.type = 'button'; b.onclick = f; return b; };
function ghiNoi(id, chu, nut) { $(id).replaceChildren(el('span', chu), ...(nut || [])); $(id).hidden = !chu; }
let moiTay = ['', '']; // phuong cu chia nhieu noi, chua co ghim: nho phuong moi ban tu chon
const datO = (o, v) => { if (document.activeElement !== o) o.value = v; };
function noiPhuong() { // O.phuong la gia tri luu; ba o Loai, Phuong cu, Phuong moi chi la cach hien va cach chon
  const v = O.phuong.value.trim(), x = tachPhuong(v, O.dia_chi.value), td = toaDo(O.toado.value) || [0, 0];
  if (x?.cu) {
    let m = phuongNay(x.cu, +td[0], +td[1]); const c = v.includes(',') ? v : tenCu(x.cu); if (m.length > 1 && moiTay[0] === c) m = [moiTay[1]];
    O.p_loai.value = 'cu'; datO(O.p_cu, c); datO(O.p_moi, m.length > 1 ? '' : m[0]);
    if (m.length > 1) ghiNoi('noiph', `Phường ${c} nay chia về nhiều phường. Có vị trí ghim thì trang tự chọn, hoặc bạn bấm chọn:`, m.map(y => nutPh(y, () => { moiTay = [c, y]; noiPhuong(); })));
    else ghiNoi('noiph', `Phường ${c} nay đổi thành ${tenMoi(m[0])}. Trang giữ phường cũ như trên sổ, phần mô tả tự ghi thêm phường mới.`);
  } else if (x) { O.p_loai.value = 'moi'; datO(O.p_moi, x.moi); datO(O.p_cu, ''); ghiNoi('noiph', 'Nếu sổ ghi phường cũ thì bấm chọn:', goiCu(x.moi).map(c => nutPh(tenCu(c), () => O.phuong.value = tenCu(c)))); }
  else { O.p_loai.value = ''; datO(O.p_moi, ''); datO(O.p_cu, v); ghiNoi('noiph', !v ? '' : /^\d+$/.test(boPX(v)) ? 'Phường số cần ghi thêm quận, ví dụ 5, Quận 11.' : 'Chưa thấy tên phường này trong danh sách, bạn kiểm tra lại.'); }
}
function chonCu() { const v = O.p_cu.value.trim(), c = !v.includes(',') && cuTheoTen(v, O.dia_chi.value); O.phuong.value = c ? tenCu(c) : v || (tachPhuong(O.phuong.value)?.moi || ''); }
function chonMoi() {
  const v = O.p_moi.value.trim(), m = DS_MOI.find(m => thuong(m) === thuong(boPX(v))), x = tachPhuong(O.phuong.value, O.dia_chi.value);
  if (m && x?.cu?.moi.includes(m)) { moiTay = [O.p_cu.value, m]; noiPhuong(); } else if (m) O.phuong.value = m; else if (!v && x?.moi) O.phuong.value = ''; else if (v) ghiNoi('noiph', 'Chưa thấy phường mới tên này, bạn chọn trong danh sách.');
}
for (const [o, chon] of [[O.p_cu, chonCu], [O.p_moi, chonMoi]]) {
  o.addEventListener('change', () => { chon(); o.blur(); noiPhuong(); });
  o.addEventListener('input', e => { if (!e.inputType || e.inputType === 'insertReplacementText') chon(); }); // bam chon trong danh sach
}
O.p_loai.addEventListener('change', () => {
  const x = tachPhuong(O.phuong.value, O.dia_chi.value), l = O.p_loai.value;
  if (l === 'moi' && x?.cu && O.p_moi.value) O.phuong.value = O.p_moi.value;
  else if (l === 'cu' && x?.moi) ghiNoi('noiph', 'Bấm chọn phường cũ ghi trên sổ:', goiCu(x.moi).map(c => nutPh(tenCu(c), () => O.phuong.value = tenCu(c))));
});
let dsKhachCu = null;
function noiKhach() {
  let p = O.u_phuong.value.trim(); const cu = O.u_loai.value === 'cu';
  if (p.includes(',')) { const x = tachPhuong(p); if (x?.cu) { O.u_phuong.value = p = x.cu.p; O.u_quan.value = x.cu.quan; O.u_loai.value = 'cu'; return; } }
  const q = O.u_quan.value.trim().replace(/^q\.?\s*(?=\d)/i, 'Quận '), k = thuong(q).replace(/^(?:quan|huyen)\s*/, ''), trong = DS_CU.filter(x => x.q === k), khoa = O.u_loai.value + k;
  if (khoa !== dsKhachCu) { dsKhachCu = khoa; $('dsuphuong').replaceChildren(...(cu ? (trong.length ? trong : DS_CU).map(x => new Option('nay là ' + x.moi.join(' hoặc '), trong.length ? x.p : tenCu(x))) : (trong.length ? DS_MOI.filter(m => trong.some(x => x.moi.includes(m))) : DS_MOI).map(m => new Option(m)))); }
  const x = cu ? (q ? tachPhuong(p + ', ' + q) : tachPhuong(p)) : tachPhuong(p) || tachPhuong(p + ', ' + q), dat = (a, b, c) => { O.u_loai.value = a; O.u_phuong.value = b; if (c) O.u_quan.value = c; };
  if (x?.cu) ghiNoi('noiphk', `Phường ${tenCu(x.cu)} nay đổi thành ${noiMoi(x.cu.moi)}.` + (cu ? '' : ' Bấm để dùng tên mới:'), cu ? [] : x.cu.moi.map(m => nutPh(m, () => dat('moi', m))));
  else if (x) ghiNoi('noiphk', `${tenMoi(x.moi)[0].toUpperCase() + tenMoi(x.moi).slice(1)} là tên mới. Nếu sổ ghi phường cũ thì bấm chọn:`, goiCu(x.moi).map(c => nutPh(tenCu(c), () => dat('cu', c.p, c.quan))));
  else ghiNoi('noiphk', '');
}
{ let hen = 0; const goi1 = () => { if (!hen) hen = setTimeout(() => { hen = 0; if (KHACH) noiKhach(); else noiPhuong(); }); }, g = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
  for (const o of KHACH ? [O.u_phuong, O.u_quan] : [O.phuong, O.toado, O.dia_chi]) { o.addEventListener('input', goi1); Object.defineProperty(o, 'value', {configurable:true, get() { return g.get.call(this); }, set(v) { g.set.call(this, v); goi1(); }}); } // may tu dien cung cap nhat
  P.addEventListener('reset', goi1);
  O.u_loai.addEventListener('change', () => { const x = O.u_loai.value === 'moi' && tachPhuong(O.u_phuong.value + ', ' + O.u_quan.value); if (x?.cu?.moi.length === 1) O.u_phuong.value = x.cu.moi[0]; goi1(); });
  goi1(); }
capLoai();
if (KHACH) { import('/web/khach-nha.js?v=' + BAN).then(m => m.mo({map, L, el, bao, moQH, moPhieu, ban:BAN, hinh:HINH, thuong, khoang:KHOANG, khoangThue:KHOANG_THUE, DS_CU, DS_MOI})).catch(e => { console.error(e); bao('Chưa tải được nguồn nhà, bạn tải lại trang giúp nhé', 6000); });
  $('tieude').textContent = 'Gửi yêu cầu'; $('cong').hidden = true; if (innerWidth >= 700) moQH(true); if (maVao) tai();
  // Dang ky agent la form rieng: muc nay chi co trong o chon khi vao bang nut Dang ky, va o chon bi an di
  const DK = new Option('Đăng ký làm agent'); let dvCu = O.u_yeucau.value;
  $('dangky').onclick = () => { if (!DK.isConnected) { dvCu = O.u_yeucau.value; O.u_yeucau.add(DK); } DK.selected = true; capLoai(); loiO(); moPhieu(true); };
  $('nhap').onclick = () => { if (DK.isConnected) { DK.remove(); O.u_yeucau.value = dvCu; } capLoai(); loiO(); moPhieu(true); };
  if (/[?&]dangky/.test(location.search)) $('dangky').click(); }
else { veLoc(); if (maVao) tai(); else khoaTrang(''); }
if (!KHACH) { $('quanly').hidden = false; const c = location.hash.match(/^#can=(.+)/), h = c && setInterval(() => { if (!nha.length) return; clearInterval(h); xemCan(decodeURIComponent(c[1])); }, 300); } // mo thang mot can tu trang quan ly
if (!KHACH) window.THBH = {bao, chuCopy, maTin, soNhaGiau, laThue, so, thuong, taiAnh, el, nutBam, moPhieu, quanTin, daBan, giaChu, xemCan, O, get nha() { return nha; }, get dangChon() { return quyen === 'user' ? null : dangChon; }}; // cua noi cho tien ich Tuan Hao Ban Hang
// ---- Tim cho khach: dan tin nhan cua khach, may tu dien nhu cau roi xep can khop nhat len dau. Chi agent va admin. Tin khach khong gui di dau, tru khi bam luu ----
const QUAN_KH = [...Array.from({length:12}, (_, i) => 'Quận ' + (i + 1)), ...QUAN], maQ = q => thuong(q).replace(/^(?:quan|huyen|thanh pho)\s+/, '').trim();
const TAT_Q = {'go vap':'go ?vap|gv', 'phu nhuan':'phu nhuan|p\\.? ?nhuan|pn', 'tan binh':'tan binh|t\\.? ?binh|tb', 'tan phu':'tan phu|t\\.? ?phu', 'binh tan':'binh tan|b\\.? ?tan', 'binh thanh':'binh thanh|b\\.? ?thanh', 'thu duc':'thu duc|t\\.? ?duc|td', 'binh chanh':'binh chanh|b\\.? ?chanh|bc', 'hoc mon':'hoc mon|hm', 'nha be':'nha be', 'cu chi':'cu chi', 'can gio':'can gio'};
function docNhuCau(tin) { // {loai, gia_tu, gia_den, quan:[], pn, duong, thong, sec, dt_tu, dt_den, ngang, tang, sdt, hoi:[]}
  const k = {loai:'Mua', quan:[], hoi:[]}, v = x => parseFloat(String(x).replace(',', '.'));
  let t = ' ' + thuong(String(tin || '').normalize('NFKC')).replace(/[–—~]/g, '-').replace(/\n+/g, ' ; ') + ' ';
  const lay = re => { const m = t.match(re); if (m) t = t.replace(m[0], ' ; '); return m; }, coChuCai = '(?![a-z0-9])', dau = '(?<![a-z0-9.,])'; let m;
  if (m = lay(/(?<!\d)(?:\+?84|0)(?:[ .-]?\d){9}(?!\d)/)) k.sdt = m[0].replace(/\D/g, '').replace(/^84/, '0');
  if (m = lay(new RegExp(dau + '(\\d)(?:\\s*(?:,|-|/|den|toi|hoac|hay)\\s*(\\d))?\\s*(?:sec|set|xet|xec|xuyet|xep)' + coChuCai))) k.sec = +(m[2] || m[1]);
  else if (lay(/khong (?:lay |chiu |thich )?(?:hem )?(?:sec|set|xet|xec|xuyet)/)) k.sec = 0;
  if (lay(/(?:khong|ne|tranh)[a-z ]{0,14} cut(?![a-z])/) || /hem thong|duong thong|thong (?:hem|duong)/.test(t)) k.thong = true;
  const mt = /(?<!(?:gan|cach|ra|sat|toi) )(?:mat tien|(?<![a-z])mt(?![a-z]))/.test(t), xh = !/(?:khong|khoi|ko|k) (?:can|bat buoc)[^;.]{0,12}(?:xe hoi|o ?to|hxh)|xe may (?:cung )?(?:duoc|ok)/.test(t) && /(?<![a-z])(?:xe hoi|o ?to|hxh|xh|xe tai|hem oto)(?![a-z])/.test(t);
  k.duong = xh ? 'Xe hơi' : mt && !/hem/.test(t) ? 'Mặt tiền' : '';
  if (m = lay(new RegExp(dau + '(\\d{1,2})\\s*(?:-|,|/|den|toi|hoac|hay)\\s*\\d{1,2}\\s*(?:pn|phong ngu|phong|ngu)(?! ?(?:tam|ve sinh|khach|wc|tro))' + coChuCai)) || lay(new RegExp(dau + '(\\d{1,2})\\s*\\+?\\s*(?:pn|phong ngu|phong|ngu)(?! ?(?:tam|ve sinh|khach|wc|tro))' + coChuCai))) k.pn = +m[1];
  lay(/\d{1,2}\s*(?:wc|toilet|phong tam|phong ve sinh|ve sinh)(?![a-z])/);
  if (m = lay(new RegExp(dau + '(\\d)\\s*lau' + coChuCai))) k.tang = +m[1] + 1; else if (m = lay(new RegExp(dau + '(\\d)\\s*(?:-\\s*\\d\\s*)?(?:tang|tam)' + coChuCai))) k.tang = +m[1]; else if (/tret (?:\+ ?)?(?:lau|lung)/.test(t)) k.tang = 2;
  if (m = lay(/(?<![\d.,])(\d{1,2}(?:[.,]\d+)?)\s*m?\s*[x*]\s*(\d{1,2}(?:[.,]\d+)?)\s*m?(?![a-z0-9])/)) { k.ngang = v(m[1]); k.dt_tu = Math.floor(v(m[1]) * v(m[2])); }
  if (m = lay(/ngang\s*(?:tu|tren|toi thieu|khoang|tam|it nhat)?\s*(\d{1,2}(?:[.,]\d+)?)\s*m?(?![a-z0-9])/)) k.ngang = v(m[1]);
  const M2 = '\\s*(?:m2|m vuong|met vuong)' + coChuCai, DT = '(?:dien tich|dtich|dt)[: ]*(?:khoang|tam|tu|toi thieu)?\\s*';
  if (m = lay(new RegExp('(\\d{2,3})\\s*(?:m2?)?\\s*(?:-|den|toi)\\s*(\\d{2,3})' + M2)) || lay(new RegExp(DT + '(\\d{2,3})\\s*(?:-|den|toi)\\s*(\\d{2,3})\\s*m?' + coChuCai))) { k.dt_tu = +m[1]; k.dt_den = +m[2]; }
  else if (m = lay(new RegExp('(?:duoi|toi da|khong qua)\\s*(\\d{2,3})' + M2))) k.dt_den = +m[1];
  else if (m = lay(new RegExp('(\\d{2,3}(?:[.,]\\d+)?)' + M2)) || lay(new RegExp(DT + '(\\d{2,3})\\s*m?' + coChuCai))) k.dt_tu = v(m[1]);
  // gia: 5 ty 5, 5ty500, 5 ty 500 trieu, 5 ty ruoi deu ve "5.5ty"; "1,2 ty" la 1.2
  t = t.replace(/(\d+)\s*t[yi]\s*ruoi/g, (_, a) => a + '.5ty').replace(/(\d+)\s*t[yi]\s*(\d{1,3})\s*(?:trieu|tr)(?![a-z])/g, (_, a, b) => +a + b / 1000 + 'ty').replace(/(\d+)\s*t[yi]\s*(\d{1,3})(?![\d.,]*\s*(?:-|t[yi]|[a-z]))/g, (_, a, b) => `${a}.${b}ty`).replace(/(\d+)[.,](\d+)\s*(?=t[yi](?![a-z]))/g, '$1.$2').replace(/(\d)\s*t[yi](?![a-z])/g, '$1ty').replace(/(\d)\s*(?:trieu|tr|cu)(?![a-z])/g, '$1tr');
  const gia = dv => {
    if (m = t.match(new RegExp(`(\\d+(?:[.,]\\d+)?)(?:${dv})?\\s*(?:-|den|toi)\\s*(\\d+(?:[.,]\\d+)?)${dv}`))) { t = t.replace(m[0], ' ; '); const a = v(m[1]), b = v(m[2]); return [Math.min(a, b), Math.max(a, b)]; }
    let kq;
    for (m of t.matchAll(new RegExp(`(\\d+(?:[.,]\\d+)?)${dv}`, 'g'))) {
      const tr = t.slice(0, m.index).split(/[;.]/).pop().slice(-22), s = t.slice(m.index + m[0].length, m.index + m[0].length + 14);
      if (/(?:von|co san|san co|dang co|coc|vay|tra truoc|thu nhap|luong)[a-z ]*$/.test(tr)) { k.hoi.push('Khách nhắc vốn, tiền vay hoặc thu nhập, không tính là giá nhà. Bạn hỏi lại giá tối đa.'); continue; }
      const len = /(?:tren|hon|toi thieu|it nhat|(?:^|[^a-z])tu)\s*$/.test(tr) || /^\s*(?:tro len|do len|\+)/.test(s); kq = kq || ['', '']; kq[len ? 0 : 1] ||= v(m[1]);
    }
    return kq;
  };
  const gt = gia('ty'), gr = gt ? null : gia('tr');
  if (gr || (!gt && /(?:can|tim|muon|kiem|de) (?:nha )?thue|thue nha|(?<!cho )thue/.test(t))) k.loai = 'Thuê';
  [k.gia_tu, k.gia_den] = gt || gr || ['', ''];
  // khu vuc: q12, quan 1,3,10, gv, pn (so di kem "pn" da lay o tren nen "pn" con lai la Phu Nhuan)
  const bo = i => /(?:tru|khong lay|khong thich|khong di|khong mua|ne|tranh|khong o)\s*(?:khu |o )?$/.test(t.slice(0, i)), them = q => k.quan.includes(q) || k.quan.push(q);
  for (m of t.matchAll(/(?<![a-z])(?:quan|q)\.?\s*(1[0-2]|[1-9])(?!\d)((?:\s*(?:,|\/|-|&|va|hoac)\s*(?:quan|q)?\.?\s*(?:1[0-2]|[1-9])(?![\d.]|\s*(?:ty|tr|m|x|pn|phong|tang|lau)))*)/g)) if (!bo(m.index)) [m[1], ...(m[2].match(/\d+/g) || [])].forEach(s => them('Quận ' + s));
  QUAN.forEach(q => { for (const x of t.matchAll(new RegExp(`(?<![a-z0-9])(?:${TAT_Q[maQ(q)]})(?![a-z0-9])`, 'g'))) if (!bo(x.index)) return them(q); });
  if (/(?<![a-z0-9])bt(?![a-z0-9])/.test(t)) k.hoi.push('"BT" có thể là Bình Thạnh hoặc Bình Tân, bạn chọn giúp ở mục Khu vực.');
  if (/(?<![a-z0-9])tp(?![a-z0-9])(?! ?\.? ?(?:hcm|ho chi minh|thu duc))/.test(t)) k.hoi.push('"TP" có thể là Tân Phú, bạn chọn giúp ở mục Khu vực.');
  if (!k.gia_tu && !k.gia_den) k.hoi.push('Chưa thấy giá trong tin nhắn.');
  if (!k.quan.length) k.hoi.push('Chưa thấy khu vực trong tin nhắn.');
  k.hoi = [...new Set(k.hoi)]; return k;
}
const soSec = n => { const m = thuong(String(n.duong || '') + '\n' + String(n.mo_ta || '').normalize('NFKC')).match(/(?<![a-z0-9.,])(\d|mot|hai|ba)\s*(?:sec|set|xet|xec|xuyet)(?![a-z])/); return m ? {mot:1, hai:2, ba:3}[m[1]] || +m[1] : null; };
const laMT = n => { if (n.ngoai) return !!n.mt; const dc = soNhaGiau(n); return !!dc && !/[/.]/.test(dc) && !/(?<!mat tien )hem/.test(thuong(String(n.dia_chi) + ' ' + String(n.duong))) && /(?<!(?:cach|ra|gan|sat|toi) )mat tien/.test(thuong(String(n.mo_ta || '').normalize('NFKC'))); };
function quanCua(n) { // ma cac quan cua can: theo phuong va dia chi; khong ghi thi theo vi tri ghim
  const x = tachPhuong(n.phuong, n.dia_chi), q = x?.cu ? x.cu.q : maQ(quanTin(String(n.dia_chi || '')) || quanTin(String(n.phuong || '')) || ''); if (q) return [q];
  const m = x?.moi || boPX(phuongTai(n.la, n.ln)?.n); return m ? [...new Set(DS_CU.filter(c => c.moi.includes(m)).map(c => c.q))] : [];
}
const gopQ = q => q === 'thu duc' ? ['thu duc', '2', '9'] : [q], nhoVung = new Map();
function xaQuan(n, q) { // met tu can toi ranh quan q, theo ranh cac phuong moi thuoc quan do; chua co ranh thi null
  if (!PH) return null;
  let g = nhoVung.get(q); if (!g) { const ds = new Set(DS_CU.filter(c => gopQ(q).includes(c.q)).flatMap(c => c.moi)); g = PH.p.filter(p => ds.has(boPX(p.n))); nhoVung.set(q, g); }
  if (!g.length) return null; if (g.includes(phuongTai(n.la, n.ln))) return 0;
  const kx = 111320 * Math.cos(n.la * Math.PI / 180), ky = 110574; let min = Infinity;
  g.forEach(p => p.g.forEach(v => { for (let i = 1; i < v.length; i++) { const ax = (v[i - 1][1] - n.ln) * kx, ay = (v[i - 1][0] - n.la) * ky, dx = (v[i][1] - n.ln) * kx - ax, dy = (v[i][0] - n.la) * ky - ay, l = dx * dx + dy * dy, s = l ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / l)) : 0; min = Math.min(min, Math.hypot(ax + s * dx, ay + s * dy)); } }));
  return min;
}
// Cham tung dieu kien: 0 dung, 1 gan dung hoac chua ghi (phai hoi), 2 lech, 3 loai han. Dieu kien khach khong neu thi khong xet
function xetKhach(n, k) {
  const y = [], them = (muc, chu) => y.push({muc, chu}), so1 = x => phay(x, 1), thue = k.loai === 'Thuê', g = so(thue ? n.gia_thue : n.gia_ty), dv = thue ? ' triệu' : ' tỷ', so2 = x => phay(x, 2) + dv; let diem = 0;
  if (k.gia_tu > 0 || k.gia_den > 0) {
    if (!(g > 0)) them(1, 'Chưa ghi giá');
    else if (k.gia_den > 0 && g > k.gia_den) { const q = g / k.gia_den - 1; them(q <= .1001 ? 1 : q <= .2001 ? 2 : 3, `Giá ${so2(g)}, cao hơn ${so2(g - k.gia_den)}${q <= .1001 ? ', thử thương lượng' : ''}`); diem += q * 30; }
    else if (k.gia_tu > 0 && g < k.gia_tu) { them(g >= k.gia_tu * .8 ? 1 : 2, `Giá ${so2(g)}, thấp hơn mức khách nêu`); diem += (1 - g / k.gia_tu) * 8; }
    else { them(0, `Giá ${so2(g)}`); if (k.gia_den > 0) diem += (1 - g / k.gia_den) * 3; }
  }
  if (k.quan.length) {
    const cua = quanCua(n), muon = k.quan.map(maQ), trung = k.quan.find(q => gopQ(maQ(q)).some(x => cua.includes(x)));
    if (trung) them(0, 'Đúng khu ' + trung);
    else if (n.ngoai) them(3, 'Khác khu vực khách tìm');
    else { const ds = k.quan.map((q, i) => [xaQuan(n, muon[i]), q]).filter(x => x[0] !== null).sort((a, b) => a[0] - b[0])[0];
      if (!ds) them(2, 'Khác khu vực khách tìm'); else { them(ds[0] <= 3000 ? 1 : ds[0] <= 6000 ? 2 : 3, ds[0] < 150 ? `Giáp ranh ${ds[1]}` : `Cách ranh ${ds[1]} khoảng ${xa(ds[0])}`); diem += ds[0] / 600; } }
  }
  const du = (ten, v, tu, den, lech, dvi) => { if (!(tu > 0) && !(den > 0)) return; if (!(v > 0)) return them(1, `Chưa ghi ${ten}, hỏi chủ`); const thieu = tu > 0 && v < tu, thua = den > 0 && v > den, l = thieu ? tu - v : thua ? v - den : 0; them(!l ? 0 : l <= lech + 1e-9 ? 1 : l <= lech * 3 + 1e-9 || lech === 0 && l <= 1 ? 2 : 3, `${hoaDau(ten)} ${so1(v)}${dvi}${l ? `, ${thieu ? 'thiếu' : 'hơn'} ${so1(l)}${dvi}` : ''}`); diem += l ? l / Math.max(tu || den, 1) * 15 : 0; };
  if (k.pn > 0) { const p = soPhong(n); p ? them(p >= k.pn ? 0 : p === k.pn - 1 ? 2 : 3, `${p} phòng ngủ`) : them(1, 'Chưa ghi số phòng ngủ, hỏi chủ'); }
  const {xe, thong} = xeThong(n), sec = soSec(n), mt = laMT(n);
  if (k.duong === 'Xe hơi') them(mt || xe === 'Xe hơi' ? 0 : xe ? 2 : 1, mt ? 'Nhà mặt tiền' : xe === 'Xe hơi' ? 'Xe hơi tới nhà' : xe ? 'Chỉ xe máy vào được' : 'Chưa ghi xe hơi vào được không, hỏi chủ');
  if (k.duong === 'Mặt tiền') them(mt ? 0 : 2, mt ? 'Nhà mặt tiền' : 'Nhà trong hẻm');
  if (k.thong) them(mt || thong === 'Thông' ? 0 : thong ? 2 : 1, thong ? 'Hẻm ' + thong.toLowerCase() : mt ? 'Mặt tiền đường' : 'Chưa ghi hẻm thông hay cụt, hỏi chủ');
  if (k.sec >= 0 && k.sec !== '') { if (mt) them(0, 'Không phải qua sẹc nào'); else if (sec !== null) them(sec <= k.sec ? 0 : sec === k.sec + 1 ? 2 : 3, `Hẻm ${sec} sẹc`); else y.push({muc:0, hoi:1, chu:'Tin chưa ghi số sẹc, xem bản đồ rồi hỏi chủ'}); }
  du('diện tích', soCua(n).dt, k.dt_tu, k.dt_den, (k.dt_tu || k.dt_den || 0) * .1, ' m²'); du('ngang', so(n.ngang), k.ngang, 0, .3, ' m');
  if (k.tang > 0) { const a = so(n.so_tang); a > 0 ? them(a >= k.tang ? 0 : a === k.tang - 1 ? 2 : 3, `${so1(a)} tầng`) : them(1, 'Chưa ghi số tầng, hỏi chủ'); }
  const lech = y.filter(x => x.muc === 2).length, nhom = y.some(x => x.muc === 3) || lech > 1 ? 3 : lech ? 2 : y.some(x => x.muc === 1) ? 1 : 0;
  return {n, y, nhom, diem:diem + y.filter(x => x.muc === 1).length * 2 - (n.muc ? .5 : 0) - (soHinhNha(n) ? .5 : 0)};
}
function timChoKhach(k) { // [[khop het], [gan khop], [lech mot dieu]]
  const r = [[], [], []]; nha.filter(n => laThue(n) === (k.loai === 'Thuê') && !/^da (?:ban|cho thue)/.test(thuong(n.trang_thai).trim())).forEach(n => { const x = xetKhach(n, k); if (x.nhom < 3) r[x.nhom].push(x); });
  r.forEach(d => d.sort((a, b) => a.diem - b.diem)); return r;
}
const NOI_NG = {chotot:'Chợ Tốt', bds:'Batdongsan', moso:'Moso', guland:'Guland', muaban:'Mua Bán'};
// Kho Thien Khoi: trang do bat dang nhap nen o day khong doc thang duoc, chi mo dung bo loc theo yeu cau khach. So la ma quan ben ho
const TK_QUAN = {1:[31], 2:[53], 3:[32], 4:[33], 5:[34], 6:[35], 7:[36], 8:[37], 9:[54], 10:[38], 11:[39], 12:[40], 'phu nhuan':[41], 'binh thanh':[42], 'go vap':[43], 'binh tan':[44], 'tan binh':[45], 'tan phu':[46], 'thu duc':[47, 53, 54], 'binh chanh':[48], 'nha be':[49], 'can gio':[50], 'hoc mon':[51], 'cu chi':[52]};
function linkTK(k, du) { // du: loc ca phong ngu, tang, dien tich, ngang; khong thi chi khu vuc va gia
  const thue = k.loai === 'Thuê', p = new URLSearchParams({provinceId:2}), dat = (t, v) => { if (v > 0) p.set(t, v); };
  [...new Set(k.quan.flatMap(q => TK_QUAN[maQ(q)] || []))].forEach(i => p.append(thue ? 'legacyDistrictIds' : 'districtIds', i));
  if (thue) { dat('minPrice', Math.round(k.gia_tu * 1e6)); dat('maxPrice', Math.round(k.gia_den * 1e6)); if (du) { dat('minArea', k.dt_tu); dat('maxArea', k.dt_den); } }
  else { p.set('statuses', 'on_sale'); dat('priceFrom', k.gia_tu); dat('priceTo', k.gia_den); if (du) { dat('bedroomsFrom', k.pn); dat('floorsFrom', k.tang); dat('areaFrom', k.dt_tu); dat('areaTo', k.dt_den); dat('frontageFrom', k.ngang); } }
  return `https://proptech.thienkhoi.com/${thue ? 'rental/listings' : 'warehouse/sources'}?${p}`;
}
function yeuCauTK(k) { // tieu chi viet thanh chu, de copy nho Claude nhap hang
  const dv = k.loai === 'Thuê' ? ' triệu/tháng' : ' tỷ', kh = (a, b, d) => a > 0 && b > 0 ? `từ ${phay(a, 2)} đến ${phay(b, 2)}${d}` : a > 0 ? `từ ${phay(a, 2)}${d}` : b > 0 ? `tối đa ${phay(b, 2)}${d}` : '', g = kh(k.gia_tu, k.gia_den, dv), dt = kh(k.dt_tu, k.dt_den, ' m²');
  return [k.quan.length && 'khu vực ' + k.quan.join(', '), g && 'giá ' + g, k.pn > 0 && `ít nhất ${k.pn} phòng ngủ`, k.tang > 0 && `ít nhất ${k.tang} tầng`, dt && 'diện tích ' + dt, k.ngang > 0 && `ngang ít nhất ${phay(k.ngang, 2)} m`, k.duong === 'Xe hơi' ? 'xe hơi tới nhà' : k.duong === 'Mặt tiền' && 'nhà mặt tiền', k.thong && 'hẻm thông', k.sec !== '' && (k.sec ? `tối đa ${k.sec} sẹc` : 'không sẹc')].filter(Boolean);
}
let khungKh = null;
function bangKhach() { if (!khungKh) dungKhach(); return [khungKh]; }
function dungKhach() {
  khungKh = el('div', null, 'kkh'); const f = el('form'), tin = el('textarea'), kq = el('div', null, 'kqkh'), hoi = el('p', null, 'hoikh'), chon = new Map(); let nhom = [[], [], []], daTim = false, knCu = '';
  f.noValidate = true; tin.rows = 4; tin.placeholder = 'Dán tin nhắn của khách vào đây. Ví dụ:\nNhà 1,2 sẹt ok. Tối thiểu 2 phòng ngủ.\nQuanh q12, gv, phú nhuận. Hẻm xe hơi. 5 tỷ quay đầu'; tin.setAttribute('aria-label', 'Tin nhắn của khách'); hoi.setAttribute('role', 'status'); hoi.hidden = true;
  const o = (ten, chu, goi = '', cls = '') => { const l = el('label', null, cls), i = el('input'); i.name = ten; i.placeholder = goi; i.autocomplete = 'off'; if (ten !== 'ten') i.inputMode = ten === 'sdt' ? 'tel' : 'decimal'; l.append(el('span', chu), i); return l; };
  const s = (ten, chu, ds) => { const l = el('label'), i = el('select'); i.name = ten; ds.forEach(([v, t]) => i.add(new Option(t, v))); l.append(el('span', chu), i); return l; };
  const q = el('fieldset', null, 'qkh'); q.append(el('legend', 'Khu vực')); QUAN_KH.forEach(x => { const l = el('label'), c = el('input'); c.type = 'checkbox'; c.value = x; c.name = 'quan'; l.append(c, el('span', x.replace('Quận ', 'Q.'))); q.append(l); });
  const luoi = el('div', null, 'lkh'); luoi.append(s('loai', 'Khách cần', [['Mua', 'Mua nhà'], ['Thuê', 'Thuê nhà']]), s('duong', 'Đường vào', [['', 'Loại nào cũng được'], ['Xe hơi', 'Xe hơi tới nhà'], ['Mặt tiền', 'Nhà mặt tiền']]), o('gia_tu', 'Giá từ (tỷ)'), o('gia_den', 'Giá tối đa (tỷ)'), o('pn', 'Phòng ngủ, ít nhất'), o('tang', 'Số tầng, ít nhất'), o('dt_tu', 'Diện tích từ (m²)'), o('dt_den', 'Diện tích đến (m²)'), o('ngang', 'Ngang, ít nhất (m)'), s('sec', 'Số sẹc tối đa', [['', 'Không xét'], ['0', 'Không sẹc'], ['1', '1 sẹc'], ['2', '2 sẹc'], ['3', '3 sẹc']]), s('thong', 'Hẻm thông', [['', 'Không bắt buộc'], ['1', 'Phải thông']]));
  f.append(tin, hoi, luoi, q); const E = f.elements, nut = el('button', 'Tìm nhà phù hợp'), xoa = nutBam('Xóa, nhập khách khác', () => { f.reset(); tin.value = ''; daTim = false; chon.clear(); tinCu = knCu = ''; luotNg++; ngoai.replaceChildren(); kho.replaceChildren(); hoi.hidden = true; kq.replaceChildren(); doiDv(); locKh = null; nhanNut(); ve(); tin.focus(); }, 'phukh');
  const doiDv = () => { const d = E.loai.value === 'Thuê' ? '(triệu/tháng)' : '(tỷ)'; E.gia_tu.previousSibling.textContent = 'Giá từ ' + d; E.gia_den.previousSibling.textContent = 'Giá tối đa ' + d; }; E.loai.onchange = doiDv;
  const layK = () => { const x = t => so(E[t].value) > 0 ? so(E[t].value) : ''; return {loai:E.loai.value, duong:E.duong.value, thong:!!E.thong.value, sec:E.sec.value === '' ? '' : +E.sec.value, quan:[...q.querySelectorAll(':checked')].map(c => c.value), gia_tu:x('gia_tu'), gia_den:x('gia_den'), pn:x('pn'), tang:x('tang'), dt_tu:x('dt_tu'), dt_den:x('dt_den'), ngang:x('ngang')}; };
  const dien = k => { E.loai.value = k.loai; doiDv(); E.duong.value = k.duong || ''; E.thong.value = k.thong ? '1' : ''; E.sec.value = k.sec === undefined ? '' : String(Math.min(3, k.sec)); ['gia_tu', 'gia_den', 'pn', 'tang', 'dt_tu', 'dt_den', 'ngang'].forEach(t => E[t].value = k[t] ? String(k[t]).replace('.', ',') : ''); q.querySelectorAll('input').forEach(c => c.checked = k.quan.includes(c.value)); if (k.sdt) E.sdt.value = k.sdt; hoi.replaceChildren(...k.hoi.map(t => el('span', t))); hoi.hidden = !k.hoi.length; };
  let tinCu = ''; const doc = () => { if (tin.value.trim() === tinCu) return; tinCu = tin.value.trim(); if (tinCu) { dien(docNhuCau(tinCu)); tim(); } };
  let henDoc; tin.oninput = () => { clearTimeout(henDoc); henDoc = setTimeout(doc, 700); };
  const coChiaSe = !!navigator.share && matchMedia('(pointer:coarse)').matches; // dien thoai: mo bang chia se cua may (Zalo, Messenger...); may tinh: copy nhu cu
  const gui = nutBam('', () => { // chi dung chu va gia gan dung cua trang khach: khong lo so nha, gia le
    const ds = [...chon.values()], link = c => `${location.origin}/${c.loai}/${c.quan}/${c.slug}/?tu=zalo`, tin = (kem = true) => `Chào anh/chị, theo nhu cầu của mình có ${ds.length === 1 ? 'căn này' : ds.length + ' căn này'}, anh/chị xem hình và thông tin giúp:\n\n` + ds.map((c, i) => `${ds.length > 1 ? i + 1 + '. ' : ''}${c.ten}\n${c.gia}${kem ? '\n' + link(c) : ''}`).join('\n\n') + '\n\nAnh/chị ưng căn nào thì nhắn lại để hẹn giờ xem nhà.';
    const chep = navigator.clipboard ? navigator.clipboard.writeText(tin()).then(() => true, () => false) : Promise.resolve(false);
    if (!coChiaSe) return chep.then(k => bao(k ? 'Đã copy tin, mở Zalo của khách rồi dán' : 'Chưa copy được, thử lại'));
    // mot can: dua link rieng de Messenger cung nhan va hien khung xem truoc; nhieu can: link nam trong tin. Luon copy san phong khi ung dung chi lay link
    navigator.share(ds.length === 1 ? {text:tin(false), url:link(ds[0])} : {text:tin()}).then(() => chep).then(k => k && bao('Tin đã copy sẵn. Ứng dụng nào chỉ hiện link thì dán thêm vào', 7000), e => e.name !== 'AbortError' && chep.then(k => bao(k ? 'Máy chưa mở được bảng chia sẻ. Tin đã copy, bạn dán vào Zalo hoặc Messenger' : 'Chưa chia sẻ được, thử lại', 8000)));
  }, 'guikh');
  // Nguon ngoai: may chu doc cac trang rao tin cong khai, o day chi cham va xep nhu hang nha minh. De rieng, khong tron
  const ngoai = el('section', null, 'ngkh'); let luotNg = 0;
  const theNgoai = x => {
    const n = x.n, d = el('div', null, 'can'), h = el('h3'), a = el('a', n.ten, 'tenng'), u = el('ul', null, 'ykh'); a.href = n.url; a.target = '_blank'; a.rel = 'noopener noreferrer'; h.append(a);
    x.y.filter(y => !y.hoi).forEach(y => { const l = el('li', null, y.muc === 1 ? 'h' : y.muc ? 'x' : 'v'); l.append(el('i', y.muc === 1 ? '!' : y.muc ? '✗' : '✓'), el('span', y.chu)); u.append(l); });
    d.append(el('small', [n.nhom.map(t => NOI_NG[t]).join(', '), n.luc > 0 && 'đăng ' + new Date(n.luc).toLocaleDateString('vi-VN')].filter(Boolean).join(', ')), h, el('p', [n.gia > 0 && phay(n.gia, 2) + (n.gia_thue ? ' triệu/tháng' : ' tỷ'), n.dien_tich_m2 && phay(n.dien_tich_m2, 1) + ' m²', n.khu].filter(Boolean).join(', ')), u); return d;
  };
  const kho = el('section', null, 'ngkh');
  function khoTK(k) { // chi admin, va chi khi hang nha minh chua co can khop het
    if (TRANG !== 'admin' || quyen !== 'admin') return kho.replaceChildren();
    const thue = k.loai === 'Thuê', yc = yeuCauTK(k), them = thue ? k.dt_tu || k.dt_den : k.pn || k.tang || k.dt_tu || k.dt_den || k.ngang, lk = el('div', null, 'mong');
    const nut = (t, u) => { const a = el('a', t); a.href = u; a.target = '_blank'; a.rel = 'noopener noreferrer'; lk.append(a); };
    if (them) nut('Mở kho, lọc đủ tiêu chí', linkTK(k, true)); nut(them ? 'Mở kho, chỉ lọc khu vực và giá' : 'Mở kho đã lọc sẵn', linkTK(k, false));
    const sot = [k.duong === 'Xe hơi' ? 'xe hơi tới nhà' : k.duong === 'Mặt tiền' && 'nhà mặt tiền', k.thong && 'hẻm thông', k.sec !== '' && 'số sẹc', thue && k.pn && 'số phòng ngủ', thue && k.tang && 'số tầng', thue && k.ngang && 'bề ngang'].filter(Boolean);
    const o = [el('h2', 'Cào hàng trên Thiên Khôi'), el('p', `Tìm nhà ${thue ? 'thuê' : 'bán'}: ${yc.join(', ')}.`), lk];
    if (sot.length) o.push(el('p', `Kho không lọc được ${sot.join(', ')}, bạn đọc mô tả từng căn.`));
    if (them) o.push(el('p', 'Lọc đủ tiêu chí sẽ bỏ sót căn đầu chủ chưa ghi đủ thông tin. Ít căn quá thì bấm nút chỉ lọc khu vực và giá.'));
    o.push(nutBam('Copy lệnh nhờ Claude cào và nhập', () => {
      const t = `Dùng trình duyệt Chrome, vào kho Thiên Khôi đã lọc sẵn:\n${linkTK(k, false)}\n\nTìm nhà ${thue ? 'cho thuê' : 'bán'} đúng tiêu chí: ${yc.join(', ')}.\n\nĐọc mô tả và xem hình để loại căn không đúng, bỏ căn đã có trên trang, rồi nhập các căn đúng vào ${location.origin}/admin như các lần trước.`;
      navigator.clipboard.writeText(t).then(() => bao('Đã copy lệnh, mở Claude rồi dán'), () => bao('Chưa copy được, thử lại'));
    }, 'nutng')); kho.replaceChildren(...o);
  }
  async function timNgoai(k) {
    const luot = ++luotNg; if (!k.quan.length) return ngoai.replaceChildren(el('h2', 'Tìm ở trang ngoài'), el('p', 'Bạn chọn khu vực khách cần để tìm thêm trên các trang rao tin.'));
    ngoai.replaceChildren(el('h2', 'Tìm ở trang ngoài'), el('p', 'Đang đọc Chợ Tốt, Moso, Mua Bán…'));
    let r; try { r = await goi('ngTim', {loai:k.loai, quan:k.quan, gia_tu:k.gia_tu, gia_den:k.gia_den, pn:k.pn, duong:k.duong}); } catch (e) { if (luot === luotNg) ngoai.replaceChildren(el('h2', 'Tìm ở trang ngoài'), el('p', 'Chưa tìm được: ' + e.message), nutBam('Thử lại', () => timNgoai(k))); return; }
    if (luot !== luotNg) return; // khach da doi yeu cau
    const thay = new Map(), thue = k.loai === 'Thuê';
    r.ds.forEach(t => { // mot can hay rao o nhieu trang: cung gia, dien tich, so phong, phuong thi gop
      const kh = t.gia > 0 && t.dt > 0 ? [t.gia.toFixed(2), Math.round(t.dt), thuong(t.khu).split(',')[0].replace(/^(?:phuong|p\.?)\s*/, '').trim()].join('|') : t.url, c = thay.get(kh); if (c) { if (!c.nhom.includes(t.noi)) c.nhom.push(t.noi); return; }
      thay.set(kh, {ngoai:true, nhom:[t.noi], ten:t.ten, url:t.url, luc:t.luc, gia:t.gia, khu:t.khu, mt:t.mt, [thue ? 'gia_thue' : 'gia_ty']:t.gia || '', dien_tich_m2:t.dt || '', so_phong_ngu:t.pn || '', so_tang:t.tang || '', ngang:t.ngang || '', dia_chi:t.khu, phuong:'', duong:'', mo_ta:t.ten + '. ' + t.mo, anh:[]});
    });
    const ds = [[], [], []]; thay.forEach(n => { const x = xetKhach(n, k); if (x.nhom < 3) ds[x.nhom].push(x); }); ds.forEach(d => d.sort((a, b) => a.diem - b.diem));
    const o = [el('h2', ds[0].length + ds[1].length ? `${ds[0].length + ds[1].length} tin ở trang ngoài` : 'Trang ngoài chưa có tin phù hợp'), el('p', 'Tin người khác rao, chưa kiểm chứng. Gọi hỏi còn bán không và xem nhà trước khi báo khách.')];
    [[ds[0], 'Khớp hết', true], [ds[1], 'Gần đúng, cần hỏi thêm', !ds[0].length], [ds[2], 'Lệch một điều kiện', false]].forEach(m => khoiMuc(o, ...m, theNgoai));
    const ngoaiDoc = l => /^(?:bds|guland)$/.test(l.noi) || r.hong.includes(l.noi), dayLk = ds => { const d = el('div', null, 'mong'); ds.forEach(l => { const a = el('a', `${NOI_NG[l.noi]}, ${l.q}`); a.href = l.url; a.target = '_blank'; a.rel = 'noopener noreferrer'; d.append(a); }); return d; };
    o.splice(2, 0, el('p', `${[...new Set(r.link.filter(ngoaiDoc).map(l => NOI_NG[l.noi]))].join(', ')} không cho đọc tự động, bấm để mở trang đã lọc sẵn:`), dayLk(r.link.filter(ngoaiDoc)));
    const mo = el('details'); mo.append(el('summary', 'Mở trang còn lại theo khu vực'), dayLk(r.link.filter(l => !ngoaiDoc(l))));
    o.push(mo); ngoai.replaceChildren(...o);
  }
  const khoiMuc = (o, ds, ten, mo, the) => { if (!ds.length) return; const d = el('details'), than = el('div'); d.append(el('summary', `${ten} (${ds.length})`), than); let i = 0; const them = nutBam('Xem thêm', () => { than.append(...ds.slice(i, i += 10).map(the)); them.hidden = i >= ds.length; }); d.append(them); d.ontoggle = () => { if (d.open && !i) them.onclick(); }; d.open = mo; o.push(d); };
  const demGui = () => { gui.hidden = !chon.size; gui.textContent = `${coChiaSe ? 'Chia sẻ cho khách' : 'Copy tin gửi khách'} (${chon.size} căn)`; };
  const thuTheKh = x => {
    const n = x.n, d = el('div', null, 'can'), h = el('h3'), u = el('ul', null, 'ykh'), c = el('label', null, 'chkh'), i = el('input'); i.type = 'checkbox';
    h.append(nutBam(`${tenGon(n)}, ${giaChu(n)}`, () => toiCan(n), 'ten'));
    x.y.forEach(y => { const l = el('li', null, y.hoi || y.muc === 1 ? 'h' : y.muc ? 'x' : 'v'); l.append(el('i', y.hoi || y.muc === 1 ? '!' : y.muc ? '✗' : '✓'), el('span', y.chu)); u.append(l); });
    d.append(h, el('p', [n.dien_tich_m2 && n.dien_tich_m2 + ' m²', so(n.so_tang) > 0 && phay(so(n.so_tang), 1) + ' tầng', soPhong(n) && soPhong(n) + ' phòng ngủ', n.phuong && 'phường ' + boPX(n.phuong)].filter(Boolean).join(', ')), u);
    const coTrang = t => { i.checked = chon.has(t.k); i.onchange = () => { i.checked ? chon.set(t.k, t) : chon.delete(t.k); demGui(); }; c.append(i, 'Chọn gửi khách'); d.append(c); };
    timTrang(n).then(t => { if (t) return coTrang(t); const ch = el('small', 'Đang chờ tạo trang cho khách, thường vài phút, chậm nhất khoảng 30 phút. Có trang là ô chọn gửi tự hiện ở đây.'); d.append(ch); choTrang(n, ch, t => { ch.remove(); coTrang(t); }); });
    return d;
  };
  const nhanNut = () => { $('timkh').textContent = locKh ? `Đang lọc ${locKh.size} căn cho khách` : 'Tìm cho khách'; $('timkh').classList.toggle('co', !!locKh); };
  function tim(imLang) {
    const k = layK(); if (!k.quan.length && !k.gia_den && !k.gia_tu && !k.pn && !k.duong && !k.dt_tu && !k.dt_den && !k.ngang && !k.tang) { daTim = false; kho.replaceChildren(); kq.replaceChildren(el('p', 'Bạn nhập ít nhất giá hoặc khu vực khách cần.')); return; }
    daTim = true; chon.clear(); nhom = timChoKhach(k); const [a, b, c] = nhom, ve1 = a.concat(b), o = [], xem = el('div', null, 'tab');
    o.push(el('h2', a.length ? `${a.length} căn khớp` : b.length ? 'Chưa có căn khớp hết' : 'Chưa có căn phù hợp'), el('p', [a.length ? '' : b.length ? `Có ${b.length} căn gần đúng, chỗ nào chưa đúng đã ghi rõ.` : c.length ? 'Chỉ có các căn lệch một điều kiện ở dưới.' : 'Bạn thử nới giá, khu vực hoặc bỏ bớt điều kiện.', k.quan.length && !PH ? 'Chưa tải xong ranh phường nên chưa tính được căn lân cận.' : ''].filter(Boolean).join(' ')));
    if (ve1.length || c.length) { xem.append(nutBam('Chỉ hiện các căn này trên bản đồ', () => { locKh = new Set((ve1.length ? ve1 : c).map(x => x.n)); nhanNut(); moCho(false); ve(); xemHet(); }), nutBam('Hiện lại tất cả nhà', () => { locKh = null; nhanNut(); ve(); bao('Đã hiện lại tất cả nhà'); })); o.push(xem); }
    khoiMuc(o, a, 'Khớp hết', true, thuTheKh); khoiMuc(o, b, 'Gần đúng, cần hỏi thêm', true, thuTheKh); khoiMuc(o, c, 'Lệch một điều kiện', false, thuTheKh);
    demGui(); kq.replaceChildren(...o); a.length ? kho.replaceChildren() : khoTK(k); // khong co can khop het thi tu tim tiep o trang ngoai; co roi thi de nut
    const kn = JSON.stringify(k); if (imLang !== true || kn !== knCu) { knCu = kn; luotNg++; ngoai.replaceChildren(); if (a.length) ngoai.append(nutBam('Tìm thêm ở trang ngoài', () => timNgoai(k), 'nutng')); else timNgoai(k); } if (imLang !== true && innerWidth < 700) kq.scrollIntoView({block:'start', behavior:'smooth'});
  }
  xepKh = () => { locKh = null; nhanNut(); if (daTim) tim(true); }; // tai lai du lieu hoac vua co ranh phuong
  f.onsubmit = e => { e.preventDefault(); clearTimeout(henDoc); tin.value.trim() !== tinCu ? doc() : tim(); };
  const luu = el('details', null, 'luukh'), lh = el('div', null, 'lkh'), nl = nutBam('Lưu vào danh sách khách', async () => {
    const k = layK(), ten = E.ten.value.trim(); if (!ten) { bao('Bạn nhập tên khách trước khi lưu'); return E.ten.focus(); }
    nl.disabled = true; try { await goi('qlGhi', 'khach', {ten, sdt:E.sdt.value.trim(), nhu_cau:k.loai, nguon:'Zalo', gia_tu:k.gia_tu, gia_den:k.gia_den, khu_vuc:k.quan.join(', '), yeu_cau:(tin.value.trim() || [k.pn && `từ ${k.pn} phòng ngủ`, k.duong, k.sec !== '' && `tối đa ${k.sec} sẹc`].filter(Boolean).join(', ')).slice(0, 1000)}); bao('Đã lưu khách, xem ở trang Quản lý, mục Khách'); luu.open = false; } catch (e) { bao('Chưa lưu được: ' + e.message, 7000); } nl.disabled = false;
  });
  lh.append(o('ten', 'Tên khách'), o('sdt', 'Số điện thoại')); luu.append(el('summary', 'Lưu khách này để theo dõi'), lh, nl);
  f.append(nut, xoa, luu); khungKh.append(f, kq, gui, kho, ngoai); demGui();
}
$('timkh').onclick = () => { mucCho = 'khach'; moCho(true); };
} // het khoi chung
