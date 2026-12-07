// Trang demo riêng: bản dựng không đụng web thật, không giữ chỗ / gửi email thật, chặn Google.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { doiChoDemo } = require('../cong-cu/dua-len-demo.js');
const doc = (rel) => fs.readFileSync(path.join(__dirname, '..', rel), 'utf8');

test('demo: tat Google Sheet va FormSubmit, chan Google, co bang BAN DEMO, mo QR chuyen khoan', () => {
  assert.strictEqual(doiChoDemo('robots.txt', doc('robots.txt')), 'User-agent: *\nDisallow: /\n');
  const ch = doiChoDemo('js/cau-hinh.js', doc('js/cau-hinh.js'));
  assert.ok(/lichChoOnline:\s*\{\s*url:\s*''/.test(ch) && !ch.includes('AKfycb'));
  const dc = doiChoDemo('js/dat-cho.js', doc('js/dat-cho.js'));
  assert.ok(dc.includes("var URL_FORMSUBMIT = 'https://demo.invalid/") && !dc.includes("'https://formsubmit.co/ajax/' + DIA_CHI_NHAN_EMAIL;"));
  for (const f of ['index.html', 'dat-cho.html', 'xac-nhan.html', 'tau/indochina-queen.html']) {
    const h = doiChoDemo(f, doc(f));
    assert.strictEqual((h.match(/<meta name="robots"/g) || []).length, 1, f);
    assert.ok(h.includes('content="noindex, nofollow"') && h.includes('id="bang-demo"') && h.includes('.hop-chuyen-khoan{filter:blur') && h.includes('<title>[DEMO] '), f);
  }
  assert.strictEqual(doiChoDemo('js/hien-thi.js', 'x'), null);
});
