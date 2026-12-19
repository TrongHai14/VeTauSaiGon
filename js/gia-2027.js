// Bảng giá năm 2027 của Indochina Queen và Indochina Star (giá công bố, đã gồm VAT).
// Chỉ dùng ở trang nội bộ tao-phieu-2027.html; trang khách và các phiếu khác vẫn dùng giá hiện hành trong js/du-lieu-tau.js.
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
  }
};

// Đè bảng giá 2027 lên dữ liệu tàu (sửa tại chỗ). Tàu không có trong GIA_2027 giữ nguyên.
function apDungGia2027(dsTau, giaTreEm) {
  for (var i = 0; i < dsTau.length; i++) {
    var moi = GIA_2027[dsTau[i].slug];
    if (!moi) continue;
    var tau = dsTau[i];
    tau.bangGia = JSON.parse(JSON.stringify(moi.bangGia));
    if (moi.phuThuSetMotKhach) tau.phuThuSetMotKhach = moi.phuThuSetMotKhach;
    if (moi.motLoaiSetMoiDoan) tau.motLoaiSetMoiDoan = true;
    if (moi.chinhSachTreEm) tau.chinhSachTreEm = moi.chinhSachTreEm.slice();
    if (moi.giaTreEm && giaTreEm) giaTreEm[tau.slug] = JSON.parse(JSON.stringify(moi.giaTreEm));
  }
  if (typeof window !== 'undefined') window.DANG_DUNG_GIA_2027 = true;
  return dsTau;
}

if (typeof module !== 'undefined') module.exports = { GIA_2027, NGAY_AP_DUNG_GIA_2027, apDungGia2027 };
