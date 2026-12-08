# Lịch còn chỗ bằng Google Sheet

Nguyên Nguyên là đại lý, nên còn chỗ hay không là do **tàu** quyết định. Web hoạt động như sau:

- **Mặc định mọi ngày đều nhận đặt chỗ.** Khi tàu báo hết chỗ ngày nào, Ms Nguyên mở tab **"Ngày hết chỗ"** và thêm 1 dòng gồm tàu và ngày. Web khoá ngày đó ngay, khách không bấm đặt được nữa.
- **Khách trả trước.** Sau đó Ms Nguyên xác nhận chỗ với tàu. Nếu tàu hết chỗ, Nguyên Nguyên **hoàn 100%** hoặc đổi sang ngày khác. Câu này đã ghi sẵn ở bước thanh toán, trang Chính sách và trang FAQ.
- Mọi đơn đặt trên web đều được ghi vào tab **"Đơn giữ chỗ"**, để Ms Nguyên theo dõi và đối chiếu tiền.
- Nếu sau này tàu cấp **hạn mức riêng** cho đại lý (ví dụ 50 chỗ mỗi ngày): ghi con số đó vào ô **"Số chỗ mỗi ngày"** ở tab Cài đặt. Khi đó web sẽ tự trừ dần, và giữ chỗ 1 tiếng như mô tả bên dưới.

**Các trạng thái của một đơn:**

1. Khách bấm "Tiếp tục" sang bước thanh toán → đơn ở trạng thái **Giữ chỗ** trong **1 tiếng**.
2. Khách chuyển khoản rồi bấm **"Tôi đã chuyển khoản"** → đơn chuyển sang **Chờ xác nhận**. Chỗ được giữ cho tới khi Ms Nguyên kiểm tra, không tự hết hạn nữa.
3. Ms Nguyên thấy tiền đã vào → đổi đơn sang **Đã thanh toán**. Nếu không thấy tiền → đổi sang **Hủy**, chỗ được trả lại.
4. Nếu sau 1 tiếng khách vẫn chưa bấm "Tôi đã chuyển khoản" → chỗ tự trả lại, đơn thành **Hết hạn**.

Phần cài đặt dưới đây chỉ làm **một lần**, mất khoảng 10 phút.

## Bước 1. Dán mã vào Google Sheet

1. Mở Google Sheet của Nguyên Nguyên.
2. Trên menu, chọn **Tiện ích mở rộng → Apps Script**.
3. Xoá hết chữ đang có trong khung soạn thảo.
4. Mở file mã:
   - **Trên máy tính đang có thư mục web:** mở file `cong-cu/google-sheet/lich-cho.gs` bằng VS Code.
   - **Hoặc mở trên trình duyệt:** https://raw.githubusercontent.com/TrongHai14/VeTauSaiGon/master/cong-cu/google-sheet/lich-cho.gs
5. Ở file vừa mở, bấm **Ctrl+A** rồi **Ctrl+C** để chép **toàn bộ nội dung** (khoảng 350 dòng, bắt đầu bằng `/**`). Quay lại Apps Script, bấm **Ctrl+V**.
   ⚠ Không dán đường link vào Apps Script. Dán link sẽ báo lỗi "SyntaxError: Unexpected end of input".
6. Bấm **💾 Lưu** (Ctrl+S).

## Bước 2. Chạy cài đặt lần đầu

> Đã chạy `caiDat` bằng bản mã cũ (ô "Số chỗ mỗi ngày" đang là 50)? Dán bản mã mới, chạy lại `caiDat` để có thêm tab "Ngày hết chỗ", rồi **xoá số 50** ở tab Cài đặt (để trống).

1. Trên thanh công cụ, chọn hàm **caiDat** trong ô danh sách, rồi bấm **▶ Chạy**.
2. Google sẽ hỏi quyền: bấm **Xem lại quyền** và chọn tài khoản Gmail của bạn.
3. Nếu hiện "Google chưa xác minh ứng dụng này": bấm **Nâng cao → Chuyển tới … (không an toàn) → Cho phép**. Thông báo này hiện ra vì đây là mã do chính bạn tạo.
4. Quay lại Google Sheet, bạn sẽ thấy 4 tab mới: **Cài đặt**, **Số chỗ riêng**, **Đơn giữ chỗ** và **Tổng hợp**. Tải lại trang Sheet thì sẽ có thêm menu **Vé Tàu**.

## Bước 3. Đưa lên làm "Web App"

1. Trong Apps Script, bấm **Triển khai → Tùy chọn triển khai mới**.
2. Bấm biểu tượng ⚙ cạnh "Chọn loại", chọn **Ứng dụng web**.
3. Chọn **Thực thi dưới dạng: Tôi** và **Người có quyền truy cập: Bất kỳ ai**. Khách chỉ nhận được câu trả lời còn chỗ hay hết chỗ, không xem được Sheet.
4. Bấm **Triển khai**, rồi chép **URL ứng dụng web**. Link có dạng `https://script.google.com/macros/s/…/exec`.
5. Gửi link này cho người làm web, để dán vào `lichChoOnline.url` trong `js/cau-hinh.js`.

## Bước 4. Khoá Sheet lại (bắt buộc)

Sheet chứa tên và số điện thoại khách, nên phải khoá lại.

1. Bấm **Chia sẻ**.
2. Ở **Quyền truy cập chung**, đổi sang **Bị hạn chế**.
3. Thêm email của Ms Nguyên với quyền **Người chỉnh sửa**.

Web vẫn chạy bình thường sau khi khoá.

## Dùng hằng ngày

| Tab | Dùng để |
|---|---|
| **Ngày hết chỗ** | Tàu báo hết chỗ thì thêm 1 dòng: chọn tàu, gõ ngày (2026-12-24 hoặc 24/12/2026). Mở lại ngày đó thì xoá dòng. |
| **Cài đặt** | Số chỗ mỗi ngày (**để trống** = không giới hạn; chỉ ghi số khi tàu cấp hạn mức). Số giờ giữ chỗ chờ chuyển khoản (1). Có tính bé miễn phí vào số chỗ không. **Mã quản lý**. Chặn đặt khi đã sát giờ tàu chạy. Tối đa khách mỗi đơn online (50). Số đơn chưa xong tối đa của mỗi SĐT (1): khách phải chờ đơn trước được xác nhận hoặc hủy mới đặt tiếp được. Số lượt giữ chỗ tối đa trong 10 phút (30). |
| **Số chỗ riêng** | Chỉ dùng khi có hạn mức: tàu, ngày, số chỗ riêng của ngày đó. Muốn đóng ngày thì dùng tab "Ngày hết chỗ". |
| **Đơn giữ chỗ** | Đơn khách đặt trên web sẽ tự hiện ở đây. |
| **Tháng MM/YYYY** | Báo cáo tháng: theo từng ngày đi, số khách và số đơn **Đã thanh toán** của từng tàu, số đơn chờ xác nhận, hủy/hết hạn, dòng tổng tháng. Ngày 1 hằng tháng tự tạo cho tháng trước; muốn tạo tháng bất kỳ: menu **Vé Tàu → Báo cáo tháng**. Tab này không tự đổi. |
| **Tổng hợp** | 45 ngày tới của từng tàu, tự làm mới mỗi 15 phút và khi sửa Sheet (menu **Vé Tàu → Xem chỗ còn lại 45 ngày tới** để làm mới ngay). Không đặt hạn mức: ô ghi **"Đã đặt N khách"** (đơn đã thanh toán, chờ xác nhận, đang giữ). Có hạn mức: ô là số chỗ còn lại, số **âm** là đang vượt, cần kiểm tra với tàu. |

**Khi Ms Nguyên kiểm tra tiền:**

- Ở trang xác nhận đơn (link trong email), nhập **Mã quản lý** một lần, máy sẽ tự nhớ. Tạo phiếu xong, web tự đổi đơn sang **Đã thanh toán**.
- Không nhập mã thì tự đổi trạng thái trong cột **Trạng thái** của Sheet.
- Đổi cột **Trạng thái** (Giữ chỗ, Chờ xác nhận, Đã thanh toán, Hủy, Hết hạn) thì trang **Đơn của tôi** của khách đổi theo trong khoảng 30 giây.
- Khi đơn thành **Đã thanh toán**, trang của khách tự báo "Giao dịch thành công" trong khoảng 30 giây (khách đang mở trang, hoặc mở lại trang đặt chỗ trên cùng máy trong 7 ngày). Vẫn gửi vé cho khách qua Zalo như thường.
- Nếu web báo đơn đã quá hạn và ngày đó đang **vượt chỗ**, kiểm tra lại với tàu trước khi gửi phiếu cho khách.

**Đơn khách đặt qua điện thoại hoặc Zalo không tự vào Sheet.** Thêm một dòng bằng tay:

- Tàu: chọn trong danh sách.
- Ngày đi: gõ 2026-12-24 hoặc 24/12/2026.
- Số người lớn và trẻ em. Ô Số chỗ để trống cũng được, Sheet sẽ tự cộng.
- Trạng thái: **Đã thanh toán** hoặc **Chờ xác nhận**.

Cột **Ngày đi** và **SĐT** đang để dạng chữ, đừng đổi định dạng hai cột này.

## Khi bị spam (có người đặt bừa làm hết chỗ ảo)

- Web đã có sẵn các giới hạn: mỗi đơn online tối đa 20 khách; mỗi số điện thoại giữ tối đa 2 đơn chưa chuyển khoản; toàn web tối đa 30 lượt giữ chỗ trong 10 phút. Chỗ bị giữ ảo cũng tự trả lại sau 1 tiếng.
- Muốn trả chỗ ngay:
  - Menu **Vé Tàu → Hủy các đơn chưa thanh toán của một SĐT**, nhập số điện thoại cần hủy. Lệnh này hủy cả đơn "Giữ chỗ" lẫn "Chờ xác nhận" của số đó.
  - Hoặc **Vé Tàu → Hủy TẤT CẢ đơn "Giữ chỗ"**. Lệnh này không đụng tới đơn "Chờ xác nhận" và "Đã thanh toán".
- Đơn **"Chờ xác nhận"** mà không có email đặt chỗ đi kèm, hoặc kiểm tra không thấy tiền vào, thì đổi sang **Hủy**. Đơn đã Hủy thì không ai bấm "đã chuyển khoản" để làm nó sống lại được nữa.
- Bị spam bằng nhiều số điện thoại khác nhau: ở tab **Đơn giữ chỗ**, bấm **Dữ liệu → Tạo bộ lọc**. Lọc cột **Tạo lúc** theo khoảng thời gian bị spam. Bôi đen các ô ở cột **Trạng thái** của những dòng đó, gõ **Hủy** rồi bấm **Ctrl+Enter** để điền cho tất cả. Trước khi hủy, đối chiếu với email đặt chỗ để không hủy nhầm đơn thật.
- Muốn chặn chặt hơn: giảm "Tối đa lượt giữ chỗ mỗi 10 phút" ở tab Cài đặt. Khi chạm giới hạn, khách vẫn đặt được, nhưng email sẽ ghi "CHƯA giữ được chỗ tự động" để Ms Nguyên kiểm tra bằng tay.

## Khi có bản mã mới

1. Chép mã mới vào Apps Script như Bước 1, rồi lưu.
2. Vào **Triển khai → Quản lý các bản triển khai → ✏ Chỉnh sửa**.
3. Ở **Phiên bản**, chọn **Phiên bản mới**, rồi bấm **Triển khai**.

Link Web App giữ nguyên, không phải sửa gì trên web.

Bản gửi email đơn qua Gmail: lần triển khai đầu, Google hỏi quyền **gửi email thay bạn**, bấm **Cho phép**. Email chỉ gửi tới bookingindochinaqueen@gmail.com, từ tài khoản Google đang chạy Sheet. Gmail thường giới hạn khoảng 100 email mỗi ngày.

**Bản 07/12/2026** (email vào hộp thư chính, SePay, giá ngày lễ): sau khi triển khai phiên bản mới, chạy lại menu **Vé Tàu → Cài đặt lần đầu** một lần. Lệnh này không xoá dữ liệu cũ, chỉ thêm cột **Số tiền** ở tab Đơn giữ chỗ, dòng **Mã webhook SePay** ở tab Cài đặt, tab **Giao dịch SePay** và tab **Giá đặc biệt**.

## Email đơn không vào thư rác

Từ 07/12/2026 web nhờ Google Sheet gửi email đơn **trước** (gửi từ chính Gmail chạy Sheet nên Gmail tin tưởng), FormSubmit chỉ dùng khi Sheet lỗi. Để chắc chắn hơn, tạo bộ lọc trong hộp thư bookingindochinaqueen@gmail.com:

1. Ô tìm kiếm Gmail → biểu tượng bộ lọc → ô **Tiêu đề** gõ `VT` (mọi email đơn đều có mã đơn VT…), hoặc ô **Từ** gõ `formsubmit.co`.
2. **Tạo bộ lọc** → tích **Không bao giờ gửi đến Thư rác** (và **Đánh dấu là quan trọng** nếu muốn) → **Tạo bộ lọc**.
3. Mở thư mục **Thư rác**, mở các email đơn cũ và bấm **Báo cáo không phải là thư rác** để Gmail học lại.

## SePay: tiền vào là đơn tự xác nhận

1. Đăng ký https://sepay.vn, liên kết tài khoản ngân hàng nhận tiền (cá nhân và/hoặc công ty).
2. Ở tab **Cài đặt** của Sheet, chép giá trị dòng **Mã webhook SePay (không chia sẻ)**.
3. Trong SePay: **Tích hợp → Webhooks → Thêm webhook**. URL: `<link Web App>?sepay=<mã vừa chép>`. Kiểu nội dung **application/json**, **Không xác thực**, sự kiện **Tiền vào**.
4. Khách chuyển khoản đúng **mã đơn** (nội dung chuyển khoản mặc định) và **đủ số tiền** thì đơn tự sang **Đã thanh toán**, trang của khách tự báo "Giao dịch thành công", Ms Nguyên nhận email "Đã nhận đủ tiền đơn VT… – tạo phiếu gửi khách". Phiếu và code vé vẫn tạo ở trang xác nhận như cũ.
5. Không tự xác nhận (đổi sang **Chờ xác nhận** và gửi email để kiểm tra tay) khi: chuyển thiếu, đơn đã Hủy, đơn không có số tiền, số tiền thấp bất thường, ngày đi có **giá đặc biệt**, hoặc đơn quá hạn mà ngày đó đã hết chỗ. Tiền vào không có mã đơn cũng được ghi lại và báo email.
6. Mọi giao dịch ghi ở tab **Giao dịch SePay**. SePay gửi lại cùng giao dịch thì Sheet bỏ qua, không tính 2 lần. Google trả lời SePay qua một bước chuyển hướng nên SePay đôi khi báo "thất bại" dù Sheet đã ghi: xem tab Giao dịch SePay để chắc chắn.

## Giá ngày lễ (giá đặc biệt)

Mở **https://vetausaigon.vn/quan-ly-gia.html** (trang nội bộ, không có liên kết từ web khách). Nhập Mã quản lý, chọn tàu, khoảng ngày, gõ giá mới cho món cần đổi rồi **Lưu đợt giá**. Khách chọn ngày đó trên trang đặt chỗ thấy ngay giá mới (có dòng báo "áp dụng giá đặc biệt"); phiếu nhập tay cũng tự áp giá này. Xoá đợt ở danh sách bên dưới thì về giá thường. Cũng có thể sửa thẳng tab **Giá đặc biệt** trong Sheet (cột Món ghi đúng "Tên bảng|Tên món", ví dụ `Buffet|Tầng 1`, `Set menu|INDO8`).

## Mở lại đơn nhắn riêng theo mã đơn

Mỗi lần tạo phiếu ở `phieu-chuyen-khoan.html` hoặc `tao-phieu.html`, web lưu cả đơn vào tab **Phiếu nhắn riêng** theo mã đơn (bản demo lưu vào tab **Phiếu nhắn riêng (demo)**). Sửa rồi tạo lại thì ghi đè đúng dòng đó. Muốn sửa, thêm hoặc bớt: gõ mã đơn và Mã quản lý vào ô **Mở đơn đã tạo** ở đầu trang, bấm **Mở đơn**, sửa rồi tạo phiếu lại. Máy nào cũng mở được. Không sửa tay cột "Dữ liệu".

## Trang chỉnh sửa giá, menu, chính sách (bản demo)

Mở **https://tronghai14.github.io/VeTauSaiGon-demo/chinh-sua.html** (trang nội bộ trên bản demo). Nhập Mã quản lý, chọn tàu, sửa:
điểm nổi bật, giờ chạy, lộ trình, từng bảng giá (thêm / xoá / đổi tên món, giá, ảnh menu), chính sách trẻ em (chữ), giải trí, khuyến mãi. Bấm **Lưu lên demo** rồi **Xem trang tàu**.

- Ảnh menu: bấm **Tải ảnh lên** (ảnh tự thu nhỏ, lưu vào thư mục Google Drive "Vé Tàu – ảnh chỉnh sửa"), hoặc dán link ảnh / link chia sẻ Google Drive (chế độ "Ai có link đều xem được").
- Bản sửa lưu ở tab **Bản sửa (demo)** của Sheet (không sửa tay tab này). **Chỉ bản demo đổi**, web thật vetausaigon.vn giữ nguyên.
- Bấm **Bỏ bản sửa tàu này** để demo về như web thật.
- Ưng rồi: anh Hải chạy `node cong-cu/lay-ban-sua.js` (chép bản sửa vào `js/du-lieu-sua.js`, tải ảnh về `anh/`), `npm test`, commit rồi push.
- Cách tính tiền trẻ em (mốc tuổi, 50%...) không sửa ở trang này.
- Lần đầu cập nhật Apps Script có phần này, Google sẽ hỏi thêm quyền **Google Drive** (để lưu ảnh): bấm Cho phép.
