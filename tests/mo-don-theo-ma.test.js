// Mở đơn đã tạo theo mã đơn ở 2 trang phiếu nhắn riêng (lưu / tìm trên Google Sheet).
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
global.CAU_HINH = require('../js/cau-hinh.js').CAU_HINH;
const dc = require('../js/dat-cho.js');
const { DANH_SACH_TAU } = require('../js/du-lieu-tau.js');

const doc = (rel) => fs.readFileSync(path.join(__dirname, '..', rel), 'utf8');
const napTaoPhieu = () => {
  const ctx = { maHoaDon: dc.maHoaDon, giaiMaDon: dc.giaiMaDon, laDonHopLe: dc.laDonHopLe, timTauTheoSlug: (ds, s) => ds.find((t) => t.slug === s) || null };
  vm.createContext(ctx);
  vm.runInContext(doc('js/tao-phieu.js'), ctx);
  return ctx;
};
const don = { slugTau: 'indochina-queen', ngay: '2099-03-10', loai: 'buffet', buffetMa: '0:0', nguoiLon: 4, treEm50: 0, treEmMienPhi: 0, mon: {},
  hoTen: 'Khách A', soDienThoai: '0912345678', maDon: 'VT261208ABCD', taiKhoan: 'caNhan', vat: false, dongThem: [{ ten: 'Đặt thêm 2 khách', gia: 562000, soLuong: 2 }] };

test('mo don theo ma: web that dung Sheet that, ban demo dung Sheet demo (tab rieng)', () => {
  const c = napTaoPhieu();
  assert.strictEqual(JSON.stringify(c.nguonSoPhieu({ lichChoOnline: { url: 'https://a/exec' }, duLieuDemo: { url: '' } })), JSON.stringify({ url: 'https://a/exec', demo: false }));
  assert.strictEqual(JSON.stringify(c.nguonSoPhieu({ lichChoOnline: { url: '' }, duLieuDemo: { url: 'https://a/exec' } })), JSON.stringify({ url: 'https://a/exec', demo: true }));
  assert.strictEqual(c.nguonSoPhieu({}).url, '');
});

test('mo don theo ma: chuan hoa ma go tay; goi luu va ket qua tim giu nguyen ca don (dong them, ma don)', () => {
  const c = napTaoPhieu();
  assert.strictEqual(c.chuanMaDonGo(' vt261208 abcd '), 'VT261208ABCD');
  assert.strictEqual(c.chuanMaDonGo('VT2612ABCD'), '');
  const goi = c.taoGoiLuuPhieu('ma1', don, 'xac-nhan', true, 3372000);
  assert.strictEqual(goi.action, 'luuPhieu');
  assert.strictEqual(goi.loai, 'xac-nhan');
  assert.strictEqual(goi.demo, true);
  assert.match(goi.duLieu, /^[A-Za-z0-9_-]+$/);
  const kq = c.docKetQuaTimPhieu({ ok: true, loai: 'xac-nhan', duLieu: goi.duLieu }, 'VT261208ABCD', DANH_SACH_TAU);
  assert.strictEqual(JSON.stringify(kq.don), JSON.stringify(don));
  assert.strictEqual(kq.loai, 'xac-nhan');
  assert.strictEqual(c.docKetQuaTimPhieu({ ok: false, loi: 'ma' }, 'VT261208ABCD', DANH_SACH_TAU).loi, 'ma');
  assert.strictEqual(c.docKetQuaTimPhieu({ ok: true, duLieu: goi.duLieu }, 'VT261208ZZZZ', DANH_SACH_TAU).loi, 'hong', 'sai ma don');
  assert.strictEqual(c.docKetQuaTimPhieu({ ok: true, duLieu: 'rac' }, 'VT261208ABCD', DANH_SACH_TAU).loi, 'hong');
  assert.strictEqual(c.docKetQuaTimPhieu(null, 'VT261208ABCD', DANH_SACH_TAU).loi, 'mang');
});

test('2 trang phieu nhan rieng co o "Mo don da tao"; trang khach khong co', () => {
  for (const f of ['tao-phieu.html', 'phieu-chuyen-khoan.html']) {
    const h = doc(f);
    for (const chu of ['id="khoi-mo-don"', 'id="mo-ma-don"', 'id="mo-ma-ql"', 'data-mo-don']) assert.ok(h.includes(chu), f + ' ' + chu);
    assert.ok(h.indexOf('id="khoi-mo-don"') < h.indexOf('id="form-tao-phieu"'), 'o mo don nam ngoai form');
  }
  for (const f of ['xac-nhan.html', 'dat-cho.html', 'index.html']) assert.ok(!doc(f).includes('khoi-mo-don'), f);
  const ma = doc('js/tao-phieu.js');
  assert.ok(ma.includes("luuLenSoPhieu(don, 'chuyen-khoan'") && ma.includes("luuLenSoPhieu(don, 'xac-nhan'"), 'tao phieu xong tu luu len Sheet');
});

test('mo don theo ma: don web day du va don web cu (chi phan co ban) deu dien duoc', () => {
  const c = napTaoPhieu();
  const web = c.docKetQuaTimPhieu({ ok: true, loai: 'web', duLieu: dc.maHoaDon(don) }, 'VT261208ABCD', DANH_SACH_TAU);
  assert.strictEqual(web.loai, 'web');
  assert.strictEqual(web.don.nguoiLon, 4);
  const cu = c.docKetQuaTimPhieu({ ok: true, loai: 'web-thieu', coBan: { tau: 'indochina-star', ngay: '2099-03-10', nguoiLon: 3, treEm: 1, beMienPhi: 0, hoTen: 'Chị B', sdt: '912345678', soTien: 2000000 } }, 'VT261208RAXJ', DANH_SACH_TAU);
  assert.strictEqual(cu.loai, 'web-thieu');
  assert.strictEqual(cu.soTien, 2000000);
  assert.strictEqual(JSON.stringify([cu.don.slugTau, cu.don.nguoiLon, cu.don.treEm50, cu.don.soDienThoai, cu.don.maDon]), JSON.stringify(['indochina-star', 3, 1, '0912345678', 'VT261208RAXJ']));
  assert.strictEqual(c.docKetQuaTimPhieu({ ok: true, loai: 'web-thieu', coBan: { tau: 'tau-la', ngay: '2099-03-10', hoTen: 'x' } }, 'VT261208RAXJ', DANH_SACH_TAU).loi, 'hong');
});

test('dat cho tren web gui ca don (duLieu) khi giu cho', () => {
  assert.ok(/action: 'giu'[\s\S]{0,600}duLieu: maHoaDon\(don\)/.test(doc('js/dat-cho.js')));
});
