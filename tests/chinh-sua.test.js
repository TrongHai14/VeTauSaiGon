// Trang chinh-sua.html (bản demo) và bản sửa js/du-lieu-sua.js: kiểm dữ liệu, đè lên tàu, chép sang web thật, bản demo đọc bản sửa.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const doc = (rel) => fs.readFileSync(path.join(__dirname, '..', rel), 'utf8');
const sua = require('../js/du-lieu-sua.js');
const { DANH_SACH_TAU, GIA_TRE_EM } = require('../js/du-lieu-tau.js');
const banSao = (x) => JSON.parse(JSON.stringify(x));
const goc = (slug) => require('../js/du-lieu-tau.js').TAT_CA_TAU.find((t) => t.slug === slug);

function banSuaQueen() {
  const q = banSao(goc('indochina-queen'));
  q.bangGia[0].dong[0].gia = 600000;
  q.bangGia[1].dong = [{ ten: 'Queen 1', tenPhu: null, gia: 650000 }, { ten: 'Queen 2', tenPhu: null, gia: 850000 }];
  return {
    noiBat: ['Mới 1', '  ', 'Mới 2'], gioChay: { donKhach: '18h00', khoiHanh: '19h45', capBen: '21h15', ghiChu: 'Khai tiệc 18h45' },
    loTrinh: ['A', 'B'], bangGia: q.bangGia, chinhSachTreEm: ['Trẻ <5 tuổi miễn phí'], giaiTri: ['Nhạc'], khuyenMai: [{ tieuDe: 'KM', noiDung: 'Tặng' }, { tieuDe: '', noiDung: 'x' }],
    anhMon: { 'Set menu': { 'Queen 1': ['https://drive.google.com/thumbnail?id=abc&sz=w1600', 'javascript:alert(1)', 'anh/../khoa.json', 'anh/indochina-queen/menu/q1.jpg'] } }
  };
}

test('chuanBanSuaTau: giu muc dung kieu, bo dong trong / link anh la; bang gia sai thi bo ca bang', () => {
  const c = sua.chuanBanSuaTau(banSuaQueen(), goc('indochina-queen'));
  assert.deepStrictEqual(c.noiBat, ['Mới 1', 'Mới 2']);
  assert.strictEqual(c.bangGia[1].dong.length, 2);
  assert.deepStrictEqual(c.khuyenMai, [{ tieuDe: 'KM', noiDung: 'Tặng' }]);
  assert.deepStrictEqual(c.anhMon['Set menu']['Queen 1'], ['https://drive.google.com/thumbnail?id=abc&sz=w1600', 'anh/indochina-queen/menu/q1.jpg']);
  for (const hong of [
    (b) => { b.bangGia[0].tieuDe = 'Khác'; },
    (b) => { b.bangGia.pop(); },
    (b) => { b.bangGia[0].dong[0].gia = 1.5; },
    (b) => { b.bangGia[0].dong[0].gia = -1; },
    (b) => { b.bangGia[0].dong[1].ten = b.bangGia[0].dong[0].ten; },
    (b) => { b.bangGia[0].dong = []; }
  ]) {
    const b = banSuaQueen(); hong(b);
    const x = sua.chuanBanSuaTau(b, goc('indochina-queen'));
    assert.ok(x && !x.bangGia && x.noiBat, 'bang gia hong thi bo, muc khac van giu');
  }
  assert.strictEqual(sua.chuanBanSuaTau(null, goc('ben-nghe')), null);
  assert.ok(!sua.chuanBanSuaTau({ gioChay: { donKhach: '18h' } }, goc('ben-nghe')).gioChay, 'gio chay thieu thi bo');
});

test('apDungBanSua: doi gia / menu / anh cua dung tau; tinh tien dat cho theo gia moi; tau khac giu nguyen', () => {
  const ds = banSao(DANH_SACH_TAU);
  const anh = { 'indochina-queen': { Buffet: { 'Tầng 1': ['anh/x.jpg'] } } };
  assert.strictEqual(sua.apDungBanSua(ds, { 'indochina-queen': banSuaQueen(), 'tau-la': { noiBat: ['x'] } }, anh), 1);
  const q = ds.find((t) => t.slug === 'indochina-queen');
  assert.strictEqual(q.bangGia[0].dong[0].gia, 600000);
  assert.deepStrictEqual(q.bangGia[1].dong.map((d) => d.ten), ['Queen 1', 'Queen 2']);
  assert.deepStrictEqual(anh['indochina-queen'].Buffet, { 'Tầng 1': ['anh/x.jpg'] }, 'bang khong sua anh thi giu');
  assert.strictEqual(anh['indochina-queen']['Set menu']['Queen 1'].length, 2);
  assert.deepStrictEqual(ds.find((t) => t.slug === 'elite-of-saigon'), goc('elite-of-saigon'));
  global.CAU_HINH = require('../js/cau-hinh.js').CAU_HINH;
  try {
    const dc = require('../js/dat-cho.js');
    const tt = dc.tomTatDon({ slugTau: 'indochina-queen', ngay: '2026-12-10', loai: 'buffet', buffetMa: '0:0', nguoiLon: 2, treEm50: 0, treEmMienPhi: 0, mon: {} }, q, GIA_TRE_EM);
    assert.strictEqual(tt.tong, 1200000);
  } finally { delete global.CAU_HINH; }
});

test('web that: DU_LIEU_SUA rong thi khong doi gi; moi trang nap du-lieu-sua.js ngay sau du-lieu-tau.js', () => {
  assert.deepStrictEqual(sua.DU_LIEU_SUA, {});
  for (const f of ['index.html', 'dat-cho.html', 'xac-nhan.html', 'tao-phieu.html', 'phieu-chuyen-khoan.html', 'tau/indochina-queen.html', 'chinh-sua.html']) {
    const h = doc(f);
    const a = h.indexOf('js/du-lieu-tau.js'), b = h.indexOf('js/du-lieu-sua.js'), c = h.indexOf('js/lich-cho-du-lieu.js');
    assert.ok(a > -1 && b > a && c > b, f);
  }
  const cs = doc('chinh-sua.html');
  assert.ok(cs.includes('noindex') && doc('robots.txt').includes('Disallow: /chinh-sua.html'));
  for (const f of ['index.html', 'faq.html', 'dat-cho.html']) assert.ok(!doc(f).includes('chinh-sua.html'), f);
});

test('chay trong trinh duyet: DU_LIEU_SUA co du lieu thi trang tu ap khi nap file', () => {
  const ctx = { CAU_HINH: { anhThucDon: {} }, console };
  vm.createContext(ctx);
  vm.runInContext(doc('js/du-lieu-tau.js'), ctx);
  const tep = require('../cong-cu/lay-ban-sua.js').ghiVaoTepSua(doc('js/du-lieu-sua.js'), { 'indochina-queen': sua.chuanBanSuaTau(banSuaQueen(), goc('indochina-queen')) });
  assert.ok(tep.includes('// BAT-DAU-DU-LIEU-SUA') && tep.includes('// HET-DU-LIEU-SUA') && !tep.includes('<5'), 'ghi lai duoc lan sau; khong co ky tu <');
  vm.runInContext(tep, ctx);
  const q = vm.runInContext("DANH_SACH_TAU.find(function (t) { return t.slug === 'indochina-queen'; })", ctx);
  assert.strictEqual(q.bangGia[0].dong[0].gia, 600000);
  assert.strictEqual(q.chinhSachTreEm[0], 'Trẻ <5 tuổi miễn phí');
  assert.deepStrictEqual(Object.keys(ctx.CAU_HINH.anhThucDon['indochina-queen']['Set menu']), ['Queen 1']);
  // Ghi lại lần 2 (thay bản cũ, không chồng).
  const lan2 = require('../cong-cu/lay-ban-sua.js').ghiVaoTepSua(tep, {});
  assert.strictEqual((lan2.match(/var DU_LIEU_SUA =/g) || []).length, 1);
  assert.ok(lan2.includes('var DU_LIEU_SUA = {};'));
});

test('chuanToanBo: tom tat tau va muc se doi; bo tau la', () => {
  const { chuanToanBo } = require('../cong-cu/lay-ban-sua.js');
  const kq = chuanToanBo({ 'indochina-queen': { noiBat: ['x'], loTrinh: ['a'] }, 'tau-la': { noiBat: ['y'] } }, DANH_SACH_TAU);
  assert.deepStrictEqual(Object.keys(kq.banSua), ['indochina-queen']);
  assert.deepStrictEqual(kq.tomTat, ['Indochina Queen: noiBat, loTrinh']);
});

test('ban demo: doc ban sua truoc khi dung trang; choDuLieuDemo goi xong dung 1 lan ke ca khi loi mang', async () => {
  const { doiChoDemo } = require('../cong-cu/dua-len-demo.js');
  const ch = doiChoDemo('js/cau-hinh.js', doc('js/cau-hinh.js'));
  assert.ok(/duLieuDemo:\s*\{\s*url:\s*'https:\/\/script\.google\.com\/macros\/s\/AKfycb/.test(ch), 'demo doc ban sua tu Web App');
  assert.ok(/lichChoOnline:\s*\{\s*url:\s*''/.test(ch), 'demo van khong giu cho / ghi don');
  assert.ok(/duLieuDemo:\s*\{\s*url:\s*''/.test(doc('js/cau-hinh.js')), 'web that khong doc ban sua demo');
  const tau = doiChoDemo('tau/elite-of-saigon.html', doc('tau/elite-of-saigon.html'));
  assert.ok(tau.includes('<script>choDuLieuDemo(function () { khoiChayTrangTau(); });</script>'));
  assert.ok(doiChoDemo('tao-phieu.html', doc('tao-phieu.html')).includes("choDuLieuDemo(function () { khoiChayTrangTaoPhieu(); })"));
  assert.ok(doiChoDemo('phieu-chuyen-khoan.html', doc('phieu-chuyen-khoan.html')).includes("choDuLieuDemo(function () { khoiChayTrangTaoPhieu('chuyen-khoan'); })"));
  // choDuLieuDemo trong trình duyệt giả.
  const chay = async (fetchGia) => {
    const ctx = { CAU_HINH: { duLieuDemo: { url: 'https://script.google.com/macros/s/x/exec' }, anhThucDon: {} }, fetch: fetchGia, setTimeout, clearTimeout, window: {} };
    vm.createContext(ctx);
    vm.runInContext(doc('js/du-lieu-tau.js'), ctx);
    vm.runInContext(doc('js/du-lieu-sua.js'), ctx);
    let soLan = 0;
    await new Promise((xong) => { ctx.choDuLieuDemo(() => { soLan++; xong(); }); });
    await new Promise((r) => setTimeout(r, 20));
    return { ctx, soLan };
  };
  const ok = await chay(() => Promise.resolve({ json: () => ({ ok: true, duLieu: { 'elite-of-saigon': { noiBat: ['Demo'] } } }) }));
  assert.strictEqual(ok.soLan, 1);
  assert.strictEqual(vm.runInContext("JSON.stringify(DANH_SACH_TAU.find(function (t) { return t.slug === 'elite-of-saigon'; }).noiBat)", ok.ctx), '["Demo"]');
  const loi = await chay(() => Promise.reject(new Error('mang')));
  assert.strictEqual(loi.soLan, 1);
});

test('trang chinh sua: form thoat HTML, doi link Google Drive sang link anh hien duoc', () => {
  global.escapeHtml = require('../js/hien-thi.js').escapeHtml;
  try {
    const cs = require('../js/chinh-sua.js');
    const t = banSao(goc('ben-nghe'));
    t.noiBat = ['<img src=x onerror=alert(1)>'];
    const html = cs.taoFormSuaTau(t, {});
    assert.ok(!html.includes('<img src=x') && html.includes('&lt;img'));
    assert.strictEqual((html.match(/class="khoi-bang-sua"/g) || []).length, t.bangGia.length);
    assert.strictEqual(cs.linkAnhHienDuoc('https://drive.google.com/file/d/1AbC_dEf-123456/view?usp=sharing'), 'https://drive.google.com/thumbnail?id=1AbC_dEf-123456&sz=w1600');
    assert.strictEqual(cs.linkAnhHienDuoc('https://drive.google.com/open?id=1AbC_dEf-123456'), 'https://drive.google.com/thumbnail?id=1AbC_dEf-123456&sz=w1600');
    assert.strictEqual(cs.linkAnhHienDuoc('anh/a.jpg'), 'anh/a.jpg');
    assert.deepStrictEqual(cs.tachDong('a\n\n b \r\nc'), ['a', 'b', 'c']);
  } finally { delete global.escapeHtml; }
});

test('ghepAnh: link https giu nguyen, duong dan trong web ghep tien to thu muc', () => {
  const ht = require('../js/hien-thi.js');
  assert.strictEqual(ht.ghepAnh('../', 'anh/a.jpg'), '../anh/a.jpg');
  assert.strictEqual(ht.ghepAnh('../', 'https://drive.google.com/thumbnail?id=a'), 'https://drive.google.com/thumbnail?id=a');
  assert.ok(ht.taoAnh('https://x.test/a.jpg', 'a', '../').includes('src="https://x.test/a.jpg"'));
});
