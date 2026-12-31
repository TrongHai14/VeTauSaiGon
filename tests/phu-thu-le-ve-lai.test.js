// Dòng báo phụ thu lễ phía trên thực đơn phải vẽ lại khi đổi ngày (26/12/2026: Stellar 31/12 không hiện).
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const dc = require('../js/dat-cho.js');

test('khoaPhuThuLe: ngay thuong rong, ngay le 20% va Tet 30% khac nhau', () => {
  const giaoThua = dc.khoaPhuThuLe('stellar-of-saigon', '2026-12-31');
  const thuong = dc.khoaPhuThuLe('stellar-of-saigon', '2027-01-05');
  const tet = dc.khoaPhuThuLe('stellar-of-saigon', '2027-02-05');
  assert.ok(/^20:/.test(giaoThua), giaoThua);
  assert.strictEqual(thuong, '');
  assert.ok(/^30:/.test(tet), tet);
  assert.notStrictEqual(giaoThua, tet);
  assert.strictEqual(dc.khoaPhuThuLe('stellar-of-saigon', ''), '');
  assert.strictEqual(dc.khoaPhuThuLe('stellar-of-saigon', 'abc'), '');
  assert.ok(!/\|/.test(giaoThua + tet), 'khoa khong chua dau |');
});

test('khung chon mon co dong bao phu thu le cho Stellar 31/12/2026, ngay thuong thi khong', () => {
  const { DANH_SACH_TAU } = require('../js/du-lieu-tau.js');
  const st = DANH_SACH_TAU.find((t) => t.slug === 'stellar-of-saigon');
  const don = (ngay) => ({ slugTau: st.slug, ngay, loai: 'setMenu', mon: {}, chonMon: {}, nguoiLon: 2, treEm50: 0, treEmMienPhi: 0 });
  assert.ok(/phu-thu-le/.test(dc.taoKhoiChonMon(st, don('2026-12-31'), null)));
  assert.ok(!/phu-thu-le/.test(dc.taoKhoiChonMon(st, don('2027-01-05'), null)));
});

test('veTomTat: dau so sanh gom phu thu le cua ngay, la2027 van dung cuoi', () => {
  const src = fs.readFileSync(path.join(__dirname, '../js/dat-cho.js'), 'utf8');
  const m = src.match(/var dauMoi = ([^;]+);/);
  assert.ok(m, 'co dauMoi');
  assert.ok(/leMoi/.test(m[1]), 'dauMoi co phu thu le');
  assert.ok(/\+ la2027$/.test(m[1].trim()), 'la2027 dung cuoi de split(|).pop() dung');
  assert.ok(/var leMoi = [^;]*khoaPhuThuLe\(/.test(src));
});

test('veTomTat: 2 ngay Tet lien nhau cung ten, cung muc van ve lai (dong bao ghi dung ngay)', () => {
  assert.strictEqual(dc.khoaPhuThuLe('stellar-of-saigon', '2027-02-05'), dc.khoaPhuThuLe('stellar-of-saigon', '2027-02-06'));
  const src = fs.readFileSync(path.join(__dirname, '../js/dat-cho.js'), 'utf8');
  assert.ok(/if \(leMoi\) leMoi = don\.ngay \+ ':' \+ leMoi;/.test(src));
});
