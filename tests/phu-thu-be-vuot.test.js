// Ferb 26/12/2026: phụ thu bé vượt quy định (2 tàu Princess, 100.000 VND/bé) phải cộng vào tổng và hiện 1 dòng
// trong Chi tiết đơn cho MỌI ngày (cả 2026), không chỉ báo trong ô cảnh báo.
const test = require('node:test');
const assert = require('node:assert');
global.CAU_HINH = require('../js/cau-hinh.js').CAU_HINH;
const { DANH_SACH_TAU, GIA_TRE_EM } = require('../js/du-lieu-tau.js');
const dc = require('../js/dat-cho.js');
const ht = require('../js/hien-thi.js');
const g = require('../js/gia-2027.js');

for (const slug of ['saigon-princess', 'ben-thanh-princess']) {
  for (const ngay of ['2026-12-26', '2027-03-10']) {
    test(slug + ' ' + ngay + ': 3 suat set + 4 be mien phi -> 1 be vuot, cong 100.000 vao tong', () => {
      const t = DANH_SACH_TAU.find((x) => x.slug === slug);
      const mon = ht.layThucDonTheoLoai(g.tauTheoNgay(t, ngay)).setMenu[0].dong.find((d) => !/Trẻ em/.test(d.ten));
      const don = { slugTau: slug, ngay, loai: 'setMenu', mon: { [mon.ma]: 3 }, treEmMienPhi: 4, nguoiLon: 0, buffetMa: '' };
      const khongVuot = dc.tomTatDon(Object.assign({}, don, { treEmMienPhi: 3 }), t, GIA_TRE_EM);
      const tt = dc.tomTatDon(don, t, GIA_TRE_EM);
      const dongPT = tt.dong.find((d) => /^Phụ thu bé dưới 6 tuổi vượt quy định/.test(d.ten));
      assert.ok(dongPT && dongPT.soLuong === 1 && dongPT.thanhTien === 100000, 'co dong phu thu');
      assert.strictEqual(tt.tong, khongVuot.tong + 100000, 'cong vao tong');
      assert.ok(!khongVuot.dong.some((d) => /^Phụ thu bé/.test(d.ten)), 'khong vuot thi khong phu thu');
      assert.match(dc.canhBaoTreEm(don, t, GIA_TRE_EM), /Phụ thu đã cộng vào đơn\./);
    });
  }
}
