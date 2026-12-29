// =====================================================================
// CẤU HÌNH ẢNH, LOGO, THANH TOÁN – chỉ cần sửa file này.
//
// CÁCH ĐƯA ẢNH VÀO: chép ảnh vào thư mục anh/ ĐÚNG TÊN FILE ghi bên dưới
// (ví dụ anh/indochina-queen/dai-dien.jpg). Không cần sửa code: có file là web tự hiện.
// Ô nào chưa có file thì web hiện khung "Hình ảnh đang cập nhật"; khi mở trên máy
// (localhost) khung đó ghi luôn tên file cần đưa vào.
//
// Muốn dùng tên file khác thì sửa đường dẫn ở đây. Muốn bỏ một ảnh thì xoá dòng đó.
// Kiểm tra ảnh nào còn thiếu:  node cong-cu/kiem-tra-anh.js
// Hướng dẫn chi tiết: tai-lieu/huong-dan-anh.md
// Ảnh JPG, mỗi ảnh < 500KB, rộng tối đa 1600px. Tên file không dấu, không khoảng trắng.
// =====================================================================

var CAU_HINH = {
  // Địa chỉ web khi chạy thật (dùng cho link chia sẻ Zalo/Facebook). Có tên miền riêng thì đổi ở đây
  // rồi chạy: node cong-cu/tao-trang.js
  tenMien: 'https://vetausaigon.vn',

  // Logo PNG nền trong suốt. Chưa có file thì web dùng biểu tượng con tàu.
  logo: {
    // Logo Nguyên Nguyên Travel nền trong suốt; web tự đặt nền xanh đậm theo tông màu trang.
    header: 'anh/logo/logo-nguyen-nguyen-trong-suot.png',  // cạnh chữ "Vé Tàu Sài Gòn" ở header, hiện cao 44px
    footer: 'anh/logo/logo-nguyen-nguyen-trong-suot.png'   // ở chân trang, hiện cao 96px
  },

  // Lịch còn chỗ online (Google Sheet + Apps Script, xem cong-cu/google-sheet/HUONG-DAN.md).
  // url: link Web App dạng https://script.google.com/macros/s/.../exec. Để trống = chỉ dùng js/lich-cho-du-lieu.js.
  // Bản demo (trang demo riêng): link Web App để đọc bản sửa từ trang chinh-sua.html. Web thật để trống.
  // cong-cu/dua-len-demo.js tự điền link khi dựng bản demo.
  duLieuDemo: {
    url: ''
  },

  lichChoOnline: {
    url: 'https://script.google.com/macros/s/AKfycbxgt0ur7XA9E45K_7q8WmKNUyCie5NBSk2KbxYADc9NUEZwd3I9TONEIOeMq2C4dpKPjg/exec'
  },

  // Nút mạng xã hội ở chân trang. Để trống ('') thì nút đó không hiện trên web.
  // Sửa xong chạy "Tạo lại các trang HTML" (node cong-cu/tao-trang.js).
  mangXaHoi: {
    facebook: 'https://www.facebook.com/share/19dfPzqptZ/',
    zalo: 'https://zalo.me/0948170036',
    tiktok: 'https://www.tiktok.com/@nguyennguyentravel',
    // Nút Messenger trong nút liên hệ nổi (m.me/<tên trang Facebook>). Để trống thì không hiện.
    messenger: 'https://m.me/antoitrenduthuyensaigon'
  },

  // Ảnh bìa trang chủ: chạy lần lượt (mờ dần + phóng nhẹ). Ảnh ngang ≥ 1600px.
  anhBia: [
    'anh/bia/bia-01.jpg',
    'anh/bia/bia-02.jpg',
    'anh/bia/bia-03.jpg',
    'anh/bia/bia-04.jpg',
    'anh/bia/bia-05.jpg',
    'anh/bia/bia-06.jpg'
  ],
  // Video bìa (không bắt buộc): .mp4 10–20 giây, < 5MB. Có video thì video thay ảnh bìa.
  videoBia: '',

  // Giới thiệu công ty ở chân trang.
  gioiThieuCongTy: 'Công ty TNHH Nguyên Nguyên Global là đại lý chính thức phân phối vé du thuyền ăn tối trên sông Sài Gòn: Indochina Queen, Indochina Star, Bến Nghé, Elite of Saigon, Saigon Princess và Bến Thành Princess. Chúng tôi tư vấn chọn tàu, chọn thực đơn, giữ chỗ và xuất hóa đơn VAT cho khách lẻ, gia đình và doanh nghiệp.',

  // Tài khoản nhận tiền. maNganHang là mã BIN VietQR (ACB = 970416).
  thanhToan: {
    caNhan: {
      tieuDe: 'Chuyển khoản cá nhân',
      nganHang: 'ACB', maNganHang: '970416',
      soTaiKhoan: '25960437', chuTaiKhoan: 'Lê Hoàng Thảo Nguyên',
      anhQR: ''   // để trống = web tự tạo mã VietQR có sẵn số tiền (khuyên dùng)
    },
    congTy: {
      tieuDe: 'Chuyển khoản công ty (xuất hóa đơn VAT)',
      nganHang: 'ACB', maNganHang: '970416',
      soTaiKhoan: '4988888666', chuTaiKhoan: 'Công Ty TNHH Nguyên Nguyên Global',
      anhQR: ''   // để trống = web tự tạo mã VietQR có sẵn số tiền (khuyên dùng)
    }
  },

  // Khoá công khai để kiểm tra chữ ký trên phiếu (chống làm giả). Lấy ở xac-nhan.html → "Tạo khoá ký phiếu",
  // dán đúng dòng web đưa ra vào đây rồi push lên GitHub. null = chưa cài (phiếu chưa ký được).
  khoaCongKhai: {"kty":"EC","crv":"P-256","x":"GWNiVpXXZXPecJdwbCg2sFKLbnSmTHYgys5TNmRI39Q","y":"MLt1enPdrirdmuaExQRA-C2dUZ8CXqtLVEdwHR0XCyA"},

  // Ảnh từng tàu: ảnh đại diện, thư viện ảnh (tối đa bao nhiêu cũng được), ảnh khuyến mãi.
  anhTau: {
    'indochina-star': {   // Indochina Star
      daiDien: 'anh/indochina-star/dai-dien.jpg',   // ảnh ngoài tàu đẹp nhất: thẻ trang chủ, ảnh lớn trang tàu, ảnh chia sẻ link
      thuVien: [
        'anh/indochina-star/tau-01.jpg',
        'anh/indochina-star/tau-02.jpg',
        'anh/indochina-star/tau-03.jpg',
        'anh/indochina-star/tau-04.jpg',
        'anh/indochina-star/tau-05.jpg',
        'anh/indochina-star/tau-06.jpg',
        'anh/indochina-star/tau-07.jpg',
        'anh/indochina-star/tau-08.jpg',
        'anh/indochina-star/tau-09.jpg',
        'anh/indochina-star/tau-10.jpg',
        'anh/indochina-star/tau-11.jpg'
      ],
      khuyenMai: {
        'Gói trang trí cơ bản': 'anh/indochina-star/khuyen-mai-goi-trang-tri-co-ban.jpg'
      }
    },
    'ben-nghe': {   // Bến Nghé
      daiDien: 'anh/ben-nghe/dai-dien.jpg',   // ảnh ngoài tàu đẹp nhất: thẻ trang chủ, ảnh lớn trang tàu, ảnh chia sẻ link
      thuVien: [
        'anh/ben-nghe/tau-01.jpg',
        'anh/ben-nghe/tau-02.jpg',
        'anh/ben-nghe/tau-03.jpg',
        'anh/ben-nghe/tau-04.jpg',
        'anh/ben-nghe/tau-05.jpg',
        'anh/ben-nghe/tau-06.jpg',
        'anh/ben-nghe/tau-07.jpg',
        'anh/ben-nghe/tau-08.jpg',
        'anh/ben-nghe/tau-09.jpg',
        'anh/ben-nghe/tau-10.jpg',
        'anh/ben-nghe/tau-11.jpg',
        'anh/ben-nghe/tau-12.jpg',
        'anh/ben-nghe/tau-13.jpg',
        'anh/ben-nghe/tau-14.jpg',
        'anh/ben-nghe/tau-15.jpg',
        'anh/ben-nghe/tau-16.jpg'
      ],
      khuyenMai: {
        'Gói trang trí cơ bản': 'anh/ben-nghe/khuyen-mai-goi-trang-tri-co-ban.jpg'
      }
    },
    'indochina-queen': {   // Indochina Queen
      daiDien: 'anh/indochina-queen/dai-dien.jpg',   // ảnh ngoài tàu đẹp nhất: thẻ trang chủ, ảnh lớn trang tàu, ảnh chia sẻ link
      thuVien: [
        'anh/indochina-queen/tau-01.jpg',
        'anh/indochina-queen/tau-02.jpg',
        'anh/indochina-queen/tau-03.jpg',
        'anh/indochina-queen/tau-04.jpg',
        'anh/indochina-queen/tau-05.jpg',
        'anh/indochina-queen/tau-06.jpg',
        'anh/indochina-queen/tau-07.jpg',
        'anh/indochina-queen/tau-08.jpg',
        'anh/indochina-queen/tau-09.jpg'
      ],
      khuyenMai: {
        'Gói trang trí cơ bản': 'anh/indochina-queen/khuyen-mai-goi-trang-tri-co-ban.jpg'
      }
    },
    'elite-of-saigon': {   // Elite of Saigon
      daiDien: 'anh/elite-of-saigon/dai-dien.jpg',   // ảnh ngoài tàu đẹp nhất: thẻ trang chủ, ảnh lớn trang tàu, ảnh chia sẻ link
      thuVien: [
        'anh/elite-of-saigon/tau-01.jpg',
        'anh/elite-of-saigon/tau-02.jpg',
        'anh/elite-of-saigon/tau-03.jpg',
        'anh/elite-of-saigon/tau-04.jpg',
        'anh/elite-of-saigon/tau-05.jpg',
        'anh/elite-of-saigon/tau-06.jpg',
        'anh/elite-of-saigon/tau-07.jpg',
        'anh/elite-of-saigon/tau-08.jpg',
        'anh/elite-of-saigon/tau-09.jpg',
        'anh/elite-of-saigon/tau-10.jpg',
        'anh/elite-of-saigon/tau-11.jpg',
        'anh/elite-of-saigon/tau-12.jpg',
        'anh/elite-of-saigon/tau-13.jpg',
        'anh/elite-of-saigon/tau-14.jpg',
        'anh/elite-of-saigon/tau-15.jpg',
        'anh/elite-of-saigon/tau-16.jpg',
        'anh/elite-of-saigon/tau-17.jpg',
        'anh/elite-of-saigon/tau-18.jpg',
        'anh/elite-of-saigon/tau-19.jpg',
        'anh/elite-of-saigon/tau-20.jpg',
        'anh/elite-of-saigon/tau-21.jpg',
        'anh/elite-of-saigon/tau-22.jpg',
        'anh/elite-of-saigon/tau-23.jpg',
        'anh/elite-of-saigon/tau-24.jpg',
        'anh/elite-of-saigon/tau-25.jpg'
      ],
      khuyenMai: {
        'Mid-week Chill': 'anh/elite-of-saigon/khuyen-mai-mid-week-chill.jpg',
        'Gói trang trí cơ bản': 'anh/elite-of-saigon/khuyen-mai-goi-trang-tri-co-ban.jpg'
      }
    },
    'saigon-princess': {   // Saigon Princess
      daiDien: 'anh/saigon-princess/dai-dien.jpg',   // ảnh ngoài tàu đẹp nhất: thẻ trang chủ, ảnh lớn trang tàu, ảnh chia sẻ link
      thuVien: [
        'anh/saigon-princess/tau-01.jpg',
        'anh/saigon-princess/tau-02.jpg',
        'anh/saigon-princess/tau-03.jpg',
        'anh/saigon-princess/tau-04.jpg',
        'anh/saigon-princess/tau-05.jpg',
        'anh/saigon-princess/tau-06.jpg',
        'anh/saigon-princess/tau-07.jpg',
        'anh/saigon-princess/tau-08.jpg',
        'anh/saigon-princess/tau-09.jpg'
      ],
      khuyenMai: {
        'Gói trang trí cơ bản': 'anh/saigon-princess/khuyen-mai-goi-trang-tri-co-ban.jpg'
      }
    },
    'ben-thanh-princess': {   // Bến Thành Princess
      daiDien: 'anh/ben-thanh-princess/dai-dien.jpg',   // ảnh ngoài tàu đẹp nhất: thẻ trang chủ, ảnh lớn trang tàu, ảnh chia sẻ link
      thuVien: [
        'anh/ben-thanh-princess/tau-01.jpg',
        'anh/ben-thanh-princess/tau-02.jpg',
        'anh/ben-thanh-princess/tau-03.jpg',
        'anh/ben-thanh-princess/tau-04.jpg',
        'anh/ben-thanh-princess/tau-05.jpg',
        'anh/ben-thanh-princess/tau-06.jpg'
      ],
      khuyenMai: {
        'Gói trang trí cơ bản': 'anh/ben-thanh-princess/khuyen-mai-goi-trang-tri-co-ban.jpg'
      }
    },
    'stellar-of-saigon': {   // Stellar of Saigon
      daiDien: 'anh/stellar-of-saigon/dai-dien.jpg',
      thuVien: [
        'anh/stellar-of-saigon/tau-01.jpg',
        'anh/stellar-of-saigon/tau-02.jpg',
        'anh/stellar-of-saigon/tau-03.jpg',
        'anh/stellar-of-saigon/tau-04.jpg',
        'anh/stellar-of-saigon/tau-05.jpg',
        'anh/stellar-of-saigon/tau-06.jpg',
        'anh/stellar-of-saigon/tau-07.jpg',
        'anh/stellar-of-saigon/tau-08.jpg',
        'anh/stellar-of-saigon/tau-09.jpg',
        'anh/stellar-of-saigon/hai-trinh.jpg'
      ],
      khuyenMai: {}
    },
  },

  // Ảnh thực đơn cho TỪNG món khách chọn (nút "Xem menu"). Một món có thể nhiều ảnh:
  //   'INDO8': ['anh/indochina-queen/menu/set-indo8.jpg', 'anh/indochina-queen/menu/set-indo8-2.jpg'],
  // KHÔNG sửa tên món bên trái dấu ":" (phải khớp bảng giá trong js/du-lieu-tau.js).
  anhThucDon: {
    'indochina-star': {   // Indochina Star
      'Buffet': {
        'Tầng 1': ['anh/indochina-star/menu/buffet-1.jpg', 'anh/indochina-star/menu/buffet-2.jpg', 'anh/indochina-star/menu/buffet-3.jpg'],
        'Tầng 2': ['anh/indochina-star/menu/buffet-1.jpg', 'anh/indochina-star/menu/buffet-2.jpg', 'anh/indochina-star/menu/buffet-3.jpg'],
      },
    },
    'ben-nghe': {   // Bến Nghé
      'Buffet': {
        'Buffet': ['anh/ben-nghe/menu/buffet-1.jpg', 'anh/ben-nghe/menu/buffet-2.jpg'],
      },
      'Set menu': {
        'Menu Bến Nghé 1': ['anh/ben-nghe/menu/set-1.jpg'],
        'Menu Bến Nghé 2': ['anh/ben-nghe/menu/set-2.jpg'],
        'Menu Bến Nghé 3': ['anh/ben-nghe/menu/set-3.jpg'],
        'Menu Bến Nghé 4': ['anh/ben-nghe/menu/set-4.jpg'],
        'Menu Bến Nghé 5': ['anh/ben-nghe/menu/set-5.jpg'],
        'Menu Bến Nghé 6': ['anh/ben-nghe/menu/set-6.jpg'],
        'Menu Bến Nghé 7': ['anh/ben-nghe/menu/set-7-chay.jpg'],
        'Menu Bến Nghé 8': ['anh/ben-nghe/menu/set-8-chay.jpg'],
      },
    },
    'indochina-queen': {   // Indochina Queen
      'Buffet': {
        'Tầng 1': ['anh/indochina-queen/menu/buffet-1.jpg', 'anh/indochina-queen/menu/buffet-2.jpg'],
        'Tầng 2': ['anh/indochina-queen/menu/buffet-1.jpg', 'anh/indochina-queen/menu/buffet-2.jpg'],
        'Tầng 3': ['anh/indochina-queen/menu/buffet-1.jpg', 'anh/indochina-queen/menu/buffet-2.jpg'],
      },
      'Set menu': {
        'INDO7': ['anh/indochina-queen/menu/set-indo7.jpg'],
        'INDO8': ['anh/indochina-queen/menu/set-indo8.jpg'],
        'INDO9': ['anh/indochina-queen/menu/set-indo9.jpg'],
        'INDO10': ['anh/indochina-queen/menu/set-indo10.jpg'],
        'INDO11': ['anh/indochina-queen/menu/set-indo11.jpg'],
        'INDO12': ['anh/indochina-queen/menu/set-indo12.jpg'],
        'INDO13': ['anh/indochina-queen/menu/set-indo13.jpg'],
        'INDO14': ['anh/indochina-queen/menu/set-indo14.jpg'],
        'INDO15': ['anh/indochina-queen/menu/set-indo15.jpg'],
        'INDO16': ['anh/indochina-queen/menu/set-indo16.jpg'],
        'INDO17': ['anh/indochina-queen/menu/set-indo17.jpg'],
      },
    },
    'elite-of-saigon': {   // Elite of Saigon
      'Buffet – Tầng 1': {
        'Buffet': ['anh/elite-of-saigon/menu/buffet-1.jpg', 'anh/elite-of-saigon/menu/buffet-2.jpg'],
      },
      'Set menu – Tầng 2': {
        // Mỗi loại có nhiều thực đơn (Menu 1, 2, 3…): khách bấm xem lần lượt.
        // Theo thư mục Set Menu trên Drive của tàu (Ferb 28/12/2026): Âu 1–3 (Menu Âu 4 ngừng bán), Á 1–3.
        'Menu Âu': ['anh/elite-of-saigon/menu/set-au-1.jpg', 'anh/elite-of-saigon/menu/set-au-2.jpg', 'anh/elite-of-saigon/menu/set-au-3.jpg'],
        'Menu Á': ['anh/elite-of-saigon/menu/set-a-1.jpg', 'anh/elite-of-saigon/menu/set-a-2.jpg', 'anh/elite-of-saigon/menu/set-a-3.jpg'],
        'Menu Việt': ['anh/elite-of-saigon/menu/set-viet-1.jpg', 'anh/elite-of-saigon/menu/set-viet-2.jpg'],
        'Menu Ấn': ['anh/elite-of-saigon/menu/set-an.jpg'],
        'Menu Chay': ['anh/elite-of-saigon/menu/set-chay-viet.jpg', 'anh/elite-of-saigon/menu/set-chay-an.jpg'],
        'Menu Trẻ em': ['anh/elite-of-saigon/menu/set-tre-em.jpg'],
        'Trẻ em không dùng bữa': ['anh/elite-of-saigon/menu/set-tre-em.jpg'],
      },
      // Set chill (Drive 26/12/2026): thực đơn không ghi giá + 2 ảnh khay.
      'Set chill – Tầng 3 (sân thượng)': {
        'Elite Saigon Chill': ['anh/elite-of-saigon/menu/set-chill-1.jpg', 'anh/elite-of-saigon/menu/set-chill-menu.jpg', 'anh/elite-of-saigon/menu/set-chill-2.jpg'],
        'Elite Saigon Chill – Trẻ em dùng bữa': ['anh/elite-of-saigon/menu/set-chill-1.jpg', 'anh/elite-of-saigon/menu/set-chill-menu.jpg', 'anh/elite-of-saigon/menu/set-chill-2.jpg'],
        'Elite Saigon Chill – Trẻ em không dùng bữa': ['anh/elite-of-saigon/menu/set-chill-1.jpg', 'anh/elite-of-saigon/menu/set-chill-menu.jpg', 'anh/elite-of-saigon/menu/set-chill-2.jpg'],
      },
    },
    'saigon-princess': {   // Saigon Princess
      'Set menu': {
        '3 món – Việt Nam': ['anh/saigon-princess/menu/set-3-mon-viet-nam.jpg'],
        '3 món – Quốc tế (bò Nhật)': ['anh/saigon-princess/menu/set-3-mon-quoc-te-bo-nhat.jpg'],
        '3 món – Âu (bò New Zealand)': ['anh/saigon-princess/menu/set-3-mon-au-bo-new-zealand.jpg'],
        '3 món – Á Âu': ['anh/saigon-princess/menu/set-3-mon-a-au.jpg'],
        '4 món – Á Âu (bò New Zealand)': ['anh/saigon-princess/menu/set-4-mon-a-au-bo-new-zealand.jpg'],
        '4 món – Á Âu (bò Nhật)': ['anh/saigon-princess/menu/set-4-mon-a-au-bo-nhat.jpg'],
        '4 món – Việt Nam': ['anh/saigon-princess/menu/set-4-mon-viet-nam.jpg'],
        '4 món – Hải sản': ['anh/saigon-princess/menu/set-4-mon-hai-san.jpg'],
        '5 món – Tinh Hoa': ['anh/saigon-princess/menu/set-5-mon-tinh-hoa.jpg'],
        '5 món – Thanh Vị (bò New Zealand)': ['anh/saigon-princess/menu/set-5-mon-thanh-vi-bo-new-zealand.jpg'],
        '5 món – Thanh Vị (bò Nhật)': ['anh/saigon-princess/menu/set-5-mon-thanh-vi-bo-nhat.jpg'],
        '5 món – Á Âu (bò Nhật)': ['anh/saigon-princess/menu/set-5-mon-a-au-bo-nhat.jpg'],
        '5 món – Hải sản': ['anh/saigon-princess/menu/set-5-mon-hai-san.jpg'],
        '5 món – Á Âu (bò New Zealand)': ['anh/saigon-princess/menu/set-5-mon-a-au-bo-new-zealand.jpg'],
        '5 món – Việt Nam': ['anh/saigon-princess/menu/set-5-mon-viet-nam.jpg'],
        '5 món – Hương Việt': ['anh/saigon-princess/menu/set-5-mon-huong-viet.jpg'],
        '5 món – Chay': ['anh/saigon-princess/menu/set-5-mon-chay.jpg'],
        '4 món – Chay': ['anh/saigon-princess/menu/set-4-mon-chay.jpg'],
        'Trẻ em – Donald': ['anh/saigon-princess/menu/set-tre-em-donald.jpg'],
        'Trẻ em – Pluto': ['anh/saigon-princess/menu/set-tre-em-pluto.jpg'],
      },
    },
    'ben-thanh-princess': {   // Bến Thành Princess
      'Set menu': {
        '3 món – Quốc tế': ['anh/ben-thanh-princess/menu/set-3-mon-quoc-te.jpg'],
        '3 món – Á Âu': ['anh/ben-thanh-princess/menu/set-3-mon-a-au.jpg'],
        '3 món – Âu': ['anh/ben-thanh-princess/menu/set-3-mon-au.jpg'],
        '3 món – Việt Nam': ['anh/ben-thanh-princess/menu/set-3-mon-viet-nam.jpg'],
        '4 món – Á Âu (bò New Zealand)': ['anh/ben-thanh-princess/menu/set-4-mon-a-au-bo-new-zealand.jpg'],
        '4 món – Á Âu (bò Nhật)': ['anh/ben-thanh-princess/menu/set-4-mon-a-au-bo-nhat.jpg'],
        '4 món – Việt Nam': ['anh/ben-thanh-princess/menu/set-4-mon-viet-nam.jpg'],
        '4 món – Hải sản': ['anh/ben-thanh-princess/menu/set-4-mon-hai-san.jpg'],
        '5 món – Mỹ Vị (bò New Zealand)': ['anh/ben-thanh-princess/menu/set-5-mon-my-vi-bo-new-zealand.jpg'],
        '5 món – Mỹ Vị (bò Nhật)': ['anh/ben-thanh-princess/menu/set-5-mon-my-vi-bo-nhat.jpg'],
        '5 món – Á Âu (bò New Zealand)': ['anh/ben-thanh-princess/menu/set-5-mon-a-au-bo-new-zealand.jpg'],
        '5 món – Á Âu (bò Nhật)': ['anh/ben-thanh-princess/menu/set-5-mon-a-au-bo-nhat.jpg'],
        '5 món – Nét Việt': ['anh/ben-thanh-princess/menu/set-5-mon-net-viet.jpg'],
        '5 món – Hải sản': ['anh/ben-thanh-princess/menu/set-5-mon-hai-san.jpg'],
        '5 món – Việt Nam': ['anh/ben-thanh-princess/menu/set-5-mon-viet-nam.jpg'],
        '5 món – Tinh Tế': ['anh/ben-thanh-princess/menu/set-5-mon-tinh-te.jpg'],
        '5 món – Chay': ['anh/ben-thanh-princess/menu/set-5-mon-chay.jpg'],
        '4 món – Chay': ['anh/ben-thanh-princess/menu/set-4-mon-chay.jpg'],
        'Trẻ em – Pluto': ['anh/ben-thanh-princess/menu/set-tre-em-pluto.jpg'],
        'Trẻ em – Donald': ['anh/ben-thanh-princess/menu/set-tre-em-donald.jpg'],
      },
    },
    'stellar-of-saigon': {   // Stellar of Saigon (2 tour: chiều và tối)
      'Set menu – Tour chiều': {
        'Set trà chiều': ['anh/stellar-of-saigon/menu/set-tra-chieu.jpg'],
        'Set trà chiều – Trẻ em': ['anh/stellar-of-saigon/menu/set-tra-chieu-tre-em.jpg'],
        'Set trà chiều – Trẻ em không dùng bữa': ['anh/stellar-of-saigon/menu/set-tra-chieu-tre-em.jpg'],
        'Vé lên tàu': ['anh/stellar-of-saigon/menu/ve-len-tau-chieu.jpg'],
        'Vé lên tàu – Trẻ em': ['anh/stellar-of-saigon/menu/ve-len-tau-chieu-tre-em.jpg'],
        'Vé lên tàu – Trẻ em không dùng bữa': ['anh/stellar-of-saigon/menu/ve-len-tau-chieu-tre-em.jpg'],
      },
      'Set menu – Tour tối': {
        'Menu Âu': ['anh/stellar-of-saigon/menu/set-au-1.jpg', 'anh/stellar-of-saigon/menu/set-au-2.jpg'],
        'Menu Nhật': ['anh/stellar-of-saigon/menu/set-nhat.jpg'],
        'Menu Á': ['anh/stellar-of-saigon/menu/set-a-1.jpg', 'anh/stellar-of-saigon/menu/set-a-2.jpg'],
        'Menu Việt': ['anh/stellar-of-saigon/menu/set-viet-1.jpg', 'anh/stellar-of-saigon/menu/set-viet-2.jpg'],
        'Menu Chay Việt': ['anh/stellar-of-saigon/menu/set-viet-chay.jpg'],
        'Menu Chay Âu': ['anh/stellar-of-saigon/menu/set-au-chay.jpg'],
        'Menu Trẻ em': ['anh/stellar-of-saigon/menu/set-tre-em-1.jpg', 'anh/stellar-of-saigon/menu/set-tre-em-2.jpg'],
        'Menu Trẻ em – không dùng bữa': ['anh/stellar-of-saigon/menu/set-tre-em-1.jpg', 'anh/stellar-of-saigon/menu/set-tre-em-2.jpg'],
        'Vé lên tàu': ['anh/stellar-of-saigon/menu/ve-len-tau.jpg'],
        'Vé lên tàu – Trẻ em': ['anh/stellar-of-saigon/menu/ve-len-tau-tre-em.jpg'],
        'Vé lên tàu – Trẻ em không dùng bữa': ['anh/stellar-of-saigon/menu/ve-len-tau-tre-em.jpg'],
      },
    },
  }
};

if (typeof module !== 'undefined') {
  module.exports = { CAU_HINH: CAU_HINH };
}
