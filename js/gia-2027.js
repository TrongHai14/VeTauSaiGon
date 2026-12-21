// Bảng giá năm 2027 của Indochina Queen, Indochina Star và Elite of Saigon (giá công bố, đã gồm VAT).
// Ngày đi từ 01/01/2027 tự dùng bảng dưới (tauTheoNgay), cả trang khách lẫn phiếu nhắn riêng; trang -2027 ép dùng luôn.
// Nguồn: dữ liệu 2027 đã soạn ngày 07/12/2026 (commit 60f3cf4, trả lại giá cũ ở 23e6c53) – xem tai-lieu/giai-dap.md mục 9.
var NGAY_AP_DUNG_GIA_2027 = '2027-01-01';

var GIA_2027 = {
  'indochina-queen': {
    bangGia: [
      {
        tieuDe: 'Buffet',
        ghiChu: 'Tiệc buffet không giới hạn. Giá công bố năm 2027, đã bao gồm VAT, chưa bao gồm nước uống và các chi phí phát sinh ngoài chương trình. Sảnh VIP phục vụ set menu.',
        dong: [
          { ten: 'Tầng 1', tenPhu: null, gia: 605000 },
          { ten: 'Tầng 2', tenPhu: null, gia: 660000 },
          { ten: 'Tầng 3', tenPhu: null, gia: 715000 }
        ]
      },
      {
        tieuDe: 'Set menu',
        ghiChu: 'Set menu phục vụ ở sảnh VIP. Giá công bố, đã bao gồm VAT. Trẻ 5–9 tuổi chọn suất “Trẻ em” (70% giá người lớn). Mỗi đoàn chọn thống nhất 01 loại set menu.',
        dong: [
          { ten: 'Queen 1', tenPhu: null, gia: 650000 },
          { ten: 'Queen 2', tenPhu: null, gia: 850000 },
          { ten: 'Queen 3', tenPhu: null, gia: 1100000 },
          { ten: 'Queen 4', tenPhu: null, gia: 1300000 },
          { ten: 'Queen 5', tenPhu: null, gia: 1500000 },
          { ten: 'Queen 1 – Trẻ em 5–9 tuổi (70%)', tenPhu: null, gia: 455000 },
          { ten: 'Queen 2 – Trẻ em 5–9 tuổi (70%)', tenPhu: null, gia: 595000 },
          { ten: 'Queen 3 – Trẻ em 5–9 tuổi (70%)', tenPhu: null, gia: 770000 },
          { ten: 'Queen 4 – Trẻ em 5–9 tuổi (70%)', tenPhu: null, gia: 910000 },
          { ten: 'Queen 5 – Trẻ em 5–9 tuổi (70%)', tenPhu: null, gia: 1050000 }
        ]
      }
    ],
    // Giới thiệu, giờ chạy, lộ trình, giải trí theo tài liệu 2027 của tàu.
    noiBat: ['Buffet không giới hạn ở 3 tầng', 'Sảnh VIP với 5 set menu Queen 1 – Queen 5', 'Nhạc dân tộc, nhạc Philippines, múa dân tộc và Belly Dance'],
    gioChay: { donKhach: '18h00', khoiHanh: '19h45', capBen: '21h15', ghiChu: 'Khai tiệc lúc 18h45. Đi thẳng vào cổng Cảng, rẽ tay phải 100m là tới tàu Indochina Queen.' },
    loTrinh: ['Cảng Sài Gòn', 'Bến Nhà Rồng', 'Cầu Đi Bộ Quận 1', 'Cầu Tân Thuận (Quận 7)', 'Quay lại trả khách tại Cảng Sài Gòn'],
    giaiTri: [
      'Sảnh tầng 1 và sảnh VIP: nhạc dân tộc, 01 bài múa dân tộc và 01 bài múa Belly Dance (biểu diễn từ 30-45 phút).',
      'Sảnh tầng 2 và tầng 3: nhạc Philippines, 01 bài múa dân tộc và 01 bài múa Belly Dance (biểu diễn từ 30-45 phút).',
      'Ban nhạc có thể thay đổi tùy theo tình hình thực tế.'
    ],
    // Quy định set menu của Queen 2027: phụ thu đặt set cho 01 khách, cả đoàn chọn cùng 1 loại set.
    phuThuSetMotKhach: 100000,
    motLoaiSetMoiDoan: true,
    chinhSachTreEm: [
      'Buffet – trẻ em từ 0-4 tuổi (dưới 1m): miễn phí.',
      'Buffet – trẻ em từ 5-9 tuổi (từ 1m đến dưới 1,3m): tính 50% giá người lớn.',
      'Set menu – trẻ em dưới 05 tuổi: miễn phí vé lên tàu.',
      'Set menu – trẻ em từ 05 đến 09 tuổi: áp dụng 70% giá người lớn.',
      'Từ 10 tuổi trở lên: áp dụng 100% giá người lớn.',
      'Vé và suất ăn trẻ em (nếu có) phải được đăng ký và thanh toán cùng thời điểm xác nhận đặt dịch vụ.'
    ],
    giaTreEm: {
      buffet: { mienPhi: '0–4 tuổi (dưới 1m)', nuaGia: '5–9 tuổi (1m – dưới 1,3m)', ghiChu: 'Từ 10 tuổi (trên 1,3m) tính như người lớn.' },
      setMenu: { mienPhi: 'Dưới 05 tuổi', nuaGia: null, ghiChu: 'Trẻ 05–09 tuổi: chọn suất “Trẻ em” của đúng loại set đoàn đã chọn (70% giá người lớn). Từ 10 tuổi tính 100% giá người lớn.' }
    }
  },
  'indochina-star': {
    noiBat: ['Buffet ở tầng 1 và tầng 2, tầng thượng ngắm cảnh', 'Nhạc dân tộc và 02 bài múa dân tộc ở tầng 1 và tầng 2', 'Ngắm Cầu Ba Son, Landmark 81 về đêm'],
    gioChay: { donKhach: '18h00', khoiHanh: '19h45', capBen: '21h15', ghiChu: 'Khai tiệc lúc 18h45. Đi thẳng vào cổng Cảng, rẽ tay phải 100m là tới tàu Indochina Star.' },
    loTrinh: ['Cảng Sài Gòn', 'Bến Nhà Rồng', 'Bến Bạch Đằng', 'Cầu Ba Son', 'Landmark 81', 'Quay lại Cảng Sài Gòn'],
    giaiTri: [
      'Sảnh tầng 1 và tầng 2: nhạc dân tộc và 02 bài múa dân tộc (biểu diễn từ 30-45 phút).',
      'Ban nhạc có thể thay đổi tùy theo tình hình thực tế.'
    ],
    bangGia: [
      {
        tieuDe: 'Buffet',
        ghiChu: 'Giá công bố năm 2027, đã bao gồm VAT, chưa bao gồm nước uống và các chi phí phát sinh ngoài chương trình. Tầng 3 là tầng thượng để khách ngắm cảnh khi lên tàu.',
        dong: [
          { ten: 'Tầng 1', tenPhu: null, gia: 660000 },
          { ten: 'Tầng 2', tenPhu: null, gia: 770000 }
        ]
      }
    ]
  },
  'elite-of-saigon': {
    // Bảng giá 2027 Elite of Saigon (Ferb gửi 21/12/2026, giá công bố). Phụ thu set menu tầng 3 giữ như 2026.
    bangGia: [
      {
        tieuDe: 'Buffet – Tầng 1',
        ghiChu: 'Giá công bố năm 2027, đã bao gồm VAT và phí dịch vụ. Đã gồm: tham quan sông Sài Gòn, free-flow nước suối, nước ngọt, nước ép (không gồm đồ uống có cồn), nước hoa quả chào đón, live music (piano, guitar, violin) ở tầng trệt và tầng thượng, pháo hoa tối thứ 6, thứ 7, chủ nhật, dùng hồ bơi và sân golf, tặng bánh và hoa cho sinh nhật, cầu hôn, kỷ niệm. Chưa gồm đồ uống khác và chi phí cá nhân. Phụ thu 20% các ngày lễ (01/01, Giỗ tổ Hùng Vương 10/03 âm lịch, 30/04 – 01/05, 02/09) và 30% các ngày Tết Nguyên Đán theo lịch nghỉ của Nhà nước.',
        dong: [{ ten: 'Buffet', tenPhu: null, gia: 2419000 }]
      },
      {
        tieuDe: 'Set menu – Tầng 2',
        ghiChu: 'Giá công bố năm 2027, đã bao gồm VAT và phí dịch vụ. Đã gồm: tham quan sông Sài Gòn, free-flow nước suối, nước ngọt, nước ép (không gồm đồ uống có cồn), nước hoa quả chào đón, live music (piano, guitar, violin) ở tầng trệt và tầng thượng, pháo hoa tối thứ 6, thứ 7, chủ nhật, dùng hồ bơi và sân golf, tặng bánh và hoa cho sinh nhật, cầu hôn, kỷ niệm. Chưa gồm đồ uống khác và chi phí cá nhân. Phụ thu 20% các ngày lễ (01/01, Giỗ tổ Hùng Vương 10/03 âm lịch, 30/04 – 01/05, 02/09) và 30% các ngày Tết Nguyên Đán theo lịch nghỉ của Nhà nước.',
        dong: [
          { ten: 'Menu Âu', tenPhu: null, gia: 2779000 },
          { ten: 'Menu Á', tenPhu: null, gia: 2529000 },
          { ten: 'Menu Việt', tenPhu: null, gia: 2529000 },
          { ten: 'Menu Ấn', tenPhu: null, gia: 2529000 },
          { ten: 'Menu Chay', tenPhu: 'Việt/Ấn chay', gia: 2169000 },
          { ten: 'Menu Trẻ em', tenPhu: null, gia: 1929000 }
        ]
      },
      {
        tieuDe: 'Set chill – Tầng 3 (sân thượng)',
        ghiChu: 'Elite Saigon Chill, giá công bố năm 2027, đã bao gồm VAT và phí dịch vụ. Gồm: 2 lon bia Heineken 300ml (đổi được sang nước khác giá tương đương); nho, ô liu, táo; bánh mì, thịt nguội, phô mai dây, xúc xích, salami; bánh quy, hạt điều, nho khô, hạnh nhân. Phụ thu lễ, Tết như buffet và set menu.',
        dong: [{ ten: 'Elite Saigon Chill', tenPhu: null, gia: 1089000 }]
      },
      {
        tieuDe: 'Phụ thu dùng set menu trên tầng 3',
        ghiChu: 'Dành cho khách muốn dùng set menu trên tầng 3 thay vì tầng 2. Phụ thu tính theo mỗi khách.',
        dong: [
          { ten: 'Thứ 2 – Thứ 4', tenPhu: 'Không tặng set chill', gia: 490000 },
          { ten: 'Thứ 5 – Chủ nhật', tenPhu: 'Tặng set chill', gia: 988000 }
        ]
      }
    ],
    // Ảnh menu: giữ ảnh hiện có, thêm ảnh set chill 2027.
    anhThem: { 'Set chill – Tầng 3 (sân thượng)': { 'Elite Saigon Chill': ['anh/elite-of-saigon/menu/set-chill-2027.png'] } }
  }
};

// Ảnh menu 2027 (đè CAU_HINH.anhThucDon của tàu khi dùng giá 2027).
var ANH_THUC_DON_2027 = {
  'indochina-queen': {
    'Buffet': {
      'Tầng 1': ['anh/indochina-queen/menu/buffet-2027.jpg'],
      'Tầng 2': ['anh/indochina-queen/menu/buffet-2027.jpg'],
      'Tầng 3': ['anh/indochina-queen/menu/buffet-2027.jpg']
    },
    'Set menu': {
      'Queen 1': ['anh/indochina-queen/menu/set-queen-1.jpg'],
      'Queen 2': ['anh/indochina-queen/menu/set-queen-2.jpg'],
      'Queen 3': ['anh/indochina-queen/menu/set-queen-3.jpg'],
      'Queen 4': ['anh/indochina-queen/menu/set-queen-4.jpg'],
      'Queen 5': ['anh/indochina-queen/menu/set-queen-5.jpg'],
      'Queen 1 – Trẻ em 5–9 tuổi (70%)': ['anh/indochina-queen/menu/set-queen-1.jpg'],
      'Queen 2 – Trẻ em 5–9 tuổi (70%)': ['anh/indochina-queen/menu/set-queen-2.jpg'],
      'Queen 3 – Trẻ em 5–9 tuổi (70%)': ['anh/indochina-queen/menu/set-queen-3.jpg'],
      'Queen 4 – Trẻ em 5–9 tuổi (70%)': ['anh/indochina-queen/menu/set-queen-4.jpg'],
      'Queen 5 – Trẻ em 5–9 tuổi (70%)': ['anh/indochina-queen/menu/set-queen-5.jpg']
    }
  },
  'indochina-star': {
    'Buffet': {
      'Tầng 1': ['anh/indochina-star/menu/buffet-2027.jpg'],
      'Tầng 2': ['anh/indochina-star/menu/buffet-2027.jpg']
    }
  }
};

// Quy định set menu Queen 2027 (ảnh "Quy định áp dụng set menu"), hiện ở mục Điều kiện vé khi xem giá 2027.
var CHINH_SACH_SET_QUEEN_2027 = {
  id: 'set-menu-queen', tieuDe: 'Quy định set menu, điều kiện đặt bàn & phụ thu (từ 01/01/2027)', chiApDung: ['indochina-queen'],
  nhom: [
    { tieuDe: 'Món lẩu', dong: [
      'Các set menu có món lẩu chỉ áp dụng cho nhóm từ 04 khách trở lên.',
      'Nhóm dưới 04 khách: món lẩu được thay bằng một trong các món mì xào hải sản, mì xào bò hoặc cơm chiên hải sản.',
      'Khách muốn giữ nguyên món lẩu: phụ thu 45.000 VND/khách (ghi ở ô Ghi chú, Ms Nguyên sẽ báo lại).'
    ] },
    { tieuDe: 'Giá trẻ em (set menu)', dong: [
      'Dưới 05 tuổi: miễn phí vé lên tàu.',
      'Từ 05 đến 09 tuổi: 70% giá người lớn.',
      'Từ 10 tuổi trở lên: 100% giá người lớn.',
      'Vé và suất ăn trẻ em (nếu có) phải được đăng ký và thanh toán cùng lúc xác nhận đặt dịch vụ.'
    ] },
    { tieuDe: 'Đặt set menu cho 01 khách', dong: [
      'Đặt set menu cho 01 khách: phụ thu 100.000 VND/suất (web tự cộng vào tổng tiền).',
      'Các món phục vụ nguyên con sẽ được nhà hàng đổi thành phi lê cá cho phù hợp khẩu phần.'
    ] },
    { tieuDe: 'Chọn set menu theo đoàn', dong: [
      'Mỗi đoàn vui lòng chọn thống nhất 01 loại set menu cho toàn bộ thành viên, để bảo đảm chất lượng món ăn và thời gian phục vụ.',
      'Quý khách vui lòng xác nhận số khách, số trẻ em và loại set menu trước khi đặt để nhà hàng chuẩn bị chu đáo.'
    ] }
  ]
};

// Ngày đi có dùng giá 2027 không (YYYY-MM-DD so sánh chuỗi).
function laNgayGia2027(ngay) {
  return typeof ngay === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(ngay) && ngay >= NGAY_AP_DUNG_GIA_2027;
}

// Gắn dữ liệu 2027 vào 1 tàu (sửa tại chỗ). Tàu không có trong GIA_2027 giữ nguyên.
function datGia2027(tau) {
  var moi = tau && GIA_2027[tau.slug];
  if (!moi || tau.la2027) return tau;
  tau.bangGia = JSON.parse(JSON.stringify(moi.bangGia));
  tau.phuThuSetMotKhach = moi.phuThuSetMotKhach || 0;
  tau.motLoaiSetMoiDoan = !!moi.motLoaiSetMoiDoan;
  if (moi.chinhSachTreEm) tau.chinhSachTreEm = moi.chinhSachTreEm.slice();
  ['noiBat', 'loTrinh', 'giaiTri'].forEach(function (k) { if (moi[k]) tau[k] = moi[k].slice(); });
  if (moi.gioChay) tau.gioChay = JSON.parse(JSON.stringify(moi.gioChay));
  if (moi.giaTreEm) tau.giaTreEm = JSON.parse(JSON.stringify(moi.giaTreEm));
  if (ANH_THUC_DON_2027[tau.slug]) tau.anhThucDon = ANH_THUC_DON_2027[tau.slug];
  if (moi.anhThem) {
    var cauHinhAnh = typeof CAU_HINH !== 'undefined' && CAU_HINH.anhThucDon ? CAU_HINH.anhThucDon[tau.slug] : null;
    var gop = {};
    [tau.anhThucDon || cauHinhAnh || {}, moi.anhThem].forEach(function (nguon) { for (var k in nguon) if (Object.prototype.hasOwnProperty.call(nguon, k)) gop[k] = nguon[k]; });
    tau.anhThucDon = gop;
  }
  if (tau.slug === 'indochina-queen') tau.chinhSachThem = [CHINH_SACH_SET_QUEEN_2027];
  tau.la2027 = true;
  return tau;
}

// Tàu dùng cho một ngày đi: từ 01/01/2027 (Queen, Star, Elite) trả bản sao có giá/menu/ảnh/chính sách 2027; trước đó trả đúng tàu cũ.
var BO_NHO_TAU_2027 = {};
function tauTheoNgay(tau, ngay) {
  if (!tau || tau.la2027 || !GIA_2027[tau.slug] || !laNgayGia2027(ngay)) return tau;
  var nho = BO_NHO_TAU_2027[tau.slug];
  if (nho && nho.goc === tau) return nho.ban;
  var ban = {};
  for (var k in tau) if (Object.prototype.hasOwnProperty.call(tau, k)) ban[k] = tau[k];
  datGia2027(ban);
  BO_NHO_TAU_2027[tau.slug] = { goc: tau, ban: ban };
  return ban;
}

// Đè giá 2027 lên toàn bộ dữ liệu (sửa tại chỗ): trang nội bộ giá 2027, và cả web từ 01/01/2027.
function apDungGia2027(dsTau, giaTreEm) {
  for (var i = 0; i < dsTau.length; i++) {
    var moi = GIA_2027[dsTau[i].slug];
    if (!moi) continue;
    datGia2027(dsTau[i]);
    if (moi.giaTreEm && giaTreEm) giaTreEm[dsTau[i].slug] = JSON.parse(JSON.stringify(moi.giaTreEm));
  }
  if (typeof window !== 'undefined') window.DANG_DUNG_GIA_2027 = true;
  return dsTau;
}

// Từ 01/01/2027 (giờ Việt Nam) cả web tự dùng giá 2027: không cần sửa lại dữ liệu.
(function () {
  if (typeof window === 'undefined' || typeof DANH_SACH_TAU === 'undefined') return;
  var vn = new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10);
  if (laNgayGia2027(vn)) apDungGia2027(DANH_SACH_TAU, typeof GIA_TRE_EM !== 'undefined' ? GIA_TRE_EM : null);
})();

if (typeof module !== 'undefined') {
  module.exports = { GIA_2027, NGAY_AP_DUNG_GIA_2027, ANH_THUC_DON_2027, CHINH_SACH_SET_QUEEN_2027, apDungGia2027, tauTheoNgay, laNgayGia2027, datGia2027 };
}
