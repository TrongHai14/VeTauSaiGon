// Ferb 26/12/2026: bỏ chữ "giá công bố" (nhạy cảm) ở mọi chỗ khách thấy, cả bản tiếng Anh.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const GOC = path.join(__dirname, '..');

test('khong con "gia cong bo" / "published price" trong JS va trang HTML', () => {
  const ds = fs.readdirSync(path.join(GOC, 'js')).map((f) => 'js/' + f)
    .concat(fs.readdirSync(GOC).filter((f) => f.endsWith('.html')))
    .concat(fs.readdirSync(path.join(GOC, 'tau')).map((f) => 'tau/' + f));
  for (const f of ds) {
    const s = fs.readFileSync(path.join(GOC, f), 'utf8');
    assert.ok(!/công bố/i.test(s), f + ': con chu "cong bo"');
    assert.ok(!/published (price|2027 price)|public rate|rack rate/i.test(s), f + ': con ban tieng Anh');
  }
});
