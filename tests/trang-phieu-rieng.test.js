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

test('tao-phieu.html giữ nguyên: thanh toán đủ chọn sẵn, không có giá 2027', () => {
  const h = doc('tao-phieu.html');
  assert.match(h, /name="kieuPhieu" value="du" checked/);
  assert.ok(!h.includes('gia-2027.js'));
});
test('tao-phieu-coc.html: cọc 50% chọn sẵn, nút "Đã cọc 50%", noindex, giá hiện hành', () => {
  const h = doc('tao-phieu-coc.html');
  assert.match(h, /name="kieuPhieu" value="coc50" checked/);
  assert.match(h, /Tạo phiếu “Đã cọc 50%”/);
  assert.match(h, /noindex/);
  assert.ok(!h.includes('gia-2027.js'));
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
