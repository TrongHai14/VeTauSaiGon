// Bản sửa giá, menu, chính sách từng tàu, đè lên dữ liệu gốc trong js/du-lieu-tau.js.
// - Trang chinh-sua.html (trên bản demo) lưu bản sửa vào Google Sheet; bản demo đọc bản sửa đó khi mở trang.
// - Ưng rồi thì chạy `node cong-cu/lay-ban-sua.js`: chép bản sửa vào DU_LIEU_SUA dưới đây (ảnh tải về anh/), rồi push lên web thật.
// Không sửa tay file này: dùng trang chinh-sua.html.
// BAT-DAU-DU-LIEU-SUA (cong-cu/lay-ban-sua.js ghi đè đoạn này)
var DU_LIEU_SUA = {};
// HET-DU-LIEU-SUA

// Các mục được sửa của một tàu.
var MUC_SUA_TAU = ['noiBat', 'gioChay', 'loTrinh', 'bangGia', 'chinhSachTreEm', 'giaiTri', 'khuyenMai', 'anhMon'];

function chuSua(x, toiDa) {
  if (typeof x !== 'string') return null;
  var s = x.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim();
  return s && s.length <= toiDa ? s : null;
}
function dsChuSua(x, toiDaDong, toiDaChu) {
  if (!Array.isArray(x) || x.length > toiDaDong) return null;
  var ra = [];
  for (var i = 0; i < x.length; i++) { var s = chuSua(x[i], toiDaChu); if (s) ra.push(s); }
  return ra;
}
function laLinkAnhSua(x) {
  return typeof x === 'string' && x.length <= 600 && (/^https:\/\/[^\s"'<>]+$/.test(x) || /^anh\/[\w\-./]+\.(jpe?g|png|webp)$/i.test(x)) && x.indexOf('..') === -1;
}

// Chuẩn hoá bản sửa của 1 tàu: chỉ giữ mục đúng kiểu; bảng giá phải giữ đúng các bảng (Buffet / Set menu) của tàu gốc.
function chuanBanSuaTau(x, tauGoc) {
  if (!x || typeof x !== 'object' || !tauGoc) return null;
  var ra = {};
  ['noiBat', 'loTrinh', 'chinhSachTreEm', 'giaiTri'].forEach(function (k) {
    if (x[k] === undefined) return;
    var ds = dsChuSua(x[k], 30, 600);
    if (ds && ds.length) ra[k] = ds;
  });
  if (x.gioChay && typeof x.gioChay === 'object') {
    var g = { donKhach: chuSua(x.gioChay.donKhach, 20), khoiHanh: chuSua(x.gioChay.khoiHanh, 20), capBen: chuSua(x.gioChay.capBen, 20), ghiChu: chuSua(x.gioChay.ghiChu, 400) };
    if (g.donKhach && g.khoiHanh && g.capBen) ra.gioChay = g;
  }
  if (Array.isArray(x.bangGia) && Array.isArray(tauGoc.bangGia) && x.bangGia.length === tauGoc.bangGia.length) {
    var bangOk = true;
    var bangGia = x.bangGia.map(function (b, i) {
      if (!b || b.tieuDe !== tauGoc.bangGia[i].tieuDe || !Array.isArray(b.dong) || !b.dong.length || b.dong.length > 40) { bangOk = false; return null; }
      var daCo = {};
      var dong = [];
      for (var j = 0; j < b.dong.length; j++) {
        var d = b.dong[j] || {};
        var ten = chuSua(d.ten, 120);
        var gia = d.gia;
        if (!ten || daCo[ten] || typeof gia !== 'number' || gia !== Math.round(gia) || gia <= 0 || gia >= 1e9) { bangOk = false; return null; }
        daCo[ten] = true;
        dong.push({ ten: ten, tenPhu: chuSua(d.tenPhu, 120), gia: gia });
      }
      return { tieuDe: b.tieuDe, ghiChu: chuSua(b.ghiChu, 600), dong: dong };
    });
    if (bangOk) ra.bangGia = bangGia;
  }
  if (Array.isArray(x.khuyenMai) && x.khuyenMai.length <= 10) {
    ra.khuyenMai = x.khuyenMai.map(function (k) {
      return k && { tieuDe: chuSua(k.tieuDe, 120), noiDung: chuSua(k.noiDung, 600) };
    }).filter(function (k) { return k && k.tieuDe && k.noiDung; });
  }
  if (x.anhMon && typeof x.anhMon === 'object') {
    var anh = {};
    for (var tieuDe in x.anhMon) {
      if (!Object.prototype.hasOwnProperty.call(x.anhMon, tieuDe) || !x.anhMon[tieuDe] || typeof x.anhMon[tieuDe] !== 'object') continue;
      var theoBang = {};
      for (var mon in x.anhMon[tieuDe]) {
        if (!Object.prototype.hasOwnProperty.call(x.anhMon[tieuDe], mon) || !Array.isArray(x.anhMon[tieuDe][mon])) continue;
        var ds = x.anhMon[tieuDe][mon].filter(laLinkAnhSua).slice(0, 6);
        if (ds.length) theoBang[mon] = ds;
      }
      anh[tieuDe] = theoBang;
    }
    ra.anhMon = anh;
  }
  return ra;
}

// Đè bản sửa lên danh sách tàu (sửa thẳng các object tàu) và ảnh menu (CAU_HINH.anhThucDon).
function apDungBanSua(dsTau, banSua, anhThucDon) {
  if (!Array.isArray(dsTau) || !banSua || typeof banSua !== 'object') return 0;
  var soTau = 0;
  for (var i = 0; i < dsTau.length; i++) {
    var tau = dsTau[i];
    if (!Object.prototype.hasOwnProperty.call(banSua, tau.slug)) continue;
    var sua = chuanBanSuaTau(banSua[tau.slug], tau);
    if (!sua) continue;
    for (var k in sua) {
      if (k === 'anhMon') continue;
      tau[k] = sua[k];
    }
    if (sua.anhMon && anhThucDon) {
      var theoTau = anhThucDon[tau.slug] || (anhThucDon[tau.slug] = {});
      for (var tieuDe in sua.anhMon) {
        theoTau[tieuDe] = Object.assign({}, theoTau[tieuDe] || {}, sua.anhMon[tieuDe]);
      }
    }
    soTau++;
  }
  return soTau;
}

// Bản demo: chờ tải bản sửa từ Google Sheet (tối đa 10 giây) rồi mới dựng trang. Web thật không cấu hình url nên chạy ngay.
function choDuLieuDemo(xong) {
  var ch = typeof CAU_HINH !== 'undefined' ? CAU_HINH : null;
  var url = ch && ch.duLieuDemo && ch.duLieuDemo.url;
  var daGoi = false;
  function goi() { if (!daGoi) { daGoi = true; xong(); } }
  if (!url || typeof fetch !== 'function' || !/^https:\/\/script\.google(usercontent)?\.com\//.test(url)) { goi(); return; }
  var hen = setTimeout(goi, 10000);
  fetch(url + '?action=banSua', { cache: 'no-store' }).then(function (tl) { return tl.json(); }).then(function (kq) {
    if (!daGoi && kq && kq.ok === true && kq.duLieu && typeof DANH_SACH_TAU !== 'undefined') {
      apDungBanSua(DANH_SACH_TAU, kq.duLieu, ch.anhThucDon);
      if (typeof window !== 'undefined') window.BAN_SUA_DEMO = kq.duLieu;
    }
  }).catch(function () { /* lỗi mạng: dùng dữ liệu sẵn có */ }).then(function () { clearTimeout(hen); goi(); });
}

if (typeof DANH_SACH_TAU !== 'undefined') apDungBanSua(DANH_SACH_TAU, DU_LIEU_SUA, typeof CAU_HINH !== 'undefined' ? CAU_HINH.anhThucDon : null);

if (typeof module !== 'undefined') {
  module.exports = { DU_LIEU_SUA, MUC_SUA_TAU, chuanBanSuaTau, apDungBanSua, choDuLieuDemo, laLinkAnhSua };
}
