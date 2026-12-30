// Chọn set cho món có nhiều set (Ferb 30/12/2026): Stellar Set 1/Set 2, Elite Menu 1–3, Elite Menu Chay: Việt hoặc Ấn.
const test = require('node:test');
const assert = require('node:assert');
global.CAU_HINH = require('../js/cau-hinh.js').CAU_HINH;
const { DANH_SACH_TAU, GIA_TRE_EM, BIEN_THE_SET } = require('../js/du-lieu-tau.js');
const g = require('../js/gia-2027.js');
const dc = require('../js/dat-cho.js');
const ht = require('../js/hien-thi.js');
const tau = (s) => DANH_SACH_TAU.find((t) => t.slug === s);
const monTheoTen = (t, ten) => ht.layThucDonTheoLoai(t).setMenu.flatMap((n) => n.dong).find((m) => m.ten === ten);

test('moi set trong BIEN_THE_SET co anh thuc don dung vi tri', () => {
  for (const slug of Object.keys(BIEN_THE_SET)) {
    for (const ngay of ['2026-12-31', '2027-01-12']) {
      const t = g.tauTheoNgay(tau(slug), ngay);
      for (const ten of Object.keys(BIEN_THE_SET[slug])) {
        const m = monTheoTen(t, ten);
        assert.ok(m, slug + ' ' + ten);
        assert.strictEqual(m.tuChon, 'bienThe:' + ten);
        for (const bt of BIEN_THE_SET[slug][ten]) assert.ok(m.anh[bt.anh], slug + ' ' + bt.ten + ' co anh');
      }
    }
  }
  assert.deepStrictEqual(BIEN_THE_SET['elite-of-saigon']['Menu Chay'].map((x) => x.ten), ['Chay Việt', 'Chay Ấn']);
});

test('Stellar Menu Au x3: khung chon set, bat buoc chon du, chi tiet don ghi set, gia khong doi', () => {
  const t = g.tauTheoNgay(tau('stellar-of-saigon'), '2027-01-12');
  const m = monTheoTen(t, 'Menu Âu');
  const d = { slugTau: t.slug, ngay: '2027-01-12', loai: 'setMenu', nguoiLon: 3, treEm50: 0, treEmMienPhi: 0, mon: { [m.ma]: 3 }, chonMon: {} };
  const h = dc.taoKhoiChonMon(t, d, GIA_TRE_EM, {});
  assert.match(h, /Chọn set cho 3 suất Menu Âu/);
  assert.match(h, /Set Âu 1[\s\S]*Set Âu 2/);
  assert.match(dc.kiemTraMonTuChon(t, d), /đã chọn set cho 0\/3 suất/);
  d.chonMon[dc.khoaChonMon(m.ma, 0, 0)] = 2;
  d.chonMon[dc.khoaChonMon(m.ma, 0, 1)] = 1;
  assert.strictEqual(dc.kiemTraMonTuChon(t, d), null);
  const dong = dc.layDongDon(t, d, GIA_TRE_EM);
  assert.strictEqual(dong.length, 1);
  assert.strictEqual(dong[0].thanhTien, 3 * 2190000);
  assert.strictEqual(dong[0].chiTiet, 'Thực đơn: Set Âu 1 x2, Set Âu 2');
});

test('mon chi co 1 set (Menu Nhat, Elite Menu An) khong co khung chon set', () => {
  const s = g.tauTheoNgay(tau('stellar-of-saigon'), '2027-01-12');
  const e = g.tauTheoNgay(tau('elite-of-saigon'), '2027-01-12');
  assert.ok(!monTheoTen(s, 'Menu Nhật').tuChon);
  assert.ok(!monTheoTen(e, 'Menu Ấn').tuChon);
  assert.ok(!monTheoTen(e, 'Menu Trẻ em').tuChon);
});
