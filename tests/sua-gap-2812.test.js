// Sửa gấp 28/12/2026 (Ferb): Stellar trẻ em 50% không dùng bữa, Queen lưu ý set menu, Elite menu buffet chữ và set menu theo Drive,
// dòng báo phụ thu lễ đúng ngày đang chọn.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
global.CAU_HINH = require('../js/cau-hinh.js').CAU_HINH;
const { DANH_SACH_TAU, GIA_TRE_EM } = require('../js/du-lieu-tau.js');
const g = require('../js/gia-2027.js');
const dc = require('../js/dat-cho.js');
const ht = require('../js/hien-thi.js');
const { LIEN_HE } = require('../js/du-lieu-tau.js');
const tau = (s) => DANH_SACH_TAU.find((t) => t.slug === s);
const don = (slug, ngay, o) => Object.assign({ slugTau: slug, ngay, loai: 'setMenu', buffetMa: '', nguoiLon: 2, treEm50: 0, treEmMienPhi: 0, mon: {} }, o);

test('Stellar: tour chieu co Ve len tau, tre em 85% / 50%; tour toi chi set menu (Ferb 29/12)', () => {
  for (const n of ['2026-12-29', '2027-01-05']) {
    const t = g.tauTheoNgay(tau('stellar-of-saigon'), n);
    for (const b of t.bangGia) {
      const ve = b.dong.find((d) => d.ten === 'Vé lên tàu');
      if (/tối/.test(b.tieuDe)) {
        assert.ok(!b.dong.some((d) => /Vé lên tàu/.test(d.ten)), 'tour toi khong co ve len tau (Ferb 29/12)');
        assert.strictEqual(b.dong.find((d) => d.ten === 'Menu Trẻ em').gia, 1590000);
        assert.strictEqual(b.dong.find((d) => d.ten === 'Menu Trẻ em – không dùng bữa').gia, 795000, 'Ferb 30/12 12:54: tour toi tre em khong dung bua 50% set Tre em');
        continue;
      }
      const tre = b.dong.find((d) => d.ten === 'Vé lên tàu – Trẻ em');
      const khong = b.dong.find((d) => d.ten === 'Vé lên tàu – Trẻ em không dùng bữa');
      assert.ok(khong && khong.gia === 345000, 'Ferb 30/12: giu dong ve len tau tre em khong dung bua 345.000');
      assert.ok(ve && ve.gia === 690000, b.tieuDe + ' ve len tau');
      assert.ok(tre && tre.gia === 586500, b.tieuDe + ' tre 85%');
      const gia = (ten) => (b.dong.find((d) => d.ten === ten) || {}).gia;
      assert.deepStrictEqual([gia('Set trà chiều – Trẻ em'), gia('Set trà chiều – Trẻ em không dùng bữa')], [833000, undefined], 'Ferb 30/12: bo dong set tra chieu khong dung bua');
    }
  }
});

test('Queen: khung luu y set menu hien duoi danh sach set menu (trang tau + form), khong hien o buffet', () => {
  const q = tau('indochina-queen');
  const h = ht.taoTrangTau(q, LIEN_HE, '../');
  assert.ok(h.includes('Quy định áp dụng set menu, điều kiện đặt bàn &amp; chính sách phụ thu'));
  assert.ok(h.includes('phụ thu 45.000 VNĐ/khách'));
  const f = dc.taoKhoiChonMon(g.tauTheoNgay(q, '2027-01-05'), don('indochina-queen', '2027-01-05'), GIA_TRE_EM, LIEN_HE);
  assert.ok(f.includes('luu-y-thuc-don') && f.includes('Quy định lựa chọn Set Menu theo đoàn'));
  const fb = dc.taoKhoiChonMon(g.tauTheoNgay(q, '2027-01-05'), don('indochina-queen', '2027-01-05', { loai: 'buffet' }), GIA_TRE_EM, LIEN_HE);
  assert.ok(!fb.includes('luu-y-thuc-don'));
});

test('Elite: thuc don Dinner Buffet dang chu; set menu Au 3 anh (khong con Au 4), A 1–3', () => {
  const e = g.tauTheoNgay(tau('elite-of-saigon'), '2027-01-05');
  const fb = dc.taoKhoiChonMon(e, don('elite-of-saigon', '2027-01-05', { loai: 'buffet' }), GIA_TRE_EM, LIEN_HE);
  assert.ok(fb.includes('Thực đơn Dinner Buffet') && fb.includes('Cua Cà Mau / Ca Mau Mud Crab'));
  const set = ht.layThucDonTheoLoai(e).setMenu.find((n) => /Set menu/.test(n.tieuDe));
  const au = set.dong.find((d) => d.ten === 'Menu Âu');
  assert.deepStrictEqual(au.anh.map((a) => path.basename(a.src)), ['set-au-1.jpg', 'set-au-2.jpg', 'set-au-3.jpg']);
  const a = set.dong.find((d) => d.ten === 'Menu Á');
  assert.deepStrictEqual(a.anh.map((x) => path.basename(x.src)), ['set-a-1.jpg', 'set-a-2.jpg', 'set-a-3.jpg']);
  assert.ok(!fs.existsSync(path.join(__dirname, '..', 'anh/elite-of-saigon/menu/set-au-4.jpg')));
});

test('Dong bao phu thu le: dung ten va ngay dang chon (30/04, 01/05, 01/01), form ve lai khi doi ngay le', () => {
  const e = tau('elite-of-saigon');
  const cases = [['2027-04-30', 'Ngày Giải phóng miền Nam'], ['2027-05-01', 'Quốc tế Lao động'], ['2027-01-01', 'Tết Dương lịch'], ['2027-02-06', 'Tết Nguyên Đán']];
  for (const [n, ten] of cases) {
    const h = dc.taoKhoiChonMon(g.tauTheoNgay(e, n), don('elite-of-saigon', n), GIA_TRE_EM, LIEN_HE);
    const d = n.split('-').reverse().join('/');
    assert.ok(h.includes('Ngày ' + d + ' là ' + ten), n);
  }
  // Chữ ký vẽ lại khung chọn món phải đổi khi đổi qua ngày lễ khác (trước đây 01/01 → 30/04 giữ dòng cũ).
  const src = fs.readFileSync(path.join(__dirname, '..', 'js/dat-cho.js'), 'utf8');
  assert.ok(/var dauMoi = don\.slugTau \+ '\|' \+ JSON\.stringify\(don\.giaRieng \|\| \{\}\) \+ '\|' \+ (dauLe|leMoi) \+ '\|' \+ la2027;/.test(src));
});

test('Chinh sach rieng tung tau theo tai lieu hang: Elite, Stellar co phu thu 20%/30%; Saigon Princess khong tu phu thu', () => {
  const fs = require('fs');
  const path = require('path');
  const doc = (f) => fs.readFileSync(path.join(__dirname, '..', 'tau', f), 'utf8');
  for (const f of ['elite-of-saigon.html', 'stellar-of-saigon.html']) {
    const h = doc(f);
    assert.ok(/Phụ thu 20% trên giá dịch vụ các ngày lễ/.test(h), f + ' le 20%');
    assert.ok(/Phụ thu 30%/.test(h), f + ' Tet 30%');
  }
  const sp = doc('saigon-princess.html');
  assert.ok(/chinh-sach-saigon-princess/.test(sp));
  assert.ok(!/Phụ thu 20%/.test(sp), 'Princess khong co phu thu tu dong');
});

test('Stellar: be duoi 4 tuoi vuot tu cong muc khong dung bua theo mon nguoi lon (Ferb chot 29/12)', () => {
  const t = tau('stellar-of-saigon');
  const ds = ht.layThucDonTheoLoai(g.tauTheoNgay(t, '2027-01-12')).setMenu.flatMap((n) => n.dong);
  const ma = (ten) => ds.find((m) => m.ten === ten).ma;
  const veChieu = ds.find((m) => m.ten === 'Vé lên tàu').ma;
  const phu = (mon, be) => dc.layDongDon(t, { slugTau: t.slug, ngay: '2027-01-12', loai: 'setMenu', mon, nguoiLon: 0, treEm50: 0, treEmMienPhi: be }, GIA_TRE_EM).filter((x) => /Bé dưới 4 tuổi vượt/.test(x.ten));
  assert.strictEqual(phu({ [veChieu]: 2 }, 1).length, 0);
  assert.ok(phu({ [veChieu]: 2 }, 2)[0].gia === 345000 && phu({ [veChieu]: 2 }, 2)[0].soLuong === 1);
  assert.strictEqual(phu({ [ma('Set trà chiều')]: 1 }, 1)[0].gia, 490000);
  assert.strictEqual(phu({ [ma('Menu Âu')]: 2 }, 2)[0].gia, 795000);
  assert.strictEqual(phu({ [ma('Menu Âu')]: 4 }, 2).length, 0);
});

test('Elite: buffet be duoi 4 tuoi vuot (moi 2 nguoi lon 1 be) tu tinh 50%; set menu co Tre em khong dung bua 874.500, be vuot chi canh bao', () => {
  const e = tau('elite-of-saigon');
  for (const n of ['2026-12-29', '2027-01-12']) {
    const t = g.tauTheoNgay(e, n);
    const ds = ht.layThucDonTheoLoai(t).setMenu.flatMap((x) => x.dong);
    const ma = (ten) => ds.find((m) => m.ten === ten).ma;
    assert.strictEqual(ds.find((m) => m.ten === 'Trẻ em không dùng bữa').gia, 874500);
    const L = (o) => dc.layDongDon(e, Object.assign({ slugTau: e.slug, ngay: n, mon: {}, nguoiLon: 0, treEm50: 0, treEmMienPhi: 0 }, o), GIA_TRE_EM);
    const vuot = (o) => L(o).filter((x) => /vượt quy định|bé thứ 2 trở đi/.test(x.ten));
    assert.strictEqual(vuot({ loai: 'buffet', buffetMa: '0:0', nguoiLon: 1, treEmMienPhi: 1 })[0].gia, 1094500, n + ' buffet 1 NL');
    assert.strictEqual(vuot({ loai: 'buffet', buffetMa: '0:0', nguoiLon: 2, treEmMienPhi: 1 }).length, 0);
    // Ferb chot 28/12: be vuot tu cong 50% (khong dung bua): set menu 874.500, set chill 494.000.
    assert.strictEqual(vuot({ loai: 'setMenu', mon: { [ma('Menu Âu')]: 2 }, treEmMienPhi: 2 })[0].gia, 874500);
    if (ds.some((m) => m.ten === 'Elite Saigon Chill')) {
      assert.strictEqual(vuot({ loai: 'setMenu', mon: { [ma('Elite Saigon Chill')]: 1 }, treEmMienPhi: 1 })[0].gia, 494000);
    }
  }
});
