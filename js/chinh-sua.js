// Trang chinh-sua.html (dùng trên BẢN DEMO): anh Hải và Ms Nguyên tự sửa giá, menu, chính sách, ảnh menu của từng tàu.
// Bấm Lưu: bản sửa ghi vào Google Sheet (tab "Bản sửa (demo)", cần Mã quản lý); bản demo đọc bản sửa này khi mở trang.
// Web thật KHÔNG đổi cho tới khi chạy `node cong-cu/lay-ban-sua.js` rồi push.

var KHOA_MA_CHINH_SUA = 'veTauSaiGon.maQuanLyLich';

function dongChu(ds) { return (ds || []).join('\n'); }
function tachDong(chu) { return String(chu || '').split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean); }
function tachLinkAnh(chu) { return String(chu || '').split(/[\s,]+/).map(function (s) { return s.trim(); }).filter(Boolean); }

// Link chia sẻ Google Drive (…/file/d/<id>/view hoặc open?id=<id>) đổi sang link ảnh hiện được trên web.
function linkAnhHienDuoc(link) {
  var s = String(link || '').trim();
  var m = /drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([\w-]{10,})/.exec(s);
  return m ? 'https://drive.google.com/thumbnail?id=' + m[1] + '&sz=w1600' : s;
}

// HTML form sửa 1 tàu (giá trị lấy từ dữ liệu đang hiện trên bản demo).
function taoFormSuaTau(tau, anhThucDon) {
  var e = escapeHtml;
  var anhTau = (anhThucDon && anhThucDon[tau.slug]) || {};
  var o = function (ten, nhan, giaTri, goiY) {
    return '<div class="o-nhap ca-dong"><label>' + nhan + (goiY ? ' <small>(' + goiY + ')</small>' : '') +
      '<textarea rows="4" name="' + ten + '">' + e(giaTri) + '</textarea></label></div>';
  };
  var g = tau.gioChay || {};
  var html = '<h2>' + e(tau.ten) + '</h2>' +
    o('noiBat', 'Điểm nổi bật', dongChu(tau.noiBat), 'mỗi dòng 1 ý') +
    '<div class="luoi-form">' +
    '<div class="o-nhap"><label>Đón khách<input type="text" name="donKhach" value="' + e(g.donKhach || '') + '"></label></div>' +
    '<div class="o-nhap"><label>Khởi hành<input type="text" name="khoiHanh" value="' + e(g.khoiHanh || '') + '"></label></div>' +
    '<div class="o-nhap"><label>Cập bến<input type="text" name="capBen" value="' + e(g.capBen || '') + '"></label></div>' +
    '<div class="o-nhap ca-dong"><label>Ghi chú giờ chạy<input type="text" name="ghiChuGio" value="' + e(g.ghiChu || '') + '"></label></div>' +
    '</div>' +
    o('loTrinh', 'Lộ trình', dongChu(tau.loTrinh), 'mỗi dòng 1 điểm');
  (tau.bangGia || []).forEach(function (bang, i) {
    var anhBang = anhTau[bang.tieuDe] || {};
    html += '<section class="khoi-bang-sua" data-bang="' + i + '" data-tieu-de="' + e(bang.tieuDe) + '">' +
      '<h3>Bảng giá: ' + e(bang.tieuDe) + '</h3>' +
      '<div class="o-nhap ca-dong"><label>Ghi chú bảng<textarea rows="2" name="ghiChuBang">' + e(bang.ghiChu || '') + '</textarea></label></div>' +
      '<div class="ds-mon-sua">' + (bang.dong || []).map(function (d) { return taoDongMonSua(d, anhBang[d.ten]); }).join('') + '</div>' +
      '<button type="button" class="nut nut-vien nut-nho" data-them-mon>+ Thêm món</button></section>';
  });
  html += o('chinhSachTreEm', 'Chính sách trẻ em (chữ hiện trên trang tàu)', dongChu(tau.chinhSachTreEm), 'mỗi dòng 1 ý; cách tính tiền trẻ em không đổi ở đây') +
    o('giaiTri', 'Giải trí', dongChu(tau.giaiTri), 'mỗi dòng 1 ý') +
    '<h3>Khuyến mãi</h3><div class="ds-km-sua">' + (tau.khuyenMai || []).map(taoDongKmSua).join('') + '</div>' +
    '<button type="button" class="nut nut-vien nut-nho" data-them-km>+ Thêm khuyến mãi</button>';
  return html;
}
function taoDongMonSua(d, dsAnh) {
  var e = escapeHtml;
  d = d || {};
  return '<div class="dong-mon-sua luoi-form">' +
    '<div class="o-nhap"><label>Tên món<input type="text" name="tenMon" value="' + e(d.ten || '') + '"></label></div>' +
    '<div class="o-nhap"><label>Giá (VND)<input type="number" min="0" step="1000" inputmode="numeric" name="giaMon" value="' + (typeof d.gia === 'number' ? d.gia : '') + '"></label></div>' +
    '<div class="o-nhap ca-dong"><label>Ảnh menu <small>(link ảnh, cách nhau bằng dấu phẩy; hoặc bấm Tải ảnh lên)</small>' +
    '<input type="text" name="anhMon" value="' + e((dsAnh || []).join(', ')) + '"></label>' +
    '<input type="file" accept="image/*" data-tai-anh hidden><button type="button" class="nut nut-vien nut-nho" data-chon-anh>Tải ảnh lên</button> ' +
    '<button type="button" class="nut nut-vien nut-nho" data-xoa-dong>Xoá món</button></div>' +
    '</div>';
}
function taoDongKmSua(k) {
  var e = escapeHtml;
  k = k || {};
  return '<div class="dong-km-sua luoi-form">' +
    '<div class="o-nhap"><label>Tiêu đề<input type="text" name="tieuDeKm" value="' + e(k.tieuDe || '') + '"></label></div>' +
    '<div class="o-nhap ca-dong"><label>Nội dung<textarea rows="2" name="noiDungKm">' + e(k.noiDung || '') + '</textarea></label></div>' +
    '<button type="button" class="nut nut-vien nut-nho" data-xoa-dong>Xoá khuyến mãi</button></div>';
}

// Đọc form thành bản sửa của 1 tàu. Trả { loi: [...], banSua }.
function docFormSuaTau(khung, tauGoc) {
  var loi = [];
  var gt = function (ten) { var x = khung.querySelector('[name="' + ten + '"]'); return x ? x.value : ''; };
  var banSua = {
    noiBat: tachDong(gt('noiBat')),
    gioChay: { donKhach: gt('donKhach').trim(), khoiHanh: gt('khoiHanh').trim(), capBen: gt('capBen').trim(), ghiChu: gt('ghiChuGio').trim() || null },
    loTrinh: tachDong(gt('loTrinh')),
    chinhSachTreEm: tachDong(gt('chinhSachTreEm')),
    giaiTri: tachDong(gt('giaiTri')),
    bangGia: [], anhMon: {}, khuyenMai: []
  };
  var dsBang = khung.querySelectorAll('.khoi-bang-sua');
  for (var i = 0; i < dsBang.length; i++) {
    var b = dsBang[i];
    var tieuDe = b.getAttribute('data-tieu-de');
    var bang = { tieuDe: tieuDe, ghiChu: (b.querySelector('[name="ghiChuBang"]').value || '').trim() || null, dong: [] };
    banSua.anhMon[tieuDe] = {};
    var dsDong = b.querySelectorAll('.dong-mon-sua');
    for (var j = 0; j < dsDong.length; j++) {
      var ten = dsDong[j].querySelector('[name="tenMon"]').value.trim();
      var giaChu = dsDong[j].querySelector('[name="giaMon"]').value.trim();
      if (!ten && !giaChu) continue;
      var gia = Number(giaChu);
      if (!ten) { loi.push(tieuDe + ': có món chưa có tên.'); continue; }
      if (!giaChu || !isFinite(gia) || gia <= 0 || gia !== Math.round(gia)) { loi.push(tieuDe + ' – ' + ten + ': giá phải là số nguyên dương.'); continue; }
      if (bang.dong.some(function (d) { return d.ten === ten; })) { loi.push(tieuDe + ': món "' + ten + '" bị trùng tên.'); continue; }
      bang.dong.push({ ten: ten, tenPhu: null, gia: gia });
      var anh = tachLinkAnh(dsDong[j].querySelector('[name="anhMon"]').value).map(linkAnhHienDuoc);
      if (anh.length) banSua.anhMon[tieuDe][ten] = anh;
    }
    if (!bang.dong.length) loi.push(tieuDe + ': cần ít nhất 1 món.');
    banSua.bangGia.push(bang);
  }
  var dsKm = khung.querySelectorAll('.dong-km-sua');
  for (var k = 0; k < dsKm.length; k++) {
    var td = dsKm[k].querySelector('[name="tieuDeKm"]').value.trim();
    var nd = dsKm[k].querySelector('[name="noiDungKm"]').value.trim();
    if (td && nd) banSua.khuyenMai.push({ tieuDe: td, noiDung: nd });
    else if (td || nd) loi.push('Khuyến mãi cần cả tiêu đề và nội dung.');
  }
  if (!banSua.gioChay.donKhach || !banSua.gioChay.khoiHanh || !banSua.gioChay.capBen) loi.push('Giờ chạy: điền đủ đón khách, khởi hành, cập bến.');
  if (typeof chuanBanSuaTau === 'function' && !loi.length) {
    var chuan = chuanBanSuaTau(banSua, tauGoc);
    if (!chuan || !chuan.bangGia) loi.push('Bảng giá chưa hợp lệ.');
  }
  return { loi: loi, banSua: banSua };
}

// Thu nhỏ ảnh (rộng tối đa 1600px, JPEG) trước khi tải lên, trả Promise<base64 không có tiền tố>.
function thuNhoAnh(tep) {
  return new Promise(function (xong, hong) {
    var doc = new FileReader();
    doc.onerror = function () { hong(new Error('doc-tep')); };
    doc.onload = function () {
      var img = new Image();
      img.onerror = function () { hong(new Error('khong-phai-anh')); };
      img.onload = function () {
        var tiLe = Math.min(1, 1600 / img.width);
        var c = document.createElement('canvas');
        c.width = Math.round(img.width * tiLe); c.height = Math.round(img.height * tiLe);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        xong(c.toDataURL('image/jpeg', 0.85).split(',')[1]);
      };
      img.src = doc.result;
    };
    doc.readAsDataURL(tep);
  });
}

function khoiChayTrangChinhSua() {
  if (typeof apDungCauHinhChung === 'function') apDungCauHinhChung('');
  var goc = document.getElementById('chinh-sua');
  var url = CAU_HINH.duLieuDemo && CAU_HINH.duLieuDemo.url;
  var oChuaCai = document.getElementById('cs-chua-cai');
  if (!url) { oChuaCai.hidden = false; goc.querySelector('#form-chinh-sua').hidden = true; return; }
  var form = goc.querySelector('#form-chinh-sua');
  var chonTau = form.querySelector('[name="tau"]');
  var khung = form.querySelector('#cs-noi-dung');
  var thongBao = form.querySelector('#cs-thong-bao');
  var linkXem = form.querySelector('#cs-xem');
  try { form.elements.ma.value = localStorage.getItem(KHOA_MA_CHINH_SUA) || ''; } catch (loiLuu) { /* bỏ qua */ }
  chonTau.innerHTML = DANH_SACH_TAU.map(function (t) { return '<option value="' + escapeHtml(t.slug) + '">' + escapeHtml(t.ten) + '</option>'; }).join('');
  function tauDangChon() { return DANH_SACH_TAU.filter(function (t) { return t.slug === chonTau.value; })[0]; }
  function bao(chu, loai) { thongBao.textContent = chu; thongBao.className = 'thong-bao ' + (loai || ''); }
  function ve() {
    var t = tauDangChon();
    khung.innerHTML = taoFormSuaTau(t, CAU_HINH.anhThucDon);
    linkXem.href = 'tau/' + t.slug + '.html';
    bao('');
  }
  function gui(duLieu) {
    return fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(duLieu) })
      .then(function (tl) { return tl.json(); });
  }
  function luuMa() { try { localStorage.setItem(KHOA_MA_CHINH_SUA, form.elements.ma.value.trim()); } catch (loiLuu) { /* bỏ qua */ } }
  chonTau.addEventListener('change', ve);
  khung.addEventListener('click', function (ev) {
    var nut = ev.target.closest('button');
    if (!nut) return;
    if (nut.hasAttribute('data-them-mon')) nut.previousElementSibling.insertAdjacentHTML('beforeend', taoDongMonSua({}, []));
    else if (nut.hasAttribute('data-them-km')) nut.previousElementSibling.insertAdjacentHTML('beforeend', taoDongKmSua({}));
    else if (nut.hasAttribute('data-xoa-dong')) nut.closest('.dong-mon-sua, .dong-km-sua').remove();
    else if (nut.hasAttribute('data-chon-anh')) nut.previousElementSibling.click();
  });
  khung.addEventListener('change', function (ev) {
    var o = ev.target;
    if (!o.hasAttribute || !o.hasAttribute('data-tai-anh') || !o.files || !o.files[0]) return;
    var ma = form.elements.ma.value.trim();
    if (!ma) { bao('Nhập Mã quản lý trước khi tải ảnh.', 'loi-gui'); return; }
    var oLink = o.closest('.dong-mon-sua').querySelector('[name="anhMon"]');
    var tenMon = o.closest('.dong-mon-sua').querySelector('[name="tenMon"]').value.trim() || 'mon';
    bao('Đang tải ảnh lên…');
    thuNhoAnh(o.files[0]).then(function (b64) {
      return gui({ action: 'taiAnhSua', ma: ma, tau: chonTau.value, ten: tenMon, duLieu: b64 });
    }).then(function (kq) {
      if (!kq || !kq.ok) { bao(kq && kq.loi === 'ma' ? 'Sai Mã quản lý.' : 'Tải ảnh lỗi, thử lại.', 'loi-gui'); return; }
      luuMa();
      oLink.value = tachLinkAnh(oLink.value).concat([kq.url]).join(', ');
      bao('Đã tải ảnh lên. Nhớ bấm "Lưu lên demo".', 'da-gui');
    }).catch(function () { bao('Tải ảnh lỗi (ảnh hỏng hoặc mất mạng).', 'loi-gui'); });
    o.value = '';
  });
  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var ma = form.elements.ma.value.trim();
    if (!ma) { bao('Nhập Mã quản lý (tab Cài đặt trong Google Sheet).', 'loi-gui'); return; }
    var kq = docFormSuaTau(khung, tauDangChon());
    if (kq.loi.length) { bao(kq.loi.join(' '), 'loi-gui'); return; }
    bao('Đang lưu…');
    gui({ action: 'luuBanSua', ma: ma, tau: chonTau.value, duLieu: kq.banSua }).then(function (tl) {
      if (!tl || !tl.ok) { bao(tl && tl.loi === 'ma' ? 'Sai Mã quản lý.' : 'Lưu lỗi, thử lại.', 'loi-gui'); return; }
      luuMa();
      bao('Đã lưu. Mở "Xem trang tàu" để xem bản demo đã đổi. Ưng rồi nhắn để đưa lên web thật.', 'da-gui');
    }).catch(function () { bao('Lưu lỗi (mất mạng). Thử lại.', 'loi-gui'); });
  });
  form.querySelector('[data-bo-sua]').addEventListener('click', function () {
    var ma = form.elements.ma.value.trim();
    if (!ma) { bao('Nhập Mã quản lý trước.', 'loi-gui'); return; }
    if (!window.confirm('Bỏ mọi chỗ đã sửa của tàu này trên bản demo, trở về như web thật?')) return;
    gui({ action: 'luuBanSua', ma: ma, tau: chonTau.value, duLieu: null }).then(function (tl) {
      if (!tl || !tl.ok) { bao(tl && tl.loi === 'ma' ? 'Sai Mã quản lý.' : 'Lỗi, thử lại.', 'loi-gui'); return; }
      bao('Đã bỏ bản sửa. Tải lại trang để thấy dữ liệu như web thật.', 'da-gui');
    }).catch(function () { bao('Lỗi mạng, thử lại.', 'loi-gui'); });
  });
  ve();
}

if (typeof module !== 'undefined') {
  module.exports = { taoFormSuaTau, taoDongMonSua, docFormSuaTau, tachDong, tachLinkAnh, linkAnhHienDuoc };
}
