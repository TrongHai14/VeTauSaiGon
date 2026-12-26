// Đợt 07/12/2026: phiếu nhập tay có giá riêng, dòng thêm, link sửa phiếu; tài khoản công ty bắt buộc VAT.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
global.CAU_HINH = require('../js/cau-hinh.js').CAU_HINH;
const dc = require('../js/dat-cho.js');
const ht = require('../js/hien-thi.js');
const { DANH_SACH_TAU, GIA_TRE_EM } = require('../js/du-lieu-tau.js');

const doc = (rel) => fs.readFileSync(path.join(__dirname, '..', rel), 'utf8');
const tau = (slug) => DANH_SACH_TAU.find((t) => t.slug === slug);
const don = (them) => Object.assign({ slugTau: 'indochina-queen', ngay: '2026-12-10', loai: 'buffet', buffetMa: '0:0', nguoiLon: 2, treEm50: 1, treEmMienPhi: 0, mon: {},
  hoTen: 'Khách A', soDienThoai: '0912345678', maDon: 'VT261207ABCD', taiKhoan: 'caNhan', vat: false, congTy: { ten: '', mst: '', diaChi: '', email: '' } }, them);

test('gia rieng thay gia bang dung mon, tre 50% tinh theo gia rieng; bang gia goc khong bi doi', () => {
  const tt = dc.tomTatDon(don({ giaRieng: { '0:0': 700000 } }), tau('indochina-queen'), GIA_TRE_EM);
  assert.deepStrictEqual(tt.dong.map((d) => [d.gia, d.soLuong]), [[700000, 2], [350000, 1]]);
  assert.strictEqual(tt.tong, 1750000);
  assert.strictEqual(tau('indochina-queen').bangGia[0].dong[0].gia, 562000, 'khong sua du lieu goc');
  const sm = dc.tomTatDon(don({ loai: 'setMenu', mon: { '1:1': 2 }, giaRieng: { '1:1': 900000, '0:0': 1 } }), tau('indochina-queen'), GIA_TRE_EM);
  assert.strictEqual(sm.tong, 1800000);
});

test('dong them: cong vao tong, gia am la giam gia, dong sai bi bo; gia rieng rac bi bo', () => {
  const tt = dc.tomTatDon(don({ dongThem: [{ ten: 'Đặt thêm 2 khách', gia: 605000, soLuong: 2 }, { ten: 'Giảm giá', gia: -50000 }, { ten: '', gia: 1 }, { ten: 'x', gia: 1.5 }] }), tau('indochina-queen'), GIA_TRE_EM);
  assert.strictEqual(tt.tong, 562000 * 2 + 281000 + 1210000 - 50000);
  assert.strictEqual(tt.dong.filter((d) => d.dongThem).length, 2);
  assert.deepStrictEqual(dc.chuanGiaRieng({ '0:0': -5, '0:1': 'abc', 'x': 5, '0:2': 1e10, '1:0': 650000 }), { '1:0': 650000 });
  assert.deepStrictEqual(dc.chuanGiaRieng(null), {});
  assert.strictEqual(dc.chuanDongThem(Array.from({ length: 20 }, () => ({ ten: 'a', gia: 1000 }))).length, 10);
  assert.strictEqual(dc.chuanDongThem([{ ten: '<b>x</b>\nmới', gia: 1000 }])[0].ten, '<b>x</b> mới');
});

test('link sua phieu: ma hoa / giai ma giu nguyen gia rieng, dong them, code ve, VAT', () => {
  const d = don({ giaRieng: { '0:0': 700000 }, dongThem: [{ ten: 'Phụ thu lễ', gia: 100000, soLuong: 3 }], codeVe: 'QN-1', taiKhoan: 'congTy', vat: true, congTy: { ten: 'Cty A', mst: '0312345678', diaChi: '', email: '' } });
  const ctx = { maHoaDon: dc.maHoaDon, escapeHtmlDatCho: ht.escapeHtml };
  vm.createContext(ctx);
  vm.runInContext(doc('js/tao-phieu.js'), ctx);
  const link = ctx.taoLinkSuaPhieu('https://vetausaigon.vn/tao-phieu.html', d);
  assert.ok(link.startsWith('https://vetausaigon.vn/tao-phieu.html#sua='));
  const lai = dc.giaiMaDon(link.split('#sua=')[1]);
  assert.deepStrictEqual(lai, d);
  assert.strictEqual(dc.tomTatDon(lai, tau('indochina-queen'), GIA_TRE_EM).tong, 1400000 + 350000 + 300000);
  // Ô dòng thêm thoát HTML.
  assert.ok(!ctx.taoODongThem({ ten: '"><img src=x>', gia: 1, soLuong: 1 }).includes('"><img'));
});

test('tao-phieu: VAT khong bat buoc (trong van tao duoc), MST co go thi phai dung; dong them go do bi bao', () => {
  const ctx = Object.assign({}, dc, { laNgayCoThat: (s) => /^\d{4}-\d{2}-\d{2}$/.test(s), hamHienThi: ht, escapeHtmlDatCho: ht.escapeHtml, soNguyen: (x) => { const n = parseInt(x, 10); return isNaN(n) || n < 0 ? 0 : n; } });
  vm.createContext(ctx);
  vm.runInContext(doc('js/tao-phieu.js'), ctx);
  const k = (d) => Object.keys(ctx.kiemTraDonTay(d, tau('indochina-queen'), GIA_TRE_EM, '2026-12-07'));
  assert.deepStrictEqual(k(don()), []);
  assert.deepStrictEqual(k(don({ taiKhoan: 'congTy' })), [], 'VAT de trong');
  assert.deepStrictEqual(k(don({ taiKhoan: 'congTy', congTy: { ten: 'Cty A', mst: '' } })), [], 'chi co ten');
  assert.deepStrictEqual(k(don({ taiKhoan: 'congTy', congTy: { ten: '', mst: '0312345678' } })), [], 'chi co MST');
  assert.deepStrictEqual(k(don({ taiKhoan: 'congTy', congTy: { ten: 'Cty A', mst: '123' } })), ['congTyMst'], 'MST sai');
  assert.deepStrictEqual(k(don({ taiKhoan: 'congTy', congTy: { ten: 'Cty A', mst: '0312345678' } })), []);
  assert.deepStrictEqual(k(don({ dongThem: [{ ten: 'Phụ thu', gia: 0, soLuong: 1 }] })), ['dongThem']);
  assert.deepStrictEqual(k(don({ dongThem: [{ ten: 'Giảm', gia: -5000000, soLuong: 1 }] })), ['mon'], 'tong am');
});

test('trang tao-phieu va phieu-chuyen-khoan co khoi gia rieng, dong them, o VAT, link sua; trang xac nhan khong co', () => {
  for (const f of ['tao-phieu.html', 'phieu-chuyen-khoan.html']) {
    const h = doc(f);
    for (const chu of ['id="khoi-gia-rieng"', 'id="khung-gia-rieng"', 'id="khung-dong-them"', 'data-them-dong', 'name="congTyTen"', 'name="congTyMst"', 'id="link-sua-phieu"', 'data-hanh-dong="chep-link"']) assert.ok(h.includes(chu), f + ' ' + chu);
  }
  assert.ok(!doc('xac-nhan.html').includes('link-sua-phieu'));
});

test('trang xac nhan: nut Sua / them khach mo don trong tao-phieu, giu nguyen ma don va so khach', () => {
  const d = don({ nguoiLon: 4, treEm50: 0, codeVe: 'QN-9' });
  const link = dc.taoLinkSuaDon(d, 'https://vetausaigon.vn/xac-nhan.html?x=1#abc');
  assert.ok(link.startsWith('https://vetausaigon.vn/tao-phieu.html#sua='));
  const lai = dc.giaiMaDon(link.split('#sua=')[1]);
  assert.ok(dc.laDonHopLe(lai));
  assert.strictEqual(lai.maDon, d.maDon);
  assert.strictEqual(lai.nguoiLon, 4);
  const js = doc('js/dat-cho.js');
  assert.ok(/data-sua-don/.test(js) && /Sửa \/ thêm khách/.test(js));
  assert.ok(/#sua=/.test(doc('js/tao-phieu.js')), 'tao-phieu doc link #sua=');
});
