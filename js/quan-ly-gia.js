// Trang quan-ly-gia.html: đặt giá đặc biệt (ngày lễ) cho từng tàu theo khoảng ngày.
// Giá lưu ở tab "Giá đặc biệt" của Google Sheet (Apps Script trong cong-cu/google-sheet/lich-cho.gs); lưu và xoá cần Mã quản lý.

var KHOA_MA_QUAN_LY_GIA = 'veTauSaiGon.maQuanLyLich';

// Khoá món "Tên bảng|Tên món", khớp với cách web tìm giá đặc biệt (js/lich-cho.js: giaDacBietCuaNgay).
function khoaMonGia(bang, dong) { return bang.tieuDe + '|' + dong.ten; }

// HTML ô nhập giá mới cho mọi món của tàu.
function taoOGiaLe(tau) {
  var e = escapeHtml;
  if (!tau) return '';
  var html = '';
  for (var i = 0; i < (tau.bangGia || []).length; i++) {
    var bang = tau.bangGia[i];
    for (var j = 0; j < (bang.dong || []).length; j++) {
      var d = bang.dong[j];
      if (typeof d.gia !== 'number') continue;
      html += '<div class="o-nhap"><label>' + e(bang.tieuDe + ' – ' + d.ten) + ' <small>(thường: ' + e(dinhDangGia(d.gia)) + ')</small>' +
        '<input type="number" min="0" step="1000" inputmode="numeric" data-mon="' + e(khoaMonGia(bang, d)) + '"></label></div>';
    }
  }
  return html;
}

// Kiểm tra đợt giá trước khi gửi. Trả { loi: {...}, duLieu }.
function kiemTraDotGia(vao, homNay) {
  var loi = {};
  var tu = vao.tu, den = vao.den || vao.tu;
  if (!vao.ma) loi.ma = 'Nhập Mã quản lý (tab Cài đặt trong Google Sheet).';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(tu || '')) loi.tu = 'Chọn ngày bắt đầu.';
  else if (den < tu) loi.den = 'Ngày kết thúc phải từ ngày bắt đầu trở đi.';
  else if (den < homNay) loi.den = 'Đợt này đã qua.';
  var gia = {};
  var soMon = 0;
  for (var k in vao.gia) {
    if (!Object.prototype.hasOwnProperty.call(vao.gia, k)) continue;
    var g = Number(vao.gia[k]);
    if (!vao.gia[k] && vao.gia[k] !== 0) continue;
    if (!isFinite(g) || g <= 0 || g >= 1e9 || g !== Math.round(g)) { loi.gia = 'Giá phải là số nguyên dương (VND).'; continue; }
    gia[k] = g;
    soMon++;
  }
  if (!soMon && !loi.gia) loi.gia = 'Nhập giá mới cho ít nhất 1 món.';
  return { loi: loi, duLieu: { action: 'luuGiaDacBiet', ma: vao.ma, tau: vao.tau, tu: tu, den: den, ghiChu: vao.ghiChu || '', gia: gia } };
}

// Danh sách đợt giá, gom theo đợt.
function taoDanhSachDotGia(ds, danhSachTau) {
  var e = escapeHtml;
  if (!ds.length) return '<p>Chưa có đợt giá đặc biệt nào.</p>';
  var theoDot = {}, thuTu = [];
  ds.forEach(function (d) {
    if (!theoDot[d.dot]) { theoDot[d.dot] = { tau: d.tau, tu: d.tu, den: d.den, ghiChu: d.ghiChu, mon: [] }; thuTu.push(d.dot); }
    theoDot[d.dot].mon.push(d);
  });
  return thuTu.map(function (k) {
    var dot = theoDot[k];
    var tau = timTauGia(danhSachTau, dot.tau);
    var ngay = dinhDangNgayGia(dot.tu) + (dot.den !== dot.tu ? ' – ' + dinhDangNgayGia(dot.den) : '');
    return '<div class="dong-phieu-cho"><div><b>' + e(tau ? tau.ten : dot.tau) + '</b> · ' + e(ngay) + (dot.ghiChu ? ' · ' + e(dot.ghiChu) : '') +
      '<br><small>' + dot.mon.map(function (m) { return e(m.mon.replace('|', ' – ') + ': ' + dinhDangGia(m.gia)); }).join(' · ') + '</small></div>' +
      '<div class="nut-phieu-cho"><button type="button" class="nut nut-vien" data-xoa-dot="' + e(k) + '">Xóa đợt</button></div></div>';
  }).join('');
}
function timTauGia(ds, slug) { for (var i = 0; i < ds.length; i++) if (ds[i].slug === slug) return ds[i]; return null; }
function dinhDangNgayGia(ngay) { var p = String(ngay).split('-'); return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : ngay; }

function khoiChayTrangQuanLyGia() {
  if (typeof apDungCauHinhChung === 'function') apDungCauHinhChung('');
  var goc = document.getElementById('quan-ly-gia');
  var form = goc.querySelector('#form-gia-le');
  var el = form.elements;
  var khungMon = goc.querySelector('#qlg-mon');
  var khungDs = goc.querySelector('#qlg-ds');
  var oThongBao = goc.querySelector('#qlg-thong-bao');
  if (!urlLichOnline()) {
    goc.querySelector('#qlg-chua-cai').hidden = false;
    form.hidden = true;
    khungDs.innerHTML = '';
    return;
  }
  try { el.ma.value = localStorage.getItem(KHOA_MA_QUAN_LY_GIA) || ''; } catch (loi) { /* bỏ qua */ }
  el.tau.innerHTML = DANH_SACH_TAU.map(function (t) { return '<option value="' + escapeHtml(t.slug) + '">' + escapeHtml(t.ten) + '</option>'; }).join('');
  el.tu.min = ngayHomNayVN();
  el.den.min = ngayHomNayVN();
  function veMon() { khungMon.innerHTML = taoOGiaLe(timTauGia(DANH_SACH_TAU, el.tau.value)); }
  el.tau.addEventListener('change', veMon);
  veMon();

  function thongBao(chu, lop) { oThongBao.textContent = chu; oThongBao.className = 'thong-bao' + (lop ? ' ' + lop : ''); }
  function baoLoi(loi) {
    var cacO = goc.querySelectorAll('[data-loi]');
    for (var i = 0; i < cacO.length; i++) cacO[i].textContent = loi[cacO[i].getAttribute('data-loi')] || '';
  }
  function taiDs() {
    khungDs.innerHTML = '<p>Đang tải…</p>';
    taiGiaDacBiet(true).then(function (ds) { khungDs.innerHTML = taoDanhSachDotGia(ds, DANH_SACH_TAU); });
  }
  function baoKetQua(kq, xong) {
    if (kq && kq.ok) { xong(); return; }
    if (kq && kq.loi === 'ma') thongBao('Mã quản lý không đúng.', 'loi-gui');
    else if (kq && kq.loi === 'action') thongBao('Google Sheet chưa cập nhật bản mới: dán lại lich-cho.gs và triển khai phiên bản mới.', 'loi-gui');
    else thongBao('Chưa lưu được (lỗi mạng hoặc dữ liệu). Thử lại sau ít phút.', 'loi-gui');
  }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var gia = {};
    var oGia = khungMon.querySelectorAll('[data-mon]');
    for (var i = 0; i < oGia.length; i++) if (oGia[i].value !== '') gia[oGia[i].getAttribute('data-mon')] = oGia[i].value;
    var kt = kiemTraDotGia({ ma: el.ma.value.trim(), tau: el.tau.value, tu: el.tu.value, den: el.den.value, ghiChu: el.ghiChu.value.trim(), gia: gia }, ngayHomNayVN());
    baoLoi(kt.loi);
    if (Object.keys(kt.loi).length) return;
    try { localStorage.setItem(KHOA_MA_QUAN_LY_GIA, kt.duLieu.ma); } catch (loi) { /* bỏ qua */ }
    thongBao('Đang lưu…', '');
    giuChoOnline(kt.duLieu).then(function (kq) {
      baoKetQua(kq, function () {
        thongBao('Đã lưu ' + kq.soDong + ' giá. Khách mở lại trang đặt chỗ là thấy giá mới.', 'da-gui');
        for (var j = 0; j < oGia.length; j++) oGia[j].value = '';
        taiDs();
      });
    });
  });

  khungDs.addEventListener('click', function (ev) {
    var nut = ev.target.closest('[data-xoa-dot]');
    if (!nut) return;
    var ma = el.ma.value.trim();
    if (!ma) { baoLoi({ ma: 'Nhập Mã quản lý để xoá.' }); el.ma.focus(); return; }
    if (!window.confirm('Xóa đợt giá này? Khách sẽ quay về giá thường.')) return;
    giuChoOnline({ action: 'xoaGiaDacBiet', ma: ma, dot: nut.getAttribute('data-xoa-dot') }).then(function (kq) {
      baoKetQua(kq, function () { thongBao('Đã xoá đợt giá.', 'da-gui'); taiDs(); });
    });
  });
  taiDs();
}

if (typeof module !== 'undefined') module.exports = { taoOGiaLe: taoOGiaLe, kiemTraDotGia: kiemTraDotGia, taoDanhSachDotGia: taoDanhSachDotGia, khoaMonGia: khoaMonGia };
