// Set chill Elite (Ferb 26/12/2026): 988.000/khách cho cả 2026 và 2027, khách tự đặt trên form (mục Set menu),
// trẻ em 4 đến dưới 11 tuổi dùng bữa 85%, không dùng bữa 50%, dưới 4 tuổi miễn phí; phụ thu lễ như các mục khác.
const test = require('node:test');
const assert = require('node:assert');
const { DANH_SACH_TAU, GIA_TRE_EM, LIEN_HE } = require('../js/du-lieu-tau.js');
global.CAU_HINH = require('../js/cau-hinh.js').CAU_HINH;
const ht = require('../js/hien-thi.js');
const dc = require('../js/dat-cho.js');
const g = require('../js/gia-2027.js');

const elite = DANH_SACH_TAU.find((t) => t.slug === 'elite-of-saigon');
const BANG = 'Set chill – Tầng 3 (sân thượng)';
function maChill(tau, ten) {
  const nhom = ht.layThucDonTheoLoai(tau).setMenu.find((n) => n.tieuDe === BANG);
  return nhom && (nhom.dong.find((d) => d.ten === ten) || {}).ma;
}
function don(ngay, mon, them) {
  return Object.assign({ slugTau: 'elite-of-saigon', ngay, loai: 'setMenu', mon, nguoiLon: 0, treEmMienPhi: 0, buffetMa: '' }, them || {});
}

test('set chill Elite: 988.000 ca ngay 2026 va 2027, nam trong muc Set menu', () => {
  for (const ngay of ['2026-12-30', '2027-01-05']) {
    const t = g.tauTheoNgay(elite, ngay);
    const nhom = ht.layThucDonTheoLoai(t).setMenu.find((n) => n.tieuDe === BANG);
    assert.ok(nhom, ngay);
    assert.deepStrictEqual(nhom.dong.map((d) => d.gia), [988000, 839800, 494000], ngay);
    assert.ok(!/1\.089|1089/.test(JSON.stringify(nhom)), 'khong con gia 1.089.000');
  }
});

test('set chill Elite: tinh tien, dem khach (nguoi lon / tre em), be mien phi', () => {
  const ngay = '2026-12-29';
  const t = g.tauTheoNgay(elite, ngay);
  const nl = maChill(t, 'Elite Saigon Chill');
  const te = maChill(t, 'Elite Saigon Chill – Trẻ em dùng bữa');
  const te50 = maChill(t, 'Elite Saigon Chill – Trẻ em không dùng bữa');
  const tt = dc.tomTatDon(don(ngay, { [nl]: 2, [te]: 1, [te50]: 1 }, { treEmMienPhi: 1 }), elite, GIA_TRE_EM);
  assert.strictEqual(tt.tong, 988000 * 2 + 839800 + 494000);
  assert.deepStrictEqual(tt.khach, { nguoiLon: 2, treEm50: 2, treEmMienPhi: 1 });
  assert.ok(tt.dong.some((d) => /^Set chill – Tầng 3 \(sân thượng\) – Elite Saigon Chill$/.test(d.ten) && d.soLuong === 2));
  assert.strictEqual(dc.kiemTraBuoc1(don(ngay, { [nl]: 2 }, { hoTen: 'A' }), elite).mon, undefined, 'chon set chill la du mon');
});

test('set chill Elite: phu thu le 20% (01/01/2027) cong nhu cac muc khac', () => {
  const ngay = '2027-01-01';
  const t = g.tauTheoNgay(elite, ngay);
  const nl = maChill(t, 'Elite Saigon Chill');
  assert.strictEqual(dc.tomTatDon(don(ngay, { [nl]: 2 }), elite, GIA_TRE_EM).tong, Math.round(988000 * 2 * 1.2));
});

test('set chill Elite: form dat cho va trang tau co set chill, co nut Dat va anh thuc don', () => {
  const ngay = '2026-12-30';
  const t = g.tauTheoNgay(elite, ngay);
  const form = dc.taoKhoiChonMon(t, don(ngay, {}), GIA_TRE_EM, LIEN_HE);
  assert.ok(form.includes('Elite Saigon Chill') && form.includes(ht.escapeHtml(BANG)), 'form');
  const trang = ht.taoTrangTau(elite, LIEN_HE, '../');
  const td = trang.slice(trang.indexOf('id="thuc-don"'));
  assert.ok(td.includes('Elite Saigon Chill') && td.includes('988.000'), 'trang tau');
});
