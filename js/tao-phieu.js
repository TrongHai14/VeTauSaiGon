// Trang tao-phieu.html: tự điền thông tin khách nhắn riêng (Zalo, điện thoại) rồi ra phiếu xác nhận ngay.
// Không dùng khoá ký: phiếu ở đây không có mã QR chữ ký số. Dùng lại cách tính tiền và mẫu phiếu của js/dat-cho.js.

// Kiểm tra đơn nhập tay. Trả { ten ô: lời báo }; rỗng là hợp lệ.
function kiemTraDonTay(don, tau, bangTreEm, homNay) {
  var loi = {};
  if (!tau) loi.tau = 'Vui lòng chọn du thuyền.';
  if (!laNgayCoThat(don.ngay) || don.ngay < homNay) loi.ngay = 'Vui lòng chọn ngày đi từ hôm nay trở đi.';
  var ten = String(don.hoTen || '').trim();
  if (!ten || ten.length > 100) loi.hoTen = 'Vui lòng nhập họ tên khách (tối đa 100 ký tự).';
  // Phiếu nhắn riêng: SĐT không bắt buộc; có gõ thì phải đúng.
  if (String(don.soDienThoai || '').trim() && chuanHoaSoDienThoai(don.soDienThoai) === null) loi.soDienThoai = 'Số điện thoại không hợp lệ (hoặc để trống).';
  if (tau && (tomTatDon(don, tau, bangTreEm).dong.length === 0 || (don.loai === 'buffet' && soNguyen(don.nguoiLon) < 1))) loi.mon = 'Vui lòng chọn thực đơn và ít nhất 1 người lớn.';
  if (tau && tomTatDon(don, tau, bangTreEm).tong <= 0) loi.mon = 'Tổng tiền phải lớn hơn 0.';
  // Dòng thêm gõ dở (có tên mà không có giá, hoặc ngược lại): báo để không mất dòng khi tạo phiếu.
  var dsThem = Array.isArray(don.dongThem) ? don.dongThem : [];
  if (typeof chuanDongThem === 'function' && dsThem.length !== chuanDongThem(dsThem).length) loi.dongThem = 'Mỗi dòng thêm cần nội dung, đơn giá khác 0 (giảm giá gõ số âm) và số lượng từ 1.';
  // Chuyển vào tài khoản công ty bắt buộc có thông tin xuất VAT của khách.
  if (don.taiKhoan === 'congTy') {
    var ct = don.congTy || {};
    if (!String(ct.ten || '').trim()) loi.congTyTen = 'Chuyển vào tài khoản công ty: nhập tên công ty xuất VAT.';
    if (!(typeof laMaSoThue === 'function' ? laMaSoThue(String(ct.mst || '')) : /^\d{10}(-\d{3})?$/.test(String(ct.mst || '')))) loi.congTyMst = 'Mã số thuế gồm 10 số (hoặc 10 số-3 số).';
  }
  return loi;
}

// Ô giá riêng cho từng món của loại đang chọn (để trống = giá bảng).
function taoOGiaRieng(tau, loai, giaRieng) {
  var e = escapeHtmlDatCho;
  var nhom = tau ? hamHienThi.layThucDonTheoLoai(tau)[loai] || [] : [];
  var html = '';
  for (var i = 0; i < nhom.length; i++) {
    for (var j = 0; j < nhom[i].dong.length; j++) {
      var d = nhom[i].dong[j];
      var gt = giaRieng && giaRieng[d.ma] ? giaRieng[d.ma] : '';
      html += '<div class="o-nhap"><label>Giá riêng – ' + e(d.ten) + ' <small>(bảng: ' + e(soVnd(d.gia)) + ')</small>' +
        '<input type="number" min="0" step="1000" inputmode="numeric" name="gia:' + e(d.ma) + '" value="' + gt + '" placeholder="' + d.gia + '"></label></div>';
    }
  }
  return html;
}

// Một dòng thêm (nội dung, đơn giá, số lượng).
function taoODongThem(d) {
  var e = escapeHtmlDatCho;
  d = d || {};
  return '<div class="dong-them">' +
    '<label>Nội dung<input type="text" name="dtTen" maxlength="80" value="' + e(d.ten || '') + '" placeholder="VD: Đặt thêm 2 khách ngày 24/12, Phụ thu ngày lễ"></label>' +
    '<label>Đơn giá<input type="number" step="1000" name="dtGia" value="' + (d.gia || '') + '"></label>' +
    '<label>SL<input type="number" min="1" name="dtSl" value="' + (d.soLuong || 1) + '"></label>' +
    '<button type="button" class="nut-xoa-dong" data-xoa-dong aria-label="Xóa dòng">×</button></div>';
}

// Link mở lại phiếu để sửa: toàn bộ đơn nằm sau dấu #, không gửi lên máy chủ nào.
function taoLinkSuaPhieu(goc, don) {
  return goc + '#sua=' + maHoaDon(don);
}

// HTML phần chọn thực đơn của một tàu theo loại (buffet / set menu).
function taoOChonMonTay(tau, loai) {
  var e = escapeHtmlDatCho;
  var nhom = tau ? hamHienThi.layThucDonTheoLoai(tau)[loai] : [];
  var html = '';
  var oSo = function (ten, nhan, gt) {
    return '<div class="o-nhap"><label>' + e(nhan) + '<input type="number" min="0" inputmode="numeric" name="' + e(ten) + '" value="' + gt + '"></label></div>';
  };
  if (loai === 'buffet') {
    html += '<div class="o-nhap ca-dong"><label>Hạng buffet<select name="buffetMa">';
    for (var i = 0; i < nhom.length; i++) {
      for (var j = 0; j < nhom[i].dong.length; j++) {
        var d = nhom[i].dong[j];
        html += '<option value="' + e(d.ma) + '">' + e(d.ten + ' – ' + hamHienThi.dinhDangGia(d.gia)) + '</option>';
      }
    }
    return html + '</select></label></div>' + oSo('nguoiLon', 'Người lớn', 2) + oSo('treEm50', 'Trẻ em tính vé', 0) + oSo('treEmMienPhi', 'Bé miễn phí', 0);
  }
  for (var n = 0; n < nhom.length; n++) {
    for (var m = 0; m < nhom[n].dong.length; m++) {
      var mon = nhom[n].dong[m];
      html += oSo('mon:' + mon.ma, mon.ten + ' – ' + hamHienThi.dinhDangGia(mon.gia), 0);
    }
  }
  return html + oSo('treEmMienPhi', 'Bé miễn phí', 0);
}

// CRC-16/CCITT-FALSE của chuỗi QR ngân hàng (chuẩn EMVCo).
function crcVietQR(chuoi) {
  var crc = 0xFFFF;
  for (var i = 0; i < chuoi.length; i++) {
    crc ^= chuoi.charCodeAt(i) << 8;
    for (var j = 0; j < 8; j++) crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xFFFF : (crc << 1) & 0xFFFF;
  }
  return ('000' + crc.toString(16).toUpperCase()).slice(-4);
}
// Nội dung mã VietQR chuyển khoản nhanh 24/7, có sẵn số tiền và nội dung.
function taoChuoiVietQR(maNganHang, soTaiKhoan, soTien, noiDung) {
  var o = function (id, gt) { return id + ('0' + gt.length).slice(-2) + gt; };
  var thuHuong = o('00', 'A000000727') + o('01', o('00', maNganHang) + o('01', soTaiKhoan)) + o('02', 'QRIBFTTA');
  var than = o('00', '01') + o('01', '12') + o('38', thuHuong) + o('53', '704') + o('54', String(soTien)) + o('58', 'VN') + o('62', o('08', noiDung)) + '6304';
  return than + crcVietQR(than);
}

// Danh sách phiếu đã gửi khách, chờ khách chuyển khoản. Chỉ lưu trên máy tạo phiếu; khách chuyển xong thì mở lại để tạo phiếu xác nhận.
var KHOA_PHIEU_CHO = 'veTauSaiGon.phieuChoChuyenKhoan';
var SO_PHIEU_CHO_TOI_DA = 30;
function layPhieuCho(kho, homNay) {
  try {
    var ds = JSON.parse(kho.getItem(KHOA_PHIEU_CHO));
    if (!Array.isArray(ds)) return [];
    var ngay = homNay || ngayHomNayDiaPhuong(new Date());
    var con = ds.filter(function (d) {
      return laDonHopLe(d) && new Date(d.ngay + 'T00:00:00Z').getTime() + 7 * 864e5 >= new Date(ngay + 'T00:00:00Z').getTime();
    });
    if (con.length !== ds.length) kho.setItem(KHOA_PHIEU_CHO, JSON.stringify(con));
    return con;
  } catch (loi) { return []; }
}
function luuPhieuCho(don, kho) {
  try {
    var con = layPhieuCho(kho).filter(function (d) { return d.maDon !== don.maDon; });
    con.unshift(don);
    kho.setItem(KHOA_PHIEU_CHO, JSON.stringify(con.slice(0, SO_PHIEU_CHO_TOI_DA)));
  } catch (loi) { /* bỏ qua */ }
}
function xoaPhieuCho(maDon, kho) {
  try {
    kho.setItem(KHOA_PHIEU_CHO, JSON.stringify(layPhieuCho(kho).filter(function (d) { return d.maDon !== maDon; })));
  } catch (loi) { /* bỏ qua */ }
}
function timPhieuCho(maDon, kho) {
  return layPhieuCho(kho).filter(function (d) { return d.maDon === maDon; })[0] || null;
}
function taoDanhSachPhieuCho(ds, danhSachTau, bangTreEm) {
  var e = escapeHtmlDatCho;
  return ds.map(function (d) {
    var tau = timTauTheoSlug(danhSachTau, d.slugTau);
    if (!tau) return '';
    // Phiếu tạo ở trang giá 2027 / cọc 50% thì mở tiếp ở đúng trang đó.
    var trang = d.gia2027 ? 'tao-phieu-2027.html' : (d.coc50 ? 'tao-phieu-coc.html' : 'tao-phieu.html');
    var nhanThem = (d.coc50 ? ' · cọc 50%' : '') + (d.gia2027 ? ' · giá 2027' : '');
    return '<div class="dong-phieu-cho"><div><b>' + e(d.hoTen.trim()) + '</b>' + (d.soDienThoai ? ' · ' + e(chuanHoaSoDienThoai(d.soDienThoai) || d.soDienThoai) : '') +
      '<br>' + e(tau.ten) + ' · ' + e(dinhDangNgay(d.ngay)) + ' · ' + e(soVnd(tomTatDon(d, tau, bangTreEm).tong)) + ' VND' + e(nhanThem) + '<br><small>Mã đơn ' + e(d.maDon) + '</small></div>' +
      '<div class="nut-phieu-cho"><a class="nut" href="' + trang + '?ma=' + encodeURIComponent(d.maDon) + '">Khách đã chuyển: tạo phiếu xác nhận</a>' +
      '<button type="button" class="nut nut-vien" data-xoa-phieu="' + e(d.maDon) + '">Xóa</button></div></div>';
  }).join('');
}

// Phần 1: phiếu gửi khách kiểm tra thông tin và quét QR chuyển khoản. Chưa phải vé, chưa có code vé.
// coc50: phiếu chuyển khoản tiền cọc 50% (QR và "Số tiền cọc" = tiền cọc; phần còn lại thanh toán khi lên tàu).
function taoPhieuChuyenKhoanHtml(don, tau, congTy, lienHe, bangTreEm, tk, coc50) {
  var e = escapeHtmlDatCho;
  var tt = tomTatDon(don, tau, bangTreEm);
  var noiDung = taoNoiDungChuyenKhoan(don);
  var soTienCK = coc50 ? tinhTienCoc(tt.tong).coc : tt.tong;
  var anhQR = tk.anhQR ? tk.anhQR : taoAnhQR(taoChuoiVietQR(tk.maNganHang, tk.soTaiKhoan, soTienCK, noiDung));
  var dongMon = '';
  for (var i = 0; i < tt.dong.length; i++) {
    var d = tt.dong[i];
    dongMon += '<tr>' + (i === 0 ? '<td class="nhan" rowspan="' + tt.dong.length + '">Thực đơn</td>' : '') +
      '<td colspan="2">' + e(d.ten) + (d.chiTiet ? '<br><small class="phieu-mon-chon">' + e(d.chiTiet) + '</small>' : '') + '</td><td class="giua">' + e(soVnd(d.gia)) + ' x ' + d.soLuong + '</td></tr>';
  }
  return '<div class="phieu phieu-gon' + (coc50 ? ' phieu-dat-coc' : '') + '" id="phieu" data-khong-dich><div class="phieu-noi">' +
    '<div class="phieu-dau">' + taoAnhLogo('', 'phieu-logo') +
    '<div class="phieu-cong-ty"><strong>' + e(congTy.ten) + '</strong>' +
    '<p>MST: ' + e(congTy.mst) + ' – ' + e(congTy.vaiTro) + '</p>' +
    '<p>Hỗ trợ dịch vụ: ' + e(lienHe.tenNguoiLienHe) + ' ' + e(lienHe.soDienThoai) + '</p></div></div>' +
    '<h2>' + (coc50 ? 'PHIẾU THÔNG TIN ĐẶT VÉ VÀ CHUYỂN KHOẢN CỌC 50%' : 'PHIẾU THÔNG TIN ĐẶT VÉ VÀ CHUYỂN KHOẢN') + '</h2>' +
    '<p class="phieu-ngay">Mã đơn <b>' + e(don.maDon) + '</b></p>' +
    '<table><tbody>' +
    '<tr><td class="nhan">Họ và tên</td><td colspan="3">' + e(don.hoTen.trim().toUpperCase()) + '</td></tr>' +
    (String(don.soDienThoai || '').trim() ? '<tr><td class="nhan">Điện thoại</td><td colspan="3">' + e(chuanHoaSoDienThoai(don.soDienThoai) || don.soDienThoai) + '</td></tr>' : '') +
    '<tr><td class="nhan">Du thuyền</td><td colspan="3">' + e(tau.ten) + ' (' + e(TEN_LOAI_DICH_VU[don.loai]) + ')</td></tr>' +
    '<tr><td class="nhan">Ngày lên tàu</td><td colspan="3" class="do">' + e(dinhDangNgay(don.ngay)) + '</td></tr>' +
    '<tr><td class="nhan" rowspan="2">Số lượng khách</td>' +
    '<td class="giua xanh-chu">Người lớn</td><td class="giua xanh-chu">' + (don.loai === 'setMenu' ? 'Trẻ em (menu trẻ em)' : 'Trẻ em (50%)') + '</td><td class="giua xanh-chu">Trẻ em miễn phí</td></tr>' +
    '<tr><td class="giua do">' + tt.khach.nguoiLon + '</td><td class="giua do">' + tt.khach.treEm50 + '</td><td class="giua do">' + tt.khach.treEmMienPhi + '</td></tr>' +
    dongMon +
    '<tr><td class="nhan">Tổng tiền</td><td colspan="3" class="giua do">' + e(soVnd(tt.tong)) + ' VND</td></tr>' +
    (don.vat && don.congTy && don.congTy.ten ? '<tr><td class="nhan">Xuất VAT</td><td colspan="3">' + e(don.congTy.ten) + ' – MST ' + e(don.congTy.mst) + '</td></tr>' : '') +
    '</tbody></table>' +
    (coc50 ? taoKhoiCocHtml(tt.tong, 'Tiền cọc cần chuyển (50%)') : '') +
    '<p class="phieu-luu-y">Quý khách kiểm tra thông tin trên. Nếu đúng, xin chuyển khoản ' + (coc50 ? 'tiền cọc 50% ' : '') + 'theo mã QR bên dưới; nếu sai, xin báo Ms Nguyên trước khi chuyển. Phiếu này chưa phải vé; sau khi nhận ' + (coc50 ? 'tiền cọc' : 'đủ tiền') + ', Ms Nguyên sẽ gửi phiếu xác nhận và code vé điện tử qua Zalo. Nếu tàu hết chỗ ngày đã chọn, quý khách được hoàn 100% hoặc đổi sang ngày khác.</p>' +
    '<div class="phieu-chuyen-khoan">' + (anhQR ? '<img src="' + e(anhQR) + '" alt="Mã QR chuyển khoản">' : '') +
    '<table><tbody>' +
    '<tr><td class="nhan">Ngân hàng</td><td>' + e(tk.nganHang) + '</td></tr>' +
    '<tr><td class="nhan">Số tài khoản</td><td class="do">' + e(tk.soTaiKhoan) + '</td></tr>' +
    '<tr><td class="nhan">Chủ tài khoản</td><td>' + e(tk.chuTaiKhoan) + '</td></tr>' +
    '<tr><td class="nhan">' + (coc50 ? 'Số tiền cọc' : 'Số tiền') + '</td><td class="do">' + e(soVnd(soTienCK)) + ' VND</td></tr>' +
    '<tr><td class="nhan">Nội dung</td><td class="do">' + e(noiDung) + '</td></tr>' +
    '</tbody></table></div></div></div>';
}

// Tin nhắn kèm ảnh phiếu, để khách sao chép được số tài khoản và nội dung.
function soanTinChuyenKhoan(don, tau, bangTreEm, tk, coc50) {
  var tong = tomTatDon(don, tau, bangTreEm).tong;
  var c = tinhTienCoc(tong);
  return [
    'Thông tin chuyển khoản đặt vé ' + tau.ten + ' ngày ' + dinhDangNgay(don.ngay) + ':',
    tk.nganHang,
    'STK: ' + tk.soTaiKhoan,
    'Chủ TK: ' + tk.chuTaiKhoan,
    coc50 ? 'Số tiền cọc (50%): ' + c.coc : 'Số tiền: ' + tong,
    'Nội dung: ' + taoNoiDungChuyenKhoan(don)
  ].concat(coc50 ? ['Tổng tiền ' + soVnd(tong) + ' VND, còn lại ' + soVnd(c.conLai) + ' VND thanh toán sau khi lên tàu.'] : []).join('\n');
}

// Ký phiếu xác nhận để có mã QR "VÉ HỢP LỆ". Cần máy đã cài khoá ký của Ms Nguyên (máy dùng trang xác nhận đơn).
// Trả Promise<{ xacThuc, lyDo }>; không ký được thì xacThuc = null và lyDo nói vì sao.
function kyPhieuRieng(don, tau, bangTreEm, codeVe, ngayXacNhan) {
  if (typeof docKhoaBiMat !== 'function' || typeof CAU_HINH === 'undefined' || !CAU_HINH.khoaCongKhai) {
    return Promise.resolve({ xacThuc: null, lyDo: 'Chưa tải được phần chữ ký số nên phiếu chưa có mã QR kiểm tra vé. Kiểm tra mạng rồi tải lại trang.' });
  }
  return kyPhieuAnToan(CAU_HINH.khoaCongKhai, docKhoaBiMat, taoNoiDungVe(don, tau, bangTreEm, codeVe, ngayXacNhan)).then(function (chuoiVe) {
    var link = taoLinkKiemTraVe(CAU_HINH.tenMien, chuoiVe);
    var anhQR = taoAnhQR(link);
    if (!anhQR) return { xacThuc: null, lyDo: 'Chưa tải được thư viện mã QR nên phiếu chưa có mã QR kiểm tra vé. Kiểm tra mạng rồi tạo lại.' };
    return { xacThuc: { qr: anhQR, maNgan: maXacThucNgan(chuoiVe), link: link }, lyDo: '' };
  }, function (loi) {
    // Lời báo của xac-thuc.js nói tới nút ở trang xác nhận đơn, trang này không có nên báo theo cách riêng.
    void loi;
    return { xacThuc: null, lyDo: 'Phiếu chưa có mã QR kiểm tra vé vì máy này chưa có khoá ký của Ms Nguyên (hoặc khoá không khớp). Tạo phiếu trên máy Ms Nguyên dùng để mở link xác nhận đơn trong email, hoặc mở link đó trên máy này để nạp khoá.' };
  });
}

// cheDo 'chuyen-khoan': trang phieu-chuyen-khoan.html, ra phiếu cho khách kiểm tra trước khi chuyển (không code vé).
// Sổ phiếu trên Google Sheet (tab "Phiếu nhắn riêng"): lưu mỗi phiếu theo mã đơn để anh Hải và Ms Nguyên
// gõ mã đơn ở máy nào cũng mở lại được, sửa hoặc thêm bớt. Bản demo dùng tab riêng "(demo)".
var KHOA_MA_QUAN_LY_PHIEU = 'veTauSaiGon.maQuanLyLich';
function nguonSoPhieu(cauHinh) {
  var that = cauHinh && cauHinh.lichChoOnline && cauHinh.lichChoOnline.url;
  if (that) return { url: that, demo: false };
  var demo = cauHinh && cauHinh.duLieuDemo && cauHinh.duLieuDemo.url;
  return demo ? { url: demo, demo: true } : { url: '', demo: false };
}
// Mã đơn gõ tay: bỏ khoảng trắng, chữ hoa; sai dạng VTyymmddXXXX thì trả ''.
function chuanMaDonGo(chu) {
  var ma = String(chu || '').replace(/\s+/g, '').toUpperCase();
  return /^VT\d{6}[A-Z0-9]{4}$/.test(ma) ? ma : '';
}
// cho: { nguoiLon, treEm, beMienPhi } (soChoCuaDon) để Sheet ghi đơn vào tab "Đơn giữ chỗ" và tính chỗ.
function taoGoiLuuPhieu(ma, don, loai, demo, tong, cho) {
  cho = cho || {};
  return { action: 'luuPhieu', ma: ma, maDon: don.maDon, loai: loai === 'xac-nhan' ? 'xac-nhan' : 'chuyen-khoan', hoTen: String(don.hoTen || '').trim(), tong: tong, duLieu: maHoaDon(don), demo: !!demo,
    tau: don.slugTau, ngay: don.ngay, sdt: (typeof chuanHoaSoDienThoai === 'function' && chuanHoaSoDienThoai(don.soDienThoai)) || String(don.soDienThoai || ''),
    nguoiLon: cho.nguoiLon || 0, treEm: cho.treEm || 0, beMienPhi: cho.beMienPhi || 0 };
}
// Kết quả timPhieu từ Sheet → { don, loai } hoặc { loi: 'ma' | 'khong-co' | 'hong' | ... }.
// loai: 'chuyen-khoan' | 'xac-nhan' (phiếu nhắn riêng), 'web' (khách tự đặt trên web),
// 'web-thieu' (đơn web cũ chưa lưu món: chỉ điền sẵn tàu, ngày, số khách, tên, SĐT; soTien là số khách đã thấy).
function docKetQuaTimPhieu(kq, maDon, dsTau) {
  if (!kq || !kq.ok) return { loi: (kq && kq.loi) || 'mang' };
  if (kq.loai === 'web-thieu') {
    var cb = kq.coBan || {};
    var so = function (x) { var n = parseInt(x, 10); return isNaN(n) || n < 0 ? 0 : n; };
    var sdt = String(cb.sdt || '').replace(/\D/g, '');
    if (/^\d{9}$/.test(sdt)) sdt = '0' + sdt;
    var donThieu = { slugTau: String(cb.tau || ''), ngay: String(cb.ngay || ''), loai: 'buffet', buffetMa: '', nguoiLon: so(cb.nguoiLon), treEm50: so(cb.treEm), treEmMienPhi: so(cb.beMienPhi), mon: {},
      hoTen: String(cb.hoTen || '').trim() || 'Khách', soDienThoai: sdt, maDon: maDon, taiKhoan: 'caNhan', vat: false };
    if (!laDonHopLe(donThieu) || !timTauTheoSlug(dsTau, donThieu.slugTau)) return { loi: 'hong' };
    return { don: donThieu, loai: 'web-thieu', soTien: so(cb.soTien) };
  }
  var don = giaiMaDon(kq.duLieu);
  if (!don || !laDonHopLe(don) || don.maDon !== maDon || !timTauTheoSlug(dsTau, don.slugTau)) return { loi: 'hong' };
  return { don: don, loai: kq.loai === 'xac-nhan' ? 'xac-nhan' : kq.loai === 'web' ? 'web' : 'chuyen-khoan' };
}

function khoiChayTrangTaoPhieu(cheDo) {
  var laPhieuCK = cheDo === 'chuyen-khoan';
  if (typeof apDungCauHinhChung === 'function') apDungCauHinhChung('');
  var goc = document.getElementById('tao-phieu');
  var form = goc.querySelector('#form-tao-phieu');
  var el = form.elements;
  var khungMon = goc.querySelector('#khung-mon-tay');
  var oTong = goc.querySelector('#tong-tay');
  var oThongBao = goc.querySelector('#thong-bao');
  var khungPhieu = goc.querySelector('#khung-phieu');
  var khuVucPhieu = goc.querySelector('#khu-vuc-phieu');
  var khungGia = goc.querySelector('#khung-gia-rieng');
  var khungThem = goc.querySelector('#khung-dong-them');
  var khoiGiaRieng = goc.querySelector('#khoi-gia-rieng');
  var khoiLinkSua = goc.querySelector('#link-sua-phieu');
  var oLinkSua = goc.querySelector('#o-link-sua');
  var maDon = taoMaDon(new Date(), Math.random);
  var ngayDatDon = ngayHomNayDiaPhuong(new Date());
  var kho = null;
  try { kho = window.localStorage; } catch (loiKho) { /* trình duyệt chặn: không có danh sách chờ */ }
  var phieuTuDanhSach = null;
  var lanKy = 0;
  var codeTuTao = '';
  var donDaTao = null;

  el.tau.innerHTML = taoOptionTau(DANH_SACH_TAU, '');
  // Tàu theo ngày đi đang gõ: từ 01/01/2027 Queen/Star/Elite tự dùng giá 2027.
  function tauDangChon() { return tauChoNgay(timTauTheoSlug(DANH_SACH_TAU, el.tau.value), el.ngay.value); }
  var dau2027 = null;

  function veLoai() {
    var tau = tauDangChon();
    var theoLoai = tau ? hamHienThi.layThucDonTheoLoai(tau) : { buffet: [], setMenu: [] };
    var cu = el.loai.value;
    var html = '';
    if (theoLoai.buffet.length) html += '<option value="buffet">Buffet</option>';
    if (theoLoai.setMenu.length) html += '<option value="setMenu">Set menu</option>';
    el.loai.innerHTML = html;
    if (cu && el.loai.querySelector('option[value="' + cu + '"]')) el.loai.value = cu;
    khungMon.innerHTML = tau ? taoOChonMonTay(tau, el.loai.value) : '';
    if (khungGia) khungGia.innerHTML = tau ? taoOGiaRieng(tau, el.loai.value, null) : '';
    capNhatTong();
  }
  function hienVat() {
    var co = el.taiKhoan.value === 'congTy';
    var cacO = goc.querySelectorAll('.khoi-vat-tay');
    for (var i = 0; i < cacO.length; i++) cacO[i].hidden = !co;
  }
  function giaTriO(o) { return o && typeof o.value === 'string' ? o.value.trim() : ''; }
  if (el.taiKhoan.addEventListener) el.taiKhoan.addEventListener('change', hienVat);
  if (khoiGiaRieng) khoiGiaRieng.addEventListener('click', function (e) {
    if (e.target.closest('[data-them-dong]')) {
      khungThem.insertAdjacentHTML('beforeend', taoODongThem());
      var moi = khungThem.lastElementChild.querySelector('input');
      if (moi) moi.focus();
      return;
    }
    var nutXoa = e.target.closest('[data-xoa-dong]');
    if (nutXoa) { nutXoa.closest('.dong-them').remove(); capNhatTong(); anPhieuCu(); }
  });

  function docDon() {
    var don = {
      slugTau: el.tau.value, ngay: el.ngay.value, loai: el.loai.value, buffetMa: '', nguoiLon: 0, treEm50: 0, treEmMienPhi: 0, mon: {},
      hoTen: el.hoTen.value, soDienThoai: el.soDienThoai.value, email: '', ghiChu: '', vat: el.taiKhoan.value === 'congTy',
      congTy: { ten: giaTriO(el.congTyTen), mst: giaTriO(el.congTyMst), diaChi: '', email: '' }, taiKhoan: el.taiKhoan.value, maDon: maDon,
      ngayDat: ngayDatDon, giaRieng: {}, dongThem: []
    };
    // Giá đặc biệt (ngày lễ) của ngày đi tự áp trước; ô giá riêng gõ tay đè lên.
    var tauGia = tauDangChon();
    if (tauGia && don.ngay && typeof hamLichCho.giaDacBietCuaNgay === 'function') {
      var dacBiet = hamLichCho.giaDacBietCuaNgay(tauGia, don.ngay);
      for (var kDB in dacBiet) if (Object.prototype.hasOwnProperty.call(dacBiet, kDB)) don.giaRieng[kDB] = dacBiet[kDB];
    }
    var oGia = khungGia ? khungGia.querySelectorAll('[name^="gia:"]') : [];
    for (var g = 0; g < oGia.length; g++) {
      var giaSo = soNguyen(oGia[g].value);
      if (giaSo > 0) don.giaRieng[oGia[g].name.slice(4)] = giaSo;
    }
    var hang = khungThem ? khungThem.querySelectorAll('.dong-them') : [];
    for (var h = 0; h < hang.length; h++) {
      var ten = hang[h].querySelector('[name="dtTen"]').value.trim();
      var giaChu = hang[h].querySelector('[name="dtGia"]').value.trim();
      if (!ten && !giaChu) continue;
      don.dongThem.push({ ten: ten, gia: giaChu === '' ? 0 : Number(giaChu), soLuong: Number(hang[h].querySelector('[name="dtSl"]').value || 1) });
    }
    var o = khungMon.querySelectorAll('[name]');
    for (var i = 0; i < o.length; i++) {
      var tenO = o[i].name;
      if (tenO.indexOf('mon:') === 0) {
        var so = soNguyen(o[i].value);
        if (so > 0) don.mon[tenO.slice(4)] = so;
      } else if (tenO === 'buffetMa') don.buffetMa = o[i].value;
      else don[tenO] = soNguyen(o[i].value);
    }
    return don;
  }

  function capNhatTong() {
    var tau = tauDangChon();
    // Ngày đi vừa đổi qua lại mốc 01/01/2027 hoặc ngày có giá riêng (Giao thừa, Tết Dương lịch): vẽ lại ô món theo bảng giá mới.
    var dauMoi2027 = el.tau.value + '|' + !!(tau && tau.la2027) + '|' + ((tau && tau.phienBanGia) || '');
    if (dau2027 !== null && dauMoi2027 !== dau2027) { dau2027 = dauMoi2027; veLoai(); return; }
    dau2027 = dauMoi2027;
    var donTong = docDon();
    var tong = tau ? tomTatDon(donTong, tau, GIA_TRE_EM).tong : 0;
    var coLe = tau && donTong.ngay && typeof hamLichCho.giaDacBietCuaNgay === 'function' && Object.keys(hamLichCho.giaDacBietCuaNgay(tau, donTong.ngay)).length > 0;
    // Trang giá 2027: nhắc khi ngày đi còn trước 01/01/2027 (giá 2027 chưa áp dụng).
    var truoc2027 = typeof window !== 'undefined' && window.DANG_DUNG_GIA_2027 && donTong.ngay && donTong.ngay < '2027-01-01';
    oTong.textContent = tong > 0 ? hamHienThi.dinhDangGia(tong) + (coLe ? ' (đã áp giá đặc biệt ngày lễ)' : '') + (truoc2027 ? ' – lưu ý: ngày đi trước 01/01/2027, giá 2027 chưa áp dụng' : '') : '—';
    capNhatKieuPhieu(tong);
  }

  // Kiểu phiếu: thanh toán đủ (mặc định) hoặc cọc 50%. Đổi chữ ô xác nhận và nút cho khớp.
  function laPhieuCoc() { return !!el.kieuPhieu && el.kieuPhieu.value === 'coc50'; }
  function capNhatKieuPhieu(tong) {
    if (!el.kieuPhieu) return;
    var coc = laPhieuCoc();
    var oCoc = goc.querySelector('#dong-tien-coc');
    var chuNhan = goc.querySelector('[data-chu-nhan-tien]');
    var chuNhanPhu = goc.querySelector('[data-chu-nhan-tien-phu]');
    var nutTao = goc.querySelector('[data-nut-tao]');
    var c = tinhTienCoc(tong || 0);
    if (oCoc) {
      oCoc.hidden = !coc;
      oCoc.textContent = coc && c.tong > 0 ? (laPhieuCK ? 'Tiền cọc cần chuyển (50%): ' : 'Khách cọc (50%): ') + soVnd(c.coc) + ' VND · Còn lại thanh toán sau khi lên tàu: ' + soVnd(c.conLai) + ' VND' : (coc ? 'Chọn thực đơn để tính tiền cọc.' : '');
    }
    if (chuNhan) chuNhan.textContent = coc ? 'Tôi đã kiểm tra: tài khoản đã nhận tiền cọc 50%' : 'Tôi đã kiểm tra: tài khoản đã nhận đủ tiền';
    if (chuNhanPhu) chuNhanPhu.textContent = coc ? (c.tong > 0 ? 'Đúng ' + soVnd(c.coc) + ' VND' : 'Đúng số tiền cọc') : 'Đúng số tiền ở trên';
    if (nutTao) nutTao.textContent = laPhieuCK ? (coc ? 'Tạo phiếu cọc 50% có QR' : 'Tạo phiếu có QR') : (coc ? 'Tạo phiếu “Đã cọc 50%”' : 'Tạo phiếu “Đã thanh toán”');
  }

  function baoLoi(loi) {
    var cacO = goc.querySelectorAll('[data-loi]');
    var dau = null;
    for (var i = 0; i < cacO.length; i++) {
      var ten = cacO[i].getAttribute('data-loi');
      cacO[i].textContent = loi[ten] || '';
      if (loi[ten] && !dau) dau = cacO[i];
    }
    if (dau) dau.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return !dau;
  }

  function thongBao(chu, lop) {
    oThongBao.textContent = chu;
    oThongBao.className = 'thong-bao' + (lop ? ' ' + lop : '');
  }

  el.tau.addEventListener('change', veLoai);
  el.loai.addEventListener('change', veLoai);
  function hienLinkSua(don) {
    if (!khoiLinkSua) return;
    oLinkSua.value = taoLinkSuaPhieu(location.origin + location.pathname, don);
    khoiLinkSua.hidden = false;
  }
  function anPhieuCu() {
    lanKy++;
    if (khoiLinkSua) khoiLinkSua.hidden = true;
    if (!donDaTao) return;
    donDaTao = null;
    khuVucPhieu.hidden = true;
    khungPhieu.innerHTML = '';
    thongBao('Thông tin đã đổi, bấm Tạo phiếu lại.', '');
  }
  form.addEventListener('input', function () { capNhatTong(); anPhieuCu(); });
  form.addEventListener('change', anPhieuCu);
  el.ngay.min = hamLichCho.ngayHomNayVN();
  veLoai();
  if (typeof hamLichCho.taiGiaDacBiet === 'function') hamLichCho.taiGiaDacBiet().then(function () { capNhatTong(); });

  function veDanhSachCho() {
    var khung = document.getElementById('ds-phieu-cho');
    if (!khung) return;
    var ds = layPhieuCho(kho);
    khung.innerHTML = ds.length ? taoDanhSachPhieuCho(ds, (typeof TAT_CA_TAU !== 'undefined' ? TAT_CA_TAU : DANH_SACH_TAU), GIA_TRE_EM) : '<p>Chưa có phiếu nào đang chờ khách chuyển khoản.</p>';
  }
  // Mở từ danh sách chờ: điền sẵn đúng thông tin và mã đơn của phiếu đã gửi khách.
  function dienTuPhieuCho(d) {
    maDon = d.maDon;
    ngayDatDon = d.ngayDat || ngayDatDon;
    phieuTuDanhSach = d;
    el.tau.value = d.slugTau;
    veLoai();
    el.loai.value = d.loai;
    veLoai();
    el.ngay.value = d.ngay;
    el.hoTen.value = d.hoTen;
    el.soDienThoai.value = d.soDienThoai;
    el.taiKhoan.value = d.taiKhoan === 'congTy' ? 'congTy' : 'caNhan';
    if (el.congTyTen) el.congTyTen.value = (d.congTy && d.congTy.ten) || '';
    if (el.congTyMst) el.congTyMst.value = (d.congTy && d.congTy.mst) || '';
    hienVat();
    if (el.codeVe && d.codeVe) el.codeVe.value = d.codeVe;
    if (d.coc50 && el.kieuPhieu) { var oCoc = form.querySelector('input[name="kieuPhieu"][value="coc50"]'); if (oCoc) oCoc.checked = true; }
    var o = khungMon.querySelectorAll('[name]');
    for (var i = 0; i < o.length; i++) {
      var ten = o[i].name;
      if (ten.indexOf('mon:') === 0) o[i].value = (d.mon && d.mon[ten.slice(4)]) || 0;
      else if (d[ten] !== undefined) o[i].value = d[ten];
    }
    var giaR = chuanGiaRieng(d.giaRieng);
    var them = chuanDongThem(d.dongThem);
    if (khungGia) khungGia.innerHTML = taoOGiaRieng(tauDangChon(), el.loai.value, giaR);
    if (khungThem) khungThem.innerHTML = them.map(taoODongThem).join('');
    if (khoiGiaRieng && (Object.keys(giaR).length || them.length)) khoiGiaRieng.open = true;
    capNhatTong();
    var tau = tauDangChon();
    var lech = tau && typeof d.tongLucDat === 'number' && tomTatDon(docDon(), tau, GIA_TRE_EM).tong !== d.tongLucDat;
    thongBao(lech ? 'Bảng giá đã đổi so với lúc gửi phiếu: khách đã thấy ' + soVnd(d.tongLucDat) + ' VND. Kiểm tra đúng số tiền đã nhận trước khi tạo phiếu.' : 'Đã điền từ phiếu gửi khách, mã đơn ' + d.maDon + '. Kiểm tra tiền đã vào rồi tích ô bên dưới.', lech ? 'loi-gui' : 'da-gui');
    return !!lech;
  }
  // Mở từ link sửa phiếu (#sua=...): điền lại đủ thông tin, giữ nguyên mã đơn để sửa hoặc thêm dòng rồi tạo lại.
  if (/^#sua=/.test(location.hash || '')) {
    var donSua = giaiMaDon(location.hash.slice(5));
    if (donSua && laDonHopLe(donSua) && timTauTheoSlug(DANH_SACH_TAU, donSua.slugTau)) {
      dienTuPhieuCho(donSua);
      phieuTuDanhSach = null;
      thongBao('Đã mở phiếu ' + donSua.maDon + ' để sửa. Sửa hoặc thêm dòng rồi bấm tạo phiếu lại (giữ nguyên mã đơn).', 'da-gui');
    } else thongBao('Link sửa phiếu bị lỗi hoặc không đầy đủ. Vui lòng điền thông tin bằng tay.', 'loi-gui');
  }
  // ---- Mở đơn đã tạo theo mã đơn (Google Sheet, dùng chung mọi máy) và tự lưu mỗi lần tạo phiếu ----
  var soPhieu = nguonSoPhieu(typeof CAU_HINH !== 'undefined' ? CAU_HINH : null);
  var khoiMo = document.getElementById('khoi-mo-don');
  var oMaDonMo = document.getElementById('mo-ma-don');
  var oMaQl = document.getElementById('mo-ma-ql');
  var oTbMo = document.getElementById('thong-bao-mo-don');
  var oSheet = null;
  if (khoiLinkSua) {
    oSheet = document.createElement('p');
    oSheet.className = 'ghi-chu';
    oSheet.hidden = true;
    khoiLinkSua.parentNode.insertBefore(oSheet, khoiLinkSua);
  }
  function docMaQuanLy() {
    var go = oMaQl ? oMaQl.value.trim() : '';
    if (go) return go;
    try { return (kho && kho.getItem(KHOA_MA_QUAN_LY_PHIEU)) || ''; } catch (loiMa) { return ''; }
  }
  function nhoMaQuanLy(ma) { try { if (kho) { if (ma) kho.setItem(KHOA_MA_QUAN_LY_PHIEU, ma); else kho.removeItem(KHOA_MA_QUAN_LY_PHIEU); } } catch (loiMa) { /* bỏ qua */ } }
  function baoMo(chu, lop) { if (oTbMo) { oTbMo.textContent = chu; oTbMo.className = 'thong-bao' + (lop ? ' ' + lop : ''); } }
  function guiSoPhieu(goi) {
    return fetch(soPhieu.url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(goi) })
      .then(function (tl) { return tl.json(); });
  }
  function baoSheet(chu, lop) { if (oSheet) { oSheet.textContent = chu; oSheet.className = 'ghi-chu' + (lop ? ' ' + lop : ''); oSheet.hidden = !chu; } }
  function luuLenSoPhieu(don, loai, tong) {
    if (!soPhieu.url || typeof fetch !== 'function') return;
    var ma = docMaQuanLy();
    if (!ma) { baoSheet('Chưa lưu lên Google Sheet: nhập Mã quản lý ở ô “Mở đơn đã tạo” phía trên rồi tạo phiếu lại, để lần sau mở lại bằng mã đơn ' + don.maDon + '.', 'loi-gui'); return; }
    baoSheet('Đang lưu phiếu lên Google Sheet…', '');
    guiSoPhieu(taoGoiLuuPhieu(ma, don, loai, soPhieu.demo, tong, tauDangChon() ? soChoCuaDon(don, tauDangChon(), GIA_TRE_EM) : null)).then(function (kq) {
      if (kq && kq.ok) { nhoMaQuanLy(ma); baoSheet('Đã lưu lên Google Sheet (tab Đơn giữ chỗ và Phiếu nhắn riêng). Lần sau gõ mã đơn ' + don.maDon + ' ở ô “Mở đơn đã tạo” (máy nào cũng được) để sửa, thêm bớt.', 'da-gui'); }
      else if (kq && kq.loi === 'ma') { nhoMaQuanLy(''); baoSheet('Chưa lưu lên Google Sheet: Mã quản lý không đúng.', 'loi-gui'); }
      else baoSheet('Chưa lưu lên Google Sheet (' + ((kq && kq.loi) || 'lỗi') + '). Kiểm tra đã cập nhật Apps Script bản mới chưa, rồi tạo phiếu lại.', 'loi-gui');
    }, function () { baoSheet('Chưa lưu lên Google Sheet: lỗi mạng. Tạo phiếu lại khi có mạng.', 'loi-gui'); });
  }
  function moDonTuSheet(maDonMo) {
    var ma = docMaQuanLy();
    if (!ma) { baoMo('Nhập Mã quản lý (tab “Cài đặt” trong Google Sheet).', 'loi-gui'); if (oMaQl) oMaQl.focus(); return; }
    baoMo('Đang tìm đơn ' + maDonMo + '…', '');
    guiSoPhieu({ action: 'timPhieu', ma: ma, maDon: maDonMo, demo: soPhieu.demo }).then(function (kq) {
      var kqDon = docKetQuaTimPhieu(kq, maDonMo, (typeof TAT_CA_TAU !== 'undefined' ? TAT_CA_TAU : DANH_SACH_TAU));
      if (kqDon.loi === 'ma') { nhoMaQuanLy(''); baoMo('Mã quản lý không đúng.', 'loi-gui'); return; }
      if (kqDon.loi) {
        var phieuMay = timPhieuCho(maDonMo, kho);
        if (phieuMay && timTauTheoSlug(DANH_SACH_TAU, phieuMay.slugTau)) { kqDon = { don: phieuMay, loai: 'chuyen-khoan' }; }
        else {
          baoMo(kqDon.loi === 'khong-co' ? 'Không tìm thấy đơn ' + maDonMo + ' (cả phiếu nhắn riêng lẫn đơn khách đặt trên web). Kiểm tra lại mã. Phiếu nhắn riêng tạo trước 08/12/2026 thì mở bằng link sửa phiếu, rồi tạo lại để lưu lên Sheet.' : (kqDon.loi === 'action' ? 'Google Sheet chưa cập nhật Apps Script bản mới, nên chưa mở đơn theo mã được.' : 'Chưa mở được đơn (' + kqDon.loi + '). Kiểm tra mạng rồi thử lại.'), 'loi-gui');
          return;
        }
      }
      nhoMaQuanLy(ma);
      var lech = dienTuPhieuCho(kqDon.don);
      phieuTuDanhSach = null;
      var chu = 'Đã mở đơn ' + maDonMo + ' (' + kqDon.don.hoTen + '). Sửa, thêm hoặc bớt rồi bấm tạo phiếu lại: giữ nguyên mã đơn.';
      if (kqDon.loai === 'web-thieu') chu = 'Đơn ' + maDonMo + ' khách đặt trên web (đơn cũ, Sheet chưa lưu món): đã điền tàu, ngày, số khách, tên, SĐT. Chọn lại món' + (kqDon.soTien ? ', khách đã thấy tổng ' + soVnd(kqDon.soTien) + ' VND' : '') + ', rồi tạo phiếu (giữ nguyên mã đơn).';
      else if (kqDon.loai === 'web') chu = 'Đã mở đơn ' + maDonMo + ' khách đặt trên web (' + kqDon.don.hoTen + '). Sửa, thêm hoặc bớt rồi tạo phiếu (giữ nguyên mã đơn).';
      else if (laPhieuCK && kqDon.loai === 'xac-nhan') chu = 'Đơn ' + maDonMo + ' đã có phiếu xác nhận (khách đã thanh toán). Muốn sửa phiếu xác nhận thì mở mã này ở trang Tạo phiếu.';
      else if (!laPhieuCK && kqDon.loai === 'chuyen-khoan') chu = 'Đã mở phiếu chuyển khoản ' + maDonMo + ' (' + kqDon.don.hoTen + '). Sửa nếu cần, kiểm tra tiền đã vào rồi tích ô bên dưới để tạo phiếu xác nhận.';
      baoMo(chu, laPhieuCK && kqDon.loai === 'xac-nhan' ? 'loi-gui' : 'da-gui');
      if (!lech) thongBao(chu, 'da-gui');
      form.scrollIntoView({ behavior: 'smooth' });
    }, function () { baoMo('Lỗi mạng, chưa mở được đơn. Thử lại.', 'loi-gui'); });
  }
  if (khoiMo && soPhieu.url) {
    khoiMo.hidden = false;
    try { if (kho && oMaQl) oMaQl.value = kho.getItem(KHOA_MA_QUAN_LY_PHIEU) || ''; } catch (loiMa) { /* bỏ qua */ }
    var moTheoO = function () {
      var maDonMo = chuanMaDonGo(oMaDonMo.value);
      if (!maDonMo) { baoMo('Mã đơn có dạng VT + 6 số + 4 ký tự, ví dụ VT261208ABCD.', 'loi-gui'); oMaDonMo.focus(); return; }
      oMaDonMo.value = maDonMo;
      moDonTuSheet(maDonMo);
    };
    khoiMo.querySelector('[data-mo-don]').addEventListener('click', moTheoO);
    [oMaDonMo, oMaQl].forEach(function (o) {
      if (o) o.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); moTheoO(); } });
    });
  }
  if (laPhieuCK) {
    veDanhSachCho();
    var khungCho = document.getElementById('ds-phieu-cho');
    if (khungCho) khungCho.addEventListener('click', function (e) {
      var nutXoa = e.target.closest('[data-xoa-phieu]');
      if (!nutXoa) return;
      var ma = nutXoa.getAttribute('data-xoa-phieu');
      if (!window.confirm('Xóa phiếu ' + ma + ' khỏi danh sách chờ?')) return;
      xoaPhieuCho(ma, kho);
      veDanhSachCho();
    });
  } else {
    // Lấy khoá công khai mới nhất, để phiếu ký trên máy Ms Nguyên khớp với trang kiểm tra vé.
    if (typeof fetch === 'function') capNhatKhoaCongKhaiMoiNhat(fetch.bind(window));
    var thamSo = docThamSoUrl(location.search);
    if (thamSo.ma) {
      var phieuCho = timPhieuCho(thamSo.ma, kho);
      if (phieuCho && timTauTheoSlug(DANH_SACH_TAU, phieuCho.slugTau)) dienTuPhieuCho(phieuCho);
      else if (soPhieu.url && docMaQuanLy() && chuanMaDonGo(thamSo.ma)) moDonTuSheet(chuanMaDonGo(thamSo.ma));
      else thongBao('Không thấy phiếu ' + thamSo.ma + ' trên máy này. Gõ mã đơn vào ô “Mở đơn đã tạo” ở trên để mở từ Google Sheet.', 'loi-gui');
    }
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var don = docDon();
    var tau = tauDangChon();
    anPhieuCu();
    if (!baoLoi(kiemTraDonTay(don, tau, GIA_TRE_EM, hamLichCho.ngayHomNayVN()))) return;
    // Có Google Sheet thì bắt buộc Mã quản lý: phiếu nào tạo ra cũng được lưu vào tab Đơn giữ chỗ.
    if (soPhieu.url && typeof fetch === 'function' && !docMaQuanLy()) {
      thongBao('Nhập Mã quản lý (tab “Cài đặt” trong Google Sheet) ở ô phía trên trước, để phiếu được lưu lên Google Sheet. Mỗi máy chỉ nhập 1 lần.', 'loi-gui');
      baoMo('Nhập Mã quản lý vào đây rồi bấm tạo phiếu lại.', 'loi-gui');
      if (oMaQl) { oMaQl.scrollIntoView({ behavior: 'smooth', block: 'center' }); oMaQl.focus(); }
      return;
    }
    if (laPhieuCK) {
      var tkCK = layTaiKhoan(CAU_HINH.thanhToan, don);
      var cocCK = laPhieuCoc();
      if (cocCK) don.coc50 = true;
      if (typeof window !== 'undefined' && window.DANG_DUNG_GIA_2027) don.gia2027 = true;
      khungPhieu.innerHTML = taoPhieuChuyenKhoanHtml(don, tau, CONG_TY, LIEN_HE, GIA_TRE_EM, tkCK, cocCK);
      donDaTao = don;
      don.tongLucDat = tomTatDon(don, tau, GIA_TRE_EM).tong;
      luuPhieuCho(don, kho);
      veDanhSachCho();
      hienLinkSua(don);
      luuLenSoPhieu(don, 'chuyen-khoan', don.tongLucDat);
      var coQR = tkCK.anhQR || typeof qrcode === 'function';
      thongBao(coQR ? 'Đã tạo phiếu và đưa vào danh sách chờ. Tải ảnh phiếu gửi khách kiểm tra và chuyển khoản.' : 'Chưa tải được thư viện mã QR nên phiếu chưa có QR. Kiểm tra mạng rồi tải lại trang.', coQR ? 'da-gui' : 'loi-gui');
      khuVucPhieu.hidden = false;
      canhPhieuVuaKhung(khungPhieu);
      khuVucPhieu.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    var coc50 = laPhieuCoc();
    if (!el.daNhanTien.checked) {
      thongBao(coc50 ? 'Chỉ tạo phiếu cọc khi đã thấy tiền cọc vào tài khoản.' : 'Chỉ tạo phiếu khi đã thấy tiền vào tài khoản.', 'loi-gui');
      return;
    }
    // Ô code để trống (hoặc còn code web tự tạo lần trước): tạo code theo tàu và ngày hiện tại.
    var codeVe = el.codeVe.value.trim();
    if (!codeVe || codeVe === codeTuTao) {
      codeVe = taoCodeVe(tau, don.ngay);
      codeTuTao = codeVe;
      el.codeVe.value = codeVe;
    }
    var ngayXacNhan = new Date();
    var tk = layTaiKhoan(CAU_HINH.thanhToan, don);
    var lan = ++lanKy;
    thongBao('Đang ký phiếu…', '');
    kyPhieuRieng(don, tau, GIA_TRE_EM, codeVe, ngayXacNhan).then(function (kq) {
      // Đã bấm tạo lại trong lúc đang ký: bỏ kết quả cũ.
      if (lan !== lanKy) return;
      khungPhieu.innerHTML = taoPhieuHtml(don, tau, CONG_TY, LIEN_HE, GIA_TRE_EM, tk, {
        trangThai: coc50 ? 'Đã cọc 50%. Phần còn lại thanh toán sau khi lên tàu.' : 'Đã thanh toán.',
        codeVe: codeVe, ngayXacNhan: ngayXacNhan, xacThuc: kq.xacThuc, coc50: coc50
      });
      donDaTao = don;
      don.codeVe = codeVe;
      hienLinkSua(don);
      // Đơn đã có phiếu xác nhận thì ra khỏi danh sách chờ.
      xoaPhieuCho(don.maDon, kho);
      luuLenSoPhieu(don, 'xac-nhan', tomTatDon(don, tau, GIA_TRE_EM).tong);
      thongBao(kq.xacThuc ? 'Đã ký phiếu, có mã QR kiểm tra vé. Tải ảnh phiếu rồi gửi cho khách.' : kq.lyDo, kq.xacThuc ? 'da-gui' : 'loi-gui');
      khuVucPhieu.hidden = false;
      canhPhieuVuaKhung(khungPhieu);
      khuVucPhieu.scrollIntoView({ behavior: 'smooth' });
    });
  });

  goc.addEventListener('click', function (e) {
    var nut = e.target.closest('[data-hanh-dong]');
    if (!nut) return;
    var viec = nut.getAttribute('data-hanh-dong');
    if (viec === 'in') { window.print(); return; }
    if (viec === 'phieu-moi') { location.href = location.pathname; return; }
    if (viec === 'chep-link') {
      saoChepNoiDung(oLinkSua.value, function (ok) {
        thongBao(ok ? 'Đã sao chép link sửa phiếu. Lưu vào Zalo để lần sau mở lại sửa hoặc thêm dòng.' : 'Không sao chép được, hãy bôi đen ô link rồi chép.', ok ? 'da-gui' : 'loi-gui');
      });
      return;
    }
    if (viec === 'chep-tin') {
      saoChepNoiDung(soanTinChuyenKhoan(donDaTao, tauDangChon(), GIA_TRE_EM, layTaiKhoan(CAU_HINH.thanhToan, donDaTao), !!donDaTao.coc50), function (ok) {
        thongBao(ok ? 'Đã sao chép thông tin chuyển khoản. Dán vào Zalo để gửi khách.' : 'Không sao chép được, vui lòng thử lại.', ok ? 'da-gui' : 'loi-gui');
      });
      return;
    }
    thongBao('Đang tạo ảnh phiếu…', '');
    xuatAnhPhieu(document.getElementById('phieu')).then(function (blob) {
      taiFileVeMay(blob, (laPhieuCK ? (laPhieuCoc() ? 'phieu-chuyen-khoan-coc-' : 'phieu-thong-tin-') : (laPhieuCoc() ? 'phieu-dat-coc-' : 'phieu-xac-nhan-')) + donDaTao.maDon + '.png');
      var sdtKhach = chuanHoaSoDienThoai(donDaTao.soDienThoai);
      thongBao('Đã tải ảnh phiếu. Gửi ảnh này cho khách qua Zalo' + (sdtKhach ? ' (SĐT ' + sdtKhach + ')' : '') + '.', 'da-gui');
    }, function () {
      thongBao('Chưa tạo được ảnh. Dùng nút “In / Lưu PDF” hoặc chụp màn hình phiếu.', 'loi-gui');
    });
  });
  window.addEventListener('resize', function () { canhPhieuVuaKhung(khungPhieu); });
  window.addEventListener('beforeprint', function () { var p = document.getElementById('phieu'); if (p) p.style.zoom = ''; });
  window.addEventListener('afterprint', function () { canhPhieuVuaKhung(khungPhieu); });

}
