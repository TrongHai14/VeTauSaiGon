var THONG_TIN_WEB = { ten: 'Vé Tàu Sài Gòn' };
var LIEN_HE = {
  soDienThoai: '0948170036', tenNguoiLienHe: 'Ms Nguyên',
  linkGoi: 'tel:0948170036', linkZalo: 'https://zalo.me/0948170036'
};
var DIA_CHI_MAC_DINH = '5 Nguyễn Tất Thành, Phường Xóm Chiếu, Hồ Chí Minh';
var CONG_TY = { ten: 'Công ty TNHH Nguyên Nguyên Global', mst: '0319143429', vaiTro: 'Đại lý chính thức Nguyên Nguyên Travel' };

var CHINH_SACH_TRE_EM_PRINCESS = [
  'Trẻ em dưới 6 tuổi: ăn chung với bố mẹ và được tặng kèm 1 phần soup cho bé. Mỗi người lớn được kèm tối đa 1 bé, bé phát sinh phụ thu 100.000 VND/bé.',
  'Trẻ em từ đủ 6 tuổi đến 11 tuổi: chọn thực đơn Donald Kid hoặc Pluto Kid.',
  'Trẻ em trên 11 tuổi: chọn thực đơn theo chính sách giá người lớn (thực đơn 3 món, 4 món và 5 món). Trường hợp trẻ em trên 11 tuổi và người lớn chọn thực đơn trẻ em (Donald hoặc Pluto) sẽ phụ thu 200.000 VND/khách.',
  'Trẻ em: chọn 1 thực đơn giống nhau hoặc 2 thực đơn trẻ em khác nhau.'
];

// Indochina Star và Indochina Queen dùng chung một chính sách trẻ em.
var CHINH_SACH_TRE_EM_INDOCHINA = [
  'Trẻ em từ 0-4 tuổi (dưới 1m): miễn phí.',
  'Trẻ em từ 5-9 tuổi (từ 1m đến dưới 1,3m): tính 50% giá người lớn.',
  'Từ 10 tuổi (trên 1,3m): tính vé người lớn.'
];

var DANH_SACH_TAU = [
  {
    slug: 'indochina-queen',
    ten: 'Indochina Queen',
    moTaNgan: 'Indochina Queen – Tàu Nữ Hoàng Đông Dương: buffet và set menu trên sông Sài Gòn, đón khách 18h00, tàu chạy 19h45, cập bến 21h15.',
    // Giới thiệu: chỉ còn các điểm nổi bật và phần tổng quan (thongSo); gioiThieu để trống thì không hiện đoạn chữ.
    gioiThieu: '',
    // Tổng quan tàu (mục Giới thiệu và thẻ tàu), theo file "Tổng quan từng tàu.docx".
    thongSo: [
      { nhan: 'Sức chứa', giaTri: 'Tối đa 600 khách' },
      { nhan: 'Kích thước', giaTri: 'Dài 74 m, rộng 13,7 m, vỏ thép' },
      { nhan: 'Số tầng', giaTri: '3 tầng' },
      { nhan: 'Bố trí', giaTri: 'Tầng trệt 120 khách, tầng giữa 220 khách, tầng 3 ngoài trời 190 khách và phòng VIP 70 khách' },
      { nhan: 'Phù hợp', giaTri: 'Ăn tối, sinh nhật, kỷ niệm, hẹn hò, cầu hôn, họp mặt gia đình, tiếp khách, tiệc công ty, YEP (tiệc tất niên), gala dinner, hội nghị' }
    ],
    noiBat: ['Buffet không giới hạn ở 3 tầng', 'Sảnh VIP tầng 3 với 11 set menu', 'Nhạc dân tộc, nhạc Philippines và múa dân tộc'],
    gioChay: { donKhach: '18h00', khoiHanh: '19h45', capBen: '21h15', ghiChu: null },
    diaChi: DIA_CHI_MAC_DINH,
    loTrinh: [
      'Cảng Sài Gòn', 'Bến Nhà Rồng', 'Bến Bạch Đằng', 'Cầu Ba Son',
      'Cầu Tân Thuận (Quận 7)', 'Quay lại Cảng Sài Gòn (nơi đón khách) để trả khách'
    ],
    bangGia: [
      {
        tieuDe: 'Buffet',
        ghiChu: 'Tiệc buffet không giới hạn, giá đã bao gồm VAT.',
        dong: [
          { ten: 'Tầng 1', tenPhu: null, gia: 562000 },
          { ten: 'Tầng 2', tenPhu: null, gia: 616000 },
          { ten: 'Tầng 3', tenPhu: null, gia: 670000 }
        ]
      },
      {
        tieuDe: 'Set menu',
        ghiChu: 'Set menu chỉ phục vụ ở tầng 3 (sảnh VIP).',
        dong: [
          { ten: 'INDO7', tenPhu: null, gia: 723600 },
          { ten: 'INDO8', tenPhu: null, gia: 723600 },
          { ten: 'INDO9', tenPhu: null, gia: 831600 },
          { ten: 'INDO10', tenPhu: null, gia: 831600 },
          { ten: 'INDO11', tenPhu: null, gia: 939600 },
          { ten: 'INDO12', tenPhu: null, gia: 939600 },
          { ten: 'INDO13', tenPhu: null, gia: 1047600 },
          { ten: 'INDO14', tenPhu: null, gia: 1047600 },
          { ten: 'INDO15', tenPhu: null, gia: 1209600 },
          { ten: 'INDO16', tenPhu: null, gia: 1425600 },
          { ten: 'INDO17', tenPhu: null, gia: 1641600 }
        ]
      }
    ],
    khuyenMai: [
      {
        tieuDe: 'Gói trang trí cơ bản',
        noiDung: 'Tặng kèm gói trang trí cơ bản đối với tiệc sinh nhật và kỷ niệm.'
      }
    ],
    chinhSachTreEm: CHINH_SACH_TRE_EM_INDOCHINA,
    giaiTri: [
      'Sảnh tầng 1 và sảnh VIP: nhạc dân tộc và 02 bài múa dân tộc (biểu diễn từ 30-45 phút).',
      'Sảnh tầng 2 và tầng 3: nhạc Philippines và 02 bài múa dân tộc (biểu diễn từ 30-45 phút).',
      'Ban nhạc có thể thay đổi tùy theo tình hình thực tế.'
    ]
  },
  {
    slug: 'indochina-star',
    ten: 'Indochina Star',
    moTaNgan: 'Buffet tối trên du thuyền Indochina Star qua sông Sài Gòn: đón khách 18h00, tàu chạy 19h45, cập bến 21h15, có nhạc và múa dân tộc.',
    // Giới thiệu: chỉ còn các điểm nổi bật và phần tổng quan (thongSo); gioiThieu để trống thì không hiện đoạn chữ.
    gioiThieu: '',
    // Tổng quan tàu (mục Giới thiệu và thẻ tàu), theo file "Tổng quan từng tàu.docx".
    thongSo: [
      { nhan: 'Sức chứa', giaTri: 'Tối đa 368 khách' },
      { nhan: 'Kích thước', giaTri: 'Dài 48,9 m, rộng 12,2 m, vỏ thép' },
      { nhan: 'Số tầng', giaTri: '3 tầng: tầng trệt, tầng giữa, sân thượng' },
      { nhan: 'Điểm nổi bật', giaTri: 'Sân thượng nhìn 360° ra sông Sài Gòn' },
      { nhan: 'Phù hợp', giaTri: 'Ăn tối, sinh nhật, kỷ niệm, hẹn hò, cầu hôn, họp mặt gia đình, tiếp khách, tiệc công ty, YEP (tiệc tất niên), gala dinner, hội nghị' }
    ],
    noiBat: ['Buffet ở tầng 1 và tầng 2, tầng thượng ngắm cảnh', 'Nhạc, múa dân tộc và nhạc Philippines trên boong', 'Ngắm cầu Thủ Thiêm, Landmark 81 về đêm'],
    gioChay: { donKhach: '18h00', khoiHanh: '19h45', capBen: '21h15', ghiChu: null },
    diaChi: DIA_CHI_MAC_DINH,
    loTrinh: ['Cảng Sài Gòn', 'Cầu Thủ Thiêm', 'Landmark 81', 'Cầu Sài Gòn'],
    bangGia: [
      {
        tieuDe: 'Buffet',
        ghiChu: 'Giá đã bao gồm VAT. Tầng 3 là tầng thượng để khách ngắm cảnh khi lên tàu.',
        dong: [
          { ten: 'Tầng 1', tenPhu: null, gia: 616000 },
          { ten: 'Tầng 2', tenPhu: null, gia: 670000 }
        ]
      }
    ],
    khuyenMai: [
      {
        tieuDe: 'Gói trang trí cơ bản',
        noiDung: 'Tặng kèm gói trang trí cơ bản đối với tiệc sinh nhật và kỷ niệm.'
      }
    ],
    chinhSachTreEm: CHINH_SACH_TRE_EM_INDOCHINA,
    giaiTri: [
      'Tầng 1: nhạc dân tộc và 2 bài múa dân tộc.',
      'Tầng 2: nhạc dân tộc và 2 bài múa dân tộc.',
      'Boong tàu: nhạc Philippines sôi động.'
    ]
  },
  {
    // ===== TẠM ẨN TÀU BẾN NGHÉ (đang bảo trì, Ferb 25/12/2026) =====
    // Muốn HIỆN LẠI tàu: xóa đúng 1 dòng "tamAn: true," ngay bên dưới, rồi chạy node cong-cu/tao-trang.js.
    tamAn: true,
    slug: 'ben-nghe',
    ten: 'Bến Nghé',
    moTaNgan: 'Du thuyền Bến Nghé ăn tối buffet và set menu trên sông Sài Gòn: đón khách 17h15, khởi hành 20h00, cập bến 21h30, nhạc sống hằng đêm.',
    // Giới thiệu: chỉ còn các điểm nổi bật và phần tổng quan (thongSo); gioiThieu để trống thì không hiện đoạn chữ.
    gioiThieu: '',
    // Tổng quan tàu (mục Giới thiệu và thẻ tàu), theo file "Tổng quan từng tàu.docx".
    thongSo: [
      { nhan: 'Sức chứa', giaTri: 'Tối đa 1.000 khách' },
      { nhan: 'Kích thước', giaTri: 'Dài 67,3 m, rộng 16,3 m' },
      { nhan: 'Số tầng', giaTri: '4 tầng' },
      { nhan: 'Đại sảnh', giaTri: '2 sảnh ở tầng 2 và tầng 3, mỗi sảnh khoảng 400 khách, có sân khấu, âm thanh, màn hình LED' },
      { nhan: 'Phòng VIP', giaTri: '12 phòng ở tầng 1, 10–24 khách/phòng' },
      { nhan: 'Phù hợp', giaTri: 'Ăn tối, sinh nhật, kỷ niệm, hẹn hò, cầu hôn, họp mặt gia đình, tiếp khách, tiệc công ty, YEP (tiệc tất niên), gala dinner, hội nghị' }
    ],
    noiBat: ['Lên tàu sớm, dùng bữa từ 19h00', 'Nhạc sống hằng đêm từ 19h đến 21h15', 'Cuối tuần có belly dance hoặc múa cổ trang'],
    moTaGia: 'Set menu từ 469.000đ · Buffet 733.320đ',
    gioChay: {
      donKhach: '17h15', khoiHanh: '20h00', capBen: '21h30',
      ghiChu: 'Quý khách chỉ cần có mặt trước 20h00. Từ 19h00 đến 20h00 quý khách đã có thể dùng dịch vụ trên tàu (ăn uống, nghe nhạc…) trong lúc tàu chưa khởi hành.'
    },
    diaChi: DIA_CHI_MAC_DINH,
    loTrinh: [
      'Cảng Sài Gòn (đường Nguyễn Tất Thành, cạnh Bến Nhà Rồng)',
      'Cảng Bến Nghé', 'Cầu Tân Thuận', 'Đảo Kim Cương', 'Cảng Sài Gòn'
    ],
    bangGia: [
      {
        tieuDe: 'Buffet',
        ghiChu: 'Đã bao gồm VAT và vé lên tàu, chưa bao gồm nước uống.',
        dong: [{ ten: 'Buffet', tenPhu: null, gia: 733320 }]
      },
      {
        // Theo ảnh thực đơn Bến Nghé (giá / khách). Ảnh từng set: anhThucDon['ben-nghe']['Set menu'] trong js/cau-hinh.js.
        tieuDe: 'Set menu',
        ghiChu: 'Giá / khách. Mỗi set có tặng tráng miệng, trà đá hoặc nước lọc, khăn lạnh.',
        dong: [
          { ten: 'Menu Bến Nghé 1', tenPhu: null, gia: 469000 },
          { ten: 'Menu Bến Nghé 2', tenPhu: null, gia: 469000 },
          { ten: 'Menu Bến Nghé 3', tenPhu: null, gia: 579000 },
          { ten: 'Menu Bến Nghé 4', tenPhu: null, gia: 579000 },
          { ten: 'Menu Bến Nghé 5', tenPhu: null, gia: 689000 },
          { ten: 'Menu Bến Nghé 6', tenPhu: null, gia: 689000 },
          { ten: 'Menu Bến Nghé 7', tenPhu: 'Chay', gia: 469000 },
          { ten: 'Menu Bến Nghé 8', tenPhu: 'Chay', gia: 579000 }
        ]
      }
    ],
    khuyenMai: [
      {
        tieuDe: 'Gói trang trí cơ bản',
        noiDung: 'Tặng kèm gói trang trí cơ bản đối với tiệc sinh nhật và kỷ niệm.'
      }
    ],
    chinhSachTreEm: [
      'Trẻ em từ 9 tuổi trở lên: tính 1 suất như người lớn.',
      'Trẻ em từ 4 – 8 tuổi: tính 50% = ½ suất.',
      'Trẻ em dưới 4 tuổi: nếu đặt ăn tính 50% = ½ suất, nếu không đặt thì xếp ghế, trẻ ăn cùng gia đình.',
      'Đối với nhóm khách có quá nhiều trẻ em thì phải cân đối lại cho đủ khẩu phần.'
    ],
    giaiTri: [
      'Chương trình nhạc sống hằng đêm từ 19h đến 21h15.',
      'Cuối tuần (thứ sáu đến chủ nhật) có thêm belly dance hoặc múa cổ trang.',
      'Riêng tầng thượng cuối tuần đang thử nghiệm DJ.'
    ]
  },
  {
    slug: 'elite-of-saigon',
    ten: 'Elite of Saigon',
    moTaNgan: 'Elite of Saigon: buffet, set menu và set chill trên du thuyền sông Sài Gòn, có live band, DJ, hồ bơi và pháo hoa cuối tuần.',
    // Giới thiệu: chỉ còn các điểm nổi bật và phần tổng quan (thongSo); gioiThieu để trống thì không hiện đoạn chữ.
    gioiThieu: '',
    // Tổng quan tàu (mục Giới thiệu và thẻ tàu), theo file "Tổng quan từng tàu.docx".
    thongSo: [
      { nhan: 'Sức chứa', giaTri: 'Tối đa 500 khách' },
      { nhan: 'Kích thước', giaTri: 'Dài 75 m, rộng 13,9 m, cao 11,5 m' },
      { nhan: 'Số tầng', giaTri: '3 tầng' },
      { nhan: 'Vận hành', giaTri: '2 động cơ Hyundai, chạy êm và ổn định' },
      { nhan: 'Phù hợp', giaTri: 'Ăn tối, sinh nhật, kỷ niệm, hẹn hò, cầu hôn, họp mặt gia đình, tiếp khách, tiệc công ty, YEP (tiệc tất niên), gala dinner, hội nghị' }
    ],
    noiBat: ['Buffet, set menu và set chill theo từng tầng', 'Live band hằng đêm, DJ và dancer từ thứ 5 đến chủ nhật', 'Mid-week Chill thứ 3 và thứ 5: tặng 2 bia + nachos'],
    gioChay: { donKhach: '18h00', khoiHanh: '19h30', capBen: '21h30', ghiChu: null },
    diaChi: DIA_CHI_MAC_DINH,
    loTrinh: [
      'Bến Nhà Rồng', 'Bến Bạch Đằng', 'Công viên Thủ Đức', 'Cầu Ba Son',
      'Cầu Thủ Thiêm', 'Landmark 81', 'Quay lại Bến Nhà Rồng'
    ],
    bangGia: [
      {
        tieuDe: 'Buffet – Tầng 1',
        ghiChu: 'Giá đã bao gồm VAT và phí dịch vụ. Chưa bao gồm đồ uống và chi phí cá nhân khác.',
        dong: [{ ten: 'Buffet', tenPhu: null, gia: 2189000 }]
      },
      {
        tieuDe: 'Set menu – Tầng 2',
        ghiChu: 'Giá đã bao gồm VAT và phí dịch vụ. Chưa bao gồm đồ uống và chi phí cá nhân khác.',
        dong: [
          { ten: 'Menu Âu', tenPhu: null, gia: 2519000 },
          { ten: 'Menu Á', tenPhu: null, gia: 2299000 },
          { ten: 'Menu Việt', tenPhu: null, gia: 2299000 },
          { ten: 'Menu Ấn', tenPhu: null, gia: 2299000 },
          { ten: 'Menu Chay', tenPhu: 'Việt/Ấn chay', gia: 1969000 },
          { ten: 'Menu Trẻ em', tenPhu: '4 – dưới 11 tuổi, dùng bữa', gia: 1749000 },
          // Trẻ 4 – dưới 11 tuổi không dùng bữa: 50% set Trẻ em (chính sách trẻ em Elite).
          { ten: 'Trẻ em không dùng bữa', tenPhu: '4 – dưới 11 tuổi (50% set Trẻ em)', gia: 874500 }
        ]
      },
      {
        tieuDe: 'Set chill – Tầng 3 (sân thượng)',
        ghiChu: 'Elite Saigon Chill trên sân thượng tầng 3, giá đã bao gồm VAT và phí dịch vụ. Gồm: 2 lon bia Heineken 300ml (đổi được sang 2 nước khác giá tương đương); nho, ô liu, táo; bánh mì, thịt nguội, phô mai dây, xúc xích, salami; bánh quy, hạt điều, nho khô, hạnh nhân. Trẻ em dưới 4 tuổi: miễn phí 01 bé khi đi kèm đủ 02 người lớn. Phụ thu lễ, Tết như buffet và set menu.',
        dong: [
          { ten: 'Elite Saigon Chill', tenPhu: null, gia: 988000 },
          { ten: 'Elite Saigon Chill – Trẻ em dùng bữa', tenPhu: '4 đến dưới 11 tuổi, 85%', gia: 839800 },
          { ten: 'Elite Saigon Chill – Trẻ em không dùng bữa', tenPhu: '50%', gia: 494000 }
        ]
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
    khuyenMai: [
      {
        tieuDe: 'Mid-week Chill',
        noiDung: 'Chỉ thứ 3 và thứ 5: tặng 2 bia + nachos (bò hoặc gà), áp dụng kèm buffet hoặc set menu.'
      },
      {
        tieuDe: 'Gói trang trí cơ bản',
        noiDung: 'Tặng kèm gói trang trí cơ bản đối với tiệc sinh nhật và kỷ niệm.'
      }
    ],
    chinhSachTreEm: [
      'Buffet: dưới 4 tuổi miễn phí 01 trẻ em khi đi kèm đủ 02 người lớn. Các trẻ em dưới 4 tuổi không đi kèm đủ 2 người lớn, hoặc từ 4 đến dưới 11 tuổi: 50% của một người lớn.',
      'Set menu: dưới 4 tuổi miễn phí 01 trẻ em khi đi kèm đủ 02 người lớn. Các trẻ em dưới 4 tuổi không đi kèm đủ 2 người lớn, hoặc từ 4 đến dưới 11 tuổi: nếu dùng bữa thì tính đủ set Trẻ em, nếu không dùng bữa thì tính 50% set Trẻ em.',
      'Set chill: dưới 4 tuổi miễn phí 01 trẻ em khi đi kèm đủ 02 người lớn. Các trẻ em dưới 4 tuổi không đi kèm đủ 2 người lớn, hoặc từ 4 đến dưới 11 tuổi: nếu dùng bữa thì tính 85% của một người lớn, nếu không dùng bữa thì tính 50% của một người lớn.'
    ],
    giaiTri: [
      'Thứ 2 – Thứ 3 – Thứ 4 hằng tuần: band nhạc biểu diễn live, múa cổ phong (không có dancer, không có DJ).',
      'Thứ 5 – Thứ 6 – Thứ 7 – Chủ nhật: band nhạc biểu diễn live, dancer và DJ.'
    ]
  },
  {
    slug: 'saigon-princess',
    ten: 'Saigon Princess',
    moTaNgan: 'Saigon Princess: du thuyền ăn tối set menu 3, 4, 5 món trên sông Sài Gòn, đón khách 18h00, tàu chạy 19h30, cập bến 21h30.',
    // Giới thiệu: chỉ còn các điểm nổi bật và phần tổng quan (thongSo); gioiThieu để trống thì không hiện đoạn chữ.
    gioiThieu: '',
    // Tổng quan tàu (mục Giới thiệu và thẻ tàu), theo file "Tổng quan từng tàu.docx".
    thongSo: [
      { nhan: 'Sức chứa', giaTri: 'Tối đa 250 khách mỗi chuyến' },
      { nhan: 'Số tầng', giaTri: '3 tầng' },
      { nhan: 'Tầng trệt', giaTri: 'Sảnh Thủ Thiêm, 100 khách' },
      { nhan: 'Tầng giữa', giaTri: 'Sảnh Bến Thành 78 khách, sảnh Nhà Bè 38 khách' },
      { nhan: 'Sân thượng', giaTri: 'Sundeck ngoài trời, ngắm hoàng hôn và thành phố về đêm' },
      { nhan: 'Phù hợp', giaTri: 'Ăn tối, sinh nhật, kỷ niệm, hẹn hò, cầu hôn, họp mặt gia đình, tiếp khách, tiệc công ty, YEP (tiệc tất niên), gala dinner, hội nghị' }
    ],
    noiBat: ['20 set menu 3, 4, 5 món', 'Band nhạc Philippines, ảo thuật, violin', 'Tặng trang trí tiệc sinh nhật, kỷ niệm'],
    gioChay: { donKhach: '18h00', khoiHanh: '19h30', capBen: '21h30', ghiChu: null },
    diaChi: DIA_CHI_MAC_DINH,
    loTrinh: [
      'Cảng Sài Gòn', 'Bến Nhà Rồng', 'Bến Bạch Đằng', 'Landmark 81',
      'Cảng Khánh Hội', 'Bến Nghé', 'Cảng Sài Gòn'
    ],
    bangGia: [
      {
        tieuDe: 'Set menu',
        ghiChu: 'Giá đã bao gồm thuế, phí phục vụ và vé lên tàu.',
        dong: [
          { ten: '3 món – Việt Nam', tenPhu: 'Vietnamese', gia: 980000 },
          { ten: '3 món – Quốc tế (bò Nhật)', tenPhu: 'International', gia: 980000 },
          { ten: '3 món – Âu (bò New Zealand)', tenPhu: 'Western', gia: 1200000 },
          { ten: '3 món – Á Âu', tenPhu: 'Fusion', gia: 980000 },
          { ten: '4 món – Á Âu (bò New Zealand)', tenPhu: 'Fusion', gia: 1350000 },
          { ten: '4 món – Á Âu (bò Nhật)', tenPhu: 'Fusion', gia: 1350000 },
          { ten: '4 món – Việt Nam', tenPhu: 'Vietnamese', gia: 1350000 },
          { ten: '4 món – Hải sản', tenPhu: 'Seafood', gia: 1350000 },
          { ten: '5 món – Tinh Hoa', tenPhu: 'Essence', gia: 1880000 },
          { ten: '5 món – Thanh Vị (bò New Zealand)', tenPhu: 'Delicate', gia: 1880000 },
          { ten: '5 món – Thanh Vị (bò Nhật)', tenPhu: 'Delicate', gia: 1880000 },
          { ten: '5 món – Á Âu (bò Nhật)', tenPhu: 'Fusion', gia: 1880000 },
          { ten: '5 món – Hải sản', tenPhu: 'Seafood', gia: 1880000 },
          { ten: '5 món – Á Âu (bò New Zealand)', tenPhu: 'Fusion', gia: 1880000 },
          { ten: '5 món – Việt Nam', tenPhu: 'Vietnamese', gia: 1650000 },
          { ten: '5 món – Hương Việt', tenPhu: 'Vietnamese Delights', gia: 1650000 },
          { ten: '5 món – Chay', tenPhu: 'Vegetarian', gia: 1250000 },
          { ten: '4 món – Chay', tenPhu: 'Vegetarian', gia: 950000 },
          { ten: 'Trẻ em – Donald', tenPhu: 'Kid\'s menu', gia: 850000 },
          { ten: 'Trẻ em – Pluto', tenPhu: 'Kid\'s menu', gia: 850000 }
        ]
      }
    ],
    khuyenMai: [
      {
        tieuDe: 'Gói trang trí cơ bản',
        noiDung: 'Tặng kèm gói trang trí cơ bản đối với tiệc sinh nhật và kỷ niệm.'
      }
    ],
    chinhSachTreEm: CHINH_SACH_TRE_EM_PRINCESS,
    giaiTri: [
      'Chương trình giải trí theo ngày: band nhạc Philippines biểu diễn từ 15-30 phút tại mỗi sảnh ăn tối, ảo thuật, violin… tùy ngày.'
    ]
  },
  {
    slug: 'ben-thanh-princess',
    ten: 'Bến Thành Princess',
    moTaNgan: 'Bến Thành Princess: du thuyền ăn tối set menu 3, 4, 5 món trên sông Sài Gòn, đón khách 18h00, tàu chạy 19h30, cập bến 21h30.',
    // Giới thiệu: chỉ còn các điểm nổi bật và phần tổng quan (thongSo); gioiThieu để trống thì không hiện đoạn chữ.
    gioiThieu: '',
    // Tổng quan tàu (mục Giới thiệu và thẻ tàu), theo file "Tổng quan từng tàu.docx".
    thongSo: [
      { nhan: 'Sức chứa', giaTri: 'Tối đa 350 khách' },
      { nhan: 'Số tầng', giaTri: '3 tầng' },
      { nhan: 'Phòng VIP', giaTri: '18 phòng riêng: 14 phòng 12 khách, 4 phòng 10 khách' },
      { nhan: 'Sảnh tiệc chính', giaTri: 'Khoảng 70 khách' },
      { nhan: 'Panorama Lounge', giaTri: 'Nhóm khoảng 60 khách' },
      { nhan: 'Phù hợp', giaTri: 'Ăn tối, sinh nhật, kỷ niệm, hẹn hò, cầu hôn, họp mặt gia đình, tiếp khách, tiệc công ty, YEP (tiệc tất niên), gala dinner, hội nghị' }
    ],
    noiBat: ['20 set menu, có trà hoặc cà phê sau món chính', 'Live band quốc tế và Việt Nam', 'Ảo thuật tại bàn hằng ngày'],
    gioChay: { donKhach: '18h00', khoiHanh: '19h30', capBen: '21h30', ghiChu: null },
    diaChi: DIA_CHI_MAC_DINH,
    loTrinh: [
      'Cảng Sài Gòn', 'Bến Cảng Nhà Rồng', 'Tòa nhà Vietcombank', 'Cầu Ba Son',
      'Vinhomes Central Park', 'Cầu Thủ Thiêm', 'Landmark 81'
    ],
    bangGia: [
      {
        tieuDe: 'Set menu',
        ghiChu: 'Giá đã bao gồm thuế, phí phục vụ và vé lên tàu. Đã bao gồm 1 ly trà hoặc cà phê sau món chính, không bao gồm các loại thức uống khác.',
        dong: [
          { ten: '3 món – Quốc tế', tenPhu: 'International', gia: 980000 },
          { ten: '3 món – Á Âu', tenPhu: 'Fusion', gia: 980000 },
          { ten: '3 món – Âu', tenPhu: 'Western', gia: 1200000 },
          { ten: '3 món – Việt Nam', tenPhu: 'Vietnamese', gia: 980000 },
          { ten: '4 món – Á Âu (bò New Zealand)', tenPhu: 'Fusion', gia: 1350000 },
          { ten: '4 món – Á Âu (bò Nhật)', tenPhu: 'Fusion', gia: 1350000 },
          { ten: '4 món – Việt Nam', tenPhu: 'Vietnamese', gia: 1350000 },
          { ten: '4 món – Hải sản', tenPhu: 'Seafood', gia: 1350000 },
          { ten: '5 món – Mỹ Vị (bò New Zealand)', tenPhu: 'Delicacy', gia: 1880000 },
          { ten: '5 món – Mỹ Vị (bò Nhật)', tenPhu: 'Delicacy', gia: 1880000 },
          { ten: '5 món – Á Âu (bò New Zealand)', tenPhu: 'Fusion', gia: 1880000 },
          { ten: '5 món – Á Âu (bò Nhật)', tenPhu: 'Fusion', gia: 1880000 },
          { ten: '5 món – Nét Việt', tenPhu: 'Soul of Vietnam', gia: 1650000 },
          { ten: '5 món – Hải sản', tenPhu: 'Seafood', gia: 1880000 },
          { ten: '5 món – Việt Nam', tenPhu: 'Vietnamese', gia: 1650000 },
          { ten: '5 món – Tinh Tế', tenPhu: 'Subtle Choices', gia: 1880000 },
          { ten: '5 món – Chay', tenPhu: 'Vegetarian', gia: 1250000 },
          { ten: '4 món – Chay', tenPhu: 'Vegetarian', gia: 950000 },
          { ten: 'Trẻ em – Pluto', tenPhu: 'Kid\'s menu', gia: 850000 },
          { ten: 'Trẻ em – Donald', tenPhu: 'Kid\'s menu', gia: 850000 }
        ]
      }
    ],
    khuyenMai: [
      {
        tieuDe: 'Gói trang trí cơ bản',
        noiDung: 'Tặng kèm gói trang trí cơ bản đối với tiệc sinh nhật và kỷ niệm.'
      }
    ],
    chinhSachTreEm: CHINH_SACH_TRE_EM_PRINCESS,
    giaiTri: [
      'Ban nhạc Việt Nam (Live band): thứ 4 và thứ 7 hằng tuần.',
      'Ban nhạc quốc tế (International live band): hằng ngày, trừ thứ 4 và thứ 7.',
      'Ảo thuật tại bàn (Close-up magic): hằng ngày.'
    ]
  },
  {
    // Stellar of Saigon (theo bảng giá hợp đồng 2026 trong thư mục Drive "STELLAR OF SAIGON - SALES KIT - TA").
    // Năm 2027 giữ nguyên giá như 2026 (Ferb, 24/12/2026).
    // Một tàu, 2 tour: bảng "Set menu – Tour tối" và "Set menu – Tour chiều". Bảng có gioChay riêng thì đơn chọn món ở bảng đó
    // dùng giờ đón/khởi hành của bảng (phiếu, Chi tiết đơn, giờ khóa chuyển khoản). Một đơn chỉ được chọn 1 tour.
    slug: 'stellar-of-saigon',
    ten: 'Stellar of Saigon',
    moTaNgan: 'Stellar of Saigon: tour chiều trà chiều ngắm hoàng hôn (17h00) và tour tối set menu Âu, Nhật, Á, Việt, chay (19h45) trên sông Sài Gòn.',
    gioiThieu: '',
    // Thông số theo bản vẽ bố trí chung (thư mục LAYOUT). Sức chứa chưa có trong tài liệu.
    thongSo: [
      { nhan: 'Sức chứa', giaTri: 'Đang cập nhật' },
      { nhan: 'Kích thước', giaTri: 'Dài 39,5 m, rộng 7,5 m' },
      { nhan: 'Số tầng', giaTri: '3 tầng: nhà hàng tầng 1, nhà hàng tầng 2 có quầy bar, sân thượng có sân khấu và bể sục Jacuzzi' },
      { nhan: 'Hải trình mỗi ngày', giaTri: 'Tour chiều 17h00 – 18h00 và tour tối 19h45 – 21h45' },
      { nhan: 'Phù hợp', giaTri: 'Ăn tối, sinh nhật, kỷ niệm, hẹn hò, cầu hôn, họp mặt gia đình, tiếp khách' }
    ],
    noiBat: ['2 tour mỗi ngày: trà chiều ngắm hoàng hôn và dạ tiệc tối', 'Set menu Âu, Nhật, Á, Việt và chay', 'Nhạc sống piano, guitar, violin ở tầng thượng, bể sục Jacuzzi'],
    gioChay: {
      donKhach: '18h30', khoiHanh: '19h45', capBen: '21h45',
      ghiChu: 'Giờ trên là tour tối. Tour chiều The Stellar Sunset: đón khách 16h00, tàu chạy 17h00, cập bến 18h00.'
    },
    diaChi: DIA_CHI_MAC_DINH,
    loTrinh: [
      'Cảng Khánh Hội', 'Bến Nhà Rồng', 'Bến Bạch Đằng', 'Công viên Thủ Đức',
      'Cầu Ba Son', 'Cầu Thủ Thiêm', 'Landmark 81', 'Quay lại Cảng Khánh Hội'
    ],
    bangGia: [
      {
        tieuDe: 'Set menu – Tour chiều',
        gioChay: { donKhach: '16h00', khoiHanh: '17h00', capBen: '18h00' },
        ghiChu: 'The Stellar Sunset: đón khách 16h00, tàu chạy 17h00, cập bến 18h00. Giá đã bao gồm VAT và phí dịch vụ. Chưa bao gồm đồ uống và chi phí cá nhân khác. Phụ thu 20% các ngày lễ (01/01, Giỗ Tổ Hùng Vương 10/03 âm lịch, 30/04, 01/05, 02/09 và 03/09, 24/11, 31/12) và 30% các ngày nghỉ Tết Nguyên Đán; web tự cộng khi khách chọn ngày đó. Thời gian áp dụng phụ thu Tết sẽ được hãng tàu cập nhật khi có lịch nghỉ chính thức.',
        dong: [
          { ten: 'Set trà chiều', tenPhu: 'The Stellar Sunset', gia: 980000 },
          // Chính sách trẻ em Stellar Ferb chốt 29/12/2026: set trà chiều và vé lên tàu – dùng bữa 85%, không dùng bữa 50% của một người lớn.
          { ten: 'Set trà chiều – Trẻ em', tenPhu: '4 – dưới 11 tuổi, dùng bữa (85%)', gia: 833000 },
          // Ferb 30/12/2026: bỏ dòng "Set trà chiều – Trẻ em không dùng bữa"; bé dưới 4 tuổi vượt quy định web vẫn tự cộng 490.000.
          { ten: 'Vé lên tàu', tenPhu: 'Không dùng bữa, kèm 1 lon bia, nước ngọt hoặc 1 chai nước suối', gia: 690000 },
          { ten: 'Vé lên tàu – Trẻ em', tenPhu: '4 – dưới 11 tuổi, kèm 1 lon nước ngọt hoặc 1 chai nước suối (85%)', gia: 586500 },
          { ten: 'Vé lên tàu – Trẻ em không dùng bữa', tenPhu: '4 – dưới 11 tuổi, không dùng bữa (50%)', gia: 345000 }
        ]
      },
      {
        tieuDe: 'Set menu – Tour tối',
        gioChay: { donKhach: '18h30', khoiHanh: '19h45', capBen: '21h45' },
        ghiChu: 'Dạ tiệc tối: đón khách 18h30, tàu chạy 19h45, cập bến 21h45. Giá đã bao gồm VAT và phí dịch vụ. Chưa bao gồm đồ uống và chi phí cá nhân khác. Phụ thu 20% các ngày lễ (01/01, Giỗ Tổ Hùng Vương 10/03 âm lịch, 30/04, 01/05, 02/09 và 03/09, 24/11, 31/12) và 30% các ngày nghỉ Tết Nguyên Đán; web tự cộng khi khách chọn ngày đó. Thời gian áp dụng phụ thu Tết sẽ được hãng tàu cập nhật khi có lịch nghỉ chính thức.',
        dong: [
          { ten: 'Menu Âu', tenPhu: 'Western', gia: 2190000 },
          { ten: 'Menu Nhật', tenPhu: 'Japanese', gia: 2190000 },
          { ten: 'Menu Á', tenPhu: 'Asean', gia: 1990000 },
          { ten: 'Menu Việt', tenPhu: 'Vietnamese', gia: 1990000 },
          { ten: 'Menu Chay Việt', tenPhu: 'Vietnamese vegetarian', gia: 1790000 },
          { ten: 'Menu Chay Âu', tenPhu: 'Western vegetarian', gia: 1790000 },
          // Ferb chốt 29/12/2026: set menu tối – dùng bữa tính đủ set Trẻ em, không dùng bữa 50% set Trẻ em.
          { ten: 'Menu Trẻ em', tenPhu: 'Dùng bữa (đủ giá set Trẻ em)', gia: 1590000 },
          // Ferb 30/12/2026 12:54: giữ dòng không dùng bữa 50% set Trẻ em, không có ảnh thực đơn.
          { ten: 'Menu Trẻ em – không dùng bữa', tenPhu: '4 – dưới 11 tuổi, không dùng bữa (50% set Trẻ em)', gia: 795000 }
          // Ferb 29/12/2026: tour tối chỉ bán set menu, không có vé lên tàu (vé lên tàu chỉ ở tour chiều).
        ]
      }
    ],
    khuyenMai: [
      {
        tieuDe: 'Bánh và hoa dịp đặc biệt',
        noiDung: 'Tặng bánh và hoa cho dịp sinh nhật, cầu hôn và kỷ niệm ngày cưới.'
      }
    ],
    // Ferb chốt 29/12/2026.
    chinhSachTreEm: [
      'Tour chiều (set trà chiều The Stellar Sunset và vé lên tàu) – dưới 4 tuổi: miễn phí 01 trẻ em khi đi kèm đủ 02 người lớn.',
      'Tour chiều (set trà chiều và vé lên tàu) – trẻ em dưới 4 tuổi không đi kèm đủ 2 người lớn, hoặc từ 4 đến dưới 11 tuổi: nếu dùng bữa 85% của một người lớn; nếu không dùng bữa 50% của một người lớn.',
      'Tour tối (set menu) – dưới 4 tuổi: miễn phí 01 trẻ em khi đi kèm đủ 02 người lớn.',
      'Tour tối (set menu) – trẻ em dưới 4 tuổi không đi kèm đủ 2 người lớn, hoặc từ 4 đến dưới 11 tuổi: nếu dùng bữa tính đủ giá set Trẻ em; nếu không dùng bữa 50% set Trẻ em.',
      'Trẻ em từ 11 tuổi trở lên: tính giá người lớn.'
    ],
    giaiTri: [
      'Nhạc sống piano, guitar, violin tại tầng thượng.',
      'Bể sục Jacuzzi trên tàu.',
      'Nước ép trái cây chào đón khi lên tàu.'
    ]
  }
];
// Ô đếm trẻ em ở trang đặt chỗ, theo từng tàu và từng loại (buffet / setMenu).
// mienPhi: nhãn ô trẻ miễn phí. nuaGia: nhãn ô trẻ tính 50% giá (null = tàu không tính kiểu 50% cho loại này).
// ghiChu: dòng nhắc thêm dưới ô đếm.
// beMienPhiMoiNguoiLon: số bé miễn phí tối đa cho mỗi người lớn (không ghi = quy định chung 2 người lớn kèm 1 bé).
// phuThuBeVuot: phụ thu cố định cho mỗi bé miễn phí vượt giới hạn (VND); không ghi = Ms Nguyên báo phụ phí sau.
// treEm50VuotTinhNguoiLon: true = mỗi 2 người lớn chỉ kèm 1 trẻ tính 50%, trẻ 50% thứ 2 trở đi tính giá người lớn.
// canhBaoTongTre: true = 2 người lớn chỉ được kèm 1 trẻ em (tính cả trẻ mua vé và bé miễn phí); vượt thì báo phụ phí bổ sung.
// Phụ thu ngày lễ, Tết tự cộng vào đơn (Ferb 26/12/2026: ghi rõ để khách biết vì sao giá ngày đó tăng).
// Theo bảng giá của tàu: Elite of Saigon 2027 và Stellar of Saigon phụ thu 20% ngày lễ, 30% các ngày nghỉ Tết Nguyên Đán.
// Ngày lễ dương lịch có sẵn; Giỗ Tổ Hùng Vương và Tết Nguyên Đán phải ghi theo từng năm (Tết 2027 theo lịch nghỉ của Bộ Nội vụ: 04 – 10/02/2027).
// Thêm năm mới: thêm ngày vào NGAY_LE_RIENG. Ngày đã có "giá đặc biệt" trong Google Sheet thì không tự cộng nữa.
var PHU_THU_LE = {
  tau: { 'elite-of-saigon': '2027-01-01', 'stellar-of-saigon': '2026-01-01' },   // slug: áp dụng từ ngày
  phanTramLe: 20,
  phanTramTet: 30,
  ngayLeHangNam: { '01-01': 'Tết Dương lịch', '04-30': 'Ngày Giải phóng miền Nam', '05-01': 'Quốc tế Lao động',
    '09-02': 'Quốc khánh', '09-03': 'Quốc khánh', '11-24': 'Ngày Văn hoá Việt Nam', '12-31': 'Đêm Giao thừa dương lịch' },
  ngayLeRieng: { '2027-04-16': 'Giỗ Tổ Hùng Vương' },
  tet: [{ tu: '2027-02-04', den: '2027-02-10' }]
};
// Ngày tàu có thể đổi thực đơn, giá, giờ chạy so với ngày thường (không có % phụ thu cố định).
// Nguồn Drive: hợp đồng 2026 của Saigon Princess, Bến Thành Princess (30/04, 01/05, 02/09, 24/12, 31/12);
// phụ lục 2027 của 2 tàu, mục 2.5 (ngày Lễ, Tết, Giáng sinh, Giao thừa: báo trước 15 ngày);
// bảng giá Bến Thành Princess 01–02/2027 (ngày 14/02/2027). Năm mới: thêm ngày Tết vào PHU_THU_LE.tet.
var NGAY_DAC_BIET = {
  tau: ['saigon-princess', 'ben-thanh-princess'],
  hangNam: { '01-01': 'Tết Dương lịch', '04-30': 'Ngày Giải phóng miền Nam', '05-01': 'Quốc tế Lao động',
    '09-02': 'Quốc khánh', '12-24': 'Đêm Giáng sinh', '12-31': 'Đêm Giao thừa dương lịch' },
  rieng: { 'ben-thanh-princess': { '2027-02-14': 'Lễ Tình nhân (Valentine)' } }
};
function ngayDacBietCuaNgay(slug, ngay) {
  if (NGAY_DAC_BIET.tau.indexOf(slug) < 0 || typeof ngay !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(ngay)) return null;
  for (var i = 0; i < PHU_THU_LE.tet.length; i++) {
    if (ngay >= PHU_THU_LE.tet[i].tu && ngay <= PHU_THU_LE.tet[i].den) return 'Tết Nguyên Đán';
  }
  return (NGAY_DAC_BIET.rieng[slug] || {})[ngay] || NGAY_DAC_BIET.hangNam[ngay.slice(5)] || null;
}
// { phanTram, ten } nếu ngày đó tàu có phụ thu, không thì null.
function phuThuLeCuaNgay(slug, ngay) {
  var tu = PHU_THU_LE.tau[slug];
  if (!tu || typeof ngay !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(ngay) || ngay < tu) return null;
  for (var i = 0; i < PHU_THU_LE.tet.length; i++) {
    if (ngay >= PHU_THU_LE.tet[i].tu && ngay <= PHU_THU_LE.tet[i].den) return { phanTram: PHU_THU_LE.phanTramTet, ten: 'Tết Nguyên Đán' };
  }
  var ten = PHU_THU_LE.ngayLeRieng[ngay] || PHU_THU_LE.ngayLeHangNam[ngay.slice(5)];
  return ten ? { phanTram: PHU_THU_LE.phanTramLe, ten: ten } : null;
}

// Chính sách riêng của tàu theo bảng giá hợp đồng của hãng (chỉ phần dành cho khách), hiện ở mục "Điều kiện vé và chính sách" trang tàu.
// Ferb 28/12/2026: mỗi tàu một mục chính sách riêng, đúng tài liệu của tàu; tài liệu không nói thì không ghi.
var NGAY_LE_PHU_THU_CHU = 'Tết Dương lịch (01/01), Giỗ Tổ Hùng Vương (10/03 âm lịch; năm 2027 là 16/04), Ngày Giải phóng miền Nam (30/04), Quốc tế Lao động (01/05), Quốc khánh (02/09 và 03/09), Ngày Văn hóa Việt Nam (24/11), Đêm Giao thừa dương lịch (31/12)';
var CHINH_SACH_RIENG_TAU = {
  'elite-of-saigon': [{
    id: 'chinh-sach-elite', tieuDe: 'Chính sách của du thuyền Elite of Saigon (năm 2027)',
    nhom: [
      { tieuDe: 'Phụ thu ngày lễ, Tết (từ 01/01/2027)', dong: [
        'Phụ thu 20% trên giá dịch vụ các ngày lễ: ' + NGAY_LE_PHU_THU_CHU + '.',
        'Phụ thu 30% trong các ngày nghỉ Tết Nguyên Đán theo lịch nghỉ Tết của Nhà nước (Tết 2027: 04/02 – 10/02/2027).',
        'Web tự cộng phụ thu thành 1 dòng riêng trong Chi tiết đơn khi Quý khách chọn các ngày này.'
      ] },
      { tieuDe: 'Giá đã bao gồm', dong: [
        'Tham quan sông Sài Gòn; nước hoa quả chào đón khi lên tàu.',
        'Free-flow nước ngọt, nước hoa quả (không gồm đồ uống có cồn).',
        'Live music (piano, guitar, violin) ở tầng trệt và tầng thượng; pháo hoa tối thứ 6, thứ 7, chủ nhật.',
        'Sử dụng bể bơi, sân golf mini; tặng bánh và hoa cho sinh nhật, cầu hôn, kỷ niệm ngày cưới.',
        'VAT và phí dịch vụ.'
      ] },
      { tieuDe: 'Giá chưa bao gồm', dong: ['Đồ uống khác và các chi phí cá nhân.'] }
    ]
  }],
  'stellar-of-saigon': [{
    id: 'chinh-sach-stellar', tieuDe: 'Chính sách của du thuyền Stellar of Saigon',
    nhom: [
      { tieuDe: 'Phụ thu ngày lễ, Tết', dong: [
        'Phụ thu 20% trên giá dịch vụ các ngày lễ: ' + NGAY_LE_PHU_THU_CHU + '.',
        'Phụ thu 30% trong thời gian nghỉ Tết Nguyên Đán theo lịch nghỉ Tết chính thức của Nhà nước. Du thuyền sẽ cập nhật thời gian áp dụng phụ thu Tết sau khi có lịch nghỉ chính thức.',
        'Web tự cộng phụ thu thành 1 dòng riêng trong Chi tiết đơn khi Quý khách chọn các ngày này.'
      ] },
      { tieuDe: 'Giá đã bao gồm', dong: [
        'Tham quan sông Sài Gòn; nước ép trái cây chào đón khi lên tàu.',
        'Nhạc sống piano, guitar, violin tại tầng thượng; sử dụng bể sục Jacuzzi.',
        'Tặng bánh và hoa cho sinh nhật, cầu hôn, kỷ niệm ngày cưới.',
        'VAT và phí dịch vụ.'
      ] },
      { tieuDe: 'Giá chưa bao gồm', dong: ['Đồ uống (cả có cồn và không cồn) và các chi phí cá nhân khác.'] }
    ]
  }],
  'saigon-princess': [{
    id: 'chinh-sach-saigon-princess', tieuDe: 'Chính sách của tàu Saigon Princess (năm 2027)',
    nhom: [
      { tieuDe: 'Giá đã bao gồm', dong: ['Dịch vụ trên tàu theo thực đơn và lịch trình đã xác nhận.', 'VAT và phí phục vụ.'] },
      { tieuDe: 'Giá chưa bao gồm', dong: ['Đồ uống ngoài thực đơn, xe đưa đón, chi phí cá nhân và các dịch vụ phát sinh ngoài thực đơn đã xác nhận.'] },
      { tieuDe: 'Ngày lễ, Tết và sự kiện đặc biệt', dong: ['Vào ngày lễ, Tết và các dịp đặc biệt (Giáng sinh, Giao thừa…), tàu có thể áp dụng thực đơn và giá riêng, thông báo trước ít nhất 15 ngày. Ms Nguyên sẽ báo lại Quý khách khi xác nhận chỗ.'] }
    ]
  }]
};
for (var iCs = 0; iCs < DANH_SACH_TAU.length; iCs++) {
  if (CHINH_SACH_RIENG_TAU[DANH_SACH_TAU[iCs].slug]) DANH_SACH_TAU[iCs].chinhSachThem = CHINH_SACH_RIENG_TAU[DANH_SACH_TAU[iCs].slug];
}

// Lưu ý / thực đơn dạng chữ hiện ngay dưới danh sách món (trang tàu và trang đặt chỗ), theo loại dịch vụ.
// moSan: true = hiện sẵn nội dung (khung lưu ý); false = khung gập, bấm để xem (thực đơn dài).
var LUU_Y_THUC_DON = {
  // Queen: quy định set menu (Ferb 28/12/2026, nguyên văn của tàu).
  'indochina-queen': {
    setMenu: {
      tieuDe: 'Quy định áp dụng set menu, điều kiện đặt bàn & chính sách phụ thu', moSan: true,
      nhom: [
        { tieuDe: 'Quy định phục vụ món Lẩu', dong: ['Các Set Menu có món Lẩu chỉ áp dụng cho nhóm từ 04 khách trở lên. Nhóm dưới 04 khách, món Lẩu sẽ được thay thế bằng một trong các món: Mì xào hải sản, Mì xào bò hoặc Cơm chiên hải sản. Trường hợp khách có nhu cầu giữ nguyên món Lẩu, áp dụng phụ thu 45.000 VNĐ/khách.'] },
        { tieuDe: 'Chính sách giá dành cho trẻ em', dong: ['Dưới 05 tuổi miễn phí vé lên tàu.', 'Từ 05 đến 09 tuổi: 70% giá người lớn.', 'Từ 10 tuổi trở lên: 100% giá người lớn.', 'Lưu ý: Vé và suất ăn trẻ em (nếu có) phải được đăng ký và thanh toán cùng thời điểm xác nhận đặt dịch vụ.'] },
        { tieuDe: 'Quy định đặt Set Menu cho 01 khách', dong: ['Phụ thu 100.000 VNĐ/suất. Các món phục vụ nguyên con sẽ được điều chỉnh thành phi lê cá để phù hợp khẩu phần.'] },
        { tieuDe: 'Quy định lựa chọn Set Menu theo đoàn', dong: ['Mỗi đoàn vui lòng chọn thống nhất 01 loại Set Menu cho toàn bộ thành viên, nhằm đảm bảo chất lượng món ăn, thời gian phục vụ và sự đồng bộ.'] }
      ],
      ghiChu: 'Lưu ý chung: Quý khách vui lòng xác nhận số lượng khách, số lượng trẻ em và loại Set Menu trước khi đặt dịch vụ để nhà hàng chuẩn bị và phục vụ chu đáo nhất.'
    }
  },
  // Elite: thực đơn Dinner Buffet (ảnh của tàu, Ferb 28/12/2026), chép lại dạng chữ song ngữ.
  'elite-of-saigon': {
    buffet: {
      tieuDe: 'Thực đơn Dinner Buffet (tầng 1, 19h00 – 20h45)', moSan: false,
      nhom: [
        { tieuDe: 'Khai vị / Appetizers', dong: ['Quầy phục vụ Salad Caesar trực tiếp / Caesar Salad Live Station', 'Salad cà chua phô mai Mozzarella kiểu Ý / Tomato Caprese Salad', 'Gỏi bò khoai môn / Tender Beef and Crispy Taro Salad', 'Salad dầu giấm / Mixed Green Salad with Lemon Vinaigrette', 'Gỏi xoài hải sản sốt nước mắm truyền thống / Fresh Seafood and Green Mango Salad', 'Bánh phở cuốn / Vietnamese Flat Rice Noodle Rolls', 'Gỏi cuốn / Vietnamese Summer Rolls', 'Chả giò tôm thịt chiên giòn / Golden-fried Imperial Rolls', 'Há cảo chiên / Crispy Fried Dumplings'] },
        { tieuDe: 'Thịt nguội / Antipasti', dong: ['Salami', 'Chả lụa truyền thống / Banana Leaf-wrapped Silky Pork Roll', 'Giò thủ / Vietnamese Pressed Pork Roll', 'Phô mai sợi / String Cheese', 'Phô mai Brie / Brie Cheese'] },
        { tieuDe: 'Súp / Soup', dong: ['Súp kiểu Âu / European-style soup', 'Súp kiểu Á / Asian-style soup'] },
        { tieuDe: 'Sushi & Sashimi', dong: ['Sushi và Sashimi Nhật Bản / Premium Japanese Sushi and Sashimi Platter'] },
        { tieuDe: 'Đồ nướng / Grills', dong: ['Sườn heo nướng xốt BBQ / Slow-roasted Pork Ribs with Smoky BBQ Glaze', 'Bò nướng lõi vai xốt tiêu xanh / Char-grilled Flat Iron Steak with Green Peppercorn Sauce'] },
        { tieuDe: 'Hải sản / Seafood', dong: ['Bào ngư / Abalone', 'Ốc hương / Sweet Snails', 'Tôm càng xanh / Giant River Prawn', 'Bạch tuộc / Octopus', 'Vẹm New Zealand / New Zealand Mussel', 'Cá chẽm / Seabass'] },
        { tieuDe: 'Món mời / Invitation dish', dong: ['Cua Cà Mau / Ca Mau Mud Crab: 1 con/khách', 'Tôm hùm / Lobster: 1/2 con/khách'] },
        { tieuDe: 'Món chính / Main course', dong: ['Cơm chiên hải sản / Classic Seafood Fried Rice', 'Cải thìa xào nấm đông cô / Sautéed Baby Bok Choy and Shiitake Mushrooms', 'Hủ tiếu xào kiểu Thái / Pad Thai', 'Rau củ theo mùa xào bơ tỏi / Sautéed Mixed Vegetables with Garlic Butter', 'Khoai tây đúc lò / Oven-baked Potatoes', 'Bò hầm rượu vang / Beef Bourguignon', 'Gà đúc lò / Oven-roasted Chicken'] },
        { tieuDe: 'Ẩm thực Á Đông / Signature Asian broths', dong: ['Phở bò / Vietnamese Beef Pho', 'Súp sườn heo hầm thảo mộc / Bak Kut Teh (Pork Rib Broth)'] },
        { tieuDe: 'Tráng miệng / Desserts', dong: ['Panna cotta', 'Bánh Opera / Opera Cake', 'Chè khúc bạch / Vietnamese Milk Jelly with Lychee', 'Bánh su kem / Choux Pastry', 'Bánh mì Focaccia', 'Bánh mì Ciabatta', 'Doughnut', 'Passion Mousse', 'Strawberry Mousse', 'Banana Cake', 'Trái cây theo mùa / Seasonal Fresh Fruits'] }
      ],
      ghiChu: 'Thực đơn có thể được điều chỉnh linh hoạt theo nguồn nguyên liệu tươi ngon nhất của từng mùa.'
    }
  }
};

var GIA_TRE_EM = {
  'indochina-star': {
    buffet: { mienPhi: '0–4 tuổi (dưới 1m)', nuaGia: '5–9 tuổi (1m – dưới 1,3m)', ghiChu: 'Từ 10 tuổi (trên 1,3m) tính như người lớn.' }
  },
  'ben-nghe': {
    buffet: { mienPhi: 'Dưới 4 tuổi, không đặt suất ăn', nuaGia: '4–8 tuổi (hoặc dưới 4 tuổi có đặt suất ăn)', ghiChu: 'Từ 9 tuổi tính như người lớn.' },
    setMenu: { mienPhi: 'Dưới 4 tuổi, không đặt suất ăn', nuaGia: null, ghiChu: 'Trẻ 4–8 tuổi tính ½ suất, từ 9 tuổi tính 1 suất: vui lòng ghi số bé ở ô Ghi chú, Ms Nguyên sẽ báo giá.' }
  },
  'indochina-queen': {
    // Giống Indochina Star.
    buffet: { mienPhi: '0–4 tuổi (dưới 1m)', nuaGia: '5–9 tuổi (1m – dưới 1,3m)', ghiChu: 'Từ 10 tuổi (trên 1,3m) tính như người lớn.' },
    setMenu: { mienPhi: '0–4 tuổi (dưới 1m)', nuaGia: null, ghiChu: 'Trẻ 5–9 tuổi (1m – dưới 1,3m) dùng set menu tính 50% giá set: vui lòng ghi số bé ở ô Ghi chú, Ms Nguyên sẽ báo giá. Từ 10 tuổi (trên 1,3m) tính như người lớn.' }
  },
  'elite-of-saigon': {
    // Mỗi 02 người lớn kèm 01 bé dưới 4 tuổi miễn phí; bé dưới 4 tuổi còn lại (kể cả khi không đủ 2 người lớn) web tự tính tiền (Ferb chốt 28/12/2026).
    buffet: { mienPhi: 'Dưới 4 tuổi (01 bé đi cùng 02 người lớn)', nuaGia: '4 – dưới 11 tuổi', beMienPhiMoiNguoiLon: 0.5, ghiChu: 'Bé dưới 4 tuổi thứ hai, hoặc đi cùng 1 người lớn: tính 50% giá người lớn, web tự cộng vào đơn.' },
    setMenu: { mienPhi: 'Dưới 4 tuổi (01 bé đi cùng 02 người lớn)', nuaGia: null, beMienPhiMoiNguoiLon: 0.5, phuThuBeVuot: 874500, phuThuBeVuotNhom: { 'Set chill – Tầng 3 (sân thượng)': 494000 }, tenPhuThuBe: 'Bé dưới 4 tuổi vượt quy định (không dùng bữa, 50%)', ghiChu: 'Trẻ 4 – dưới 11 tuổi: dùng bữa chọn “Menu Trẻ em” (set chill: “Trẻ em dùng bữa”, 85%), không dùng bữa chọn “Trẻ em không dùng bữa” (50% set Trẻ em; set chill 50% giá người lớn). Bé dưới 4 tuổi thứ hai, hoặc đi cùng 1 người lớn: web tự cộng 50% (không dùng bữa); bé dùng bữa thì chọn suất Trẻ em.' }
  },
  'saigon-princess': {
    setMenu: { mienPhi: 'Dưới 6 tuổi (ăn chung với bố mẹ, tặng 1 phần soup)', nuaGia: null, beMienPhiMoiNguoiLon: 1, phuThuBeVuot: 100000, ghiChu: 'Mỗi người lớn kèm tối đa 1 bé dưới 6 tuổi, bé phát sinh phụ thu 100.000 VND/bé. Trẻ 6–11 tuổi: chọn thực đơn Trẻ em (Donald hoặc Pluto).' }
  },
  'ben-thanh-princess': {
    setMenu: { mienPhi: 'Dưới 6 tuổi (ăn chung với bố mẹ, tặng 1 phần soup)', nuaGia: null, beMienPhiMoiNguoiLon: 1, phuThuBeVuot: 100000, ghiChu: 'Mỗi người lớn kèm tối đa 1 bé dưới 6 tuổi, bé phát sinh phụ thu 100.000 VND/bé. Trẻ 6–11 tuổi: chọn thực đơn Trẻ em (Donald hoặc Pluto).' }
  },
  'stellar-of-saigon': {
    // Chính sách trẻ em Stellar Ferb chốt 29/12/2026. Bé dưới 4 tuổi vượt (không đủ 2 người lớn kèm 1 bé): web tự cộng mức
    // "không dùng bữa" theo món người lớn: set trà chiều 490.000, vé lên tàu 345.000, set menu tối 795.000 (50% set Trẻ em).
    setMenu: { mienPhi: 'Dưới 4 tuổi (01 bé đi kèm đủ 02 người lớn)', nuaGia: null, beMienPhiMoiNguoiLon: 0.5, phuThuBeVuot: 795000, phuThuBeVuotMon: { 'Set trà chiều': 490000, 'Vé lên tàu': 345000 }, tenPhuThuBe: 'Bé dưới 4 tuổi vượt quy định (không dùng bữa)', ghiChu: 'Dưới 4 tuổi: miễn phí 01 bé khi đi kèm đủ 02 người lớn. Bé dưới 4 tuổi không đi kèm đủ 2 người lớn, hoặc từ 4 đến dưới 11 tuổi: chọn suất trẻ em theo món người lớn (dùng bữa hoặc không dùng bữa). Bé dưới 4 tuổi vượt quy định: web tự cộng mức không dùng bữa của món người lớn đã chọn; bé dùng bữa thì chọn suất Trẻ em.' }
  }
};
// Tàu có tamAn: true (đang bảo trì) không hiện trên web: không có thẻ tàu, trang tàu, không đặt được.
// TAT_CA_TAU giữ đủ dữ liệu (kể cả tàu tạm ẩn) để mở lại nhanh.
var TAT_CA_TAU = DANH_SACH_TAU;
DANH_SACH_TAU = TAT_CA_TAU.filter(function (t) { return !t.tamAn; });

var LINK_BAN_DO = 'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent('5 Nguyễn Tất Thành, Xóm Chiếu, Hồ Chí Minh (cạnh Bến Nhà Rồng)');

// Chính sách chung (theo update.docx). Mỗi mục: { id, tieuDe, nhom: [{ tieuDe (có thể null), dong: [...] }] }.
var CHINH_SACH_CHUNG = [
  {
    id: 'tre-em-chung', tieuDe: 'Chính sách trẻ em',
    nhom: [{ tieuDe: null, dong: [
      // Mỗi tàu một chính sách (độ tuổi, chiều cao, số bé miễn phí): không ghi quy định chung ở đây.
      // Chính sách từng tàu: chinhSachTreEm của từng tàu (trang tàu) và GIA_TRE_EM (ô đếm trẻ em, trang FAQ, trang chính sách).
      'Mỗi tàu có chính sách trẻ em riêng (độ tuổi, chiều cao, số bé miễn phí đi kèm người lớn).',
      'Xem mục “Chính sách trẻ em” trên trang của từng tàu, hoặc ô đếm trẻ em khi đặt chỗ.',
      'Nếu số trẻ em vượt quá quy định của tàu, Ms Nguyên sẽ thông báo lại phụ phí bổ sung (nếu có).'
    ] }]
  },
  {
    id: 'dieu-kien-ve', tieuDe: 'Điều kiện vé',
    nhom: [
      { tieuDe: null, dong: [
        'Xác nhận: quý khách sẽ nhận được vé trong vòng 24 giờ kể từ khi đặt và thanh toán thành công.',
        'Chỗ trên tàu do Ms Nguyên xác nhận với tàu sau khi quý khách thanh toán. Nếu tàu hết chỗ ngày đã chọn, Nguyên Nguyên Travel hoàn 100% số tiền hoặc đổi sang ngày khác theo lựa chọn của quý khách.',
        'Vé chỉ có giá trị vào đúng ngày đăng ký.'
      ] },
      { tieuDe: 'Giá đã bao gồm', dong: ['Vé lên tàu.', 'Ăn buffet hoặc set menu theo vé đã đặt.', 'Thuế, phí vào cảng.'] },
      { tieuDe: 'Giá chưa bao gồm', dong: ['Nước uống (khách mua và thanh toán trực tiếp tại tàu).'] }
    ]
  },
  {
    // Áp dụng cho tất cả các tàu: khách không được hoàn/hủy hay đổi ngày; chỉ trừ khi tàu báo hết chỗ.
    id: 'doi-tra', tieuDe: 'Chính sách hoàn/hủy vé',
    nhom: [
      { tieuDe: null, dong: [
        'Vé đã thanh toán không được hoàn tiền.',
        'Quý khách vui lòng kiểm tra kỹ ngày đi, số khách và thực đơn trước khi chuyển khoản.',
        'Trường hợp tàu báo hết chỗ ngày đã chọn, Nguyên Nguyên Travel hoàn 100% số tiền hoặc đổi sang ngày khác theo lựa chọn của quý khách.'
      ] }
    ]
  },
  {
    id: 'huong-dan-ve', tieuDe: 'Hướng dẫn sử dụng vé',
    nhom: [{ tieuDe: null, dong: [
      'Sau khi đặt thành công, quý khách sẽ nhận được vé điện tử bằng file PDF qua Zalo dùng để lên tàu.',
      'Xuất trình vé qua điện thoại cho nhân viên để lên tàu.',
      'Địa điểm đón khách: 05 Nguyễn Tất Thành, phường Xóm Chiếu (bên cạnh Bến Nhà Rồng). Có bãi giữ xe.'
    ] }]
  },
  {
    id: 'luu-y', tieuDe: 'Lưu ý quan trọng',
    nhom: [{ tieuDe: null, dong: [
      'Nếu quý khách đến trễ hơn giờ tàu chạy, tàu có quyền từ chối phục vụ.',
      'Nhà hàng sẽ tính thêm phí phục vụ nếu khách hàng mang đồ ăn, thức uống từ bên ngoài vào nhà hàng.',
      'Vui lòng xuất trình CMND/hộ chiếu có ảnh (bản photo/hình chụp) để đối chiếu nếu được yêu cầu.',
      'Một số món ăn trong thực đơn có thể thay đổi tùy theo mùa và theo tình hình sẵn có của nguyên vật liệu.',
      'Trong điều kiện thời tiết xấu, tàu có thể thay đổi lịch trình để đảm bảo an toàn tối đa cho du khách.'
    ] }]
  }
];

// Các dòng của một nhóm trong chính sách chung (theo id mục và tiêu đề nhóm).
function layDongChinhSach(idMuc, tieuDeNhom) {
  for (var i = 0; i < CHINH_SACH_CHUNG.length; i++) {
    if (CHINH_SACH_CHUNG[i].id !== idMuc) continue;
    for (var j = 0; j < CHINH_SACH_CHUNG[i].nhom.length; j++) {
      if (CHINH_SACH_CHUNG[i].nhom[j].tieuDe === tieuDeNhom) return CHINH_SACH_CHUNG[i].nhom[j].dong;
    }
  }
  return [];
}

// Món có nhiều set trong ảnh thực đơn của tàu (Ferb 30/12/2026): khách đặt mấy suất thì chọn set cho từng suất.
// Chỉ lấy theo ảnh menu thật trong anh/<tàu>/menu (thứ tự khớp ảnh trong js/cau-hinh.js: anh = vị trí ảnh). Giá không đổi.
var BIEN_THE_SET = {
  'stellar-of-saigon': {
    'Menu Âu': [
      { ten: 'Set Âu 1', tenPhu: 'Cá ngừ tartare · Hải sản nướng (tôm hùm, sò điệp, hàu, bào ngư) · Ức gà nướng', anh: 0 },
      { ten: 'Set Âu 2', tenPhu: 'Sò điệp kataifi · Súp tôm · Cá tuyết nướng · Thăn bò nướng', anh: 1 }
    ],
    'Menu Á': [
      { ten: 'Set Á 1', tenPhu: 'Gỏi bưởi tôm · Súp bào ngư · Bò hầm vang đỏ · Sườn nướng mật ong', anh: 0 },
      { ten: 'Set Á 2', tenPhu: 'Gỏi xoài Thái · Súp chua cay · Cá mú sốt cà ri dừa · Gà enchilada', anh: 1 }
    ],
    'Menu Việt': [
      { ten: 'Set Việt 1', tenPhu: 'Gỏi ngó sen tôm thịt · Canh bí đao chả tôm · Tôm rang thịt ba chỉ · Bò kho', anh: 0 },
      { ten: 'Set Việt 2', tenPhu: 'Gỏi cuốn 3 loại · Canh khoai sọ sườn non · Cá bớp kho tộ · Chả trứng bánh đa', anh: 1 }
    ],
    'Menu Trẻ em': [
      { ten: 'Set Trẻ em 1', tenPhu: 'Xúc xích phô mai Cheddar · Lasagna bò bằm', anh: 0 },
      { ten: 'Set Trẻ em 2', tenPhu: 'Gà viên chiên · Nui sốt kem', anh: 1 }
    ]
  },
  'elite-of-saigon': {
    'Menu Âu': [
      { ten: 'Menu Âu 1', tenPhu: 'Gan ngỗng · Súp nấm thông · Hải sản nướng · Thăn bò · Tiramisu', anh: 0 },
      { ten: 'Menu Âu 2', tenPhu: 'Phô mai Burrata · Súp bí đỏ · Cá mú nướng · Sườn bò hầm · Mousse caramel', anh: 1 },
      { ten: 'Menu Âu 3', tenPhu: 'Phô mai Burrata · Súp hành · Cá bớp nướng · Thăn ngoại bò Úc · Mousse dừa', anh: 2 }
    ],
    'Menu Á': [
      { ten: 'Menu Á 1', tenPhu: 'Gỏi cua lột · Súp chua cay Thái · Cá mú hấp Hồng Kông · Thăn bò Úc sốt tiêu xanh', anh: 0 },
      { ten: 'Menu Á 2', tenPhu: 'Sò điệp Hokkaido · Súp bào ngư · Cá bớp nướng · Gà nướng ngũ vị', anh: 1 },
      { ten: 'Menu Á 3', tenPhu: 'Gỏi bò Thái · Súp Bak Kut Teh · Cá chẽm nướng · Sườn cừu nướng', anh: 2 }
    ],
    'Menu Việt': [
      { ten: 'Menu Việt 1', tenPhu: 'Canh chua tôm · Chả cá Lã Vọng · Thịt ba rọi kho tiêu', anh: 0 },
      { ten: 'Menu Việt 2', tenPhu: 'Canh sườn non cải chua · Cá lóc kho tộ · Gà nướng ngũ vị', anh: 1 }
    ],
    'Menu Chay': [
      { ten: 'Chay Việt', tenPhu: 'Gỏi rau má · Phật nhảy tường chay · Canh bông chuối', anh: 0 },
      { ten: 'Chay Ấn', tenPhu: 'Súp me xanh · Salad hạt diêm mạch · Bánh Pani Puri · Cơm chiên trái dứa', anh: 1 }
    ]
  }
};

if (typeof module !== 'undefined') {
  module.exports = {
    BIEN_THE_SET, THONG_TIN_WEB, LIEN_HE, DIA_CHI_MAC_DINH, CONG_TY, DANH_SACH_TAU, TAT_CA_TAU, GIA_TRE_EM,
    CHINH_SACH_CHUNG, LINK_BAN_DO, layDongChinhSach, PHU_THU_LE, phuThuLeCuaNgay, NGAY_DAC_BIET, ngayDacBietCuaNgay, LUU_Y_THUC_DON
  };
}
