// Giá 2027 Saigon Princess và Bến Thành Princess: set tự chọn món, món phụ thu, 2 mốc của Bến Thành, ngày nghỉ Tết.
const test = require('node:test');
const assert = require('node:assert');
global.CAU_HINH = require('../js/cau-hinh.js').CAU_HINH;
const { DANH_SACH_TAU, GIA_TRE_EM } = require('../js/du-lieu-tau.js');
const g = require('../js/gia-2027.js');
const ht = require('../js/hien-thi.js');
const dc = require('../js/dat-cho.js');
const lc = require('../js/lich-cho.js');

const tau = (slug) => DANH_SACH_TAU.find((t) => t.slug === slug);
const SP = tau('saigon-princess');
const BT = tau('ben-thanh-princess');
const tenSet = (t, ngay) => ht.layThucDonTheoLoai(g.tauTheoNgay(t, ngay)).setMenu[0].dong.map((d) => d.ten);
const donMau = (them) => Object.assign({
  slugTau: 'saigon-princess', ngay: '2027-01-08', loai: 'setMenu', buffetMa: '', nguoiLon: 0, treEm50: 0, treEmMienPhi: 0, mon: {}, chonMon: {},
  hoTen: 'A', soDienThoai: '0392082288', ghiChu: '', vat: false, dongY: true, maDon: 'VT270108ABCD'
}, them);

test('Saigon Princess: truoc 01/01/2027 giu 20 set cu; tu 01/01/2027 chi con set 4 mon tu chon 1.600.000 va tre em 850.000', () => {
  assert.strictEqual(tenSet(SP, '2026-12-31').length, 20);
  const moi = ht.layThucDonTheoLoai(g.tauTheoNgay(SP, '2027-01-01')).setMenu[0].dong;
  assert.deepStrictEqual(moi.map((d) => [d.ten, d.gia, d.tuChon]), [['Set 4 món tự chọn', 1600000, 'set4'], ['Trẻ em – 3 món tự chọn', 850000, 'treEm']]);
  const t27 = g.tauTheoNgay(SP, '2027-01-01');
  assert.deepStrictEqual(t27.thucDonTuChon.set4.map((p) => [p.phan, p.mon.length]), [['Khai vị', 8], ['Súp & Salad', 9], ['Món chính', 12], ['Tráng miệng', 8]]);
  assert.strictEqual(t27.loTrinh.join(' → '), 'Cảng Sài Gòn → Bến Bạch Đằng → Cầu Ba Son → Cầu Thủ Thiêm → Landmark 81 → Cảng Sài Gòn');
  assert.notStrictEqual(g.tauTheoNgay(SP, '2026-12-31').loTrinh, t27.loTrinh, 'lo trinh moi chi tu 01/01/2027');
  // Phụ thu trẻ em giữ như 2026.
  assert.strictEqual(t27.giaTreEm.setMenu.phuThuBeVuot, 100000);
  assert.ok(t27.chinhSachTreEm.join(' ').includes('200.000 VND/khách'));
});

test('Ben Thanh: 01/01 - 28/02/2027 giu 20 set; rieng 01/01/2027 an set 3 mon; tu 01/03/2027 set 4 mon 1.500.000 / 3 mon 1.100.000 / tre em 850.000', () => {
  assert.strictEqual(g.ngayApDung2027('ben-thanh-princess'), '2027-03-01');
  assert.strictEqual(tenSet(BT, '2027-02-28').length, 20);
  assert.strictEqual(tenSet(BT, '2027-01-02').length, 20);
  const ngay0101 = tenSet(BT, '2027-01-01');
  assert.strictEqual(ngay0101.length, 16);
  assert.ok(ngay0101.every((t) => !/^3 món/.test(t)));
  // Mã các set còn lại không đổi (giữ chỉ số dòng gốc).
  const ma = (ngay, ten) => ht.layThucDonTheoLoai(g.tauTheoNgay(BT, ngay)).setMenu[0].dong.find((d) => d.ten === ten).ma;
  assert.strictEqual(ma('2027-01-01', '4 món – Hải sản'), ma('2027-01-02', '4 món – Hải sản'));
  const moi = ht.layThucDonTheoLoai(g.tauTheoNgay(BT, '2027-03-01')).setMenu[0].dong;
  assert.deepStrictEqual(moi.map((d) => [d.ten, d.gia]), [['Set 4 món tự chọn', 1500000], ['Set 3 món tự chọn', 1100000], ['Trẻ em – 3 món tự chọn', 850000]]);
  assert.deepStrictEqual(g.tauTheoNgay(BT, '2027-03-01').thucDonTuChon.set3.map((p) => p.phan), ['Súp & Salad', 'Món chính', 'Tráng miệng']);
});

test('Ben Thanh nghi Tet 03/02 - 10/02/2027: lich khoa ngay, buoc 1 bao loi; Saigon Princess khong bi anh huong', () => {
  for (const n of ['2027-02-03', '2027-02-06', '2027-02-10']) assert.strictEqual(lc.trangThaiNgay('ben-thanh-princess', n, '2026-12-24'), 'nghi');
  assert.strictEqual(lc.trangThaiNgay('ben-thanh-princess', '2027-02-02', '2026-12-24'), 'con');
  assert.strictEqual(lc.trangThaiNgay('ben-thanh-princess', '2027-02-11', '2026-12-24'), 'con');
  assert.strictEqual(lc.trangThaiNgay('saigon-princess', '2027-02-05', '2026-12-24'), 'con');
  const html = lc.taoLichThang('ben-thanh-princess', 2027, 2, '2026-12-24', '', {});
  assert.match(html, /data-ngay="2027-02-05" disabled[^>]*title="Tàu nghỉ Tết Âm lịch từ 03\/02 đến 10\/02\/2027"/);
  assert.match(html, /<small>Nghỉ Tết<\/small>/);
  const kq = dc.kiemTraBuoc1(donMau({ slugTau: 'ben-thanh-princess', ngay: '2027-02-05', mon: { '0:0': 1 } }), DANH_SACH_TAU, '2026-12-24');
  assert.match(kq.loi.ngay, /tàu nghỉ/);
});

test('set tu chon: phai chon du 1 mon moi phan cho moi suat; mon phu thu tu cong, ghi ro tung dong', () => {
  const t27 = g.tauTheoNgay(SP, '2027-01-08');
  // 2 suất set 4 món + 1 suất trẻ em, chưa chọn món: báo lỗi.
  const don = donMau({ mon: { '0:0': 2, '0:1': 1 } });
  let kq = dc.kiemTraBuoc1(don, DANH_SACH_TAU, '2026-12-24');
  assert.match(kq.loi.mon, /Set 4 món tự chọn: phần Khai vị đã chọn 0\/2 món/);
  // Chọn đủ: khai vị 1 gỏi + 1 gan ngỗng (+299k), súp 2 súp tôm càng, chính 1 bò Hokubee + 1 sườn cừu (+399k), tráng miệng 2 flan.
  const k = dc.khoaChonMon;
  don.chonMon = {
    [k('0:0', 0, 0)]: 1, [k('0:0', 0, 6)]: 1, [k('0:0', 1, 4)]: 2, [k('0:0', 2, 2)]: 1, [k('0:0', 2, 9)]: 1, [k('0:0', 3, 1)]: 2,
    [k('0:1', 0, 0)]: 1, [k('0:1', 1, 2)]: 1
  };
  kq = dc.kiemTraBuoc1(don, DANH_SACH_TAU, '2026-12-24');
  assert.match(kq.loi.mon, /Trẻ em – 3 món tự chọn: phần Tráng miệng đã chọn 0\/1 món/);
  don.chonMon[k('0:1', 2, 3)] = 1;
  kq = dc.kiemTraBuoc1(don, DANH_SACH_TAU, '2026-12-24');
  assert.ok(kq.hopLe, JSON.stringify(kq.loi));
  const tt = dc.tomTatDon(don, SP, GIA_TRE_EM);
  assert.deepStrictEqual(tt.dong.map((d) => [d.ten, d.gia, d.soLuong, d.thanhTien]), [
    ['Set menu Set 4 món tự chọn', 1600000, 2, 3200000],
    ['Phụ thu món Gan ngỗng áp chảo (Set 4 món tự chọn)', 299000, 1, 299000],
    ['Phụ thu món Sườn cừu nướng (Set 4 món tự chọn)', 399000, 1, 399000],
    ['Set menu Trẻ em – 3 món tự chọn', 850000, 1, 850000]
  ]);
  assert.strictEqual(tt.tong, 3200000 + 299000 + 399000 + 850000);
  assert.strictEqual(tt.dong[0].chiTiet, 'Khai vị: Gỏi hoa tôm sú, Gan ngỗng áp chảo · Súp & Salad: Súp tôm càng x2 · Món chính: Bò Hokubee nướng, Sườn cừu nướng · Tráng miệng: Bánh flan và kem vanilla x2');
  assert.deepStrictEqual([tt.khach.nguoiLon, tt.khach.treEm50], [2, 1]);
  // Tin nhắn và email có chi tiết món đã chọn.
  assert.ok(dc.soanTinNhanDatCho(don, SP, GIA_TRE_EM, null).includes('(Khai vị: Gỏi hoa tôm sú, Gan ngỗng áp chảo'));
  // Khung chọn món hiện đủ 4 phần, đếm đúng.
  const html = dc.taoKhoiChonMon(t27, don, GIA_TRE_EM, { linkZalo: '#' });
  assert.match(html, /data-tcm-dem="0:0\|0">Đã chọn 2\/2/);
  assert.match(html, /Phụ thu \+299\.000/);
  assert.ok(html.includes('name="chon:0:0|2|9"'));
});

test('set tu chon: giam so suat thi bot mon da chon cho vua, bo set khong con chon', () => {
  const t27 = g.tauTheoNgay(SP, '2027-01-08');
  const k = dc.khoaChonMon;
  const don = donMau({ mon: { '0:0': 1, '0:1': 0 }, chonMon: { [k('0:0', 0, 0)]: 2, [k('0:0', 0, 1)]: 1, [k('0:1', 0, 0)]: 1 } });
  dc.gonChonMon(t27, don);
  assert.deepStrictEqual(don.chonMon, { [k('0:0', 0, 0)]: 1 });
});

test('canh bao tre em Saigon Princess 2027: van bao phu thu 100.000 VND/be vuot nhu 2026', () => {
  const don = donMau({ mon: { '0:0': 1 }, treEmMienPhi: 2 });
  assert.match(dc.canhBaoTreEm(don, SP, GIA_TRE_EM), /1 bé vượt phụ thu 100\.000 VND\/bé\. Phụ thu đã cộng vào đơn\./);
  const tt = dc.tomTatDon(don, SP, GIA_TRE_EM);
  assert.deepStrictEqual(tt.dong[tt.dong.length - 1], { ten: "Phụ thu bé dưới 6 tuổi vượt quy định (mỗi người lớn kèm 1 bé)", gia: 100000, soLuong: 1, thanhTien: 100000 });
});

test('trang tau: bang goi do uong chi de xem (khong chon duoc), danh sach mon tu chon co gia phu thu', () => {
  const t27 = g.tauTheoNgay(SP, '2027-01-08');
  assert.ok(ht.layNhomThucDon(t27).every((n) => !/free-flow|ăn kèm/.test(n.tieuDe)));
  const html = ht.taoTrangTau(t27, require('../js/du-lieu-tau.js').LIEN_HE, '../');
  assert.match(html, /Gói đồ uống không giới hạn \(free-flow\)/);
  assert.match(html, /Essential – 2 giờ: <strong>400\.000 VND<\/strong> \/ khách/);
  assert.match(html, /Danh sách món – Set 4 món tự chọn/);
  assert.match(html, /Gan ngỗng áp chảo <b class="mtc-phu-thu">\+299\.000 VND<\/b>/);
});

test('apDungGia2027 theo ngay: 01/01/2027 chua doi Ben Thanh, 01/03/2027 moi doi', () => {
  const ban = () => JSON.parse(JSON.stringify(DANH_SACH_TAU));
  const a = g.apDungGia2027(ban(), null, '2027-01-01');
  assert.ok(a.find((t) => t.slug === 'saigon-princess').la2027);
  assert.ok(!a.find((t) => t.slug === 'ben-thanh-princess').la2027);
  const b = g.apDungGia2027(ban(), null, '2027-03-01');
  assert.ok(b.find((t) => t.slug === 'ben-thanh-princess').la2027);
});

test('goi do uong free-flow: chon goi + so khach, tu cong thanh dong rieng; tau khac khong co goi', () => {
  const t27 = g.tauTheoNgay(SP, '2027-01-08');
  const cac = dc.layCacGoiDoUong(t27);
  assert.deepStrictEqual(cac.map((x) => [x.ten, x.gia]), [['Essential – 2 giờ', 400000], ['Essential – 3 giờ', 650000], ['Premium – 2 giờ', 600000],
    ['Premium – 3 giờ', 750000], ['Signature – 2 giờ', 750000], ['Signature – 3 giờ', 950000]]);
  assert.strictEqual(dc.layCacGoiDoUong(SP).length, 0, 'gia 2026 chua co goi');
  assert.strictEqual(dc.layCacGoiDoUong(g.tauTheoNgay(BT, '2027-03-05')).length, 6);
  const premium3 = cac.find((x) => x.ten === 'Premium – 3 giờ').ma;
  const k = dc.khoaChonMon;
  const don = donMau({ mon: { '0:0': 1 }, doUong: { ma: premium3, soKhach: 2 },
    chonMon: { [k('0:0', 0, 0)]: 1, [k('0:0', 1, 0)]: 1, [k('0:0', 2, 0)]: 1, [k('0:0', 3, 0)]: 1 } });
  const tt = dc.tomTatDon(don, SP, GIA_TRE_EM);
  assert.deepStrictEqual(tt.dong[tt.dong.length - 1], { ten: 'Gói đồ uống Premium – 3 giờ (free-flow)', gia: 750000, soLuong: 2, thanhTien: 1500000 });
  assert.strictEqual(tt.tong, 1600000 + 1500000);
  assert.ok(dc.kiemTraBuoc1(don, DANH_SACH_TAU, '2026-12-24').hopLe);
  don.doUong.soKhach = 0;
  assert.match(dc.kiemTraBuoc1(don, DANH_SACH_TAU, '2026-12-24').loi.mon, /Gói đồ uống/);
  const html = dc.taoKhoiGoiDoUong(t27, donMau({ doUong: { ma: premium3, soKhach: 2 } }));
  assert.match(html, /<option value="[^"]+" selected>Premium – 3 giờ – 750\.000 VND\/khách<\/option>/);
  assert.ok(html.includes('name="doUong:soKhach"'));
});
