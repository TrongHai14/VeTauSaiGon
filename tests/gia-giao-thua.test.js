// Giá đêm Giao thừa 31/12/2026 và Tết Dương lịch 01/01/2027 của Indochina Queen, Indochina Star
// (file "Noel- Tết DL" của tàu, Ferb 27/12/2026): buffet đặc biệt, Star có set menu tầng 3; không cộng phụ thu lễ.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
global.CAU_HINH = require('../js/cau-hinh.js').CAU_HINH;
const { DANH_SACH_TAU, GIA_TRE_EM } = require('../js/du-lieu-tau.js');
const g = require('../js/gia-2027.js');
const dc = require('../js/dat-cho.js');
const ht = require('../js/hien-thi.js');
const tau = (s) => DANH_SACH_TAU.find((t) => t.slug === s);
const gia = (s, ngay) => g.tauTheoNgay(tau(s), ngay).bangGia.map((b) => b.tieuDe + ': ' + b.dong.map((d) => d.ten + '=' + d.gia).join(', '));
const don = (slug, ngay, o) => Object.assign({ slugTau: slug, ngay, loai: 'buffet', buffetMa: '0:0', nguoiLon: 2, treEm50: 0, treEmMienPhi: 0, mon: {} }, o);

test('Queen 31/12 va 01/01: buffet 650/750/850 (sanh ngoai)/950 (VIP), khong set menu thuong', () => {
  for (const n of ['2026-12-31', '2027-01-01']) {
    assert.deepStrictEqual(gia('indochina-queen', n), ['Buffet: Tầng 1=650000, Tầng 2=750000, Tầng 3 – Sảnh ngoài=850000, Tầng 3 – Phòng VIP=950000'], n);
    assert.strictEqual(ht.layThucDonTheoLoai(g.tauTheoNgay(tau('indochina-queen'), n)).setMenu.length, 0);
  }
});

test('Star 31/12 va 01/01: buffet 750/850, set menu tang 3 1.200.000', () => {
  for (const n of ['2026-12-31', '2027-01-01']) {
    assert.deepStrictEqual(gia('indochina-star', n), ['Buffet: Tầng 1=750000, Tầng 2=850000', 'Set menu – Tầng 3 (sân thượng): Set menu Tầng 3=1200000, Set menu Tầng 3 – Trẻ em 5–9 tuổi (70%)=840000'], n);
  }
});

test('ngay khac giu bang gia thuong (30/12/2026, 02/01/2027)', () => {
  assert.strictEqual(g.tauTheoNgay(tau('indochina-queen'), '2026-12-30').bangGia[0].dong[0].gia, 562000);
  assert.strictEqual(g.tauTheoNgay(tau('indochina-queen'), '2027-01-02').bangGia[0].dong[0].gia, 605000);
  assert.strictEqual(g.tauTheoNgay(tau('indochina-star'), '2027-01-02').bangGia.length, 1);
});

test('tinh tien: tre em 70% gia nguoi lon ngay le (Ferb 27/12/2026), be mien phi 0, khong phu thu le chong', () => {
  const tt = dc.tomTatDon(don('indochina-queen', '2027-01-01', { buffetMa: '0:3', treEm50: 1, treEmMienPhi: 1 }), tau('indochina-queen'), GIA_TRE_EM);
  assert.strictEqual(tt.tong, 950000 * 2 + 665000);
  assert.ok(tt.dong.some((d) => /\(trẻ em 70%\)$/.test(d.ten) && d.gia === 665000), 'dong tre em 70%');
  const sk = dc.tomTatDon(don('indochina-star', '2026-12-31', { buffetMa: '0:1', nguoiLon: 1, treEm50: 1 }), tau('indochina-star'), GIA_TRE_EM);
  assert.strictEqual(sk.tong, 850000 + 595000);
  assert.strictEqual(dc.tomTatDon(don('indochina-star', '2026-12-30', { nguoiLon: 1, treEm50: 1 }), tau('indochina-star'), GIA_TRE_EM).tong, 616000 + 308000, 'ngay thuong van 50%');
  const form = dc.taoKhoiChonMon(g.tauTheoNgay(tau('indochina-queen'), '2027-01-01'), don('indochina-queen', '2027-01-01'), GIA_TRE_EM, {});
  assert.ok(form.includes('Trẻ em 70%') && !form.includes('Trẻ em 50%'), 'form ghi 70%');
  const star = dc.tomTatDon(don('indochina-star', '2026-12-31', { loai: 'setMenu', buffetMa: '', mon: { '1:0': 3 } }), tau('indochina-star'), GIA_TRE_EM);
  assert.strictEqual(star.tong, 3600000);
  assert.ok(!star.dong.some((d) => /Phụ thu/.test(d.ten)));
});

test('anh thuc don dac biet co trong thu muc anh', () => {
  for (const s of ['indochina-queen', 'indochina-star']) {
    const t = g.tauTheoNgay(tau(s), '2027-01-01');
    for (const b of t.bangGia) for (const d of b.dong) {
      const anh = ht.layAnhMon(t, b.tieuDe, d.ten);
      assert.ok(anh.length > 0, s + ' ' + d.ten);
      for (const a of anh) assert.ok(fs.existsSync(path.join(__dirname, '..', a.src)), a.src);
    }
  }
});
