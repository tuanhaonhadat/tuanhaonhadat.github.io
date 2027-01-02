// Dien va dang tren tung trang nha dat. Moi trang: dien(v, t, ui) dien het form; nut() tra ve nut dang; xong() cho biet trang da nhan tin.
// tuTay: buoc cuoi trang bat nguoi dung tu lam (ma xac nhan, tra phi) nen tien ich dung truoc do. Khong goi chrome.* o day de thu duoc ngoai tien ich.
var TD = (() => {
const {goc, thay, cho, doi, timO, dien, chon, bam, ganHinh} = TH;
const $ = i => document.getElementById(i), so = v => String(v).replace('.', ','), chu = s => String(s || '').normalize('NFKC');
const ngan = (s, n) => { s = chu(s).replace(/\s+/g, ' ').trim(); return s.length <= n ? s : s.slice(0, n + 1).replace(/\s+\S*$/, ''); };
const nutChu = (re, g = document) => [...g.querySelectorAll('button,[role=button],input[type=submit],a')].filter(x => thay(x) && !x.closest('nav,header,[id^=thbh]') && re.test(goc(x.textContent || x.value))).pop();
const hop = () => [...document.querySelectorAll('[role=dialog],[class*=Modal-content]')].filter(thay).pop();
const loaiQuan = q => /^(quan|tp|thanh pho|huyen)/.test(goc(q)) ? q : /binh chanh|hoc mon|nha be|cu chi|can gio/.test(goc(q)) ? 'Huyện ' + q : goc(q) === 'thu duc' ? 'Thành phố Thủ Đức' : 'Quận ' + q;
const khopNoi = (a, b) => { const g = x => goc(x).replace(/^(phuong|xa|quan|huyen|thi tran|thanh pho|tp) /, '').replace(/^0+(?=\d)/, ''); return g(a) === g(b); };
const tenDuong = d => goc(d).replace(/^(duong|pho) (?!so\b|\d)/, '').replace(/ so /g, ' ');
const loiTrang = () => { const r = [...document.querySelectorAll('[role=alert],.toast-message,.swal-text,.invalid-feedback,label.error,.mantine-InputWrapper-error,[class*=error i],[class*=Notification-description]')].filter(x => thay(x) && !x.querySelector('input,textarea,button,div div') && x.textContent.trim().length > 7 && x.textContent.length < 160 && !x.closest('[id^=thbh]')).map(x => x.textContent.trim().replace(/\s+/g, ' ')); return [...new Set(r)].slice(0, 4).join('; '); };
const thanhCong = () => /(dang tin|ky gui|tao tin|gui tin|tin dang)[^.]{0,40} thanh cong|thanh cong[^.]{0,30}(dang tin|tin dang)|tin (cua ban )?(dang|da) (duoc |cho )(duyet|kiem duyet|gui)/.test(goc(document.body.innerText));
// ---- select thuong ----
async function sel(e, khop, cho1 = 0) { if (!e) return false; if (cho1) await doi(() => e.options.length > 1, cho1); const o = [...e.options].find(x => khop(x.text.trim())); if (!o) return false; if (e.value !== o.value) { e.value = o.value; e.dispatchEvent(new Event('change', {bubbles: true})); await cho(300); } return true; }
const dat = async (e, v) => { if (!e || v === '' || v == null) return false; const r = await dien(e, v); for (const k of ['keyup', 'blur']) e.dispatchEvent(new Event(k, {bubbles: true})); return r; };

const guland = { form: () => $('form-create-post') && $('province_id_create_post'),
  async dien(v, t, {ghi, song}) {
    const f = $('form-create-post'), o = n => f.querySelector(`[name="${n}"]`), rd = (n, re) => { const r = [...f.querySelectorAll(`[name="${n}"]`)].find(x => re.test(goc(x.closest('label,div')?.textContent))); if (r && !r.checked) r.click(); return !!r; };
    rd('method', t.thue ? /^cho thue/ : /^(can )?ban/); await cho(300);
    ghi('TP.HCM', await sel($('province_id_create_post'), x => /ho chi minh/.test(goc(x)))); song();
    ghi(t.quan || 'Quận', t.quan && await sel($('district_id'), x => /^(quan|huyen|thanh pho)/.test(goc(x)) && khopNoi(x, t.quan), 8000)); song();
    ghi(t.phuong || 'Phường', t.phuong && await sel($('ward_id'), x => khopNoi(x, t.phuong), 8000)); song();
    ghi('Loại: Nhà riêng', await sel($('Form__SelectPropertyType'), x => goc(x) === 'nha rieng')); await cho(900); song();
    ghi('Đường: ' + (t.duong || 'chưa rõ'), t.duong && await guland.chonDuong(t.duong)); song();
    await dat(o('size'), t.dt); await dat(o('size_with_people'), t.dt); await dat(o('size_floor'), t.dt); ghi('Diện tích', +o('size')?.value > 0);
    ghi('Chiều ngang', await dat(o('horizontal'), t.ngang)); await dat(o('long'), t.dai);
    ghi('Số tầng', await dat(o('number_floor'), t.tang)); await dat(o('number_bed_room'), t.pn); await dat(o('number_bath_room'), t.wc); song();
    const ct = t.tang >= 2 && t.tang <= 3 ? /^nha pho lien ke tu 2/ : t.tang >= 4 && t.tang <= 5 ? /^nha pho lien ke tu 4/ : null; ghi('Loại công trình', !!ct && await sel(o('construction_type'), x => ct.test(goc(x))), false);
    const vt = t.hem === 'mattien' ? /^mat duong/ : t.xe === 'Xe hơi' ? /^hem 1 xe hoi/ : t.xe === 'Xe máy' ? /^hem xe may/ : null; ghi('Vị trí hẻm', !!vt && await sel(o('road_position'), x => vt.test(goc(x))), false);
    await dat(o('built_years'), t.namXay); const nx = o('built_years')?.value; ghi('Số năm đã xây' + (nx && !t.namXay ? `: trang tự ghi ${nx}, bạn sửa nếu sai` : ''), !!nx, false);
    if (t.sohong) rd('legal_book_type', /^so hong/); song();
    ghi('Giá', await dat(o('price'), t.gia)); ghi('Tiêu đề', await dat(o('title'), ngan(t.tieuDe, 99)), true, t.tieuDe); ghi('Mô tả', await dat(o('amenity'), chu(t.moTa)), true, t.moTa);
    ghi(`${v.anh.length} hình`, v.anh.length > 0 && guland.hinh(v.anh)); const mp = $('InputRadio-PostType-Free'); if (mp && !mp.checked) mp.click(); ghi('Tin thường, miễn phí', !!mp?.checked); await cho(1500);
  },
  hinh(anh) { const e = $('file_real'); if (!e) return false; if (e.files.length) return true; const d = new DataTransfer(); TH.tep(anh).slice(0, 20).forEach(x => d.items.add(x)); e.files = d.files; e.dispatchEvent(new Event('change', {bubbles: true})); return true; },
  async chonDuong(d) {
    const e = $('road_id_create_post'), k = e?.nextElementSibling?.querySelector('.select2-selection'); if (!k) return false; if (e.value && tenDuong(e.selectedOptions[0].text) === tenDuong(d)) return true;
    if (!document.querySelector('.select2-container--open .select2-search__field')) k.dispatchEvent(new MouseEvent('mousedown', {bubbles: true, cancelable: true}));
    const o = await doi(() => document.querySelector('.select2-container--open .select2-search__field'), 3000); if (!o) return false;
    o.value = d; o.dispatchEvent(new Event('input', {bubbles: true})); o.dispatchEvent(new KeyboardEvent('keyup', {bubbles: true}));
    const m = await doi(() => [...document.querySelectorAll('.select2-results__option')].find(x => tenDuong(x.textContent) === tenDuong(d)), 6000);
    if (!m) { k.dispatchEvent(new MouseEvent('mousedown', {bubbles: true, cancelable: true})); return false; }
    m.dispatchEvent(new MouseEvent('mouseup', {bubbles: true, cancelable: true})); await cho(500); return !!e.value;
  },
  nut: () => $('InputRadio-PostType-Free')?.checked && $('btn-save'), xong: () => !/^\/ky-gui\/?$/.test(location.pathname) || thanhCong()
};

const moso = { // dang mot tin tru MP va phai tick cam ket phap ly: nguoi dung tu lam
  tuTay: 'Moso trừ MP cho mỗi tin và bắt tick cam kết. Bạn xem lại, tick cam kết rồi bấm Đăng ngay.', form: () => { const m = nutChu(/^tao tin moi$/, hop() || document.createElement('div')); if (m) { m.click(); return null; } return nutChu(/^dia chi/) && nutChu(/^nha$/); }, // trang hoi tin soan do lan truoc: tao tin moi
  async dien(v, t, {ghi, song}) {
    nutChu(/^nha$/).click(); await cho(500); nutChu(/^moi gioi$/)?.click(); await cho(300);
    ghi('Địa chỉ', await moso.diaChi(t)); song();
    const o = (ten, x) => x ? dat(timO([ten]), x) : false;
    ghi('Giá', await o(t.thue ? 'gia thue' : 'gia ban', t.gia)); ghi('Chiều ngang', await o('chieu ngang', t.ngang && so(t.ngang))); ghi('Chiều dài', await o('chieu dai', t.dai && so(t.dai))); ghi('Diện tích công nhận', await o('dien tich cong nhan', t.dt && so(t.dt))); song();
    ghi('Số tầng', await o('so tang', t.tang && Math.round(t.tang))); ghi('Phòng ngủ', await o('phong ngu', t.pn)); ghi('Phòng tắm', await o('phong tam', t.wc)); song();
    const e = $('listing-title') || timO(['tieu de']); ghi('Tiêu đề', e && await dat(e, ngan(t.tieuDe, 100)), false, t.tieuDe);
    const mt = timO(['mo ta'], x => x.tagName === 'TEXTAREA' && x !== e && !/dan link/.test(goc(x.placeholder))); ghi('Mô tả', mt && await dat(mt, chu(t.moTa).slice(0, 3000)), true, t.moTa);
    if (!moso.daHinh) { const f = [...document.querySelectorAll('input[type=file]')].filter(x => x.multiple && !/pdf|video/i.test(x.accept)); moso.daHinh = v.anh.length > 2 && !!f.length && moso.hinh(f[0], v.anh); } ghi(`${v.anh.length} hình` + (v.anh.length < 3 ? ' (Moso cần ít nhất 3)' : ''), !!moso.daHinh); await cho(1500); song();
  },
  hinh(e, anh) { const d = new DataTransfer(); TH.tep(anh).slice(0, 20).forEach(x => d.items.add(x)); e.files = d.files; e.dispatchEvent(new Event('change', {bubbles: true})); return true; },
  async diaChi(t) {
    if (!t.duong || !t.quan || !t.phuong) return false; nutChu(/^dia chi/).click(); const d = await doi(() => [...document.querySelectorAll('[role=dialog]')].find(x => thay(x) && /ten duong/.test(goc(x.textContent))), 5000); if (!d) return false;
    for (const [nhan, khop] of [[/^tinh/, x => /ho chi minh/.test(goc(x))], [/^quan/, x => khopNoi(x, t.quan)], [/^phuong/, x => khopNoi(x, t.phuong)]]) {
      const b = await doi(() => [...d.querySelectorAll('button')].find(x => nhan.test(goc(x.textContent)) && !x.disabled), 5000); if (!b) return false; b.click();
      const m = await doi(() => [...document.querySelectorAll('li button')].find(x => thay(x) && khop(x.textContent.trim())), 6000); if (!m) { document.activeElement?.dispatchEvent(new KeyboardEvent('keydown', {key: 'Escape', bubbles: true})); return false; } m.click(); await cho(700);
    }
    // Moso bat ghi so nha va thu 5 MP neu an so nha. Khong ghi so that, khong mua an: chi ghi "Hem" hoac "Mat tien"
    const ok = await dat(timO(['ten duong'], () => true, d), t.duong) && await dat(timO(['so nha'], () => true, d), t.hem === 'mattien' ? 'Mặt tiền' : 'Hẻm'), s = d.querySelector('input[role=switch]');
    if (!ok || !s) return false; if (!s.checked) { s.click(); await cho(500); } if (!s.checked || /an so nha.{0,20}\d+ ?mp/.test(goc(d.innerText))) return false;
    nutChu(/^xac nhan$/, d).click(); const g = await doi(() => [...document.querySelectorAll('[role=dialog]')].find(x => thay(x) && /^goi y dia chi moi/.test(goc(x.innerText))) || !thay(d), 6000);
    if (g && g !== true) { const ds = [...g.querySelectorAll('button,[role=button],label,[class*=Paper-root],[class*=card i]')].filter(x => thay(x) && /ho chi minh/.test(goc(x.textContent))); (ds.find(x => goc(x.textContent).includes(goc(t.phuong))) || ds[0] || [...g.querySelectorAll('*')].filter(x => /ho chi minh/.test(goc(x.textContent))).pop())?.click(); }
    return !!await doi(() => !/nhan de nhap/.test(goc(nutChu(/^dia chi/)?.textContent || 'nhan de nhap')) && ![...document.querySelectorAll('[role=dialog]')].some(thay), 7000);
  },
  async truocDang({ghi}) { const b = nutChu(/^xem truoc khi dang/); if (!b) return false; b.click(); const r = await doi(() => nutChu(/^dang ngay$/), 15000); ghi('Trang xem trước', !!r); return !!r; },
};

const alonhadat = {
  tuTay: 'Alonhadat bắt gõ mã xác nhận. Bạn xem lại tin, tick đồng ý, gõ mã trong hình rồi bấm Đăng tin.', form: () => $('tieude') && $('noidung'),
  async dien(v, t, {ghi, song}) {
    ghi('Loại tin', await sel($('loaitin'), x => (t.thue ? /^cho thue/ : /^(can )?ban/).test(goc(x)))); ghi('Loại nhà', await sel($('loaibds'), x => (t.hem === 'mattien' ? /nha mat (tien|pho)/ : /nha trong hem|nha hem|nha rieng/).test(goc(x))), false);
    ghi('TP.HCM', await sel($('tinh'), x => /ho chi minh/.test(goc(x)))); await cho(900); ghi(t.quan || 'Quận', t.quan && await sel($('huyen'), x => khopNoi(x, t.quan), 6000)); await cho(900); song();
    ghi(t.phuong || 'Phường', t.phuong && await sel($('phuong'), x => khopNoi(x, t.phuong), 6000), false); const d = $('duong'); ghi('Đường', d?.tagName === 'SELECT' ? await sel(d, x => tenDuong(x) === tenDuong(t.duong), 4000) : await dat(d, t.duong), false); song();
    ghi('Tiêu đề', await dat($('tieude'), ngan(t.tieuDe, 99)), true, t.tieuDe); ghi('Nội dung', await dat($('noidung'), chu(t.moTa)), true, t.moTa); ghi('Diện tích', await dat($('dientich'), t.dt && so(t.dt)));
    const tr = t.gia / 1e6, ty = t.gia >= 1e9 && $('cachtinh')?.tagName === 'SELECT' && await sel($('cachtinh'), x => goc(x) === 'ty'), tg = !ty && $('cachtinh')?.tagName === 'SELECT' && await sel($('cachtinh'), x => /^trieu( dong)?$/.test(goc(x))); ghi('Giá', await dat($('gia'), ty ? so(t.gia / 1e9) : tg ? so(tr) : t.gia)); song();
    for (const [i, x] of [['solau', t.tang && Math.max(0, Math.round(t.tang) - 1)], ['sophongngu', t.pn], ['chieungang', t.ngang && so(t.ngang)], ['chieudai', t.dai && so(t.dai)]]) if (x !== '' && x != null) $(i)?.tagName === 'SELECT' ? await sel($(i), y => parseInt(y) === +x) : await dat($(i), x);
    if (t.sohong) await sel($('phaply'), x => /so hong|so do/.test(goc(x))); if (t.xe === 'Xe hơi' && $('xehoi') && !$('xehoi').checked) $('xehoi').click(); const mp = $('htd_tin_thuong'); if (mp && !mp.checked) mp.click();
    const e = $('img'); if (e && !e.files.length && v.anh.length) { const k = new DataTransfer(); TH.tep(v.anh).slice(0, e.multiple ? 10 : 1).forEach(x => k.items.add(x)); e.files = k.files; e.dispatchEvent(new Event('change', {bubbles: true})); } ghi(`${v.anh.length} hình`, !!e?.files.length, false);
  }
};

const chotot = { form: () => nutChu(/^nha o$/) && nutChu(/^cho thue$/),
  async dien(v, t, {ghi, song}) {
    if (!timO(['dien tich dat'])) { nutChu(/^nha o$/).click(); await cho(900); nutChu(t.thue ? /^cho thue$/ : /^ban$/).click(); await doi(() => timO(['dien tich dat', 'dien tich']), 8000); } song();
    ghi('Địa chỉ', await chotot.diaChi(t)); song();
    const cb = ten => [...document.querySelectorAll('[role=combobox]')].find(x => thay(x) && goc(x.closest('label')?.textContent || x.parentElement.textContent).includes(ten)), ch = async (ten, ds) => { const e = cb(ten); return !!e && await chon(e, ds); };
    ghi('Loại hình', await ch('loai hinh', t.hem === 'mattien' ? ['Nhà mặt phố, mặt tiền', 'Nhà mặt tiền'] : ['Nhà ngõ, hẻm', 'Nhà hẻm'])); ghi('Diện tích đất', await dat(timO(['dien tich dat', 'dien tich']), t.dt && so(t.dt)));
    ghi('Phòng ngủ', t.pn && await ch('so phong ngu', [t.pn + ' phòng', t.pn + ' phòng ngủ', String(t.pn), ...(t.pn > 10 ? ['Nhiều hơn 10 phòng'] : [])])); ghi('Phòng vệ sinh', t.wc && await ch('so phong ve sinh', [t.wc + ' phòng', t.wc + ' phòng vệ sinh', String(t.wc), ...(t.wc > 6 ? ['Nhiều hơn 6 phòng'] : [])]), false); song();
    ghi('Số tầng', await dat(timO(['tong so tang']), t.tang && Math.round(t.tang)), false); ghi('Giấy tờ', t.sohong && await ch('giay to phap ly', ['Đã có sổ', 'Đã có sổ hồng', 'Sổ hồng riêng']));
    if (!chotot.daHinh) { const f = [...document.querySelectorAll('input[type=file]')].find(x => x.multiple && /video/.test(x.accept)) ; const e = f || document.querySelector('input[type=file][multiple]'); if (e && v.anh.length > 2) { const d = new DataTransfer(); TH.tep(v.anh).slice(0, 12).forEach(x => d.items.add(x)); e.files = d.files; e.dispatchEvent(new Event('change', {bubbles: true})); chotot.daHinh = true; } } ghi(`${v.anh.length} hình` + (v.anh.length < 3 ? ' (Chợ Tốt cần ít nhất 3)' : ''), !!chotot.daHinh); song();
    ghi('Tiêu đề', await dat(timO(['tieu de tin dang', 'tieu de']), ngan(t.tieuDe, 50)), true, t.tieuDe); ghi('Giá', await dat(timO([t.thue ? 'gia thue' : 'gia ban', 'gia']), t.gia)); ghi('Mô tả', await dat(timO(['mo ta'], x => x.tagName === 'TEXTAREA'), chu(t.moTa).slice(0, 1500)), true, t.moTa); await cho(4000);
  },
  async diaChi(t) {
    if (!t.duong || !t.quan || !t.phuong) return false; const g = await doi(() => [...document.querySelectorAll('textarea,input')].find(x => thay(x) && /^chon dia chi$/.test(goc(x.placeholder))), 6000); if (!g) return false;
    if (g.value) return true; const mo0 = () => [...document.querySelectorAll('[role=combobox]')].some(x => thay(x) && goc(x.textContent).startsWith('tinh, thanh pho'));
    for (let i = 0; i < 4 && !mo0(); i++) { const k = [...document.querySelectorAll('div,span,p,label')].filter(x => thay(x) && /^dia chi$/.test(goc(x.textContent))).pop(); (i % 2 ? g : k || g).click(); await doi(mo0, 2500); } if (!mo0()) return false; // form vua hien thi bam lan dau co khi chua an
    const mo = async (ten, khop, go) => {
      const e = await doi(() => [...document.querySelectorAll('[role=combobox]')].filter(x => thay(x) && goc(x.textContent).startsWith(ten)).pop(), 4000); if (!e) return false; const cu = new Set(document.querySelectorAll('body *')), i = e.querySelector('input'); (i || e).focus(); bam(e); await cho(500); if (go && i) await dien(i, go);
      const m = await doi(() => [...document.querySelectorAll(go ? '[role=menuitem],li' : 'body *')].filter(x => !cu.has(x) && thay(x) && (go || !x.childElementCount) && khop((x.innerText || '').trim())).sort((a, b) => goc(a.innerText).includes(goc(t.phuong) + ',') - goc(b.innerText).includes(goc(t.phuong) + ',')).pop(), 6000); if (!m) return false; bam(m); await cho(900); return true;
    };
    const ok = await mo('tinh, thanh pho', x => /^(tp|thanh pho) ho chi minh$/.test(goc(x))) && await mo('quan, huyen', x => khopNoi(x, t.quan)) && await mo('phuong, xa', x => khopNoi(x, t.phuong)) && await mo('ten duong', x => tenDuong(x.split(/[,\n]/)[0]) === tenDuong(t.duong), t.duong);
    const b = ok && await doi(() => { const x = nutChu(/^xong$/); return x && !x.disabled && x; }, 4000); if (!b) { return false; } b.click(); await cho(900); return true;
  },
  nut: () => { const b = nutChu(/^dang tin$/); return b && !b.disabled ? b : null; }, xong: () => thanhCong() || !/^\/dang-tin/.test(location.pathname)
};

const bds = { // dia chi roi cac o; buoc cau hinh va tra phi nguoi dung tu lam
  tuTay: 'Batdongsan thu phí tin đăng. Bạn xem lại, bấm Tiếp tục, chọn gói và tự trả phí.', form: () => document.querySelector('#lcp-listing-type-block'),
  async diaChi(t) {
    if (document.querySelector('#lcp-acreage-input')) return true; if (!t.quan) return false;
    const dong = () => { const b = [...document.querySelectorAll('[role=dialog],[class*=modal i],[class*=popup i]')].filter(x => thay(x) && /danh gia trai nghiem/.test(goc(x.textContent))).pop()?.querySelector('button,svg,[class*=close i]'); if (b) bam(b.closest('button') || b); };
    const o = () => [...document.querySelectorAll('input')].filter(x => thay(x) && goc(x.placeholder) === 'nhap dia chi'); const a = await doi(() => o()[0], 6000); if (!a) return false; a.click(); a.focus(); const e = await doi(() => o().length > 1 && o().pop(), 4000); if (!e) return false; dong();
    await dien(e, (t.duong ? t.duong + ', ' : '') + t.quan); const q = goc(t.quan), d = tenDuong(t.duong);
    const m = await doi(() => [...document.querySelectorAll('span,li,div')].filter(x => !x.childElementCount && thay(x) && goc(x.textContent).includes(q) && /ho chi minh/.test(goc(x.textContent)) && (!d || tenDuong(x.textContent.split(',')[0]) === d))[0], 6000); dong(); if (!m) return false; m.click();
    const p = await doi(() => document.querySelector('#lcp-ward-input'), 5000); if (!p) return false; await cho(600); dong(); if (!p.value && !(t.phuong && await chon(p, [t.phuong, t.phuong.replace(/^(Phường|Xã) /, '')]))) return false;
    const b = nutChu(/^xac nhan$/); if (!b) return false; const moi = await doi(() => [...document.querySelectorAll('input[type=radio]')].find(x => /dia chi do he thong goi y|ho chi minh/.test(goc(x.parentElement?.parentElement?.textContent))), 3000); if (moi && !moi.checked) { moi.click(); await cho(500); } // trang hoi them dia chi moi sau sap nhap
    b.click(); return !!await doi(() => document.querySelector('#lcp-acreage-input'), 7000);
  }
};
// ---- Instagram, Threads: khong co form nha dat, chi hinh va chu; gan the bang @ten nguoi dung trong bai ----
const nutD = re => { const d = hop(); return d && [...d.querySelectorAll('[role=button],button')].filter(x => thay(x) && [x.innerText, x.querySelector('svg')?.getAttribute('aria-label')].some(c => c && re.test(goc(c)))).pop(); };
const oSoan = () => [...(hop()?.querySelectorAll('[contenteditable=true]') || [])].find(thay);
const tenIG = s => { const x = String(s || '').trim().replace(/^.*(?:instagram|threads)\.(?:com|net)\/@?/i, '').replace(/^@/, '').replace(/[/?].*$/, ''); return /^[a-z0-9._]{2,30}$/i.test(x) ? x : ''; };
let lanMo = 0; const moNut = re => { if (Date.now() - lanMo < 2500) return; const b = [...document.querySelectorAll('a,[role=button]')].find(x => re.test(goc(x.querySelector('svg')?.getAttribute('aria-label') || x.innerText)) && !x.closest('[id^=thbh],[role=dialog]')); if (b) { lanMo = Date.now(); b.click(); } };
function rutGon(t, toiDa, tag) { // giu tieu de, dong Ma tin va the; phan giua cat theo cau cho vua so chu
  const dai = s => [...s].length, dong = t.moTa.split('\n').filter(x => x.trim()), ma = /^ma tin/.test(goc(dong[dong.length - 1])) ? dong.pop() : '', cuoi = [ma, tag && '@' + tag].filter(Boolean).join('\n'); let r = t.tieuDe.trim();
  const con = () => toiDa - dai(r) - (cuoi ? dai(cuoi) + 1 : 0) - 1;
  for (const d of dong) { if (dai(d) <= con()) { r += '\n' + d; continue; } let c = ''; for (const x of d.match(/[^.!?]+[.!?]*\s*/g) || []) { if (dai((c + x).trimEnd()) > con()) break; c += x; } if (dai(c) > 25) r += '\n' + c.trimEnd(); break; }
  return [r, cuoi].filter(Boolean).join('\n');
}
const ganTen = (t, ghi) => { const k = tenIG(t.tag); if (t.tag) ghi(k ? 'Gắn thẻ @' + k : `Gắn thẻ ${t.tag}: không phải tên người dùng, đã bỏ qua`, !!k, false); return k; };
const ig = {
  form: () => { const d = hop(); if (d && (d.querySelector('input[type=file]') || oSoan())) return d; if (!d) moNut(/^(bai viet|post|tao|create|bai viet moi|new post)$/); return null; },
  async dien(v, t, {ghi, song}) {
    if (!oSoan()) {
      const co = v.anh.length > 0 && ganHinh(v.anh.slice(0, 10), hop()) && await doi(() => nutD(/^(tiep|next)$/), 30000); ghi(`${Math.min(v.anh.length, 10)} hình`, co); if (!co) return; await cho(600); song();
      const c = nutD(/^(chon kich thuoc cat|select crop)$/); if (c) { c.click(); const g = await doi(() => nutD(/^(goc|original)$/), 2500); if (g) { g.click(); await cho(500); } } // giu nguyen khung hinh, khong cat vuong
      for (let i = 0; i < 4 && !oSoan(); i++) { nutD(/^(tiep|next)$/)?.click(); await doi(oSoan, 3000); song(); }
    }
    const e = oSoan(); if (!e) return ghi('Chú thích', false); const tag = ganTen(t, ghi), chu = rutGon(t, 2150, tag); ghi('Chú thích', await dien(e, chu), true, chu);
  },
  nut: () => nutD(/^(chia se|share)$/),
  xong: () => /da (duoc )?chia se bai viet|bai viet cua ban da duoc chia se|post has been shared|post shared/.test(goc(hop()?.innerText))
};
let hetHop = 0;
async function chuDe(ten) { // o "Cong dong hoac chu de" canh ten tai khoan: go ten roi chon dung muc trung ten; chua co thi Threads tao chu de moi
  const o = () => [...(hop()?.querySelectorAll('input[type=search]') || [])].find(x => /cong dong|chu de|communit|topic/.test(goc(x.placeholder || x.getAttribute('aria-label')))) || hop()?.querySelector('input[type=search]'), muc = () => [...document.querySelectorAll('[role=option]')].filter(thay), e = o(); if (!e) return false;
  if (goc(e.value) === goc(ten) && !muc().length) return true;
  e.focus(); await cho(300); await dien(e, ten); const dong = () => muc().flatMap(x => [...x.querySelectorAll('span')]).find(y => !y.childElementCount && goc(y.textContent) === goc(ten));
  const m = await doi(dong, 6000); if (m) { await cho(300); (dong() || m).click(); // bam vao dong chu: bam the li thi Threads khong nhan
    if (await doi(() => !muc().length && goc(o()?.value) === goc(ten), 3000)) return true; }
  if (o()) { await dien(o(), ''); o().blur(); } return false; // khong chon duoc thi de trong, bai van dang
}
const threads = {
  form: () => { if (oSoan() && hop().querySelector('input[type=file]')) { hetHop = 0; return hop(); } if (!hop()) moNut(/^(thread moi|new thread)$/); return null; },
  async dien(v, t, {ghi, song}) {
    const d = hop(), tag = ganTen(t, ghi), chu = rutGon(t, 490, tag); ghi('Nội dung (Threads tối đa 500 chữ)', await dien(oSoan(), chu), true, chu); song();
    if (t.chuDe) { ghi('Chủ đề: ' + t.chuDe, await chuDe(t.chuDe), false); song(); }
    if (v.anh.length) { const n = Math.min(v.anh.length, 10), co = d.dataset.thHinh || ganHinh(v.anh.slice(0, 10), d) && await doi(() => d.querySelectorAll('img[src^=blob],img[src^=data]').length || d.querySelectorAll('img').length > 2, 15000); if (co) d.dataset.thHinh = 1; ghi(`${n} hình`, co); await cho(2500); }
    if ([...d.querySelectorAll('span,div')].some(x => !x.childElementCount && /^-\d+$/.test(x.textContent.trim()))) ghi('Nội dung dài quá 500 chữ', false);
  },
  nut: () => { const b = nutD(/^(dang|post)$/); return b && b.getAttribute('aria-disabled') !== 'true' ? b : null; },
  xong: () => { if (hop()) { hetHop = 0; return false; } hetHop = hetHop || Date.now(); return [...document.querySelectorAll('span,div')].some(x => !x.childElementCount && /^(da dang|posted)\W*$/.test(goc(x.textContent))) || Date.now() - hetHop > 20000 && !loiTrang(); } // khung dong la da gui; cho them cho hinh tai xong
};
return {ig, threads, tenIG, rutGon, guland, moso, alonhadat, chotot, bds, loiTrang, nutChu};
})();
