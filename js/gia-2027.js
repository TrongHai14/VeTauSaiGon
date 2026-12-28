// Bảng giá năm 2027 của Indochina Queen, Indochina Star, Elite of Saigon, Saigon Princess và Bến Thành Princess (giá đã gồm VAT).
// Ngày đi từ 01/01/2027 tự dùng bảng dưới (tauTheoNgay), cả trang khách lẫn phiếu nhắn riêng; trang -2027 ép dùng luôn.
// Nguồn: dữ liệu 2027 đã soạn ngày 07/12/2026 (commit 60f3cf4, trả lại giá cũ ở 23e6c53) – xem tai-lieu/giai-dap.md mục 9.
var NGAY_AP_DUNG_GIA_2027 = '2027-01-01';

var GIA_2027 = {
  'indochina-queen': {
    bangGia: [
      {
        tieuDe: 'Buffet',
        ghiChu: 'Tiệc buffet không giới hạn. Giá năm 2027 đã bao gồm VAT, chưa bao gồm nước uống và các chi phí phát sinh ngoài chương trình. Sảnh VIP phục vụ set menu.',
        dong: [
          { ten: 'Tầng 1', tenPhu: null, gia: 605000 },
          { ten: 'Tầng 2', tenPhu: null, gia: 660000 },
          { ten: 'Tầng 3', tenPhu: null, gia: 715000 }
        ]
      },
      {
        tieuDe: 'Set menu',
        ghiChu: 'Set menu phục vụ ở sảnh VIP. Giá đã bao gồm VAT. Trẻ 5–9 tuổi chọn suất “Trẻ em” (70% giá người lớn). Mỗi đoàn chọn thống nhất 01 loại set menu.',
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
        ghiChu: 'Giá năm 2027 đã bao gồm VAT, chưa bao gồm nước uống và các chi phí phát sinh ngoài chương trình. Tầng 3 là tầng thượng để khách ngắm cảnh khi lên tàu.',
        dong: [
          { ten: 'Tầng 1', tenPhu: null, gia: 660000 },
          { ten: 'Tầng 2', tenPhu: null, gia: 770000 }
        ]
      }
    ]
  },
  'elite-of-saigon': {
    // Bảng giá 2027 Elite of Saigon theo file "BẢNG GIÁ 2027" trên Drive của tàu (Ferb chốt 26/12/2026): giá giữ như 2026,
    // set chill 988.000; phụ thu lễ 20% có thêm 03/09, 31/12 và 24/11. Phụ thu set menu tầng 3 giữ như 2026.
    bangGia: [
      {
        tieuDe: 'Buffet – Tầng 1',
        ghiChu: 'Giá năm 2027 đã bao gồm VAT và phí dịch vụ. Đã gồm: tham quan sông Sài Gòn, free-flow nước suối, nước ngọt, nước ép (không gồm đồ uống có cồn), nước hoa quả chào đón, live music (piano, guitar, violin) ở tầng trệt và tầng thượng, pháo hoa tối thứ 6, thứ 7, chủ nhật, dùng hồ bơi và sân golf, tặng bánh và hoa cho sinh nhật, cầu hôn, kỷ niệm. Chưa gồm đồ uống khác và chi phí cá nhân. Phụ thu 20% các ngày lễ (01/01, Giỗ tổ Hùng Vương 10/03 âm lịch, 30/04 – 01/05, 02/09 và 03/09, 24/11, 31/12) và 30% các ngày Tết Nguyên Đán theo lịch nghỉ của Nhà nước.',
        dong: [{ ten: 'Buffet', tenPhu: null, gia: 2189000 }]
      },
      {
        tieuDe: 'Set menu – Tầng 2',
        ghiChu: 'Giá năm 2027 đã bao gồm VAT và phí dịch vụ. Đã gồm: tham quan sông Sài Gòn, free-flow nước suối, nước ngọt, nước ép (không gồm đồ uống có cồn), nước hoa quả chào đón, live music (piano, guitar, violin) ở tầng trệt và tầng thượng, pháo hoa tối thứ 6, thứ 7, chủ nhật, dùng hồ bơi và sân golf, tặng bánh và hoa cho sinh nhật, cầu hôn, kỷ niệm. Chưa gồm đồ uống khác và chi phí cá nhân. Phụ thu 20% các ngày lễ (01/01, Giỗ tổ Hùng Vương 10/03 âm lịch, 30/04 – 01/05, 02/09 và 03/09, 24/11, 31/12) và 30% các ngày Tết Nguyên Đán theo lịch nghỉ của Nhà nước.',
        dong: [
          { ten: 'Menu Âu', tenPhu: null, gia: 2519000 },
          { ten: 'Menu Á', tenPhu: null, gia: 2299000 },
          { ten: 'Menu Việt', tenPhu: null, gia: 2299000 },
          { ten: 'Menu Ấn', tenPhu: null, gia: 2299000 },
          { ten: 'Menu Chay', tenPhu: 'Việt/Ấn chay', gia: 1969000 },
          { ten: 'Menu Trẻ em', tenPhu: '4 – dưới 11 tuổi, dùng bữa', gia: 1749000 },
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
  },
  'saigon-princess': {
    // Saigon Princess 2027 (Drive "Saigon Princess" – SET MENU 2027 có giá, KID MENU, FREEFLOW 2027, ảnh TIME&ADD; Ferb gửi 23/12/2026).
    // Bỏ 20 set cố định: khách tự chọn 1 món mỗi phần (thucDonTuChon); món có phuThu cộng thêm vào giá set.
    moTaNgan: 'Saigon Princess: du thuyền ăn tối set menu 4 món tự chọn trên sông Sài Gòn, đón khách 18h00, tàu chạy 19h30, cập bến 21h30.',
    noiBat: ['Set menu 4 món, tự chọn 1 món mỗi phần', 'Band nhạc Philippines, ảo thuật, violin', 'Tặng trang trí tiệc sinh nhật, kỷ niệm'],
    gioChay: { donKhach: '18h00', khoiHanh: '19h30', capBen: '21h30', ghiChu: 'Đón khách từ 18h00 đến 19h15. Quý khách vui lòng có mặt trên tàu trước 19h15.' },
    loTrinh: ['Cảng Sài Gòn', 'Bến Bạch Đằng', 'Cầu Ba Son', 'Cầu Thủ Thiêm', 'Landmark 81', 'Cảng Sài Gòn'],
    bangGia: [
      {
        tieuDe: 'Set menu',
        ghiChu: 'Giá năm 2027 đã bao gồm thuế, phí phục vụ và vé du thuyền. Mỗi khách tự chọn 1 món ở mỗi phần; món có ghi phụ thu được cộng thêm vào giá set. Không gồm đồ uống ngoài thực đơn. Lễ, Tết và sự kiện đặc biệt (Giáng sinh, Giao thừa…) tàu có thể áp dụng thực đơn và giá riêng.',
        dong: [
          { ten: 'Set 4 món tự chọn', tenPhu: 'Set menu 4-course', gia: 1600000, tuChon: 'set4' },
          { ten: 'Trẻ em – 3 món tự chọn', tenPhu: 'Kid\'s menu 3-course, 6–11 tuổi', gia: 850000, tuChon: 'treEm' }
        ]
      },
      {
        tieuDe: 'Món ăn kèm (gọi thêm)', chiXem: true, donVi: 'món',
        ghiChu: 'Gọi thêm khi lên tàu hoặc ghi ở ô Ghi chú khi đặt, Ms Nguyên sẽ báo lại.',
        dong: [{ ten: 'Măng tây luộc, cà rốt baby luộc, nụ bí luộc, bông cải xanh baby luộc hoặc hạt điều nướng', tenPhu: null, gia: 149000 }]
      }
    ],
    thucDonTuChon: {
      set4: [
        { phan: 'Khai vị', mon: [
          { ten: 'Gỏi hoa tôm sú', tenPhu: 'Flower Salad With Prawn' },
          { ten: 'Bánh cá hồi ngàn lớp', tenPhu: 'Salmon Mille-Feuille' },
          { ten: 'Mực xốt mù tạt vàng và nhụy hoa nghệ tây', tenPhu: 'Squid With Mustard & Saffron Sauce' },
          { ten: 'Bò tái Tataki kiểu Nhật', tenPhu: 'Beef Tataki' },
          { ten: 'Bánh mì nướng nấm xào và cà chua (chay)', tenPhu: 'Toasted Sourdough With Sautéed Mushrooms & Fresh Tomato Salsa' },
          { ten: 'Phô mai và thịt nguội', tenPhu: 'Cheese & Cold Cut Platter', phuThu: 249000 },
          { ten: 'Gan ngỗng áp chảo', tenPhu: 'Pan-Seared Foie Gras', phuThu: 299000 },
          { ten: 'Sò điệp Nhật áp chảo', tenPhu: 'Pan-Seared Scallops', phuThu: 299000 }
        ] },
        { phan: 'Súp & Salad', mon: [
          { ten: 'Salad gà Caesar', tenPhu: 'Chicken Caesar Salad' },
          { ten: 'Salad phô mai Burrata (chay)', tenPhu: 'Burrata Salad' },
          { ten: 'Gỏi củ hủ dừa tôm thịt', tenPhu: 'Coconut Heart Salad With Prawn & Pork' },
          { ten: 'Gỏi bò rau tiến vua', tenPhu: 'Dried Mountain Jelly Vegetable Salad With Beef' },
          { ten: 'Súp tôm càng', tenPhu: 'River Prawn Bisque Soup' },
          { ten: 'Súp bò Tứ Xuyên', tenPhu: 'Sichuan Beef Soup' },
          { ten: 'Súp rau củ thanh vị (chay)', tenPhu: 'Vegetable Soup' },
          { ten: 'Súp bào ngư hải sản', tenPhu: 'Abalone And Seafood Soup', phuThu: 169000 },
          { ten: 'Súp Tom Yum tôm hùm và vẹm xanh', tenPhu: 'Tom Yum Soup With Lobster & Mussels', phuThu: 329000 }
        ] },
        { phan: 'Món chính', mon: [
          { ten: 'Bò xào xốt Yakiniku', tenPhu: 'Stir-Fried Yakiniku Beef' },
          { ten: 'Cá hồi áp chảo xốt kem Florentine', tenPhu: 'Pan-Seared Salmon With Creamy Florentine Sauce' },
          { ten: 'Bò Hokubee nướng', tenPhu: 'Grilled Hokubee Beef' },
          { ten: 'Thăn nội bò New Zealand nướng', tenPhu: 'Grilled New Zealand Beef Tenderloin' },
          { ten: 'Cá mú nướng xốt Sambal', tenPhu: 'Grilled Grouper & Chilli Sambal Sauce' },
          { ten: 'Cá hồi áp chảo xốt Teriyaki', tenPhu: 'Teriyaki Salmon' },
          { ten: 'Gà quay xốt tỏi ớt', tenPhu: 'Roast Chicken With Garlic Chilli Sauce' },
          { ten: 'Cà ri phô mai Paneer (chay)', tenPhu: 'Paneer Curry' },
          { ten: 'Bún bò Huế chay (chay)', tenPhu: 'Vegetarian Spicy Hue Noodle Soup' },
          { ten: 'Sườn cừu nướng', tenPhu: 'Roasted Lamb Chops', phuThu: 399000 },
          { ten: 'Thăn ngoại bò New Zealand nướng', tenPhu: 'Grilled New Zealand Beef Ribeye', phuThu: 499000 },
          { ten: 'Mì tôm hùm xốt tiêu đen', tenPhu: 'Black Pepper Stir-Fried Lobster With Tossed Noodles', phuThu: 499000 }
        ] },
        { phan: 'Tráng miệng', mon: [
          { ten: 'Chè hạt sen, củ năng và đậu ngự', tenPhu: 'Lotus Seed, Water Chestnut & Lima Bean Sweet Soup' },
          { ten: 'Bánh flan và kem vanilla', tenPhu: 'Crème Caramel & Vanilla Ice Cream' },
          { ten: 'Tiramisu truyền thống', tenPhu: 'Traditional Tiramisu' },
          { ten: 'Bánh Red Velvet và kem vanilla', tenPhu: 'Red Velvet & Vanilla Ice Cream' },
          { ten: 'Panna cotta cà phê', tenPhu: 'Coffee Panna Cotta' },
          { ten: 'Bánh chocolate', tenPhu: 'Chocolate Cake' },
          { ten: 'Trái cây tươi (xoài, việt quất, dâu tây)', tenPhu: 'Fruit Platter' },
          { ten: 'Bánh chocolate fondant và kem rum nho', tenPhu: 'Warm Chocolate Fondant With Rum Raisin Ice Cream', phuThu: 99000 }
        ] }
      ],
      treEm: [
        { phan: 'Súp', mon: [
          { ten: 'Súp hải sản măng tây và cà rốt', tenPhu: 'Seafood Soup With Asparagus & Carrot' },
          { ten: 'Súp gà xé, bắp và cà rốt', tenPhu: 'Chicken Soup With Corn & Carrot' }
        ] },
        { phan: 'Món chính', mon: [
          { ten: 'Mì Ý gà xốt kem và khoai tây chiên', tenPhu: 'Creamy Chicken Pasta & French Fries' },
          { ten: 'Mì Ý tôm xốt kem và khoai tây chiên', tenPhu: 'Creamy Prawn Pasta & French Fries' },
          { ten: 'Mì Ý bò bằm và khoai tây chiên', tenPhu: 'Spaghetti Bolognese & French Fries' }
        ] },
        { phan: 'Tráng miệng', mon: [
          { ten: 'Kem vị dâu', tenPhu: 'Strawberry Ice Cream' },
          { ten: 'Kem vị sô-cô-la', tenPhu: 'Chocolate Ice Cream' },
          { ten: 'Kem vị dừa', tenPhu: 'Coconut Ice Cream' },
          { ten: 'Kem vị vani', tenPhu: 'Vanilla Ice Cream' }
        ] }
      ]
    },
    chinhSachTreEm: [
      'Trẻ em dưới 6 tuổi: miễn phí vé lên tàu, ăn chung với bố mẹ và được tặng kèm 1 phần soup cho bé. Mỗi người lớn được kèm tối đa 1 bé, bé phát sinh phụ thu 100.000 VND/bé.',
      'Trẻ em từ đủ 6 tuổi đến 11 tuổi: Thực đơn trẻ em 3 món (850.000 VND/khách), tự chọn 1 món mỗi phần.',
      'Trẻ em trên 11 tuổi: tính như người lớn (Set menu 4 món tự chọn). Trường hợp trẻ em trên 11 tuổi và người lớn chọn thực đơn trẻ em sẽ phụ thu 200.000 VND/khách.'
    ],
    giaTreEm: {
      // Tài liệu 2027 không nhắc phụ thu trẻ em: giữ như 2026 (Ferb, 24/12/2026).
      setMenu: { mienPhi: 'Dưới 6 tuổi (ăn chung với bố mẹ, tặng 1 phần soup)', nuaGia: null, beMienPhiMoiNguoiLon: 1, phuThuBeVuot: 100000, ghiChu: 'Mỗi người lớn kèm tối đa 1 bé dưới 6 tuổi, bé phát sinh phụ thu 100.000 VND/bé. Trẻ 6–11 tuổi: chọn Thực đơn trẻ em 3 món. Người lớn hoặc trẻ trên 11 tuổi chọn thực đơn trẻ em: phụ thu 200.000 VND/khách (Ms Nguyên báo lại).' }
    }
  },
  'ben-thanh-princess': {
    // Bến Thành Princess: 01/01 – 28/02/2027 giữ 20 thực đơn và giá 2026 (ngày 01/01/2027 không bán set 3 món – NGUNG_BAN_THEO_NGAY);
    // từ 01/03/2027 đổi sang set 3/4 món tự chọn (Drive "Bến Thành Princess / From 01 Mar 2027", Ferb gửi 23/12/2026). Nghỉ Tết 03–10/02/2027: js/lich-cho.js.
    tuNgay: '2027-03-01',
    moTaNgan: 'Bến Thành Princess: du thuyền ăn tối set menu 3 hoặc 4 món tự chọn trên sông Sài Gòn, đón khách 18h00, tàu chạy 19h30, cập bến 21h30.',
    noiBat: ['Set menu 3 hoặc 4 món, tự chọn 1 món mỗi phần', 'Live band quốc tế và Việt Nam', 'Ảo thuật tại bàn hằng ngày'],
    gioChay: { donKhach: '18h00', khoiHanh: '19h30', capBen: '21h30', ghiChu: 'Không hoàn tiền hoặc dời ngày nếu quý khách đến trễ giờ tàu xuất bến.' },
    bangGia: [
      {
        tieuDe: 'Set menu',
        ghiChu: 'Giá từ 01/03/2027 đã bao gồm thuế, phí phục vụ và vé du thuyền. Mỗi khách tự chọn 1 món ở mỗi phần. Không gồm đồ uống ngoài thực đơn.',
        dong: [
          { ten: 'Set 4 món tự chọn', tenPhu: 'Khai vị – Súp & Salad – Món chính – Tráng miệng', gia: 1500000, tuChon: 'set4' },
          { ten: 'Set 3 món tự chọn', tenPhu: 'Súp & Salad – Món chính – Tráng miệng', gia: 1100000, tuChon: 'set3' },
          { ten: 'Trẻ em – 3 món tự chọn', tenPhu: 'Kid\'s menu 3-course, 6–11 tuổi', gia: 850000, tuChon: 'treEm' }
        ]
      }
    ],
    thucDonTuChon: (function () {
      var khaiVi = { phan: 'Khai vị', mon: [
        { ten: 'Bò tái Tataki kiểu Nhật', tenPhu: 'Beef Tataki' },
        { ten: 'Bánh mì nướng nấm xào và salsa cà chua (chay)', tenPhu: 'Toasted Sourdough with Sautéed Mushrooms & Tomato Salsa' },
        { ten: 'Tôm nướng xốt mù tạt', tenPhu: 'Grilled Prawn with Mustard Sauce' },
        { ten: 'Bánh cá hồi ngàn lớp', tenPhu: 'Salmon Mille-Feuille' }
      ] };
      var supSalad = { phan: 'Súp & Salad', mon: [
        { ten: 'Salad phô mai Burrata và trái cây (chay)', tenPhu: 'Burrata Salad with Tropical Fruits' },
        { ten: 'Mực trộn xốt mắm cay kiểu Thái', tenPhu: 'Squid in Thai-Style Spicy Fish Sauce' },
        { ten: 'Gỏi hải sản chua ngọt', tenPhu: 'Sweet & Sour Seafood Salad' },
        { ten: 'Súp trong thượng hạng Consommé', tenPhu: 'Consommé Soup' },
        { ten: 'Gỏi bò rau tiến vua', tenPhu: 'Dried Mountain Jelly Vegetable Salad with Beef' },
        { ten: 'Súp rau củ thanh vị (chay)', tenPhu: 'Vegetable Soup' },
        { ten: 'Súp hải sản đậu hũ ngọc bích', tenPhu: 'Seafood & Jade Tofu Soup' },
        { ten: 'Súp kem hải sản', tenPhu: 'Seafood Chowder' },
        { ten: 'Salad gà Caesar', tenPhu: 'Chicken Caesar Salad' }
      ] };
      var monChinh = { phan: 'Món chính', mon: [
        { ten: 'Bún bò Huế chay (chay)', tenPhu: 'Vegetarian Spicy Hue Noodle Soup' },
        { ten: 'Cà ri sa kê và rau củ (chay)', tenPhu: 'Breadfruit Curry & Vegetable' },
        { ten: 'Mì Ý cá hồi xốt kem', tenPhu: 'Creamy Salmon Pasta' },
        { ten: 'Bò Hokubee nướng', tenPhu: 'Grilled Hokubee Beef' },
        { ten: 'Bò áp chảo xốt tiêu đen', tenPhu: 'Stir-Fried Beef with Pepper Sauce' },
        { ten: 'Cá hồi áp chảo xốt kem Florentine', tenPhu: 'Pan-Seared Salmon with Creamy Florentine Sauce' },
        { ten: 'Gà quay xốt Hoisin', tenPhu: 'Grilled Chicken with Hoisin Sauce' },
        { ten: 'Cá chẽm áp chảo kèm tôm, nghêu', tenPhu: 'Pan-Fried Sea Bass & Prawn, Clams' },
        { ten: 'Cá hồi áp chảo xốt Teriyaki', tenPhu: 'Teriyaki-glazed Salmon' },
        { ten: 'Thăn nội bò New Zealand nướng', tenPhu: 'Grilled New Zealand Beef Tenderloin' }
      ] };
      var trangMieng = { phan: 'Tráng miệng', mon: [
        { ten: 'Panna cotta chanh dây', tenPhu: 'Passion Fruit Panna Cotta' },
        { ten: 'Chè tứ bảo', tenPhu: 'Four-Treasure Sweet Soup' },
        { ten: 'Chè khúc bạch trái cây', tenPhu: 'Vietnamese Panna Cotta & Fruit Jelly' },
        { ten: 'Bánh chocolate', tenPhu: 'Chocolate Cake' },
        { ten: 'Bánh Red Velvet và kem vanilla', tenPhu: 'Red Velvet & Vanilla Ice Cream' },
        { ten: 'Bánh flan hương sả gừng', tenPhu: 'Ginger Lemongrass Flan' },
        { ten: 'Trái cây tươi (xoài, việt quất, dâu tây)', tenPhu: 'Fresh Fruit Platter' }
      ] };
      return {
        set4: [khaiVi, supSalad, monChinh, trangMieng],
        set3: [supSalad, monChinh, trangMieng],
        treEm: [
          { phan: 'Súp', mon: [
            { ten: 'Súp hải sản măng tây và cà rốt', tenPhu: 'Seafood Soup With Asparagus & Carrot' },
            { ten: 'Súp gà xé, măng tây và bắp', tenPhu: 'Chicken Soup With Asparagus & Corn' }
          ] },
          { phan: 'Món chính', mon: [
            { ten: 'Mì Ý gà xốt kem và khoai tây chiên', tenPhu: 'Creamy Chicken Pasta & French Fries' },
            { ten: 'Mì Ý tôm xốt kem và khoai tây chiên', tenPhu: 'Creamy Prawn Pasta & French Fries' },
            { ten: 'Mì Ý bò bằm và khoai tây chiên', tenPhu: 'Spaghetti Bolognese & French Fries' },
            { ten: 'Mì Ý cá hồi xốt kem và khoai tây chiên', tenPhu: 'Creamy Salmon Pasta & French Fries' }
          ] },
          { phan: 'Tráng miệng', mon: [
            { ten: 'Kem vị dâu', tenPhu: 'Strawberry Ice Cream' },
            { ten: 'Kem vị sô-cô-la', tenPhu: 'Chocolate Ice Cream' },
            { ten: 'Kem vị dừa', tenPhu: 'Coconut Ice Cream' },
            { ten: 'Kem vị vani', tenPhu: 'Vanilla Ice Cream' }
          ] }
        ]
      };
    })(),
    chinhSachTreEm: [
      'Trẻ em dưới 6 tuổi: miễn phí vé lên tàu, ăn chung với bố mẹ và được tặng kèm 1 phần soup cho bé. Mỗi người lớn được kèm tối đa 1 bé, bé phát sinh phụ thu 100.000 VND/bé.',
      'Trẻ em từ đủ 6 tuổi đến 11 tuổi: Thực đơn trẻ em 3 món (850.000 VND/khách), tự chọn 1 món mỗi phần.',
      'Trẻ em trên 11 tuổi: tính như người lớn (Set menu 3 hoặc 4 món tự chọn). Trường hợp trẻ em trên 11 tuổi và người lớn chọn thực đơn trẻ em sẽ phụ thu 200.000 VND/khách.'
    ],
    giaTreEm: {
      // Tài liệu 2027 không nhắc phụ thu trẻ em: giữ như 2026 (Ferb, 24/12/2026).
      setMenu: { mienPhi: 'Dưới 6 tuổi (ăn chung với bố mẹ, tặng 1 phần soup)', nuaGia: null, beMienPhiMoiNguoiLon: 1, phuThuBeVuot: 100000, ghiChu: 'Mỗi người lớn kèm tối đa 1 bé dưới 6 tuổi, bé phát sinh phụ thu 100.000 VND/bé. Trẻ 6–11 tuổi: chọn Thực đơn trẻ em 3 món. Người lớn hoặc trẻ trên 11 tuổi chọn thực đơn trẻ em: phụ thu 200.000 VND/khách (Ms Nguyên báo lại).' }
    }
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
  },
  'saigon-princess': {
    'Set menu': {
      'Set 4 món tự chọn': ['anh/saigon-princess/menu/2027-bia.jpg', 'anh/saigon-princess/menu/2027-khai-vi.jpg', 'anh/saigon-princess/menu/2027-sup-salad.jpg',
        'anh/saigon-princess/menu/2027-mon-chinh-1.jpg', 'anh/saigon-princess/menu/2027-mon-chinh-2.jpg', 'anh/saigon-princess/menu/2027-trang-mieng.jpg',
        'anh/saigon-princess/menu/2027-mon-an-kem.jpg'],
      'Trẻ em – 3 món tự chọn': ['anh/saigon-princess/menu/2027-tre-em.jpg']
    }
  },
  'ben-thanh-princess': {
    'Set menu': {
      'Set 4 món tự chọn': ['anh/ben-thanh-princess/menu/2027-bia.jpg', 'anh/ben-thanh-princess/menu/2027-khai-vi.jpg', 'anh/ben-thanh-princess/menu/2027-sup-salad.jpg',
        'anh/ben-thanh-princess/menu/2027-mon-chinh-1.jpg', 'anh/ben-thanh-princess/menu/2027-mon-chinh-2.jpg', 'anh/ben-thanh-princess/menu/2027-trang-mieng.jpg'],
      'Set 3 món tự chọn': ['anh/ben-thanh-princess/menu/2027-sup-salad.jpg', 'anh/ben-thanh-princess/menu/2027-mon-chinh-1.jpg',
        'anh/ben-thanh-princess/menu/2027-mon-chinh-2.jpg', 'anh/ben-thanh-princess/menu/2027-trang-mieng.jpg', 'anh/ben-thanh-princess/menu/2027-bia.jpg'],
      'Trẻ em – 3 món tự chọn': ['anh/ben-thanh-princess/menu/2027-tre-em.jpg']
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

// Ngày bắt đầu dùng giá 2027 của một tàu: mặc định 01/01/2027, tàu có tuNgay riêng (Bến Thành Princess: 01/03/2027).
function ngayApDung2027(slug) {
  return (slug && GIA_2027[slug] && GIA_2027[slug].tuNgay) || NGAY_AP_DUNG_GIA_2027;
}

// Ngày đi có dùng giá 2027 không (YYYY-MM-DD so sánh chuỗi). Có slug thì theo ngày áp dụng riêng của tàu.
function laNgayGia2027(ngay, slug) {
  return typeof ngay === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(ngay) && ngay >= ngayApDung2027(slug);
}

// Thực đơn tạm ngừng bán vào một ngày cụ thể (hợp đồng của tàu). Dòng bị ngừng vẫn giữ chỉ số (mã món không đổi), chỉ ẩn khỏi danh sách chọn.
var NGUNG_BAN_THEO_NGAY = {
  'ben-thanh-princess': [
    { ngay: '2027-01-01', tieuDe: 'Set menu', mau: /^3 món/, lyDo: 'Không mở bán ngày 01/01/2027' }
  ]
};

// Gắn dữ liệu 2027 vào 1 tàu (sửa tại chỗ). Tàu không có trong GIA_2027 giữ nguyên.
function datGia2027(tau) {
  var moi = tau && GIA_2027[tau.slug];
  if (!moi || tau.la2027) return tau;
  tau.bangGia = JSON.parse(JSON.stringify(moi.bangGia));
  tau.phuThuSetMotKhach = moi.phuThuSetMotKhach || 0;
  tau.motLoaiSetMoiDoan = !!moi.motLoaiSetMoiDoan;
  if (moi.chinhSachTreEm) tau.chinhSachTreEm = moi.chinhSachTreEm.slice();
  ['noiBat', 'loTrinh', 'giaiTri'].forEach(function (k) { if (moi[k]) tau[k] = moi[k].slice(); });
  if (moi.moTaNgan) tau.moTaNgan = moi.moTaNgan;
  tau.thucDonTuChon = moi.thucDonTuChon ? JSON.parse(JSON.stringify(moi.thucDonTuChon)) : null;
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

// Tàu dùng cho một ngày đi: từ ngày áp dụng 2027 của tàu trả bản sao có giá/menu/ảnh/chính sách 2027; trước đó trả đúng tàu cũ.
// Ngày có thực đơn ngừng bán (NGUNG_BAN_THEO_NGAY) trả thêm bản sao đánh dấu các dòng đó.
var BO_NHO_TAU_2027 = {};
// Giá ngày đặc biệt của Indochina Queen và Indochina Star (file "Noel- Tết DL" của tàu, Ferb gửi 27/12/2026):
// ngày đi trong danh sách thay toàn bộ bảng giá thường bằng bảng dưới (thực đơn buffet đặc biệt, giá đã gồm 8% VAT).
// Trẻ em 5–9 tuổi (1m – dưới 1,3m) tính 70% giá người lớn của ngày đó (Ferb 27/12/2026); dưới 5 tuổi miễn phí, từ 10 tuổi tính người lớn.
// Không cộng phụ thu lễ lên giá này.
var GHI_CHU_NGAY_LE = 'Giá đêm Giao thừa 31/12/2026 và Tết Dương lịch 01/01/2027 (thực đơn buffet đặc biệt), đã bao gồm 8% VAT, chưa bao gồm thức uống. Trẻ em 5–9 tuổi (1m – dưới 1,3m) tính 70% giá người lớn. Thực đơn có thể thay đổi theo mùa hoặc nguyên liệu có sẵn.';
var GIA_NGAY_LE = {
  'indochina-queen': {
    ngay: ['2026-12-24', '2026-12-31', '2027-01-01'],
    bangGia: [
      {
        tieuDe: 'Buffet',
        ghiChu: GHI_CHU_NGAY_LE + ' Ngày này không phục vụ set menu thường; phòng VIP tầng 3 phục vụ buffet.',
        dong: [
          { ten: 'Tầng 1', tenPhu: null, gia: 650000 },
          { ten: 'Tầng 2', tenPhu: null, gia: 750000 },
          { ten: 'Tầng 3 – Sảnh ngoài', tenPhu: null, gia: 850000 },
          { ten: 'Tầng 3 – Phòng VIP', tenPhu: null, gia: 950000 }
        ]
      }
    ],
    anhThucDon: {
      'Buffet': {
        'Tầng 1': ['anh/indochina-queen/menu/giao-thua-buffet-1.jpg', 'anh/indochina-queen/menu/giao-thua-buffet-2.jpg'],
        'Tầng 2': ['anh/indochina-queen/menu/giao-thua-buffet-1.jpg', 'anh/indochina-queen/menu/giao-thua-buffet-2.jpg'],
        'Tầng 3 – Sảnh ngoài': ['anh/indochina-queen/menu/giao-thua-buffet-1.jpg', 'anh/indochina-queen/menu/giao-thua-buffet-2.jpg'],
        'Tầng 3 – Phòng VIP': ['anh/indochina-queen/menu/giao-thua-buffet-1.jpg', 'anh/indochina-queen/menu/giao-thua-buffet-2.jpg']
      }
    }
  },
  'indochina-star': {
    ngay: ['2026-12-24', '2026-12-31', '2027-01-01'],
    bangGia: [
      {
        tieuDe: 'Buffet',
        ghiChu: GHI_CHU_NGAY_LE,
        dong: [
          { ten: 'Tầng 1', tenPhu: null, gia: 750000 },
          { ten: 'Tầng 2', tenPhu: null, gia: 850000 }
        ]
      },
      {
        tieuDe: 'Set menu – Tầng 3 (sân thượng)',
        ghiChu: 'Set menu sân thượng đêm Giao thừa 31/12/2026 và Tết Dương lịch 01/01/2027: khai vị Caprese bruschetta, salad Cobb, pizza Mexico sốt Guacamole, cá bống mú đút lò ăn kèm cơm hoa đậu biếc, tráng miệng panna cotta lá dứa kem táo. Giá đã bao gồm 8% VAT, chưa bao gồm thức uống. Trẻ em 5–9 tuổi chọn suất “Trẻ em” (70% giá người lớn); dưới 5 tuổi miễn phí.',
        dong: [
          { ten: 'Set menu Tầng 3', tenPhu: null, gia: 1200000 },
          { ten: 'Set menu Tầng 3 – Trẻ em 5–9 tuổi (70%)', tenPhu: null, gia: 840000 }
        ]
      }
    ],
    anhThucDon: {
      'Buffet': {
        'Tầng 1': ['anh/indochina-star/menu/giao-thua-buffet-1.jpg', 'anh/indochina-star/menu/giao-thua-buffet-2.jpg', 'anh/indochina-star/menu/giao-thua-buffet-3.jpg'],
        'Tầng 2': ['anh/indochina-star/menu/giao-thua-buffet-1.jpg', 'anh/indochina-star/menu/giao-thua-buffet-2.jpg', 'anh/indochina-star/menu/giao-thua-buffet-3.jpg']
      },
      'Set menu – Tầng 3 (sân thượng)': {
        'Set menu Tầng 3': ['anh/indochina-star/menu/giao-thua-tang-3.jpg'],
        'Set menu Tầng 3 – Trẻ em 5–9 tuổi (70%)': ['anh/indochina-star/menu/giao-thua-tang-3.jpg']
      }
    }
  }
};
var BO_NHO_NGAY_LE = {};
function giaNgayLeCuaTau(slug, ngay) {
  var g = GIA_NGAY_LE[slug];
  return g && g.ngay.indexOf(ngay) !== -1 ? g : null;
}
function apGiaNgayLe(tau, ngay) {
  var g = tau && giaNgayLeCuaTau(tau.slug, ngay);
  if (!g) return tau;
  var khoa = tau.slug + '|' + ngay;
  var nho = BO_NHO_NGAY_LE[khoa];
  if (nho && nho.goc === tau) return nho.ban;
  var ban = {};
  for (var k in tau) if (Object.prototype.hasOwnProperty.call(tau, k)) ban[k] = tau[k];
  ban.bangGia = JSON.parse(JSON.stringify(g.bangGia));
  ban.anhThucDon = g.anhThucDon;
  ban.giaNgayLe = true;
  ban.phanTramTreBuffet = 70;
  delete ban.phuThuSetMotKhach;
  delete ban.motLoaiSetMoiDoan;
  ban.phienBanGia = 'le-' + ngay;
  BO_NHO_NGAY_LE[khoa] = { goc: tau, ban: ban };
  return ban;
}
function tauTheoNgay(tau, ngay) {
  return apGiaNgayLe(danhDauNgungBan(tauTheoNgay2027(tau, ngay), ngay), ngay);
}
var BO_NHO_NGUNG_BAN = {};
function danhDauNgungBan(tau, ngay) {
  var ds = tau && NGUNG_BAN_THEO_NGAY[tau.slug];
  if (!ds) return tau;
  var quy = ds.filter(function (q) { return q.ngay === ngay; });
  if (quy.length === 0) return tau;
  var khoa = tau.slug + '|' + ngay;
  var nho = BO_NHO_NGUNG_BAN[khoa];
  if (nho && nho.goc === tau) return nho.ban;
  var ban = {};
  for (var k in tau) if (Object.prototype.hasOwnProperty.call(tau, k)) ban[k] = tau[k];
  ban.bangGia = (tau.bangGia || []).map(function (bang) {
    var b = {};
    for (var kb in bang) if (Object.prototype.hasOwnProperty.call(bang, kb)) b[kb] = bang[kb];
    b.dong = (bang.dong || []).map(function (d) {
      var q = quy.filter(function (x) { return x.tieuDe === bang.tieuDe && x.mau.test(d.ten); })[0];
      if (!q) return d;
      var dd = {};
      for (var kd in d) if (Object.prototype.hasOwnProperty.call(d, kd)) dd[kd] = d[kd];
      dd.ngungBan = q.lyDo;
      return dd;
    });
    return b;
  });
  ban.phienBanGia = (tau.la2027 ? '2027' : '2026') + '|' + ngay;
  BO_NHO_NGUNG_BAN[khoa] = { goc: tau, ban: ban };
  return ban;
}
function tauTheoNgay2027(tau, ngay) {
  if (!tau || tau.la2027 || !GIA_2027[tau.slug] || !laNgayGia2027(ngay, tau.slug)) return tau;
  var nho = BO_NHO_TAU_2027[tau.slug];
  if (nho && nho.goc === tau) return nho.ban;
  var ban = {};
  for (var k in tau) if (Object.prototype.hasOwnProperty.call(tau, k)) ban[k] = tau[k];
  datGia2027(ban);
  BO_NHO_TAU_2027[tau.slug] = { goc: tau, ban: ban };
  return ban;
}

// Đè giá 2027 lên toàn bộ dữ liệu (sửa tại chỗ): trang nội bộ giá 2027, và cả web từ ngày áp dụng của từng tàu.
// homNay (không bắt buộc): chỉ đè tàu đã tới ngày áp dụng (Bến Thành Princess: từ 01/03/2027).
function apDungGia2027(dsTau, giaTreEm, homNay) {
  for (var i = 0; i < dsTau.length; i++) {
    var moi = GIA_2027[dsTau[i].slug];
    if (!moi) continue;
    if (homNay && !laNgayGia2027(homNay, dsTau[i].slug)) continue;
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
  if (laNgayGia2027(vn)) apDungGia2027(DANH_SACH_TAU, typeof GIA_TRE_EM !== 'undefined' ? GIA_TRE_EM : null, vn);
})();

if (typeof module !== 'undefined') {
  module.exports = { GIA_2027, GIA_NGAY_LE, giaNgayLeCuaTau, NGAY_AP_DUNG_GIA_2027, ANH_THUC_DON_2027, CHINH_SACH_SET_QUEEN_2027, NGUNG_BAN_THEO_NGAY, apDungGia2027, tauTheoNgay, laNgayGia2027, ngayApDung2027, datGia2027 };
}
