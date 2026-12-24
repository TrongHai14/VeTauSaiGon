  /**
   * LỊCH CÒN CHỖ – chạy trong Google Sheet (Tiện ích mở rộng > Apps Script).
   * Hướng dẫn cài: cong-cu/google-sheet/HUONG-DAN.md
   *
   * Đại lý phụ thuộc chỗ của tàu: mặc định KHÔNG giới hạn số chỗ, web nhận đặt mọi ngày,
   * trừ những ngày Ms Nguyên ghi ở tab "Ngày hết chỗ" (tàu báo hết) – web khoá ngay ngày đó.
   * Khách trả trước; tàu hết chỗ thì Nguyên Nguyên hoàn 100% hoặc đổi ngày.
   *
   * Nếu sau này tàu cấp hạn mức riêng cho đại lý: ghi số (vd 50) ở "Số chỗ mỗi ngày" (tab Cài đặt)
   * hoặc từng ngày ở tab "Số chỗ riêng". Khi đó còn lại = số chỗ − khách của các đơn đang chiếm chỗ:
   *   "Đã thanh toán", "Chờ xác nhận" (khách báo đã chuyển khoản, chờ Ms Nguyên kiểm tra),
   *   "Giữ chỗ" chưa quá hạn (mặc định 1 giờ để khách chuyển khoản).
   * "Giữ chỗ" quá hạn mà khách chưa bấm "Tôi đã chuyển khoản" thì tự trả chỗ (thành "Hết hạn").
   * Khách trên web chỉ thấy ngày "còn chỗ" hoặc "hết chỗ", không thấy con số.
   */
  
  var TAB = { caiDat: 'Cài đặt', hetCho: 'Ngày hết chỗ', soCho: 'Số chỗ riêng', don: 'Đơn giữ chỗ', tongHop: 'Tổng hợp', giaoDich: 'Giao dịch SePay', giaDB: 'Giá đặc biệt', banSua: 'Bản sửa (demo)', phieu: 'Phiếu nhắn riêng' };
  // Tab "Giá đặc biệt" (giá ngày lễ): mỗi dòng 1 món của 1 đợt. Món ghi "Tên bảng|Tên món" đúng như trên web, vd "Buffet|Tầng 1".
  var TIEU_DE_GIA_DB = ['Đợt', 'Tàu (mã)', 'Từ ngày', 'Đến ngày', 'Món', 'Giá', 'Ghi chú', 'Tạo lúc'];
  var TT = { giu: 'Giữ chỗ', choXN: 'Chờ xác nhận', daTT: 'Đã thanh toán', huy: 'Hủy', hetHan: 'Hết hạn' };
  var DS_TAU = ['indochina-star', 'ben-nghe', 'indochina-queen', 'elite-of-saigon', 'saigon-princess', 'ben-thanh-princess', 'stellar-of-saigon', 'stellar-of-saigon-chieu'];
  var TEN_TAU = {
    'indochina-star': 'Indochina Star', 'ben-nghe': 'Bến Nghé', 'indochina-queen': 'Indochina Queen',
    'elite-of-saigon': 'Elite of Saigon', 'saigon-princess': 'Saigon Princess', 'ben-thanh-princess': 'Bến Thành Princess',
    'stellar-of-saigon': 'Stellar of Saigon', 'stellar-of-saigon-chieu': 'Stellar of Saigon – Tour chiều'
  };
  var MUI_GIO = 'Asia/Ho_Chi_Minh';
  // Email dự phòng (khi FormSubmit lỗi) chỉ gửi tới đúng hộp thư nhận đơn này, không gửi được tới địa chỉ khác.
  var EMAIL_NHAN_DON = 'bookingindochinaqueen@gmail.com';
  var TOI_DA_EMAIL_10_PHUT = 50;
  // Trần tuyệt đối mỗi đơn online, kể cả khi không có hạn mức (chống gửi số khách ảo).
  var TRAN_KHACH_MOI_DON = 200;
  // Cột của tab "Đơn giữ chỗ" (bắt đầu từ 1).
  var COT = { maDon: 1, tau: 2, ngay: 3, nguoiLon: 4, treEm: 5, beMienPhi: 6, soCho: 7, trangThai: 8, giuDen: 9, taoLuc: 10, hoTen: 11, sdt: 12, ghiChu: 13, soTien: 14, duLieu: 15 };
  var TIEU_DE_DON = ['Mã đơn', 'Tàu (mã)', 'Ngày đi', 'Người lớn', 'Trẻ em (tính vé)', 'Bé miễn phí', 'Số chỗ', 'Trạng thái', 'Giữ đến', 'Tạo lúc', 'Họ tên', 'SĐT', 'Ghi chú', 'Số tiền', 'Dữ liệu đơn (không sửa tay)'];
  // SePay: giá người lớn rẻ nhất của từng tàu (lấy từ js/du-lieu-tau.js, npm test báo khi lệch).
  // Đơn có "Số tiền" thấp hơn số người lớn × giá này là bất thường: không tự xác nhận, để Ms Nguyên kiểm tra.
  var GIA_SAN = { 'indochina-queen': 562000, 'indochina-star': 616000, 'ben-nghe': 469000, 'elite-of-saigon': 1969000, 'saigon-princess': 950000, 'ben-thanh-princess': 950000, 'stellar-of-saigon': 690000, 'stellar-of-saigon-chieu': 690000 };
  var TIEU_DE_GIAO_DICH = ['Mã SePay', 'Thời gian', 'Ngân hàng', 'Tài khoản', 'Số tiền', 'Nội dung', 'Mã đơn', 'Kết quả'];
  var CD = {
    soCho: 'Số chỗ mỗi ngày', gioGiu: 'Số giờ giữ chỗ chờ chuyển khoản', tinhBe: 'Tính bé miễn phí vào số chỗ',
    ma: 'Mã quản lý (không chia sẻ)', chanGio: 'Chặn đặt trước ngày đi (giờ)', toiDaKhach: 'Tối đa khách mỗi đơn online',
    toiDaDonSdt: 'Tối đa đơn đang giữ mỗi SĐT', toiDaLan: 'Tối đa lượt giữ chỗ mỗi 10 phút (toàn web)',
    sepay: 'Mã webhook SePay (không chia sẻ)'
  };
  
  /* ---------- Chạy 1 lần khi cài ---------- */
  function caiDat() {
    var ss = SpreadsheetApp.getActive();
    ss.setSpreadsheetTimeZone(MUI_GIO);
    var cd = layTab(TAB.caiDat);
    if (cd.getLastRow() < 2) {
      cd.clear();
      cd.getRange(1, 1, 9, 3).setValues([
        ['Mục', 'Giá trị', 'Giải thích'],
        [CD.soCho, '', 'ĐỂ TRỐNG = không giới hạn (đại lý phụ thuộc tàu; ngày hết chỗ ghi ở tab "Ngày hết chỗ"). Chỉ ghi số (vd 50) khi tàu cấp hạn mức riêng cho đại lý.'],
        [CD.gioGiu, 1, 'Khách có bấy nhiêu giờ để chuyển khoản và bấm "Tôi đã chuyển khoản". Quá hạn thì chỗ tự trả lại. Bấm rồi thì giữ tới khi Ms Nguyên xác nhận.'],
        [CD.tinhBe, 'Không', 'Ghi "Có" nếu bé miễn phí cũng chiếm chỗ ngồi.'],
        [CD.ma, taoMaBiMat(), 'Nhập mã này ở trang xác nhận đơn để web tự đổi đơn sang "Đã thanh toán". Không chia sẻ cho ai.'],
        [CD.chanGio, 0, 'Ví dụ 3: còn dưới 3 giờ trước 18h ngày đi thì không nhận giữ chỗ online. 0 = không chặn.'],
        [CD.toiDaKhach, 50, 'Đoàn đông hơn số này thì web không nhận đặt online, nhắn khách liên hệ Zalo (chống giữ chỗ ảo).'],
        [CD.toiDaDonSdt, 1, 'Một số điện thoại được có tối đa bấy nhiêu đơn "Giữ chỗ" hoặc "Chờ xác nhận" cùng lúc. Đơn trước được xác nhận hoặc hủy thì đặt tiếp được.'],
        [CD.toiDaLan, 30, 'Chống spam: quá số lượt này trong 10 phút thì tạm ngừng giữ chỗ tự động (khách vẫn đặt được, Ms Nguyên kiểm tra tay).']
      ]);
      cd.getRange('A1:C1').setFontWeight('bold');
      cd.setColumnWidth(1, 300); cd.setColumnWidth(2, 160); cd.setColumnWidth(3, 620);
    }
    var hc = layTab(TAB.hetCho);
    if (hc.getLastRow() < 1) {
      hc.getRange(1, 1, 1, 3).setValues([['Tàu (mã)', 'Ngày đi', 'Ghi chú']]).setFontWeight('bold');
      hc.getRange('B:B').setNumberFormat('@');
      hc.setFrozenRows(1);
      hc.getRange('E1').setValue('Tàu báo hết chỗ ngày nào thì thêm 1 dòng: chọn tàu, gõ ngày (2026-12-24 hoặc 24/12/2026). Web khoá ngày đó ngay. Mở lại thì xoá dòng.');
      themChonTau(hc.getRange('A2:A'));
    }
    var sc = layTab(TAB.soCho);
    if (sc.getLastRow() < 1) {
      sc.getRange(1, 1, 1, 4).setValues([['Tàu (mã)', 'Ngày đi', 'Số chỗ', 'Ghi chú']]).setFontWeight('bold');
      sc.getRange('B:B').setNumberFormat('@');
      sc.getRange('E1').setValue('Chỉ dùng khi tàu cấp hạn mức riêng cho đại lý: tàu | ngày | số chỗ của ngày đó. Đóng ngày thì dùng tab "Ngày hết chỗ".');
      themChonTau(sc.getRange('A2:A'));
    }
    var don = layTab(TAB.don);
    if (don.getLastRow() < 1) {
      don.getRange(1, 1, 1, TIEU_DE_DON.length).setValues([TIEU_DE_DON]).setFontWeight('bold');
      don.setFrozenRows(1);
      // Ngày đi và SĐT để dạng chữ (giữ số 0 đầu SĐT, không tự đổi ngày).
      don.getRange('C:C').setNumberFormat('@');
      don.getRange('L:L').setNumberFormat('@');
      don.getRange('I:J').setNumberFormat('dd/MM/yyyy HH:mm');
      themChonTau(don.getRange('B2:B'));
      don.getRange('H2:H').setDataValidation(SpreadsheetApp.newDataValidation()
        .requireValueInList([TT.giu, TT.choXN, TT.daTT, TT.huy, TT.hetHan], true).setAllowInvalid(false).build());
    }
    layTab(TAB.tongHop);
    // Bản cũ đã cài: thêm cột "Số tiền", dòng cài đặt SePay và tab "Giao dịch SePay" mà không đụng dữ liệu cũ.
    if (!don.getRange(1, COT.soTien).getValues()[0][0]) don.getRange(1, COT.soTien).setValue(TIEU_DE_DON[COT.soTien - 1]).setFontWeight('bold');
    if (!don.getRange(1, COT.duLieu).getValues()[0][0]) don.getRange(1, COT.duLieu).setValue(TIEU_DE_DON[COT.duLieu - 1]).setFontWeight('bold');
    var dsCaiDat = cd.getDataRange().getValues().map(function (r) { return String(r[0]).trim(); });
    if (dsCaiDat.indexOf(CD.sepay) === -1) {
      cd.appendRow([CD.sepay, taoMaBiMat(), 'Dán vào cuối link webhook trong SePay: <link Web App>?sepay=<mã này>. Tiền vào đúng mã đơn và đủ số tiền thì đơn tự sang "Đã thanh toán".']);
    }
    var gdb = layTab(TAB.giaDB);
    if (gdb.getLastRow() < 1) {
      gdb.getRange(1, 1, 1, TIEU_DE_GIA_DB.length).setValues([TIEU_DE_GIA_DB]).setFontWeight('bold');
      gdb.setFrozenRows(1);
      gdb.getRange('C:D').setNumberFormat('@');
    }
    var gd = layTab(TAB.giaoDich);
    if (gd.getLastRow() < 1) {
      gd.getRange(1, 1, 1, TIEU_DE_GIAO_DICH.length).setValues([TIEU_DE_GIAO_DICH]).setFontWeight('bold');
      gd.setFrozenRows(1);
    }
    // Mỗi 15 phút tự đổi đơn quá hạn sang "Hết hạn" (để nhìn bảng cho dễ; web đã tự không tính đơn quá hạn).
    var coRoi = ScriptApp.getProjectTriggers().some(function (t) { return t.getHandlerFunction() === 'donDepHetHan'; });
    if (!coRoi) ScriptApp.newTrigger('donDepHetHan').timeBased().everyMinutes(15).create();
    // Ngày 1 hằng tháng (khoảng 2–3 giờ sáng) tự tạo báo cáo của tháng trước.
    var coBaoCao = ScriptApp.getProjectTriggers().some(function (t) { return t.getHandlerFunction() === 'baoCaoThangTruoc'; });
    if (!coBaoCao) ScriptApp.newTrigger('baoCaoThangTruoc').timeBased().onMonthDay(1).atHour(2).create();
    capNhatTongHop();
  }
  
  function onOpen() {
    SpreadsheetApp.getUi().createMenu('Vé Tàu')
      .addItem('Xem chỗ còn lại 45 ngày tới', 'capNhatTongHop')
      .addItem('Trả chỗ các đơn quá hạn ngay', 'donDepHetHan')
      .addItem('Hủy các đơn chưa thanh toán của một SĐT (Giữ chỗ + Chờ xác nhận, khi bị spam)', 'huyTheoSdt')
      .addItem('Hủy TẤT CẢ đơn "Giữ chỗ" chưa chuyển khoản (khi bị spam)', 'huyTatCaGiuCho')
      .addItem('Báo cáo tháng (tạo tab riêng, không tự đổi)', 'baoCaoThang')
      .addItem('Gửi thử email đơn (kiểm tra quyền gửi email)', 'kiemTraEmailDuPhong')
      .addItem('Cài đặt lần đầu', 'caiDat')
      .addToUi();
  }
  
  /* ---------- Web gọi vào ---------- */
  // GET ?action=lich&tau=<mã tàu>&thang=YYYY-MM&khach=<người lớn + trẻ tính vé>&be=<bé miễn phí>
  // → { ok: true, het: ['2026-10-25', ...] }  (ngày không đủ chỗ cho số khách đó)
  // GET ?action=trangThai&maDon=<mã đơn> → { ok: true, trangThai: 'giu' | 'cho' | 'da-tt' | 'huy' | 'het-han' | 'khong-co' } (không trả thông tin khách)
  // GET ?action=trangThaiNhieu&maDon=<mã>,<mã>,... (tối đa 20) → { ok: true, trangThai: { <mã>: 'cho', ... } }  (trang "Đơn của tôi" hỏi 1 lần cho mọi đơn)
  function doGet(e) {
    var p = (e && e.parameter) || {};
    try {
      if (p.action === 'lich') return traJson(lichThang(p.tau, p.thang, p.khach, p.be));
      if (p.action === 'trangThai') return traJson(trangThaiDon(p.maDon));
      if (p.action === 'trangThaiNhieu') return traJson(trangThaiNhieuDon(p.maDon));
      if (p.action === 'giaDacBiet') return traJson(docGiaDacBiet(true));
      if (p.action === 'banSua') return traJson(docBanSua());
      return traJson({ ok: false, loi: 'action' });
    } catch (loi) {
      return traJson({ ok: false, loi: 'may-chu' });
    }
  }
  
  // POST (body JSON dạng text):
  //   { action: 'giu', maDon, tau, ngay, nguoiLon, treEm, beMienPhi, hoTen, sdt }   khách sang bước thanh toán
  //   { action: 'daChuyen', maDon, sdt }                                          khách bấm "Tôi đã chuyển khoản"
  //   { action: 'email', maDon, duLieu: { _subject, 'Tên trường': 'giá trị', ... } }   FormSubmit lỗi: Apps Script gửi email đơn thay
  //   { action: 'xacNhan', maDon, ma, tau?, ngay?, nguoiLon?, treEm?, beMienPhi?, hoTen?, sdt? }  Ms Nguyên đã kiểm tra tiền (ma = Mã quản lý);
  //     đơn chưa có dòng (lúc giữ chỗ bị lỗi mạng) thì thêm dòng mới từ các thông tin kèm theo
  function doPost(e) {
    var duLieu;
    try { duLieu = JSON.parse((e && e.postData && e.postData.contents) || '{}'); } catch (loi) { return traJson({ ok: false, loi: 'du-lieu' }); }
    // SePay gọi vào <link Web App>?sepay=<Mã webhook SePay> mỗi khi có tiền vào tài khoản.
    if (e && e.parameter && e.parameter.sepay !== undefined) return nhanWebhookSePay(e.parameter.sepay, duLieu);
    var khoa = LockService.getScriptLock();
    if (!khoa.tryLock(8000)) return traJson({ ok: false, loi: 'ban' });
    try {
      if (duLieu.action === 'giu') return traJson(giuCho(duLieu));
      if (duLieu.action === 'daChuyen') return traJson(baoDaChuyen(duLieu));
      if (duLieu.action === 'xacNhan') return traJson(xacNhanThanhToan(duLieu));
      if (duLieu.action === 'email') return traJson(guiEmailDuPhong(duLieu));
      if (duLieu.action === 'luuGiaDacBiet') return traJson(luuGiaDacBiet(duLieu));
      if (duLieu.action === 'xoaGiaDacBiet') return traJson(xoaGiaDacBiet(duLieu));
      if (duLieu.action === 'luuBanSua') return traJson(luuBanSua(duLieu));
      if (duLieu.action === 'taiAnhSua') return traJson(taiAnhSua(duLieu));
      if (duLieu.action === 'luuPhieu') return traJson(luuPhieu(duLieu));
      if (duLieu.action === 'timPhieu') return traJson(timPhieu(duLieu));
      return traJson({ ok: false, loi: 'action' });
    } catch (loi) {
      // Email dự phòng lỗi (thường do chưa cấp quyền gửi email): báo kèm lý do để biết cách sửa.
      if (duLieu.action === 'email') return traJson({ ok: false, loi: 'may-chu', chiTiet: String((loi && loi.message) || loi).slice(0, 200) });
      return traJson({ ok: false, loi: 'may-chu' });
    } finally {
      // Ghi hết vào Sheet rồi mới mở khoá, để yêu cầu kế tiếp đọc đúng số chỗ (không bán quá chỗ).
      SpreadsheetApp.flush();
      khoa.releaseLock();
    }
  }
  
  // Đổi 1 dòng (đọc tới cột "Giữ đến") thành trạng thái gửi cho web.
  function trangThaiTuDong(dong) {
    var tt = chuanTrangThai(dong[COT.trangThai - 1]);
    var giuDen = dong[COT.giuDen - 1];
    if (tt === TT.giu) return giuDen instanceof Date && giuDen.getTime() <= Date.now() ? 'het-han' : 'giu';
    return tt === TT.daTT ? 'da-tt' : tt === TT.huy ? 'huy' : tt === TT.hetHan ? 'het-han' : 'cho';
  }

  // Nhiều mã trong 1 lần (đọc Sheet 1 lần). Mã sai dạng bị bỏ qua; quá 20 mã thì chỉ lấy 20 mã đầu.
  function trangThaiNhieuDon(chuoiMa) {
    var ds = String(chuoiMa || '').toUpperCase().split(',').map(function (m) { return m.trim(); })
      .filter(function (m) { return /^VT\d{6}[A-Z0-9]{4}$/.test(m); }).slice(0, 20);
    if (!ds.length) return { ok: false, loi: 'du-lieu' };
    var ra = {};
    ds.forEach(function (m) { ra[m] = 'khong-co'; });
    var tab = layTab(TAB.don);
    var soDong = tab.getLastRow() - 1;
    if (soDong < 1) return { ok: true, trangThai: ra };
    var dd = tab.getRange(2, 1, soDong, COT.giuDen).getValues();
    for (var i = 0; i < dd.length; i++) {
      var ma = String(dd[i][COT.maDon - 1]).trim().toUpperCase();
      if (ra[ma] === 'khong-co') ra[ma] = trangThaiTuDong(dd[i]);
    }
    return { ok: true, trangThai: ra };
  }

  // Web của khách hỏi đơn đã được xác nhận chưa. Đổi tay cột Trạng thái trong Sheet cũng có tác dụng.
  function trangThaiDon(maDonVao) {
    var maDon = String(maDonVao || '').trim().toUpperCase();
    if (!/^VT\d{6}[A-Z0-9]{4}$/.test(maDon)) return { ok: false, loi: 'du-lieu' };
    // Chỉ đọc tới cột "Giữ đến": không lấy họ tên, SĐT, và nhanh hơn vì web hỏi thường xuyên.
    // Ms Nguyên đổi cột Trạng thái thế nào thì web của khách hiện theo thế đó.
    var tab = layTab(TAB.don);
    var soDong = tab.getLastRow() - 1;
    if (soDong < 1) return { ok: true, trangThai: 'khong-co' };
    var dd = tab.getRange(2, 1, soDong, COT.giuDen).getValues();
    for (var i = 0; i < dd.length; i++) {
      if (String(dd[i][COT.maDon - 1]).trim().toUpperCase() !== maDon) continue;
      return { ok: true, trangThai: trangThaiTuDong(dd[i]) };
    }
    return { ok: true, trangThai: 'khong-co' };
  }

  function lichThang(tau, thang, khach, be) {
    if (DS_TAU.indexOf(tau) === -1 || !/^\d{4}-\d{2}$/.test(String(thang || ''))) return { ok: false, loi: 'tham-so' };
    var bang = docBang();
    var toiDa = Number(bang.caiDat[CD.toiDaKhach]) || 50;
    // Giới hạn theo mức tối đa mỗi đơn: không dò được con số còn lại chính xác.
    var can = Math.max(1, Math.min(toiDa, (parseInt(khach, 10) || 1) + (laCo(bang.caiDat[CD.tinhBe]) ? soNguyen(be) : 0)));
    var nam = Number(thang.slice(0, 4)), th = Number(thang.slice(5, 7));
    var soNgay = new Date(nam, th, 0).getDate();
    var het = [];
    for (var d = 1; d <= soNgay; d++) {
      var ngay = thang + '-' + (d < 10 ? '0' : '') + d;
      if (conLai(bang, tau, ngay, '') < can) het.push(ngay);
    }
    return { ok: true, het: het };
  }
  
  function giuCho(d) {
    var maDon = String(d.maDon || '').trim().toUpperCase();
    var tau = String(d.tau || '');
    var ngay = String(d.ngay || '');
    var nguoiLon = soNguyen(d.nguoiLon), treEm = soNguyen(d.treEm), beMienPhi = soNguyen(d.beMienPhi);
    var sdt = chuanSdt(d.sdt);
    if (!/^VT\d{6}[A-Z0-9]{4}$/.test(maDon) || DS_TAU.indexOf(tau) === -1 || !laNgay(ngay) || !sdt) return { ok: false, loi: 'du-lieu' };
    if (nguoiLon + treEm + beMienPhi < 1) return { ok: false, loi: 'du-lieu' };
    // Mã đơn mang ngày đặt (VTyyMMdd…): chỉ nhận đơn tạo hôm qua, hôm nay hoặc ngày mai (máy khách ở múi giờ khác).
    var homNay = Utilities.formatDate(new Date(), MUI_GIO, 'yyyy-MM-dd');
    var homQua = Utilities.formatDate(new Date(Date.now() - 86400000), MUI_GIO, 'yyyy-MM-dd');
    var ngayMai = Utilities.formatDate(new Date(Date.now() + 86400000), MUI_GIO, 'yyyy-MM-dd');
    var ngayMa = '20' + maDon.slice(2, 4) + '-' + maDon.slice(4, 6) + '-' + maDon.slice(6, 8);
    if (ngayMa !== homNay && ngayMa !== homQua && ngayMa !== ngayMai) return { ok: false, loi: 'du-lieu' };
    if (ngay < homNay) return { ok: false, loi: 'ngay-qua' };
    var bang = docBang();
    var cd = bang.caiDat;
    if ((Number(cd[CD.chanGio]) || 0) > 0 && gioDenNgayDi(ngay) < Number(cd[CD.chanGio])) return { ok: false, loi: 'sat-gio' };
    var soCho = nguoiLon + treEm + (laCo(cd[CD.tinhBe]) ? beMienPhi : 0);
    // Áp dụng cả khi không có hạn mức: đoàn quá đông hoặc SĐT đang có đơn chưa xong thì nhờ khách liên hệ Zalo.
    if (soCho > TRAN_KHACH_MOI_DON) return { ok: false, loi: 'doan-dong' };
    if (soCho > (Number(cd[CD.toiDaKhach]) || 50)) return { ok: false, loi: 'doan-dong' };
    var viTri = timDongDon(bang, maDon);
    var cu = viTri > 0 ? bang.don[viTri - 2] : null;
    if (cu && (cu.trangThai === TT.daTT || cu.trangThai === TT.choXN)) {
      if (cu.tau !== tau || cu.ngay !== ngay) return { ok: false, loi: 'da-chuyen' };
      return { ok: true, giuDen: null, daChuyen: true };
    }
    // Chống spam: số đơn đang giữ của SĐT này, và tổng lượt giữ chỗ trong 10 phút.
    var bayGio = Date.now();
    var dangGiu = 0;
    for (var i = 0; i < bang.don.length; i++) {
      var x = bang.don[i];
      if (x.sdt === sdt && x.maDon !== maDon && ((x.trangThai === TT.giu && x.giuDen > bayGio) || x.trangThai === TT.choXN)) dangGiu++;
    }
    if (dangGiu >= (Number(cd[CD.toiDaDonSdt]) || 1)) return { ok: false, loi: 'nhieu-don' };
    if (!demLuot(Number(cd[CD.toiDaLan]) || 30)) return { ok: false, loi: 'ban' };
    var tab = layTab(TAB.don);
    // Cùng mã đơn (khách quay lại sửa đơn): không tính chỗ của chính đơn đó khi kiểm tra.
    if (conLai(bang, tau, ngay, maDon) < soCho) {
      // Không giữ được ngày mới: trả luôn chỗ của ngày cũ mà đơn này đang giữ.
      if (cu && cu.trangThai === TT.giu) tab.getRange(viTri, COT.trangThai).setValue(TT.huy);
      return { ok: false, loi: 'het' };
    }
    var gio = Number(cd[CD.gioGiu]) || 1;
    var giuDen = new Date(bayGio + gio * 3600 * 1000);
    var dong = [maDon, tau, ngay, nguoiLon, treEm, beMienPhi, soCho, TT.giu, giuDen, new Date(bayGio), chuSach(d.hoTen, 100), sdt, '', soTienHopLe(d.soTien),
      // Cả đơn đã mã hoá (món, giá riêng…): để anh Hải, Ms Nguyên mở lại theo mã đơn ở trang phiếu nhắn riêng.
      /^[A-Za-z0-9_\-]{10,20000}$/.test(String(d.duLieu || '')) ? String(d.duLieu) : ''];
    if (viTri > 0) tab.getRange(viTri, 1, 1, dong.length).setValues([dong]);
    else { tab.appendRow(dong); viTri = tab.getLastRow(); }
    tab.getRange(viTri, COT.ngay).setNumberFormat('@').setValue(ngay);
    tab.getRange(viTri, COT.sdt).setNumberFormat('@').setValue(sdt);
    return { ok: true, giuDen: giuDen.toISOString(), gio: gio, coHanMuc: hanMuc(bang, tau, ngay) !== Infinity };
  }
  
  // Khách bấm "Tôi đã chuyển khoản": giữ chỗ tới khi Ms Nguyên kiểm tra (không tự hết hạn nữa).
  function baoDaChuyen(d) {
    var maDon = String(d.maDon || '').trim().toUpperCase();
    var bang = docBang();
    var viTri = timDongDon(bang, maDon);
    if (viTri < 0) return { ok: false, loi: 'khong-co-don' };
    var don = bang.don[viTri - 2];
    if (don.sdt && chuanSdt(d.sdt) !== don.sdt) return { ok: false, loi: 'du-lieu' };
    if (don.trangThai === TT.daTT || don.trangThai === TT.choXN) return { ok: true };
    if (don.trangThai === TT.huy) return { ok: false, loi: 'da-huy' };
    // Đã quá hạn giữ chỗ: vẫn ghi nhận (khách đã trả tiền), báo số chỗ vượt để Ms Nguyên kiểm tra với tàu.
    var vuot = 0;
    if (don.trangThai !== TT.giu || don.giuDen <= Date.now()) vuot = Math.max(0, don.soCho - conLai(bang, don.tau, don.ngay, maDon));
    layTab(TAB.don).getRange(viTri, COT.trangThai).setValue(TT.choXN);
    return vuot > 0 ? { ok: true, vuot: vuot } : { ok: true };
  }
  
  // Gửi email đơn tới EMAIL_NHAN_DON (web gọi trước FormSubmit, để email vào hộp thư chính). Có giới hạn lượt để chống spam.
  function guiEmailDuPhong(d) {
    var maDon = String(d.maDon || '').trim().toUpperCase();
    if (!/^VT\d{6}[A-Z0-9]{4}$/.test(maDon)) return { ok: false, loi: 'du-lieu' };
    var homNay = Utilities.formatDate(new Date(), MUI_GIO, 'yyyy-MM-dd');
    var homQua = Utilities.formatDate(new Date(Date.now() - 86400000), MUI_GIO, 'yyyy-MM-dd');
    var ngayMai = Utilities.formatDate(new Date(Date.now() + 86400000), MUI_GIO, 'yyyy-MM-dd');
    var ngayMa = '20' + maDon.slice(2, 4) + '-' + maDon.slice(4, 6) + '-' + maDon.slice(6, 8);
    if (ngayMa !== homNay && ngayMa !== homQua && ngayMa !== ngayMai) return { ok: false, loi: 'du-lieu' };
    var du = d.duLieu;
    if (!du || typeof du !== 'object') return { ok: false, loi: 'du-lieu' };
    var cache = CacheService.getScriptCache();
    // Cùng một đơn chỉ gửi 1 lần mỗi 2 phút (khách bấm lại liên tục).
    if (cache.get('email-don-' + maDon)) return { ok: true, daGui: true };
    var khoaLuot = 'email-' + Math.floor(Date.now() / 600000);
    var luot = Number(cache.get(khoaLuot)) || 0;
    if (luot >= TOI_DA_EMAIL_10_PHUT) return { ok: false, loi: 'ban' };
    var dong = [];
    var soTruong = 0;
    for (var k in du) {
      if (!Object.prototype.hasOwnProperty.call(du, k) || k.charAt(0) === '_') continue;
      if (++soTruong > 40) break;
      dong.push(String(k).slice(0, 60) + ': ' + String(du[k] === null || du[k] === undefined ? '' : du[k]).slice(0, 2000));
    }
    var tieuDe = String(du._subject || ('Đặt chỗ mới - ' + maDon)).replace(/[\r\n]+/g, ' ').slice(0, 150);
    if (tieuDe.indexOf(maDon) === -1) tieuDe += ' - ' + maDon;
    MailApp.sendEmail({
      to: EMAIL_NHAN_DON,
      subject: tieuDe,
      name: 'Vé Tàu Sài Gòn',
      body: dong.join('\n') + '\n\n(Email gửi từ Google Sheet của web vetausaigon.vn.)'
    });
    cache.put(khoaLuot, String(luot + 1), 700);
    cache.put('email-don-' + maDon, '1', 120);
    return { ok: true };
  }

  // Chạy trong trình soạn Apps Script (hoặc menu Vé Tàu) để Google hỏi quyền gửi email và gửi 1 email thử tới hộp thư nhận đơn.
  function kiemTraEmailDuPhong() {
    var ma = 'VT' + Utilities.formatDate(new Date(), MUI_GIO, 'yyyy-MM-dd').replace(/-/g, '').slice(2) + 'THU1';
    try {
      CacheService.getScriptCache().remove('email-don-' + ma);
      var kq = guiEmailDuPhong({ maDon: ma, duLieu: { _subject: 'TEST email dự phòng', 'Ghi chú': 'Email thử từ Apps Script. Không cần xử lý.' } });
      Logger.log('Kết quả: ' + JSON.stringify(kq));
    } catch (loi) {
      Logger.log('LỖI: ' + loi);
    }
  }

  function xacNhanThanhToan(d) {
    var bang = docBang();
    var ma = String(bang.caiDat[CD.ma] || '');
    if (!ma || String(d.ma || '') !== ma) return { ok: false, loi: 'ma' };
    var maDon = String(d.maDon || '').trim().toUpperCase();
    var viTri = timDongDon(bang, maDon);
    if (viTri < 0) return themDonDaThanhToan(bang, maDon, d);
    var don = bang.don[viTri - 2];
    var kq = { ok: true };
    if (don.trangThai === TT.huy) kq.daHuy = true;
    // Đơn không còn chiếm chỗ (quá hạn / đã hủy): xác nhận có thể làm vượt số chỗ.
    if (!chiemCho(don, Date.now())) {
      var vuot = don.soCho - conLai(bang, don.tau, don.ngay, maDon);
      if (vuot > 0) kq.vuot = vuot;
    }
    layTab(TAB.don).getRange(viTri, COT.trangThai).setValue(TT.daTT);
    return kq;
  }
  
  // Chỉ gọi sau khi đã kiểm tra Mã quản lý.
  function themDonDaThanhToan(bang, maDon, d) {
    var tau = String(d.tau || ''), ngay = String(d.ngay || '');
    if (!/^VT\d{6}[A-Z0-9]{4}$/.test(maDon) || DS_TAU.indexOf(tau) === -1 || !laNgay(ngay)) return { ok: false, loi: 'khong-co-don' };
    var nguoiLon = soNguyen(d.nguoiLon), treEm = soNguyen(d.treEm), beMienPhi = soNguyen(d.beMienPhi);
    var soCho = nguoiLon + treEm + (laCo(bang.caiDat[CD.tinhBe]) ? beMienPhi : 0);
    var vuot = soCho - conLai(bang, tau, ngay, maDon);
    var tab = layTab(TAB.don);
    tab.appendRow([maDon, tau, ngay, nguoiLon, treEm, beMienPhi, soCho, TT.daTT, '', new Date(), chuSach(d.hoTen, 100), chuanSdt(d.sdt), '', soTienHopLe(d.soTien)]);
    var viTri = tab.getLastRow();
    tab.getRange(viTri, COT.ngay).setNumberFormat('@').setValue(ngay);
    tab.getRange(viTri, COT.sdt).setNumberFormat('@').setValue(chuanSdt(d.sdt));
    return vuot > 0 ? { ok: true, moiTao: true, vuot: vuot } : { ok: true, moiTao: true };
  }

  /* ---------- SePay: tiền vào tài khoản thì tự xác nhận đơn ---------- */
  // SePay gửi: { id, gateway, transactionDate, accountNumber, code, content, transferType: 'in'|'out', transferAmount, referenceCode, ... }
  // Luôn trả { success: true } khi đã ghi nhận (kể cả giao dịch không khớp đơn) để SePay không gửi lại mãi.
  function nhanWebhookSePay(maVao, gd) {
    var khoa = LockService.getScriptLock();
    if (!khoa.tryLock(20000)) return traJson({ success: false, loi: 'ban' });
    try {
      var bang = docBang();
      var maDung = String(bang.caiDat[CD.sepay] || '').trim();
      if (!maDung || String(maVao || '').trim() !== maDung) return traJson({ success: false, loi: 'ma' });
      if (!gd || typeof gd !== 'object' || gd.id === undefined || gd.id === null) return traJson({ success: false, loi: 'du-lieu' });
      var idGd = String(gd.id).slice(0, 40);
      var tabGd = layTab(TAB.giaoDich);
      if (tabGd.getLastRow() < 1) tabGd.getRange(1, 1, 1, TIEU_DE_GIAO_DICH.length).setValues([TIEU_DE_GIAO_DICH]);
      var lichSu = tabGd.getDataRange().getValues();
      for (var i = 1; i < lichSu.length; i++) if (String(lichSu[i][0]) === idGd) return traJson({ success: true, trung: true });
      var soTien = soTienHopLe(gd.transferAmount);
      var noiDung = chuSach(gd.content, 200);
      var maDon = timMaDonTrongNoiDung(String(gd.code || '') + ' ' + String(gd.content || ''));
      var kq = gd.transferType !== 'in' ? 'Bỏ qua (tiền ra)' : xuLyTienVao(bang, maDon, soTien, lichSu);
      tabGd.appendRow([idGd, chuSach(gd.transactionDate, 30), chuSach(gd.gateway, 40), chuSach(gd.accountNumber, 30), soTien, noiDung, maDon || '', kq.ghi || kq]);
      if (kq.email) baoMsNguyen(kq.email, maDon, soTien, noiDung);
      return traJson({ success: true });
    } catch (loi) {
      return traJson({ success: false, loi: 'may-chu' });
    } finally {
      SpreadsheetApp.flush();
      khoa.releaseLock();
    }
  }

  // Mã đơn trong nội dung chuyển khoản. Ngân hàng hay chèn dấu cách, gạch ngang hoặc viết thường: bỏ hết rồi mới tìm.
  function timMaDonTrongNoiDung(noiDung) {
    var gon = String(noiDung || '').toUpperCase().replace(/[^A-Z0-9]+/g, ' ');
    var tungTu = gon.split(' ').filter(function (t) { return /^VT\d{6}[A-Z0-9]{4}$/.test(t); });
    if (tungTu.length) return tungTu[0];
    var m = /VT\d{6}[A-Z0-9]{4}/.exec(gon.replace(/ /g, ''));
    return m ? m[0] : '';
  }

  // Trả { ghi: 'kết quả ghi vào tab Giao dịch', email?: 'tiêu đề email báo Ms Nguyên' }.
  function xuLyTienVao(bang, maDon, soTien, lichSu) {
    if (!soTien) return { ghi: 'Bỏ qua (số tiền không đọc được)' };
    if (!maDon) return { ghi: 'Không thấy mã đơn – kiểm tra tay', email: 'Tiền vào không có mã đơn' };
    var viTri = timDongDon(bang, maDon);
    if (viTri < 0) return { ghi: 'Mã đơn chưa có trong Sheet – kiểm tra tay', email: 'Tiền vào đơn ' + maDon + ' (chưa có trong Sheet)' };
    var don = bang.don[viTri - 2];
    // Cộng mọi lần chuyển của đơn này (khách chuyển làm 2 lần vẫn đủ).
    var daNhan = soTien;
    for (var i = 1; i < lichSu.length; i++) {
      if (String(lichSu[i][6]) === maDon && !/^Bỏ qua/.test(String(lichSu[i][7]))) daNhan += soTienHopLe(lichSu[i][4]);
    }
    var tab = layTab(TAB.don);
    var ghiChu = (don.ghiChu ? don.ghiChu + ' | ' : '') + 'SePay ' + dinhDangTien(soTien) + ' lúc ' + Utilities.formatDate(new Date(), MUI_GIO, 'dd/MM HH:mm');
    tab.getRange(viTri, COT.ghiChu).setValue(ghiChu.slice(-500));
    if (don.trangThai === TT.daTT) return { ghi: 'Đơn đã thanh toán trước đó – chuyển thêm?', email: 'Đơn ' + maDon + ' đã thanh toán nhưng có tiền vào thêm' };
    if (don.trangThai === TT.huy) return { ghi: 'Đơn đang Hủy – kiểm tra tay', email: 'Tiền vào đơn đã hủy ' + maDon };
    var canTra = don.soTien;
    var san = (GIA_SAN[don.tau] || 0) * Math.max(1, don.nguoiLon);
    if (!canTra || canTra < san) {
      if (don.trangThai !== TT.choXN) tab.getRange(viTri, COT.trangThai).setValue(TT.choXN);
      return { ghi: 'Đơn không có số tiền hợp lệ – kiểm tra tay', email: 'Kiểm tra tay đơn ' + maDon + ' (đã nhận ' + dinhDangTien(daNhan) + ')' };
    }
    if (daNhan < canTra) {
      if (don.trangThai !== TT.choXN) tab.getRange(viTri, COT.trangThai).setValue(TT.choXN);
      return { ghi: 'Chuyển thiếu ' + dinhDangTien(canTra - daNhan), email: 'Đơn ' + maDon + ' chuyển thiếu ' + dinhDangTien(canTra - daNhan) };
    }
    if (coGiaDacBiet(don.tau, don.ngay)) {
      if (don.trangThai !== TT.choXN) tab.getRange(viTri, COT.trangThai).setValue(TT.choXN);
      return { ghi: 'Ngày có giá đặc biệt – kiểm tra tay', email: 'Kiểm tra tay đơn ' + maDon + ' (ngày giá đặc biệt, đã nhận ' + dinhDangTien(daNhan) + ')' };
    }
    // Đơn quá hạn giữ chỗ mà ngày đó đã hết chỗ: không tự xác nhận, để Ms Nguyên hỏi tàu.
    if (!chiemCho(don, Date.now()) && conLai(bang, don.tau, don.ngay, maDon) < don.soCho) {
      tab.getRange(viTri, COT.trangThai).setValue(TT.choXN);
      return { ghi: 'Đủ tiền nhưng ngày đã hết chỗ – kiểm tra tay', email: 'Đơn ' + maDon + ' đủ tiền nhưng ngày đi đã hết chỗ' };
    }
    tab.getRange(viTri, COT.trangThai).setValue(TT.daTT);
    return { ghi: 'Đã xác nhận tự động', email: 'Đã nhận đủ tiền đơn ' + maDon + ' – tạo phiếu gửi khách' };
  }

  function dinhDangTien(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + 'đ'; }

  function baoMsNguyen(tieuDe, maDon, soTien, noiDung) {
    try {
      MailApp.sendEmail({
        to: EMAIL_NHAN_DON, subject: '[SePay] ' + tieuDe,
        body: 'Mã đơn: ' + (maDon || '(không có)') + '\nSố tiền: ' + dinhDangTien(soTien) + '\nNội dung chuyển khoản: ' + noiDung +
          '\n\nXem tab "Giao dịch SePay" và "Đơn giữ chỗ" trong Google Sheet. Phiếu và code vé vẫn tạo ở trang xác nhận như cũ.'
      });
    } catch (loi) { /* chưa cấp quyền gửi email: vẫn ghi vào Sheet */ }
  }

  /* ---------- Giá đặc biệt (ngày lễ) ---------- */
  // GET ?action=giaDacBiet → { ok, ds: [{ dot, tau, tu, den, mon, gia, ghiChu }] } (bỏ đợt đã qua). Giá là công khai nên không cần mã.
  function docGiaDacBiet(boDotCu) {
    var tab = layTab(TAB.giaDB);
    var dd = tab.getLastRow() > 1 ? tab.getRange(2, 1, tab.getLastRow() - 1, TIEU_DE_GIA_DB.length).getValues() : [];
    var homNay = Utilities.formatDate(new Date(), MUI_GIO, 'yyyy-MM-dd');
    var ds = [];
    for (var i = 0; i < dd.length; i++) {
      var r = dd[i];
      var tau = String(r[1]).trim(), tu = chuanNgay(r[2]), den = chuanNgay(r[3]) || chuanNgay(r[2]);
      var mon = String(r[4]).trim(), gia = soTienHopLe(r[5]);
      if (DS_TAU.indexOf(tau) === -1 || !tu || !den || den < tu || !/^[^|]{1,40}\|[^|]{1,80}$/.test(mon) || !gia) continue;
      if (boDotCu && den < homNay) continue;
      ds.push({ dot: String(r[0]).trim(), tau: tau, tu: tu, den: den, mon: mon, gia: gia, ghiChu: String(r[6] || '').slice(0, 100) });
    }
    return { ok: true, ds: ds };
  }

  // POST { action: 'luuGiaDacBiet', ma, tau, tu, den, ghiChu, gia: { 'Buffet|Tầng 1': 700000, ... } } (ma = Mã quản lý).
  function luuGiaDacBiet(d) {
    var bang = docBang();
    if (!bang.caiDat[CD.ma] || String(d.ma || '') !== String(bang.caiDat[CD.ma])) return { ok: false, loi: 'ma' };
    var tau = String(d.tau || ''), tu = String(d.tu || ''), den = String(d.den || d.tu || '');
    if (DS_TAU.indexOf(tau) === -1 || !laNgay(tu) || !laNgay(den) || den < tu) return { ok: false, loi: 'du-lieu' };
    var gia = d.gia && typeof d.gia === 'object' ? d.gia : {};
    var dong = [];
    var dot = 'D' + Utilities.formatDate(new Date(), MUI_GIO, 'yyMMddHHmmss');
    for (var mon in gia) {
      if (!Object.prototype.hasOwnProperty.call(gia, mon) || !/^[^|=+\-@][^|]{0,39}\|[^|]{1,80}$/.test(mon)) continue;
      var g = soTienHopLe(gia[mon]);
      if (!g) continue;
      dong.push([dot, tau, tu, den, mon, g, chuSach(d.ghiChu, 100), new Date()]);
      if (dong.length >= 60) break;
    }
    if (!dong.length) return { ok: false, loi: 'du-lieu' };
    var tab = layTab(TAB.giaDB);
    if (tab.getLastRow() < 1) tab.getRange(1, 1, 1, TIEU_DE_GIA_DB.length).setValues([TIEU_DE_GIA_DB]);
    var dau = tab.getLastRow() + 1;
    tab.getRange(dau, 1, dong.length, TIEU_DE_GIA_DB.length).setValues(dong);
    tab.getRange(dau, 3, dong.length, 2).setNumberFormat('@');
    return { ok: true, dot: dot, soDong: dong.length };
  }

  // POST { action: 'xoaGiaDacBiet', ma, dot }: xoá cả đợt.
  function xoaGiaDacBiet(d) {
    var bang = docBang();
    if (!bang.caiDat[CD.ma] || String(d.ma || '') !== String(bang.caiDat[CD.ma])) return { ok: false, loi: 'ma' };
    var dot = String(d.dot || '').trim();
    if (!dot) return { ok: false, loi: 'du-lieu' };
    var tab = layTab(TAB.giaDB);
    var xoa = 0;
    for (var i = tab.getLastRow(); i >= 2; i--) {
      if (String(tab.getRange(i, 1).getValues()[0][0]).trim() === dot) { tab.deleteRow(i); xoa++; }
    }
    return { ok: true, soDong: xoa };
  }

  // SePay: ngày có giá đặc biệt thì không tự xác nhận (số tiền do máy khách tính), để Ms Nguyên kiểm tra.
  function coGiaDacBiet(tau, ngay) {
    var ds = docGiaDacBiet(false).ds;
    for (var i = 0; i < ds.length; i++) if (ds[i].tau === tau && ds[i].tu <= ngay && ngay <= ds[i].den) return true;
    return false;
  }

  /* ---------- Tính chỗ ---------- */
  function docBang() {
    var caiDat = {};
    var cd = layTab(TAB.caiDat).getDataRange().getValues();
    for (var i = 1; i < cd.length; i++) caiDat[String(cd[i][0]).trim()] = cd[i][1];
    var tinhBe = laCo(caiDat[CD.tinhBe]);
    var hetCho = {};
    var hc = layTab(TAB.hetCho).getDataRange().getValues();
    for (var h = 1; h < hc.length; h++) {
      var th = String(hc[h][0]).trim(), nh = chuanNgay(hc[h][1]);
      if (th && nh) hetCho[th + '|' + nh] = true;
    }
    var soChoRieng = {};
    var sc = layTab(TAB.soCho).getDataRange().getValues();
    for (var j = 1; j < sc.length; j++) {
      var t = String(sc[j][0]).trim(), n = chuanNgay(sc[j][1]);
      if (t && n && sc[j][2] !== '' && sc[j][2] !== null && !isNaN(Number(sc[j][2]))) soChoRieng[t + '|' + n] = Number(sc[j][2]);
    }
    var don = [];
    var dd = layTab(TAB.don).getDataRange().getValues();
    for (var k = 1; k < dd.length; k++) {
      var r = dd[k];
      var soCho = r[COT.soCho - 1];
      // Đơn nhập tay để trống cột "Số chỗ": lấy người lớn + trẻ em (+ bé nếu cài đặt tính bé).
      if (soCho === '' || soCho === null || isNaN(Number(soCho))) {
        soCho = soNguyen(r[COT.nguoiLon - 1]) + soNguyen(r[COT.treEm - 1]) + (tinhBe ? soNguyen(r[COT.beMienPhi - 1]) : 0);
      }
      var giuDen = r[COT.giuDen - 1];
      don.push({
        maDon: String(r[COT.maDon - 1]).trim().toUpperCase(), tau: String(r[COT.tau - 1]).trim(), ngay: chuanNgay(r[COT.ngay - 1]),
        soCho: Number(soCho) || 0, trangThai: chuanTrangThai(r[COT.trangThai - 1]),
        // Đơn "Giữ chỗ" nhập tay không ghi "Giữ đến": coi như giữ tới khi người quản lý đổi trạng thái.
        giuDen: giuDen instanceof Date ? giuDen.getTime() : Infinity,
        sdt: chuanSdt(r[COT.sdt - 1]), nguoiLon: soNguyen(r[COT.nguoiLon - 1]),
        soTien: soTienHopLe(r[COT.soTien - 1]), ghiChu: String(r[COT.ghiChu - 1] || '')
      });
    }
    return { caiDat: caiDat, hetCho: hetCho, soChoRieng: soChoRieng, don: don };
  }
  
  function chiemCho(d, bayGio) {
    if (d.trangThai === TT.huy || d.trangThai === TT.hetHan) return false;
    if (d.trangThai === TT.giu) return d.giuDen > bayGio;
    return true; // Đã thanh toán, Chờ xác nhận, hoặc trạng thái lạ (an toàn: coi là đang chiếm chỗ)
  }
  
  // Hạn mức của 1 tàu 1 ngày: ngày ở tab "Ngày hết chỗ" → 0; tab "Số chỗ riêng"; "Số chỗ mỗi ngày"; để trống → không giới hạn (Infinity).
  function hanMuc(bang, tau, ngay) {
    var khoa = tau + '|' + ngay;
    if (bang.hetCho[khoa]) return 0;
    if (Object.prototype.hasOwnProperty.call(bang.soChoRieng, khoa)) return bang.soChoRieng[khoa];
    var chung = bang.caiDat[CD.soCho];
    return chung === '' || chung === null || chung === undefined || isNaN(Number(chung)) ? Infinity : Number(chung);
  }
  
  function conLai(bang, tau, ngay, boQuaMaDon) {
    var tong = hanMuc(bang, tau, ngay);
    if (tong === Infinity) return Infinity;
    var bayGio = Date.now();
    for (var i = 0; i < bang.don.length; i++) {
      var d = bang.don[i];
      if (d.tau !== tau || d.ngay !== ngay || (boQuaMaDon && d.maDon === boQuaMaDon)) continue;
      if (chiemCho(d, bayGio)) tong -= d.soCho;
    }
    return tong;
  }
  
  // Đổi đơn "Giữ chỗ" quá hạn sang "Hết hạn". Có khoá để không ghi đè đơn vừa được xác nhận.
  function donDepHetHan() {
    var khoa = LockService.getScriptLock();
    if (!khoa.tryLock(20000)) return;
    try {
      var tab = layTab(TAB.don);
      var dd = tab.getDataRange().getValues();
      if (dd.length < 2) return;
      var bayGio = Date.now();
      // Chỉ ghi ô thật sự đổi (không ghi đè cả cột, tránh mất chữ Ms Nguyên đang gõ tay).
      for (var i = 1; i < dd.length; i++) {
        var giuDen = dd[i][COT.giuDen - 1];
        if (chuanTrangThai(dd[i][COT.trangThai - 1]) === TT.giu && giuDen instanceof Date && giuDen.getTime() <= bayGio) {
          tab.getRange(i + 1, COT.trangThai).setValue(TT.hetHan);
        }
      }
      SpreadsheetApp.flush();
    } finally {
      khoa.releaseLock();
    }
    capNhatTongHop();
  }
  
  // Menu: hủy các đơn "Giữ chỗ" (chưa chuyển khoản) của một SĐT.
  function huyTheoSdt() {
    var ui = SpreadsheetApp.getUi();
    var tl = ui.prompt('Hủy đơn chưa thanh toán theo SĐT', 'Nhập số điện thoại (hủy cả đơn "Giữ chỗ" và "Chờ xác nhận" của số này):', ui.ButtonSet.OK_CANCEL);
    if (tl.getSelectedButton() !== ui.Button.OK) return;
    var so = huyGiuCho(chuanSdt(tl.getResponseText()), true);
    ui.alert('Đã hủy ' + so + ' đơn.');
  }
  function huyTatCaGiuCho() {
    var ui = SpreadsheetApp.getUi();
    if (ui.alert('Hủy TẤT CẢ đơn đang "Giữ chỗ" (khách chưa bấm đã chuyển khoản)?', ui.ButtonSet.YES_NO) !== ui.Button.YES) return;
    ui.alert('Đã hủy ' + huyGiuCho('*') + ' đơn.');
  }
  // sdt = '*': mọi SĐT (chỉ hủy "Giữ chỗ"). caChoXN = true: hủy cả "Chờ xác nhận" của SĐT đó.
  function huyGiuCho(sdt, caChoXN) {
    if (!sdt) return 0;
    var khoa = LockService.getScriptLock();
    if (!khoa.tryLock(20000)) return 0;
    try {
      var tab = layTab(TAB.don);
      var dd = tab.getDataRange().getValues();
      var so = 0;
      for (var i = 1; i < dd.length; i++) {
        var tt = chuanTrangThai(dd[i][COT.trangThai - 1]);
        var dungSdt = sdt === '*' || chuanSdt(dd[i][COT.sdt - 1]) === sdt;
        if (dungSdt && (tt === TT.giu || (caChoXN && sdt !== '*' && tt === TT.choXN))) {
          tab.getRange(i + 1, COT.trangThai).setValue(TT.huy);
          so++;
        }
      }
      SpreadsheetApp.flush();
      return so;
    } finally {
      khoa.releaseLock();
    }
  }
  
  // Tab "Tổng hợp": số chỗ còn lại của từng tàu trong 45 ngày tới (chỉ người quản lý xem). Số âm = đang vượt số chỗ.
  function capNhatTongHop() {
    var bang = docBang();
    var tab = layTab(TAB.tongHop);
    tab.clear();
    var dong = [['Ngày'].concat(DS_TAU.map(function (t) { return TEN_TAU[t]; }))];
    var bayGio = new Date();
    for (var i = 0; i < 45; i++) {
      var ngay = Utilities.formatDate(new Date(bayGio.getTime() + i * 86400000), MUI_GIO, 'yyyy-MM-dd');
      dong.push([ngay].concat(DS_TAU.map(function (t) {
        if (bang.hetCho[t + '|' + ngay]) return 'HẾT';
        var con = conLai(bang, t, ngay, '');
        if (con !== Infinity) return con;
        // Không giới hạn chỗ (đại lý phụ thuộc tàu): hiện số khách đã đặt để Ms Nguyên báo tàu.
        var daDat = soKhachDaDat(bang, t, ngay);
        return daDat > 0 ? 'Đã đặt ' + daDat + ' khách' : 'Nhận đặt';
      })));
    }
    tab.getRange(1, 1, dong.length, dong[0].length).setValues(dong);
    tab.getRange(1, 1, 1, dong[0].length).setFontWeight('bold');
    tab.getRange(2, 1, dong.length - 1, 1).setNumberFormat('@');
    tab.setFrozenRows(1);
    tab.getRange(1, dong[0].length + 2).setValue('Cập nhật lúc ' + Utilities.formatDate(bayGio, MUI_GIO, 'dd/MM/yyyy HH:mm') +
      ' (tự làm mới mỗi 15 phút và khi sửa Sheet; menu Vé Tàu > Xem chỗ còn lại để làm mới ngay). ' +
      'Có hạn mức: số = chỗ còn lại, số âm = đang vượt. Không hạn mức: "Đã đặt N khách" (đơn đã thanh toán, chờ xác nhận, đang giữ).');
  }
  // Tổng số chỗ của các đơn đang chiếm chỗ một tàu một ngày.
  function soKhachDaDat(bang, tau, ngay) {
    var tong = 0, bayGio = Date.now();
    for (var i = 0; i < bang.don.length; i++) {
      var d = bang.don[i];
      if (d.tau === tau && d.ngay === ngay && chiemCho(d, bayGio)) tong += d.soCho;
    }
    return tong;
  }
  // Sửa tay tab đơn, ngày hết chỗ, số chỗ hoặc cài đặt: làm mới Tổng hợp ngay.
  function onEdit(e) {
    var ten = e && e.range && e.range.getSheet().getName();
    if (ten === TAB.don || ten === TAB.hetCho || ten === TAB.soCho || ten === TAB.caiDat) capNhatTongHop();
  }
  
  /* ---------- Báo cáo tháng ---------- */
  // Menu: hỏi tháng (MM/YYYY) rồi tạo tab "Tháng MM/YYYY". Tab này không tự đổi; tạo lại thì tính lại từ tab đơn.
  function baoCaoThang() {
    var ui = SpreadsheetApp.getUi();
    var goiY = Utilities.formatDate(new Date(), MUI_GIO, 'yyyy-MM-dd');
    var tl = ui.prompt('Báo cáo tháng', 'Nhập tháng cần báo cáo, dạng MM/YYYY (ví dụ ' + goiY.slice(5, 7) + '/' + goiY.slice(0, 4) + '):', ui.ButtonSet.OK_CANCEL);
    if (tl.getSelectedButton() !== ui.Button.OK) return;
    var m = /^\s*(\d{1,2})\s*\/\s*(\d{4})\s*$/.exec(tl.getResponseText());
    if (!m || Number(m[1]) < 1 || Number(m[1]) > 12) { ui.alert('Tháng không đúng dạng MM/YYYY.'); return; }
    var ten = tenTabBaoCao(Number(m[2]), Number(m[1]));
    if (SpreadsheetApp.getActive().getSheetByName(ten) &&
      ui.alert('Tab "' + ten + '" đã có. Tạo lại theo dữ liệu đơn hiện tại?', ui.ButtonSet.YES_NO) !== ui.Button.YES) return;
    taoBaoCaoThang(Number(m[2]), Number(m[1]));
    ui.alert('Đã tạo tab "' + ten + '".');
  }
  // Hẹn giờ ngày 1 hằng tháng: báo cáo tháng trước (đã có thì để nguyên).
  function baoCaoThangTruoc() {
    var homNay = Utilities.formatDate(new Date(), MUI_GIO, 'yyyy-MM-dd');
    var nam = Number(homNay.slice(0, 4)), th = Number(homNay.slice(5, 7)) - 1;
    if (th === 0) { th = 12; nam--; }
    if (SpreadsheetApp.getActive().getSheetByName(tenTabBaoCao(nam, th))) return;
    taoBaoCaoThang(nam, th);
  }
  function tenTabBaoCao(nam, th) {
    return 'Tháng ' + (th < 10 ? '0' : '') + th + '/' + nam;
  }
  // Theo ngày đi: số khách và số đơn "Đã thanh toán" của từng tàu, cùng số đơn chờ xác nhận, hủy/hết hạn.
  function taoBaoCaoThang(nam, th) {
    var bang = docBang();
    var tienTo = nam + '-' + (th < 10 ? '0' : '') + th + '-';
    var soNgay = new Date(nam, th, 0).getDate();
    var tieuDe = ['Ngày đi'].concat(DS_TAU.map(function (t) { return TEN_TAU[t] + ' – khách'; }), DS_TAU.map(function (t) { return TEN_TAU[t] + ' – đơn'; }),
      ['Tổng khách đã thanh toán', 'Tổng đơn đã thanh toán', 'Đơn chờ xác nhận', 'Đơn hủy / hết hạn']);
    var dong = [tieuDe];
    var tong = tieuDe.map(function () { return 0; });
    for (var d = 1; d <= soNgay; d++) {
      var ngay = tienTo + (d < 10 ? '0' : '') + d;
      var khach = {}, don = {}, cho = 0, huy = 0;
      for (var i = 0; i < bang.don.length; i++) {
        var x = bang.don[i];
        if (x.ngay !== ngay) continue;
        if (x.trangThai === TT.daTT) { khach[x.tau] = (khach[x.tau] || 0) + x.soCho; don[x.tau] = (don[x.tau] || 0) + 1; }
        else if (x.trangThai === TT.choXN) cho++;
        else if (x.trangThai === TT.huy || x.trangThai === TT.hetHan) huy++;
      }
      var hang = [(d < 10 ? '0' : '') + d + '/' + (th < 10 ? '0' : '') + th + '/' + nam]
        .concat(DS_TAU.map(function (t) { return khach[t] || 0; }), DS_TAU.map(function (t) { return don[t] || 0; }));
      var tongKhach = 0, tongDon = 0;
      for (var k = 0; k < DS_TAU.length; k++) { tongKhach += hang[1 + k]; tongDon += hang[1 + DS_TAU.length + k]; }
      hang.push(tongKhach, tongDon, cho, huy);
      for (var c = 1; c < hang.length; c++) tong[c] += hang[c];
      dong.push(hang);
    }
    tong[0] = 'Tổng tháng';
    dong.push(tong);
    var tab = layTab(tenTabBaoCao(nam, th));
    tab.clear();
    tab.getRange(1, 1, dong.length, tieuDe.length).setValues(dong);
    tab.getRange(1, 1, 1, tieuDe.length).setFontWeight('bold');
    tab.getRange(dong.length, 1, 1, tieuDe.length).setFontWeight('bold');
    tab.getRange(2, 1, dong.length - 1, 1).setNumberFormat('@');
    tab.setFrozenRows(1);
    tab.getRange(dong.length + 2, 1).setValue('Tạo lúc ' + Utilities.formatDate(new Date(), MUI_GIO, 'dd/MM/yyyy HH:mm') +
      '. Khách và đơn chỉ tính trạng thái "Đã thanh toán", theo ngày đi. Tab này không tự đổi; tạo lại bằng menu Vé Tàu > Báo cáo tháng.');
    return dong;
  }

  /* ---------- Bản sửa giá, menu, chính sách (trang chinh-sua.html trên BẢN DEMO) ---------- */
  // Tab "Bản sửa (demo)": mỗi tàu 1 dòng, cột B là bản sửa dạng JSON (không sửa tay). Chỉ bản demo đọc tab này;
  // web thật chỉ đổi khi anh Hải chạy cong-cu/lay-ban-sua.js rồi push.
  // GET ?action=banSua → { ok: true, duLieu: { <mã tàu>: {...} } }
  function docBanSua() {
    var tab = SpreadsheetApp.getActive().getSheetByName(TAB.banSua);
    var ra = {};
    if (tab && tab.getLastRow() > 1) {
      tab.getRange(2, 1, tab.getLastRow() - 1, 2).getValues().forEach(function (r) {
        var slug = String(r[0]).trim();
        if (DS_TAU.indexOf(slug) === -1 || !r[1]) return;
        try { ra[slug] = JSON.parse(String(r[1])); } catch (loi) { /* dòng hỏng: bỏ qua */ }
      });
    }
    return { ok: true, duLieu: ra };
  }
  // POST { action: 'luuBanSua', ma, tau, duLieu }  (duLieu null = bỏ bản sửa của tàu đó)
  function luuBanSua(d) {
    var bang = docBang();
    if (!bang.caiDat[CD.ma] || String(d.ma || '') !== String(bang.caiDat[CD.ma])) return { ok: false, loi: 'ma' };
    var tau = String(d.tau || '');
    if (DS_TAU.indexOf(tau) === -1) return { ok: false, loi: 'du-lieu' };
    var json = d.duLieu === null ? '' : JSON.stringify(d.duLieu || null);
    if (d.duLieu !== null && (!d.duLieu || typeof d.duLieu !== 'object' || Array.isArray(d.duLieu))) return { ok: false, loi: 'du-lieu' };
    if (json.length > 45000) return { ok: false, loi: 'qua-dai' };
    var tab = layTab(TAB.banSua);
    if (tab.getLastRow() < 1) {
      tab.getRange(1, 1, 1, 3).setValues([['Tàu (mã)', 'Bản sửa (JSON – sửa bằng trang chinh-sua.html, không sửa tay)', 'Sửa lúc']]).setFontWeight('bold');
      tab.setFrozenRows(1);
    }
    var dong = 0;
    if (tab.getLastRow() > 1) {
      var ma = tab.getRange(2, 1, tab.getLastRow() - 1, 1).getValues();
      for (var i = 0; i < ma.length; i++) if (String(ma[i][0]).trim() === tau) { dong = i + 2; break; }
    }
    if (!json) { if (dong) tab.deleteRow(dong); return { ok: true }; }
    if (dong) tab.getRange(dong, 1, 1, 3).setValues([[tau, json, new Date()]]);
    else tab.appendRow([tau, json, new Date()]);
    return { ok: true };
  }
  // POST { action: 'taiAnhSua', ma, tau, ten, duLieu: <JPEG base64> } → { ok, url } (ảnh lưu trong Google Drive, ai có link đều xem được)
  function taiAnhSua(d) {
    var bang = docBang();
    if (!bang.caiDat[CD.ma] || String(d.ma || '') !== String(bang.caiDat[CD.ma])) return { ok: false, loi: 'ma' };
    var tau = String(d.tau || '');
    if (DS_TAU.indexOf(tau) === -1 || typeof d.duLieu !== 'string' || d.duLieu.length > 4000000 || !/^[A-Za-z0-9+\/=]+$/.test(d.duLieu)) return { ok: false, loi: 'du-lieu' };
    var bytes = Utilities.base64Decode(d.duLieu);
    if (bytes.length < 3 || (bytes[0] & 255) !== 0xFF || (bytes[1] & 255) !== 0xD8) return { ok: false, loi: 'du-lieu' };
    var ten = tau + '-' + String(d.ten || 'mon').replace(/[^\w\-À-ỹ ]+/g, '').slice(0, 60) + '-' + Utilities.formatDate(new Date(), MUI_GIO, 'yyMMddHHmmss') + '.jpg';
    var tenThuMuc = 'Vé Tàu – ảnh chỉnh sửa';
    var ds = DriveApp.getFoldersByName(tenThuMuc);
    var thuMuc = ds.hasNext() ? ds.next() : DriveApp.createFolder(tenThuMuc);
    var tep = thuMuc.createFile(Utilities.newBlob(bytes, 'image/jpeg', ten));
    tep.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    return { ok: true, url: 'https://drive.google.com/thumbnail?id=' + tep.getId() + '&sz=w1600' };
  }

  /* ---------- Phiếu nhắn riêng (trang phieu-chuyen-khoan.html và tao-phieu.html) ---------- */
  // Mỗi mã đơn 1 dòng: tạo hay sửa phiếu đều ghi đè dòng đó. Anh Hải và Ms Nguyên gõ mã đơn ở máy nào cũng mở lại được để sửa, thêm bớt.
  // Cột "Dữ liệu" là toàn bộ đơn đã mã hoá (không sửa tay). Bản demo ghi vào tab riêng "Phiếu nhắn riêng (demo)".
  var TIEU_DE_PHIEU = ['Mã đơn', 'Phiếu', 'Họ tên', 'Tổng tiền', 'Sửa lúc', 'Dữ liệu (không sửa tay)'];
  function tabPhieu(demo) { return demo ? TAB.phieu + ' (demo)' : TAB.phieu; }
  function dongPhieu(tab, maDon) {
    if (tab.getLastRow() < 2) return 0;
    var ds = tab.getRange(2, 1, tab.getLastRow() - 1, 1).getValues();
    for (var i = 0; i < ds.length; i++) if (String(ds[i][0]).trim().toUpperCase() === maDon) return i + 2;
    return 0;
  }
  // POST { action: 'luuPhieu', ma, maDon, loai: 'chuyen-khoan' | 'xac-nhan', hoTen, tong, duLieu, demo }
  function luuPhieu(d) {
    var bang = docBang();
    if (!bang.caiDat[CD.ma] || String(d.ma || '') !== String(bang.caiDat[CD.ma])) return { ok: false, loi: 'ma' };
    var maDon = String(d.maDon || '').trim().toUpperCase();
    var loai = d.loai === 'xac-nhan' ? 'Xác nhận (đã thanh toán)' : d.loai === 'chuyen-khoan' ? 'Chuyển khoản (chờ khách)' : '';
    var duLieu = String(d.duLieu || '');
    if (!/^VT\d{6}[A-Z0-9]{4}$/.test(maDon) || !loai || !/^[A-Za-z0-9_\-]{10,30000}$/.test(duLieu)) return { ok: false, loi: 'du-lieu' };
    var tab = layTab(tabPhieu(d.demo === true));
    if (tab.getLastRow() < 1) {
      tab.getRange(1, 1, 1, TIEU_DE_PHIEU.length).setValues([TIEU_DE_PHIEU]).setFontWeight('bold');
      tab.setFrozenRows(1);
    }
    var hang = [maDon, loai, String(d.hoTen || '').slice(0, 100), soTienHopLe(d.tong) || '', new Date(), duLieu];
    var dong = dongPhieu(tab, maDon);
    if (dong) tab.getRange(dong, 1, 1, hang.length).setValues([hang]);
    else tab.appendRow(hang);
    if (d.demo !== true) ghiDonNhanRieng(d, maDon, duLieu);
    return { ok: true };
  }
  // Phiếu nhắn riêng cũng là 1 đơn trong tab "Đơn giữ chỗ" (tính chỗ, theo dõi trạng thái như đơn web).
  // Phiếu chuyển khoản → "Giữ chỗ" (không hạn); phiếu xác nhận → "Đã thanh toán". Không hạ trạng thái đã thanh toán.
  function ghiDonNhanRieng(d, maDon, duLieu) {
    var tau = String(d.tau || '');
    var ngay = String(d.ngay || '');
    if (DS_TAU.indexOf(tau) === -1 || !/^\d{4}-\d{2}-\d{2}$/.test(ngay)) return;
    var nguoiLon = soNguyen(d.nguoiLon), treEm = soNguyen(d.treEm), beMienPhi = soNguyen(d.beMienPhi);
    var bang = docBang();
    var soCho = nguoiLon + treEm + (laCo(bang.caiDat[CD.tinhBe]) ? beMienPhi : 0);
    var tab = layTab(TAB.don);
    var viTri = timDongDon(bang, maDon);
    var cu = viTri > 0 ? tab.getRange(viTri, 1, 1, COT.duLieu).getValues()[0] : null;
    var tt = d.loai === 'xac-nhan' || (cu && chuanTrangThai(cu[COT.trangThai - 1]) === TT.daTT) ? TT.daTT : TT.giu;
    var ghiChu = cu && String(cu[COT.ghiChu - 1] || '') ? cu[COT.ghiChu - 1] : 'Phiếu nhắn riêng';
    var hang = [maDon, tau, ngay, nguoiLon, treEm, beMienPhi, soCho, tt, '', cu ? cu[COT.taoLuc - 1] : new Date(),
      String(d.hoTen || '').slice(0, 100), String(d.sdt || ''), ghiChu, soTienHopLe(d.tong) || '', duLieu];
    if (viTri > 0) tab.getRange(viTri, 1, 1, hang.length).setValues([hang]);
    else { tab.appendRow(hang); viTri = tab.getLastRow(); }
    tab.getRange(viTri, COT.ngay).setNumberFormat('@').setValue(ngay);
    tab.getRange(viTri, COT.sdt).setNumberFormat('@').setValue(String(d.sdt || ''));
  }
  // POST { action: 'timPhieu', ma, maDon, demo } → { ok, duLieu, loai } hoặc { ok: false, loi: 'khong-co' }
  function timPhieu(d) {
    var bang = docBang();
    if (!bang.caiDat[CD.ma] || String(d.ma || '') !== String(bang.caiDat[CD.ma])) return { ok: false, loi: 'ma' };
    var maDon = String(d.maDon || '').trim().toUpperCase();
    if (!/^VT\d{6}[A-Z0-9]{4}$/.test(maDon)) return { ok: false, loi: 'du-lieu' };
    var tab = SpreadsheetApp.getActive().getSheetByName(tabPhieu(d.demo === true));
    var dong = tab ? dongPhieu(tab, maDon) : 0;
    if (!dong) return d.demo === true ? { ok: false, loi: 'khong-co' } : timDonWeb(maDon);
    var hang = tab.getRange(dong, 1, 1, TIEU_DE_PHIEU.length).getValues()[0];
    return { ok: true, duLieu: String(hang[5]), loai: /^Xác nhận/.test(String(hang[1])) ? 'xac-nhan' : 'chuyen-khoan' };
  }

  // Đơn khách tự đặt trên web (tab "Đơn giữ chỗ"): có cột Dữ liệu đơn thì trả cả đơn;
  // đơn cũ chưa có cột đó thì trả phần cơ bản (tàu, ngày, số khách, tên, SĐT, số tiền) để điền sẵn, chọn lại món.
  function timDonWeb(maDon) {
    var tab = SpreadsheetApp.getActive().getSheetByName(TAB.don);
    var dong = tab ? dongPhieu(tab, maDon) : 0;
    if (!dong) return { ok: false, loi: 'khong-co' };
    var r = tab.getRange(dong, 1, 1, COT.duLieu).getValues()[0];
    var duLieu = String(r[COT.duLieu - 1] || '');
    if (duLieu) return { ok: true, duLieu: duLieu, loai: 'web' };
    return { ok: true, loai: 'web-thieu', coBan: {
      tau: String(r[COT.tau - 1]).trim(), ngay: chuanNgay(r[COT.ngay - 1]), nguoiLon: soNguyen(r[COT.nguoiLon - 1]), treEm: soNguyen(r[COT.treEm - 1]),
      beMienPhi: soNguyen(r[COT.beMienPhi - 1]), hoTen: String(r[COT.hoTen - 1] || ''), sdt: String(r[COT.sdt - 1] || ''), soTien: soTienHopLe(r[COT.soTien - 1])
    } };
  }

  /* ---------- Tiện ích ---------- */
  function layTab(ten) {
    var ss = SpreadsheetApp.getActive();
    return ss.getSheetByName(ten) || ss.insertSheet(ten);
  }
  function themChonTau(vung) {
    vung.setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(DS_TAU, true).setAllowInvalid(false).build());
  }
  function traJson(obj) {
    return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
  }
  // Đếm lượt giữ chỗ toàn web trong 10 phút; quá giới hạn thì trả false.
  function demLuot(toiDa) {
    var cache = CacheService.getScriptCache();
    var khoa = 'luot-' + Math.floor(Date.now() / 600000);
    var so = Number(cache.get(khoa)) || 0;
    if (so >= toiDa) return false;
    cache.put(khoa, String(so + 1), 700);
    return true;
  }
  // Số tiền: số nguyên dương dưới 1 tỷ (chữ "1.234.000" hoặc "1,234,000 đ" cũng đọc được); sai thì 0.
  function soTienHopLe(x) {
    var n = typeof x === 'number' ? Math.round(x) : parseInt(String(x === undefined || x === null ? '' : x).replace(/[^0-9]/g, ''), 10);
    return isNaN(n) || n <= 0 || n >= 1e9 ? 0 : n;
  }
  function soNguyen(x) { var n = parseInt(x, 10); return isNaN(n) || n < 0 ? 0 : n; }
  function laNgay(s) { return /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(new Date(s + 'T00:00:00').getTime()); }
  function laCo(x) { return /^(có|co|yes|x|true|1)$/i.test(String(x).trim()); }
  // SĐT về dạng 0xxxxxxxxx (Sheet có thể đã bỏ số 0 đầu, hoặc khách gõ +84).
  function chuanSdt(x) {
    var s = String(x === null || x === undefined ? '' : x).replace(/[^\d+]/g, '');
    if (s.indexOf('+84') === 0) s = '0' + s.slice(3);
    else if (s.indexOf('84') === 0 && s.length === 11) s = '0' + s.slice(2);
    else if (/^[1-9]\d{8}$/.test(s)) s = '0' + s;
    return /^0\d{9}$/.test(s) ? s : '';
  }
  // Ngày gõ tay trong Sheet có thể là kiểu Date hoặc chữ 25/10/2026: đưa về 2026-10-25.
  function chuanNgay(v) {
    if (v instanceof Date) return Utilities.formatDate(v, MUI_GIO, 'yyyy-MM-dd');
    var s = String(v || '').trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
    var m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(s);
    return m ? m[3] + '-' + (m[2].length < 2 ? '0' : '') + m[2] + '-' + (m[1].length < 2 ? '0' : '') + m[1] : '';
  }
  // Trạng thái gõ tay: "Hủy", "Hết hạn" mới trả chỗ; chữ lạ (vd "chưa thanh toán") coi là đang chiếm chỗ.
  function chuanTrangThai(v) {
    var s = String(v || '').trim().toLowerCase();
    if (/hủy|huỷ|huy/.test(s)) return TT.huy;
    if (/hết hạn|het han/.test(s)) return TT.hetHan;
    if (/chưa|chua/.test(s)) return TT.choXN;
    if (/đã thanh toán|da thanh toan/.test(s)) return TT.daTT;
    if (/chờ|cho xac|xác nhận/.test(s)) return TT.choXN;
    if (/giữ|giu/.test(s)) return TT.giu;
    return 'khac';
  }
  function timDongDon(bang, maDon) {
    if (!maDon) return -1;
    for (var i = 0; i < bang.don.length; i++) if (bang.don[i].maDon === maDon) return i + 2;
    return -1;
  }
  // Số giờ từ bây giờ tới 18h00 ngày đi (giờ VN).
  function gioDenNgayDi(ngay) {
    var moc = new Date(ngay + 'T18:00:00+07:00').getTime();
    return (moc - Date.now()) / 3600000;
  }
  // Chữ khách gõ: cắt ngắn, chặn công thức (=, +, -, @ ở đầu) để Sheet không chạy như công thức.
  function chuSach(x, toiDa) {
    var s = String(x || '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, toiDa);
    return /^[=+\-@]/.test(s) ? "'" + s : s;
  }
  function taoMaBiMat() {
    return Utilities.getUuid().replace(/-/g, '').slice(0, 16);
  }
