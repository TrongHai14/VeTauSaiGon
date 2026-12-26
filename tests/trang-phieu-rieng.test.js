// Trang phiếu riêng: tao-phieu-coc.html (chọn sẵn cọc 50%), tao-phieu-2027.html (giá Queen/Star 2027).
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const doc = (rel) => fs.readFileSync(path.join(__dirname, '..', rel), 'utf8');
const { apDungGia2027 } = require('../js/gia-2027.js');

const taoBanSao = () => {
  delete require.cache[require.resolve('../js/du-lieu-tau.js')];
  const d = require('../js/du-lieu-tau.js');
  return { ds: JSON.parse(JSON.stringify(d.DANH_SACH_TAU)), te: JSON.parse(JSON.stringify(d.GIA_TRE_EM)) };
};
const gia = (tau, loai, ten) => tau.bangGia.find((n) => n.tieuDe === loai).dong.find((d) => d.ten === ten).gia;

test('tao-phieu.html giữ nguyên: thanh toán đủ chọn sẵn, không ép giá 2027 (giá theo ngày đi)', () => {
  const h = doc('tao-phieu.html');
  assert.match(h, /name="kieuPhieu" value="du" checked/);
  assert.ok(!h.includes('apDungGia2027('));
});
test('tao-phieu-coc.html: cọc 50% chọn sẵn, nút "Đã cọc 50%", noindex, giá hiện hành', () => {
  const h = doc('tao-phieu-coc.html');
  assert.match(h, /name="kieuPhieu" value="coc50" checked/);
  assert.match(h, /Tạo phiếu “Đã cọc 50%”/);
  assert.match(h, /noindex/);
  assert.ok(!h.includes('apDungGia2027('));
});
test('tao-phieu-2027.html: nạp gia-2027.js sau dữ liệu tàu và áp trước khi chạy trang', () => {
  const h = doc('tao-phieu-2027.html');
  assert.match(h, /noindex/);
  const iDuLieu = h.indexOf('js/du-lieu-sua.js'), iGia = h.indexOf('js/gia-2027.js'), iAp = h.indexOf('apDungGia2027(DANH_SACH_TAU, GIA_TRE_EM)'), iChay = h.indexOf('khoiChayTrangTaoPhieu()');
  assert.ok(iDuLieu > 0 && iGia > iDuLieu && iAp > iGia && iChay > iAp);
});
test('robots.txt chặn 2 trang mới; trang khách không có link tới', () => {
  const r = doc('robots.txt');
  assert.ok(r.includes('Disallow: /tao-phieu-coc.html') && r.includes('Disallow: /tao-phieu-2027.html'));
  for (const f of ['index.html', 'dat-cho.html', 'faq.html', 'chinh-sach.html']) assert.ok(!/tao-phieu-(coc|2027)/.test(doc(f)), f);
});
test('apDungGia2027: Queen/Star đổi sang giá 2027, tàu khác giữ nguyên', () => {
  const { ds, te } = taoBanSao();
  const goc = JSON.stringify(ds.find((t) => t.slug === 'ben-nghe'));
  apDungGia2027(ds, te);
  const q = ds.find((t) => t.slug === 'indochina-queen'), s = ds.find((t) => t.slug === 'indochina-star');
  assert.deepStrictEqual([gia(q, 'Buffet', 'Tầng 1'), gia(q, 'Buffet', 'Tầng 2'), gia(q, 'Buffet', 'Tầng 3')], [605000, 660000, 715000]);
  assert.strictEqual(gia(q, 'Set menu', 'Queen 5'), 1500000);
  assert.strictEqual(gia(q, 'Set menu', 'Queen 1 – Trẻ em 5–9 tuổi (70%)'), 455000);
  assert.strictEqual(q.phuThuSetMotKhach, 100000);
  assert.strictEqual(q.motLoaiSetMoiDoan, true);
  assert.deepStrictEqual([gia(s, 'Buffet', 'Tầng 1'), gia(s, 'Buffet', 'Tầng 2')], [660000, 770000]);
  assert.strictEqual(te['indochina-queen'].setMenu.mienPhi, 'Dưới 05 tuổi');
  assert.strictEqual(JSON.stringify(ds.find((t) => t.slug === 'ben-nghe')), goc);
});
test('dữ liệu hiện hành (js/du-lieu-tau.js) vẫn là giá cũ', () => {
  const { ds } = taoBanSao();
  assert.strictEqual(gia(ds.find((t) => t.slug === 'indochina-queen'), 'Buffet', 'Tầng 2'), 616000);
});

// ---------- Phiếu chuyển khoản cọc 50% / giá 2027 ----------
const vm = require('node:vm');
global.CAU_HINH = global.CAU_HINH || require('../js/cau-hinh.js').CAU_HINH;
const dcCK = require('../js/dat-cho.js');
const htCK = require('../js/hien-thi.js');
const duLieuCK = require('../js/du-lieu-tau.js');
const taoCtxCK = () => {
  const ctx = Object.assign({}, dcCK, duLieuCK, {
    hamHienThi: htCK, escapeHtmlDatCho: htCK.escapeHtml, soVnd: (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'),
    timTauTheoSlug: (ds, slug) => ds.find((t) => t.slug === slug) || null, taoAnhLogo: () => '', TEN_LOAI_DICH_VU: { buffet: 'Buffet', setMenu: 'Set menu' }, taoAnhQR: () => '', CAU_HINH: global.CAU_HINH
  });
  vm.createContext(ctx);
  vm.runInContext(doc('js/tao-phieu.js'), ctx);
  return ctx;
};
const donCK = { slugTau: 'indochina-queen', ngay: '2026-12-30', loai: 'buffet', buffetMa: '0:1', nguoiLon: 13, treEm50: 0, treEmMienPhi: 0, mon: {},
  hoTen: 'Nguyen Van A', soDienThoai: '0901234567', email: '', ghiChu: '', vat: false, congTy: {}, taiKhoan: 'caNhan', maDon: 'VT261219ABCD', ngayDat: '2026-12-19', giaRieng: {}, dongThem: [] };
const tkCK = { nganHang: 'ACB', soTaiKhoan: '123', chuTaiKhoan: 'A', anhQR: 'data:image/png;base64,x' };

test('phiếu chuyển khoản cọc 50%: số tiền cọc 4.004.000, khối tổng/cọc/còn lại; phiếu thường giữ tổng', () => {
  const ctx = taoCtxCK();
  const tau = duLieuCK.DANH_SACH_TAU.find((t) => t.slug === 'indochina-queen');
  const coc = ctx.taoPhieuChuyenKhoanHtml(donCK, tau, duLieuCK.CONG_TY, duLieuCK.LIEN_HE, duLieuCK.GIA_TRE_EM, tkCK, true);
  assert.match(coc, /CHUYỂN KHOẢN CỌC 50%/);
  assert.match(coc, /Số tiền cọc<\/td><td class="do">4\.004\.000 VND/);
  assert.match(coc, /Tiền cọc cần chuyển \(50%\)<\/span><b>4\.004\.000 VND/);
  assert.match(coc, /Còn lại thanh toán sau khi lên tàu<\/span><b>4\.004\.000 VND/);
  const du = ctx.taoPhieuChuyenKhoanHtml(donCK, tau, duLieuCK.CONG_TY, duLieuCK.LIEN_HE, duLieuCK.GIA_TRE_EM, tkCK);
  assert.match(du, /Số tiền<\/td><td class="do">8\.008\.000 VND/);
  assert.ok(!du.includes('phieu-coc'));
  const tin = ctx.soanTinChuyenKhoan(donCK, tau, duLieuCK.GIA_TRE_EM, tkCK, true);
  assert.match(tin, /Số tiền cọc \(50%\): 4004000/);
  assert.match(tin, /còn lại 4\.004\.000 VND/);
});
test('danh sách chờ: đơn cọc / giá 2027 mở tiếp đúng trang', () => {
  const ctx = taoCtxCK();
  const h = ctx.taoDanhSachPhieuCho([Object.assign({}, donCK, { coc50: true }), Object.assign({}, donCK, { maDon: 'VT261219BBBB', gia2027: true }), Object.assign({}, donCK, { maDon: 'VT261219CCCC' })], duLieuCK.DANH_SACH_TAU, duLieuCK.GIA_TRE_EM);
  assert.ok(h.includes('href="tao-phieu-coc.html?ma=VT261219ABCD"'));
  assert.ok(h.includes('href="tao-phieu-2027.html?ma=VT261219BBBB"'));
  assert.ok(h.includes('href="tao-phieu.html?ma=VT261219CCCC"'));
});
test('trang phiếu chuyển khoản: thường chọn sẵn Chuyển đủ; -coc chọn sẵn cọc; -2027 nạp giá 2027; robots chặn', () => {
  assert.match(doc('phieu-chuyen-khoan.html'), /name="kieuPhieu" value="du" checked/);
  assert.ok(!doc('phieu-chuyen-khoan.html').includes('apDungGia2027('));
  assert.match(doc('phieu-chuyen-khoan-coc.html'), /name="kieuPhieu" value="coc50" checked/);
  assert.match(doc('phieu-chuyen-khoan-coc.html'), /khoiChayTrangTaoPhieu\('chuyen-khoan'\)/);
  const h = doc('phieu-chuyen-khoan-2027.html');
  assert.ok(h.indexOf('js/gia-2027.js') > 0 && h.indexOf('apDungGia2027(') > h.indexOf('js/gia-2027.js') && h.indexOf("khoiChayTrangTaoPhieu('chuyen-khoan')") > h.indexOf('apDungGia2027('));
  for (const f of ['phieu-chuyen-khoan-coc.html', 'phieu-chuyen-khoan-2027.html']) {
    assert.match(doc(f), /noindex/);
    assert.ok(doc('robots.txt').includes('Disallow: /' + f));
  }
});

// ---------- SĐT không bắt buộc ở phiếu nhắn riêng ----------
test('phiếu nhắn riêng: bỏ trống SĐT vẫn hợp lệ; gõ sai thì báo; phiếu ẩn dòng điện thoại', () => {
  const ctx = taoCtxCK();
  ctx.laNgayCoThat = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s);
  ctx.soNguyen = (x) => { const n = parseInt(x, 10); return isNaN(n) || n < 0 ? 0 : n; };
  const tau = duLieuCK.DANH_SACH_TAU.find((t) => t.slug === 'indochina-queen');
  const khongSdt = Object.assign({}, donCK, { soDienThoai: '' });
  assert.strictEqual(ctx.kiemTraDonTay(khongSdt, tau, duLieuCK.GIA_TRE_EM, '2026-12-19').soDienThoai, undefined);
  assert.ok(ctx.kiemTraDonTay(Object.assign({}, donCK, { soDienThoai: '123' }), tau, duLieuCK.GIA_TRE_EM, '2026-12-19').soDienThoai);
  assert.strictEqual(dcCK.laDonHopLe(khongSdt), true);
  assert.strictEqual(dcCK.laDonHopLe(Object.assign({}, donCK, { soDienThoai: undefined })), false);
  const ck = ctx.taoPhieuChuyenKhoanHtml(khongSdt, tau, duLieuCK.CONG_TY, duLieuCK.LIEN_HE, duLieuCK.GIA_TRE_EM, tkCK);
  assert.ok(!ck.includes('>Điện thoại<'));
  assert.ok(ctx.taoPhieuChuyenKhoanHtml(donCK, tau, duLieuCK.CONG_TY, duLieuCK.LIEN_HE, duLieuCK.GIA_TRE_EM, tkCK).includes('>Điện thoại<'));
  const xn = dcCK.taoPhieuHtml(khongSdt, tau, duLieuCK.CONG_TY, duLieuCK.LIEN_HE, duLieuCK.GIA_TRE_EM, tkCK, { trangThai: 'Đã thanh toán.', ngayXacNhan: new Date() });
  assert.ok(!xn.includes('Điện thoại liên hệ'));
  assert.ok(!ctx.taoDanhSachPhieuCho([khongSdt], duLieuCK.DANH_SACH_TAU, duLieuCK.GIA_TRE_EM).includes(' · undefined'));
});
test('đặt chỗ trên web vẫn bắt buộc SĐT', () => {
  assert.match(doc('js/dat-cho.js'), /if \(chuanHoaSoDienThoai\(don\.soDienThoai\) === null\) loi\.soDienThoai = 'Số điện thoại không hợp lệ\.';/);
});

test('phiếu nhắn riêng: ô VAT ghi "(không bắt buộc)"; dòng Xuất VAT chỉ in phần đã nhập; trang đặt chỗ khách vẫn bắt buộc', () => {
  for (const f of ['tao-phieu.html', 'tao-phieu-coc.html', 'tao-phieu-2027.html', 'phieu-chuyen-khoan.html', 'phieu-chuyen-khoan-coc.html', 'phieu-chuyen-khoan-2027.html']) {
    const h = doc(f);
    assert.match(h, /Tên công ty \(xuất VAT\) <small>\(không bắt buộc\)<\/small>/, f);
    assert.match(h, /Mã số thuế <small>\(không bắt buộc\)<\/small>/, f);
  }
  assert.ok(!doc('dat-cho.html').includes('Mã số thuế <small>(không bắt buộc)'));
  const dcm = require('../js/dat-cho.js');
  assert.strictEqual(dcm.chuoiVat({ ten: 'Cty A', mst: '0312345678' }), 'Cty A – MST 0312345678');
  assert.strictEqual(dcm.chuoiVat({ ten: 'Cty A', mst: '' }), 'Cty A');
  assert.strictEqual(dcm.chuoiVat({ ten: '', mst: '0312345678' }), 'MST 0312345678');
  assert.strictEqual(dcm.chuoiVat({ ten: ' ', mst: '' }), '');
  // Web: đủ 4 ô thì kiểm tra bước 2 vẫn bắt buộc như cũ.
  const loi = dcm.kiemTraBuoc2({ hoTen: 'A', soDienThoai: '0912345678', email: 'a@b.vn', vat: true, dongY: true, congTy: { ten: '', mst: '', diaChi: '', email: '' } });
  assert.ok(loi.loi ? loi.loi.congTyTen && loi.loi.congTyMst : loi.congTyTen && loi.congTyMst);
});
