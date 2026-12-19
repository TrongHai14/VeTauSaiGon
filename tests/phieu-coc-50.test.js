// Phiếu cọc 50% (tao-phieu.html → Kiểu phiếu → Cọc 50%).
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
global.CAU_HINH = require('../js/cau-hinh.js').CAU_HINH;
const dc = require('../js/dat-cho.js');

test('tinhTienCoc: 8.008.000 → cọc 4.004.000, còn lại 4.004.000', () => {
  assert.deepStrictEqual(dc.tinhTienCoc(8008000), { tong: 8008000, coc: 4004000, conLai: 4004000 });
});
test('tinhTienCoc: lẻ thì cọc làm tròn lên tới nghìn đồng, còn lại = tổng - cọc', () => {
  assert.deepStrictEqual(dc.tinhTienCoc(1001000), { tong: 1001000, coc: 501000, conLai: 500000 });
  assert.deepStrictEqual(dc.tinhTienCoc(2345500), { tong: 2345500, coc: 1173000, conLai: 1172500 });
  assert.deepStrictEqual(dc.tinhTienCoc(0), { tong: 0, coc: 0, conLai: 0 });
});
test('taoKhoiCocHtml: 3 dòng tổng / đã cọc / còn lại, tiền có dấu chấm + VND', () => {
  const h = dc.taoKhoiCocHtml(8008000);
  assert.match(h, /Tổng tiền<\/span><b>8\.008\.000 VND/);
  assert.match(h, /Khách đã cọc \(50%\)<\/span><b>4\.004\.000 VND/);
  assert.match(h, /Còn lại thanh toán sau khi lên tàu<\/span><b>4\.004\.000 VND/);
});
test('tao-phieu.html có chọn kiểu phiếu (thanh toán đủ mặc định, cọc 50%)', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'tao-phieu.html'), 'utf8');
  assert.match(html, /name="kieuPhieu" value="du" checked/);
  assert.match(html, /name="kieuPhieu" value="coc50"/);
});
