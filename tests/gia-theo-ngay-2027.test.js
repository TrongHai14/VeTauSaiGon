// Từ 01/01/2027 Queen/Star tự dùng giá, menu, ảnh, chính sách 2027 theo NGÀY ĐI; trước đó giữ giá cũ.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
global.CAU_HINH = require('../js/cau-hinh.js').CAU_HINH;
const dc = require('../js/dat-cho.js');
const ht = require('../js/hien-thi.js');
const g = require('../js/gia-2027.js');
const { DANH_SACH_TAU, GIA_TRE_EM } = require('../js/du-lieu-tau.js');
const tau = (s) => DANH_SACH_TAU.find((t) => t.slug === s);
// 31/12/2026 và 01/01/2027 Queen/Star dùng giá Giao thừa / Tết Dương lịch (tests/gia-giao-thua.test.js): dùng 30/12 và 02/01.
const don = (them) => Object.assign({ slugTau: 'indochina-queen', ngay: '2026-12-30', loai: 'buffet', buffetMa: '0:1', nguoiLon: 13, treEm50: 0, treEmMienPhi: 0, mon: {} }, them);

test('Queen buffet Tầng 2 × 13: 30/12/2026 giá cũ 8.008.000, 02/01/2027 giá mới 8.580.000', () => {
  assert.strictEqual(dc.tomTatDon(don(), tau('indochina-queen'), GIA_TRE_EM).tong, 8008000);
  assert.strictEqual(dc.tomTatDon(don({ ngay: '2027-01-02' }), tau('indochina-queen'), GIA_TRE_EM).tong, 8580000);
});
test('Star 2027: Tầng 1 660.000, Tầng 2 770.000; tàu khác không đổi', () => {
  assert.strictEqual(dc.tomTatDon(don({ slugTau: 'indochina-star', ngay: '2027-03-01', buffetMa: '0:0', nguoiLon: 1 }), tau('indochina-star'), GIA_TRE_EM).tong, 660000);
  assert.strictEqual(dc.tomTatDon(don({ slugTau: 'indochina-star', ngay: '2027-03-01', buffetMa: '0:1', nguoiLon: 1 }), tau('indochina-star'), GIA_TRE_EM).tong, 770000);
  const bn = tau('ben-nghe');
  assert.strictEqual(g.tauTheoNgay(bn, '2027-03-01'), bn);
});
test('Queen set menu 2027: Queen 1–5, phụ thu 1 khách 100.000, cả đoàn 1 loại set', () => {
  const q27 = g.tauTheoNgay(tau('indochina-queen'), '2027-01-05');
  const ten = ht.layThucDonTheoLoai(q27).setMenu[0].dong.map((d) => d.ten);
  assert.deepStrictEqual(ten.slice(0, 5), ['Queen 1', 'Queen 2', 'Queen 3', 'Queen 4', 'Queen 5']);
  const mot = dc.tomTatDon(don({ ngay: '2027-01-05', loai: 'setMenu', mon: { '1:0': 1 } }), tau('indochina-queen'), GIA_TRE_EM);
  assert.strictEqual(mot.tong, 650000 + 100000);
  const loi = dc.kiemTraBuoc1(don({ ngay: '2027-01-05', loai: 'setMenu', mon: { '1:0': 2, '1:1': 2 } }), DANH_SACH_TAU, '2026-12-19').loi;
  assert.ok(loi.mon && /01 loại set menu/.test(loi.mon));
  // Cùng mã món ngày 2026 vẫn là set INDO cũ.
  assert.strictEqual(dc.tomTatDon(don({ loai: 'setMenu', mon: { '1:0': 2 } }), tau('indochina-queen'), GIA_TRE_EM).tong, 723600 * 2);
});
test('ảnh menu 2027 và quy định set menu Queen 2027 đi theo tàu 2027; dữ liệu gốc không bị sửa', () => {
  const q = tau('indochina-queen');
  const q27 = g.tauTheoNgay(q, '2027-01-02');
  assert.strictEqual(ht.layAnhMon(q27, 'Buffet', 'Tầng 1')[0].src, 'anh/indochina-queen/menu/buffet-2027.jpg');
  assert.strictEqual(ht.layAnhMon(q27, 'Set menu', 'Queen 3')[0].src, 'anh/indochina-queen/menu/set-queen-3.jpg');
  assert.ok(ht.layAnhMon(q, 'Buffet', 'Tầng 1')[0].src.indexOf('buffet-2027') === -1);
  assert.strictEqual(q27.chinhSachThem[0].id, 'set-menu-queen');
  assert.strictEqual(q.bangGia[0].dong[1].gia, 616000);
  assert.strictEqual(g.tauTheoNgay(q, '2027-02-02'), q27, 'dùng lại bản đã tạo');
  for (const f of ['anh/indochina-queen/menu/buffet-2027.jpg', 'anh/indochina-star/menu/buffet-2027.jpg', 'anh/indochina-queen/menu/set-queen-5.jpg']) {
    assert.ok(fs.existsSync(path.join(__dirname, '..', f)), f);
  }
});
test('mọi trang nạp gia-2027.js trước hien-thi.js / dat-cho.js', () => {
  for (const f of ['index.html', 'dat-cho.html', 'xac-nhan.html', 'don-cua-toi.html', 'tao-phieu.html', 'phieu-chuyen-khoan.html', 'tau/indochina-queen.html']) {
    const h = fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
    const i = h.indexOf('gia-2027.js');
    assert.ok(i > 0 && i < h.indexOf('hien-thi.js'), f);
  }
});

test('Elite 2027 (từ 01/01/2027, theo file Drive): buffet 2.189.000, set Âu 2.519.000, Á/Việt/Ấn 2.299.000, chay 1.969.000, trẻ em 1.749.000, set chill 988.000', () => {
  const e = tau('elite-of-saigon');
  const d = (them) => don(Object.assign({ slugTau: 'elite-of-saigon', buffetMa: '0:0', nguoiLon: 1 }, them));
  assert.strictEqual(dc.tomTatDon(d(), e, GIA_TRE_EM).tong, 2189000);
  assert.strictEqual(dc.tomTatDon(d({ ngay: '2027-01-08' }), e, GIA_TRE_EM).tong, 2189000);
  const e27 = g.tauTheoNgay(e, '2027-01-01');
  const gia = (bang) => e27.bangGia[bang].dong.map((x) => x.gia);
  assert.deepStrictEqual(gia(1), [2519000, 2299000, 2299000, 2299000, 1969000, 1749000, 874500]);
  assert.deepStrictEqual(gia(2), [988000, 839800, 494000]);
  assert.strictEqual(dc.tomTatDon(d({ ngay: '2027-01-01', loai: 'setMenu', mon: { '1:0': 2, '1:5': 1 } }), e, GIA_TRE_EM).tong, Math.round((2519000 * 2 + 1749000) * 1.2), '01/01 phu thu 20%');
  // Ảnh menu cũ vẫn giữ; set chill dùng ảnh thực đơn mới (không ghi giá, Drive 26/12/2026) + 2 ảnh khay.
  assert.ok(ht.layAnhMon(e27, 'Set menu – Tầng 2', 'Menu Âu').length > 0);
  const anhChill = ht.layAnhMon(e27, 'Set chill – Tầng 3 (sân thượng)', 'Elite Saigon Chill').map((x) => x.src);
  assert.deepStrictEqual(anhChill, ['anh/elite-of-saigon/menu/set-chill-1.jpg', 'anh/elite-of-saigon/menu/set-chill-menu.jpg', 'anh/elite-of-saigon/menu/set-chill-2.jpg']);
  for (const a of anhChill) assert.ok(fs.existsSync(path.join(__dirname, '..', a)), a);
  assert.ok(!fs.existsSync(path.join(__dirname, '..', 'anh/elite-of-saigon/menu/set-chill-2027.png')), 'anh cu ghi 1.089.000 da bo');
  assert.ok(/03\/09, 24\/11, 31\/12/.test(e27.bangGia[0].ghiChu), 'phu thu le 2027 them ngay');
});

test('Phu thu le, Tet tu cong thanh 1 dong ghi ro ly do (Elite tu 2027, Stellar)', () => {
  const st = tau('stellar-of-saigon');
  const e = tau('elite-of-saigon');
  const tt = (t, ngay, them) => dc.tomTatDon(don(Object.assign({ slugTau: t.slug, ngay, buffetMa: '0:0', nguoiLon: 2 }, them || {})), t, GIA_TRE_EM);
  assert.strictEqual(tt(e, '2026-12-31').dong.length, 1, 'Elite 2026 khong phu thu');
  const le = tt(e, '2027-09-03');
  assert.strictEqual(le.tong, 2189000 * 2 * 1.2);
  assert.strictEqual(le.dong[1].ten, 'Phụ thu Quốc khánh 20% (ngày 03/09/2027)');
  assert.strictEqual(tt(e, '2027-02-06').dong[1].ten, 'Phụ thu Tết Nguyên Đán 30% (ngày 06/02/2027)');
  assert.strictEqual(tt(e, '2027-04-16').dong[1].thanhTien, Math.round(2189000 * 2 * 0.2));
  assert.strictEqual(tt(e, '2027-03-08').dong.length, 1, 'ngay thuong khong phu thu');
  assert.strictEqual(tt(e, '2027-01-01', { giaRieng: { '0:0': 2500000 } }).dong.length, 1, 'da co gia dac biet thi khong cong them');
  const s = tt(st, '2026-12-31', { loai: 'setMenu', mon: { '1:0': 1 } });
  assert.ok(/Đêm Giao thừa dương lịch 20%/.test(s.dong[1].ten) && s.tong === Math.round(2190000 * 1.2));
  assert.strictEqual(tt(tau('indochina-queen'), '2027-01-02').dong.length, 1, 'tau khac khong tu phu thu');
  assert.strictEqual(tt(tau('indochina-queen'), '2027-01-01').dong.length, 1, 'Queen 01/01 gia Tet Duong lich, khong phu thu chong');
  assert.ok(dc.taoKhoiChonMon(e, don({ slugTau: e.slug, ngay: '2027-01-01' }), GIA_TRE_EM, {}).includes('là Tết Dương lịch: tàu phụ thu 20%'));
  const en = require('../js/tu-dien-en.js');
  global.TU_DIEN_EN = en.TU_DIEN_EN; global.MAU_DICH_EN = en.MAU_DICH_EN;
  const nn = require('../js/ngon-ngu.js');
  assert.strictEqual(nn.dichChuoi('Phụ thu Tết Nguyên Đán 30% (ngày 06/02/2027)', 'en'), 'Lunar New Year (Tet) surcharge 30% (06/02/2027)');
});

test('Ngay dac biet Saigon Princess, Ben Thanh Princess (thuc don, gia, gio co the doi): bao truoc, khong cong %', () => {
  const dl = require('../js/du-lieu-tau.js');
  assert.strictEqual(dl.ngayDacBietCuaNgay('ben-thanh-princess', '2027-02-14'), 'Lễ Tình nhân (Valentine)');
  assert.strictEqual(dl.ngayDacBietCuaNgay('saigon-princess', '2027-02-14'), null);
  assert.strictEqual(dl.ngayDacBietCuaNgay('saigon-princess', '2027-12-24'), 'Đêm Giáng sinh');
  assert.strictEqual(dl.ngayDacBietCuaNgay('saigon-princess', '2027-02-06'), 'Tết Nguyên Đán');
  assert.strictEqual(dl.ngayDacBietCuaNgay('saigon-princess', '2027-03-08'), null);
  assert.strictEqual(dl.ngayDacBietCuaNgay('elite-of-saigon', '2027-12-24'), null);
  const sp = tau('saigon-princess');
  assert.ok(dc.taoKhoiChonMon(sp, don({ slugTau: sp.slug, ngay: '2027-12-31', loai: 'setMenu' }), GIA_TRE_EM, {}).includes('là Đêm Giao thừa dương lịch: tàu có thể đổi thực đơn'));
  assert.strictEqual(dc.tomTatDon(don({ slugTau: sp.slug, ngay: '2027-12-31', loai: 'setMenu', mon: {} }), sp, GIA_TRE_EM).dong.filter((x) => x.phuThuLe).length, 0);
  assert.notStrictEqual(dc.khoaPhuThuLe('saigon-princess', '2027-12-31'), dc.khoaPhuThuLe('saigon-princess', '2027-12-30'));
  const en = require('../js/tu-dien-en.js');
  global.TU_DIEN_EN = en.TU_DIEN_EN; global.MAU_DICH_EN = en.MAU_DICH_EN;
  const nn = require('../js/ngon-ngu.js');
  assert.ok(/^14\/02\/2027 is Valentine's Day: the cruise may change/.test(nn.dichChuoi('Ngày 14/02/2027 là Lễ Tình nhân (Valentine): tàu có thể đổi thực đơn, giá và giờ chạy so với ngày thường. Ms Nguyên sẽ báo lại chi tiết khi xác nhận đơn.', 'en')));
});
