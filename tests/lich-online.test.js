// Lịch chỗ online: Apps Script (cong-cu/google-sheet/lich-cho.gs) chạy với Google Sheet giả lập,
// và phần web (js/lich-cho.js) đọc lịch / gửi giữ chỗ với fetch giả.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const doc = (rel) => fs.readFileSync(path.join(__dirname, '..', rel), 'utf8');

// ---------- Google Sheet giả lập ----------
// macDinh = true: giữ nguyên giới hạn chống spam mặc định; không thì nới ra để test sức chứa với đoàn lớn.
function taoSheetGia(macDinh) {
  const tabs = {};
  const tab = (ten) => {
    const o = { ten, o: [], getLastRow() { return o.o.length; },
      clear() { o.o = []; },
      getRange(a, b, c, d) {
        if (typeof a === 'string') return { setValue() { return this; }, setNumberFormat() { return this; }, setFontWeight() { return this; }, setValues(v) { v.forEach((r, i) => { o.o[1 + i] = r.slice(); }); return this; }, setDataValidation() { return this; } };
        const dong = a, cot = b, soDong = c || 1, soCot = d || 1;
        return {
          setValues(v) { for (let i = 0; i < soDong; i++) { o.o[dong - 1 + i] = o.o[dong - 1 + i] || []; for (let j = 0; j < soCot; j++) o.o[dong - 1 + i][cot - 1 + j] = v[i][j]; } return this; },
          setValue(v) { o.o[dong - 1] = o.o[dong - 1] || []; o.o[dong - 1][cot - 1] = v; return this; },
          setNumberFormat() { return this; }, setFontWeight() { return this; },
          getValues() { const ra = []; for (let i = 0; i < soDong; i++) ra.push((o.o[dong - 1 + i] || []).slice(cot - 1, cot - 1 + soCot)); return ra; }
        };
      },
      getDataRange() { return { getValues: () => o.o.map((r) => (r || []).slice()) }; },
      appendRow(r) { o.o.push(r.slice()); },
      deleteRow(i) { o.o.splice(i - 1, 1); },
      setColumnWidth() {}, setFrozenRows() {}
    };
    return o;
  };
  const ss = { setSpreadsheetTimeZone() {}, getSheetByName: (t) => tabs[t] || null, insertSheet: (t) => (tabs[t] = tab(t)) };
  const kiemTra = { requireValueInList() { return this; }, setAllowInvalid() { return this; }, build() { return {}; } };
  const cache = {};
  const ctx = {
    SpreadsheetApp: { getActive: () => ss, newDataValidation: () => kiemTra, getUi: () => ({}), flush() { ctx.soLanFlush = (ctx.soLanFlush || 0) + 1; } },
    CacheService: { getScriptCache: () => ({ get: (k) => (k in cache ? cache[k] : null), put: (k, v) => { cache[k] = v; }, remove: (k) => { delete cache[k]; } }) },
    ScriptApp: { getProjectTriggers: () => [], newTrigger: () => ({ timeBased: () => ({ everyMinutes: () => ({ create() {} }), onMonthDay: () => ({ atHour: () => ({ create() {} }) }) }) }) },
    LockService: { getScriptLock: () => ({ tryLock: () => true, releaseLock() {} }) },
    MailApp: { sendEmail(o) { (ctx.thu = ctx.thu || []).push(o); } },
    ContentService: { MimeType: { JSON: 'json' }, createTextOutput: (s) => ({ s, setMimeType() { return this; } }) },
    Utilities: {
      getUuid: () => '12345678-1234-1234-1234-123456789abc',
      // Đủ cho các định dạng script dùng, theo giờ VN.
      formatDate: (d, _tz, mau) => {
        const v = new Date(d.getTime() + 7 * 3600e3); const h = (n) => String(n).padStart(2, '0');
        const ngay = v.getUTCFullYear() + '-' + h(v.getUTCMonth() + 1) + '-' + h(v.getUTCDate());
        return mau === 'yyyy-MM-dd' ? ngay : h(v.getUTCDate()) + '/' + h(v.getUTCMonth() + 1) + '/' + v.getUTCFullYear() + ' ' + h(v.getUTCHours()) + ':' + h(v.getUTCMinutes());
      }
    },
    Date, JSON, Math, Number, String, Object, isNaN, parseInt
  };
  vm.createContext(ctx);
  vm.runInContext(doc('cong-cu/google-sheet/lich-cho.gs'), ctx);
  ctx.caiDat();
  ctx.tabs = tabs;
  if (!macDinh) {
    for (const r of tabs['Cài đặt'].o) {
      if (r && r[0] === 'Số chỗ mỗi ngày') r[1] = 50;
      if (r && r[0] === 'Tối đa khách mỗi đơn online') r[1] = 200;
      if (r && r[0] === 'Tối đa đơn đang giữ mỗi SĐT') r[1] = 999;
      if (r && r[0] === 'Tối đa lượt giữ chỗ mỗi 10 phút (toàn web)') r[1] = 9999;
    }
  }
  const get = (p) => JSON.parse(ctx.doGet({ parameter: p }).s);
  const post = (d) => JSON.parse(ctx.doPost({ postData: { contents: JSON.stringify(d) } }).s);
  return { ctx, tabs, get, post };
}

const NGAY = '2099-03-10';
// Mã đơn phải mang ngày đặt hôm nay (giờ VN): VTyyMMdd + 4 ký tự.
const vnHomNay = new Date(Date.now() + 7 * 3600e3);
const MA = 'VT' + String(vnHomNay.getUTCFullYear() % 100).padStart(2, '0') + String(vnHomNay.getUTCMonth() + 1).padStart(2, '0') + String(vnHomNay.getUTCDate()).padStart(2, '0');
const giu = (them) => Object.assign({ action: 'giu', maDon: MA + 'AAAA', tau: 'indochina-queen', ngay: NGAY, nguoiLon: 2, treEm: 0, beMienPhi: 0, hoTen: 'A', sdt: '0948170036' }, them);

test('sheet: cai dat tao 7 tab (them Giao dich SePay, Gia dac biet), mac dinh KHONG gioi han cho (dai ly phu thuoc tau), giu 1 gio, toi da 50 khach/don, 1 don moi SDT', () => {
  const { tabs } = taoSheetGia(true);
  assert.deepStrictEqual(Object.keys(tabs).sort(), ['Cài đặt', 'Ngày hết chỗ', 'Số chỗ riêng', 'Tổng hợp', 'Đơn giữ chỗ', 'Giao dịch SePay', 'Giá đặc biệt'].sort());
  const cd = Object.fromEntries(tabs['Cài đặt'].o.slice(1).map((r) => [r[0], r[1]]));
  assert.strictEqual(cd['Số chỗ mỗi ngày'], '');
  assert.strictEqual(cd['Số giờ giữ chỗ chờ chuyển khoản'], 1);
  assert.strictEqual(cd['Tối đa khách mỗi đơn online'], 50);
  assert.strictEqual(cd['Tối đa đơn đang giữ mỗi SĐT'], 1);
  // Không còn dòng ví dụ đóng thật ngày 31/12 ở tab Số chỗ riêng.
  assert.strictEqual(tabs['Số chỗ riêng'].o.filter((r) => r && r[2] === 0).length, 0);
  assert.match(cd['Mã quản lý (không chia sẻ)'], /^[0-9a-f]{16}$/);
});

test('sheet: giu cho tru dan tren 50 cho; het thi tu choi; lich bao het theo so khach', () => {
  const { get, post } = taoSheetGia();
  assert.deepStrictEqual(get({ action: 'lich', tau: 'indochina-queen', thang: '2099-03', khach: '2' }).het, []);
  assert.strictEqual(post(giu({ maDon: MA + 'AAA1', nguoiLon: 30 })).ok, true);
  assert.strictEqual(post(giu({ maDon: MA + 'AAA2', nguoiLon: 15, treEm: 3 })).ok, true); // còn 2
  assert.deepStrictEqual(get({ action: 'lich', tau: 'indochina-queen', thang: '2099-03', khach: '3' }).het, [NGAY], 'con 2 cho: 3 khach thi het');
  assert.deepStrictEqual(get({ action: 'lich', tau: 'indochina-queen', thang: '2099-03', khach: '2' }).het, [], '2 khach van dat duoc');
  assert.deepStrictEqual(post(giu({ maDon: MA + 'AAA3', nguoiLon: 3 })), { ok: false, loi: 'het' });
  assert.strictEqual(post(giu({ maDon: MA + 'AAA4', nguoiLon: 2 })).ok, true);
  assert.deepStrictEqual(get({ action: 'lich', tau: 'indochina-queen', thang: '2099-03', khach: '1' }).het, [NGAY]);
  // Tàu khác, ngày khác không bị ảnh hưởng.
  assert.deepStrictEqual(get({ action: 'lich', tau: 'indochina-star', thang: '2099-03', khach: '50' }).het, []);
  // Bé miễn phí mặc định không chiếm chỗ.
  assert.strictEqual(post(giu({ maDon: MA + 'AAA1', ngay: '2099-03-11', nguoiLon: 50, beMienPhi: 5 })).ok, true);
});

test('sheet: qua han giu cho thi tu tra cho; da thanh toan thi khong tra', () => {
  const s = taoSheetGia();
  assert.strictEqual(s.post(giu({ maDon: MA + 'AAA1', nguoiLon: 50 })).ok, true);
  assert.strictEqual(s.post(giu({ maDon: MA + 'AAA2', nguoiLon: 1 })).loi, 'het');
  // Cho đơn 1 quá hạn.
  const don = s.tabs['Đơn giữ chỗ'].o;
  don[1][8] = new Date(Date.now() - 1000);
  assert.strictEqual(s.post(giu({ maDon: MA + 'AAA2', nguoiLon: 50 })).ok, true, 'cho da tra lai');
  s.ctx.donDepHetHan();
  assert.strictEqual(don[1][7], 'Hết hạn');
  // Đơn 2 được xác nhận đã thanh toán: quá hạn giữ chỗ cũng không trả.
  const ma = s.tabs['Cài đặt'].o.find((r) => r[0] === 'Mã quản lý (không chia sẻ)')[1];
  assert.deepStrictEqual(s.post({ action: 'xacNhan', maDon: MA + 'AAA2', ma: 'sai' }), { ok: false, loi: 'ma' });
  assert.deepStrictEqual(s.post({ action: 'xacNhan', maDon: MA + 'AAA2', ma }), { ok: true });
  don[2][8] = new Date(Date.now() - 1000);
  assert.strictEqual(s.post(giu({ maDon: MA + 'AAA3', nguoiLon: 1 })).loi, 'het');
  assert.deepStrictEqual(s.post({ action: 'xacNhan', maDon: MA + 'ZZZZ', ma }), { ok: false, loi: 'khong-co-don' });
});

test('sheet: cung ma don giu lai (khach sua don) thi cap nhat dong cu, khong tinh trung', () => {
  const s = taoSheetGia();
  assert.strictEqual(s.post(giu({ nguoiLon: 40 })).ok, true);
  assert.strictEqual(s.post(giu({ nguoiLon: 45 })).ok, true, 'khong tru 40 cu cua chinh don nay');
  assert.strictEqual(s.tabs['Đơn giữ chỗ'].o.length, 2, '1 tieu de + 1 don');
  assert.strictEqual(s.tabs['Đơn giữ chỗ'].o[1][6], 45);
});

test('sheet: so cho rieng tung ngay (0 = dong ngay), don nhap tay ngay dang 25/10 cung duoc tinh', () => {
  const s = taoSheetGia();
  s.tabs['Số chỗ riêng'].o.push(['ben-nghe', '2099-03-10', 0, 'đóng']);
  s.tabs['Số chỗ riêng'].o.push(['elite-of-saigon', '2099-03-10', 5, '']);
  assert.deepStrictEqual(s.get({ action: 'lich', tau: 'ben-nghe', thang: '2099-03', khach: '1' }).het, [NGAY]);
  assert.strictEqual(s.post(giu({ tau: 'elite-of-saigon', nguoiLon: 6 })).loi, 'het');
  // Ms Nguyên nhập tay đơn khách gọi điện: ngày dạng 10/3/2099, trạng thái "đã thanh toán".
  s.tabs['Đơn giữ chỗ'].o.push(['', 'indochina-star', '10/3/2099', 48, 0, 0, 48, 'đã thanh toán', '', '', 'Khách gọi', '', '']);
  assert.strictEqual(s.post(giu({ maDon: MA + 'BBBB', tau: 'indochina-star', nguoiLon: 3 })).loi, 'het');
  assert.strictEqual(s.post(giu({ maDon: MA + 'BBBC', tau: 'indochina-star', nguoiLon: 2 })).ok, true);
});

test('sheet: du lieu xau bi tu choi; chu khach go khong thanh cong thuc', () => {
  const s = taoSheetGia();
  for (const sai of [{ maDon: 'abc' }, { maDon: 'VT200101AAAA' }, { tau: 'tau-la' }, { ngay: '10/03/2099' }, { nguoiLon: 0 }, { sdt: '123' }]) {
    assert.strictEqual(s.post(giu(sai)).loi, 'du-lieu', JSON.stringify(sai));
  }
  assert.strictEqual(s.post(giu({ ngay: '2000-01-01' })).loi, 'ngay-qua');
  assert.strictEqual(JSON.parse(s.ctx.doPost({ postData: { contents: '{hong' } }).s).loi, 'du-lieu');
  assert.strictEqual(s.get({ action: 'lich', tau: 'x', thang: '2099-03' }).ok, false);
  assert.strictEqual(s.post(giu({ hoTen: '=HYPERLINK("x")' })).ok, true);
  assert.strictEqual(s.tabs['Đơn giữ chỗ'].o[1][10], '\'=HYPERLINK("x")');
});

// ---------- Phía web ----------
const j = (x) => JSON.parse(JSON.stringify(x));
function napLichWeb(url, fetchGia) {
  const ctx = { console, Date, CAU_HINH: { lichChoOnline: { url } }, fetch: fetchGia, Promise, encodeURIComponent, JSON, setTimeout, clearTimeout };
  vm.createContext(ctx);
  vm.runInContext(doc('js/lich-cho.js'), ctx);
  return ctx;
}

test('web: chua cai url (hoac url la) thi khong goi mang, giu cho tra chua-cai', async () => {
  let goi = 0;
  for (const url of ['', 'https://evil.example.com/exec', 'http://script.google.com/x']) {
    const ctx = napLichWeb(url, () => { goi++; return Promise.reject(new Error('x')); });
    assert.strictEqual(ctx.urlLichOnline(), '');
    assert.deepStrictEqual(j(await ctx.giuChoOnline({})), { ok: false, loi: 'chua-cai' });
  }
  assert.strictEqual(goi, 0);
});

test('web: doc lich online, ngay het cho bi khoa; giu cho gui text/plain; mang loi thi bao loi mang', async () => {
  const URL = 'https://script.google.com/macros/s/ABC/exec';
  const daGoi = [];
  const ctx = napLichWeb(URL, (u, tc) => {
    daGoi.push([u, tc]);
    if (!tc) return Promise.resolve({ json: () => Promise.resolve({ ok: true, het: ['2099-03-10', 'rac'] }) });
    return Promise.resolve({ json: () => Promise.resolve({ ok: true, giuDen: '2099-03-01T10:00:00.000Z' }) });
  });
  const xong = await new Promise((r) => ctx.taiLichOnline('indochina-queen', '2099-03', 4, r));
  assert.strictEqual(xong, true);
  assert.strictEqual(daGoi[0][0], URL + '?action=lich&tau=indochina-queen&thang=2099-03&khach=4&be=0');
  ctx.KHACH_DANG_XEM['indochina-queen'] = '4|0'; // lịch đặt khi vẽ cho đơn 4 khách
  assert.strictEqual(ctx.trangThaiNgay('indochina-queen', '2099-03-10', '2099-03-01'), 'het');
  assert.strictEqual(ctx.trangThaiNgay('indochina-queen', '2099-03-11', '2099-03-01'), 'con');
  assert.ok(/data-ngay="2099-03-10"[^>]*disabled/.test(ctx.taoLichThang('indochina-queen', 2099, 3, '2099-03-01', '')));
  const kq = await ctx.giuChoOnline({ action: 'giu', maDon: 'VT990301AAAA' });
  assert.strictEqual(kq.ok, true);
  assert.strictEqual(daGoi[1][1].method, 'POST');
  assert.strictEqual(daGoi[1][1].headers['Content-Type'], 'text/plain;charset=utf-8');
  const loi = napLichWeb(URL, () => Promise.reject(new Error('mat mang')));
  assert.deepStrictEqual(j(await loi.giuChoOnline({})), { ok: false, loi: 'mang' });
  assert.strictEqual(await new Promise((r) => loi.taiLichOnline('indochina-queen', '2099-03', 1, r)), false);
});

test('dat cho: buoc 3 goi giu cho; het thi quay lai buoc 1; Ms Nguyen khong giu; email ghi tinh trang giu cho', () => {
  const ma = doc('js/dat-cho.js');
  const b3 = ma.slice(ma.indexOf("} else if (hanhDong === 'buoc-3') {"), ma.indexOf("} else if (hanhDong === 'da-chuyen') {"));
  assert.ok(b3.includes("if (cheDoMsNguyen) { hienThanhToan(); return; }"));
  assert.ok(b3.includes("action: 'giu'") && b3.includes('denBuoc(1);') && b3.includes('lich.taiLai()'));
  global.CAU_HINH = require('../js/cau-hinh.js').CAU_HINH;
  const dc = require('../js/dat-cho.js');
  const { DANH_SACH_TAU, GIA_TRE_EM } = require('../js/du-lieu-tau.js');
  const tau = DANH_SACH_TAU.find((t) => t.slug === 'indochina-queen');
  const don = { slugTau: tau.slug, ngay: '2099-03-10', loai: 'buffet', buffetMa: '0:0', nguoiLon: 2, treEm50: 1, treEmMienPhi: 1, mon: {}, hoTen: 'A', soDienThoai: '0948170036', email: 'a@b.vn', maDon: MA + 'AAAA', vat: false };
  assert.deepStrictEqual(dc.soChoCuaDon(don, tau, GIA_TRE_EM), { nguoiLon: 2, treEm: 1, beMienPhi: 1, tong: 3 });
  const tk = dc.layTaiKhoan(CAU_HINH.thanhToan, don);
  assert.match(dc.taoDuLieuEmail(Object.assign({}, don, { giuCho: 'da-giu', giuDen: '2099-03-01T10:00:00.000Z' }), tau, GIA_TRE_EM, tk, '')['Giữ chỗ'], /^Đã giữ trên Google Sheet đến /);
  assert.match(dc.taoDuLieuEmail(Object.assign({}, don, { giuCho: 'loi' }), tau, GIA_TRE_EM, tk, '')['Giữ chỗ'], /CHƯA giữ được chỗ/);
  assert.strictEqual(dc.taoDuLieuEmail(don, tau, GIA_TRE_EM, tk, '')['Giữ chỗ'], undefined, 'chua bat lich online: khong ghi');
  assert.match(dc.taoLoiNhanGiuCho('2099-03-01T10:00:00.000Z'), /đến <b>17:00 ngày 01\/03\/2099<\/b>/);
  assert.strictEqual(dc.taoLoiNhanGiuCho(''), '');
});

test('cau hinh: lich online mac dinh tat (url rong) de web chay nhu cu cho toi khi cai Web App', () => {
  const { CAU_HINH } = require('../js/cau-hinh.js');
  assert.strictEqual(typeof CAU_HINH.lichChoOnline.url, 'string');
});

test('sheet chong spam: doan qua 20 khach, 1 SDT giu toi da 2 don, gioi han luot 10 phut, lich khong do duoc so cho', () => {
  const s = taoSheetGia(true);
  for (const r of s.tabs['Cài đặt'].o) { if (r && r[0] === 'Số chỗ mỗi ngày') r[1] = 999; if (r && r[0] === 'Tối đa khách mỗi đơn online') r[1] = 20; if (r && r[0] === 'Tối đa đơn đang giữ mỗi SĐT') r[1] = 2; }
  assert.strictEqual(s.post(giu({ nguoiLon: 21 })).loi, 'doan-dong');
  assert.strictEqual(s.post(giu({ maDon: MA + 'SP01', nguoiLon: 2 })).ok, true);
  assert.strictEqual(s.post(giu({ maDon: MA + 'SP02', nguoiLon: 2 })).ok, true);
  assert.strictEqual(s.post(giu({ maDon: MA + 'SP03', nguoiLon: 2 })).loi, 'nhieu-don');
  assert.strictEqual(s.post(giu({ maDon: MA + 'SP01', nguoiLon: 3 })).ok, true, 'sua lai don cu cua chinh SDT van duoc');
  assert.strictEqual(s.post(giu({ maDon: MA + 'SP04', nguoiLon: 2, sdt: '0912000111' })).ok, true, 'SDT khac van duoc');
  // Số khách trên lịch bị chặn ở 20: hỏi 50 khách cũng chỉ tính như 20.
  assert.deepStrictEqual(s.get({ action: 'lich', tau: 'indochina-queen', thang: '2099-03', khach: '50' }).het, []);
  // Giới hạn lượt toàn web.
  const r = s.tabs['Cài đặt'].o.find((x) => x && x[0] === 'Tối đa lượt giữ chỗ mỗi 10 phút (toàn web)'); r[1] = 4;
  assert.strictEqual(s.post(giu({ maDon: MA + 'SP05', nguoiLon: 1, sdt: '0912000222' })).loi, 'ban');
});

test('sheet: khach bam da chuyen khoan -> Cho xac nhan, giu cho khong het han; qua han roi moi bam thi bao vuot', () => {
  const s = taoSheetGia();
  const don = s.tabs['Đơn giữ chỗ'].o;
  assert.strictEqual(s.post(giu({ maDon: MA + 'CK01', nguoiLon: 50 })).ok, true);
  assert.deepStrictEqual(s.post({ action: 'daChuyen', maDon: MA + 'CK01', sdt: '0999999999' }), { ok: false, loi: 'du-lieu' }, 'SDT khac khong doi duoc');
  assert.deepStrictEqual(s.post({ action: 'daChuyen', maDon: MA + 'CK01', sdt: '0948170036' }), { ok: true });
  assert.strictEqual(don[1][7], 'Chờ xác nhận');
  don[1][8] = new Date(Date.now() - 1000);
  s.ctx.donDepHetHan();
  assert.strictEqual(don[1][7], 'Chờ xác nhận', 'cho xac nhan khong bi tra cho');
  assert.strictEqual(s.post(giu({ maDon: MA + 'CK02', nguoiLon: 1, sdt: '0912000333' })).loi, 'het');
  // Đơn 2 giữ được ở ngày khác, để quá hạn, khách khác mua hết, rồi khách 2 mới bấm đã chuyển khoản.
  assert.strictEqual(s.post(giu({ maDon: MA + 'CK03', ngay: '2099-03-12', nguoiLon: 10, sdt: '0912000444' })).ok, true);
  don[2][8] = new Date(Date.now() - 1000);
  assert.strictEqual(s.post(giu({ maDon: MA + 'CK04', ngay: '2099-03-12', nguoiLon: 45, sdt: '0912000555' })).ok, true);
  assert.deepStrictEqual(s.post({ action: 'daChuyen', maDon: MA + 'CK03', sdt: '0912000444' }), { ok: true, vuot: 5 });
  // Ms Nguyên xác nhận đơn quá hạn mà ngày đã đầy: báo vượt.
  const ma = s.tabs['Cài đặt'].o.find((r) => r[0] === 'Mã quản lý (không chia sẻ)')[1];
  assert.strictEqual(s.post(giu({ maDon: MA + 'CK05', ngay: '2099-03-13', nguoiLon: 10, sdt: '0912000666' })).ok, true);
  don[4][8] = new Date(Date.now() - 1000);
  assert.strictEqual(s.post(giu({ maDon: MA + 'CK06', ngay: '2099-03-13', nguoiLon: 48, sdt: '0912000777' })).ok, true);
  assert.deepStrictEqual(s.post({ action: 'xacNhan', maDon: MA + 'CK05', ma }), { ok: true, vuot: 8 });
});

test('sheet: giu ngay moi that bai thi tra cho ngay cu; trang thai go tay la van chiem cho; o so cho trong thi tinh tu nguoi lon + tre', () => {
  const s = taoSheetGia();
  const don = s.tabs['Đơn giữ chỗ'].o;
  assert.strictEqual(s.post(giu({ maDon: MA + 'DN01', nguoiLon: 10 })).ok, true);
  s.tabs['Số chỗ riêng'].o.push(['indochina-queen', '2099-03-14', 0, '']);
  assert.strictEqual(s.post(giu({ maDon: MA + 'DN01', ngay: '2099-03-14', nguoiLon: 10 })).loi, 'het');
  assert.strictEqual(don[1][7], 'Hủy', 'tra cho ngay cu');
  // Nhập tay: trạng thái lạ, cột Số chỗ trống.
  don.push(['', 'ben-nghe', '2099-03-10', 30, 15, 0, '', 'chưa thanh toán', '', '', '', '948170036', '']);
  assert.strictEqual(s.post(giu({ maDon: MA + 'DN02', tau: 'ben-nghe', nguoiLon: 6, sdt: '0912000888' })).loi, 'het');
  assert.strictEqual(s.post(giu({ maDon: MA + 'DN03', tau: 'ben-nghe', nguoiLon: 5, sdt: '0912000889' })).ok, true);
  // SĐT bị Sheet bỏ số 0 đầu vẫn nhận ra (giới hạn theo SĐT).
  assert.strictEqual(s.ctx.chuanSdt(948170036), '0948170036');
  assert.strictEqual(s.ctx.chuanSdt('+84948170036'), '0948170036');
});

test('sheet: flush truoc khi mo khoa; menu huy giu cho theo SDT', () => {
  const s = taoSheetGia();
  const truoc = s.ctx.soLanFlush || 0;
  s.post(giu({ maDon: MA + 'FL01' }));
  assert.ok((s.ctx.soLanFlush || 0) > truoc);
  s.post(giu({ maDon: MA + 'FL02', sdt: '0912000999' }));
  assert.strictEqual(s.ctx.huyGiuCho('0912000999'), 1);
  assert.strictEqual(s.tabs['Đơn giữ chỗ'].o[2][7], 'Hủy');
  assert.strictEqual(s.ctx.huyGiuCho('*'), 1);
});

test('web: doi so khach 2 -> 10 -> 2 thi lich doc dung bang cua so khach hien tai', async () => {
  const URL = 'https://script.google.com/macros/s/ABC/exec';
  const ctx = napLichWeb(URL, (u) => {
    const k = Number(/khach=(\d+)/.exec(u)[1]);
    return Promise.resolve({ json: () => Promise.resolve({ ok: true, het: k > 5 ? ['2099-03-10'] : [] }) });
  });
  const tai = (k) => new Promise((r) => ctx.taiLichOnline('indochina-queen', '2099-03', k, r));
  await tai(2); await tai(10);
  ctx.KHACH_DANG_XEM['indochina-queen'] = '10|0';
  assert.strictEqual(ctx.trangThaiNgay('indochina-queen', '2099-03-10', '2099-03-01'), 'het');
  ctx.KHACH_DANG_XEM['indochina-queen'] = '2|0';
  assert.strictEqual(ctx.trangThaiNgay('indochina-queen', '2099-03-10', '2099-03-01'), 'con', 'quay ve 2 khach: con cho');
});

test('web: Web App khong tra loi thi het gio cho va bao loi mang', async () => {
  const ctx = napLichWeb('https://script.google.com/macros/s/ABC/exec', () => new Promise(() => {}));
  ctx.THOI_GIAN_CHO_ONLINE = 20;
  vm.runInContext('THOI_GIAN_CHO_ONLINE = 20', ctx);
  assert.deepStrictEqual(j(await ctx.giuChoOnline({})), { ok: false, loi: 'mang' });
});

test('sheet chong spam qua Cho xac nhan: tinh vao gioi han SDT; don da Huy khong song lai; menu huy theo SDT go duoc', () => {
  const s = taoSheetGia(true);
  for (const r of s.tabs['Cài đặt'].o) { if (r && r[0] === 'Số chỗ mỗi ngày') r[1] = 999; if (r && r[0] === 'Tối đa khách mỗi đơn online') r[1] = 20; if (r && r[0] === 'Tối đa đơn đang giữ mỗi SĐT') r[1] = 2; }
  const don = s.tabs['Đơn giữ chỗ'].o;
  for (const d of ['SX01', 'SX02']) {
    assert.strictEqual(s.post(giu({ maDon: MA + d, nguoiLon: 2 })).ok, true);
    assert.strictEqual(s.post({ action: 'daChuyen', maDon: MA + d, sdt: '0948170036' }).ok, true);
  }
  assert.strictEqual(s.post(giu({ maDon: MA + 'SX03', nguoiLon: 2 })).loi, 'nhieu-don', '2 don Cho xac nhan cung tinh');
  assert.strictEqual(s.ctx.huyGiuCho('0948170036', true), 2);
  assert.ok(don.slice(1).every((r) => r[7] === 'Hủy'));
  assert.deepStrictEqual(s.post({ action: 'daChuyen', maDon: MA + 'SX01', sdt: '0948170036' }), { ok: false, loi: 'da-huy' });
  assert.strictEqual(don[1][7], 'Hủy', 'van Huy');
  // Hủy tất cả ('*') không đụng đơn Chờ xác nhận.
  assert.strictEqual(s.post(giu({ maDon: MA + 'SX04', nguoiLon: 2, sdt: '0912000123' })).ok, true);
  assert.strictEqual(s.post({ action: 'daChuyen', maDon: MA + 'SX04', sdt: '0912000123' }).ok, true);
  assert.strictEqual(s.ctx.huyGiuCho('*'), 0);
});

test('sheet: don da bao chuyen khoan ma khach doi ngay thi bao da-chuyen; ma don ngay mai (mui gio khac) van nhan', () => {
  const s = taoSheetGia();
  assert.strictEqual(s.post(giu({ maDon: MA + 'DC01' })).ok, true);
  assert.strictEqual(s.post({ action: 'daChuyen', maDon: MA + 'DC01', sdt: '0948170036' }).ok, true);
  assert.strictEqual(s.post(giu({ maDon: MA + 'DC01' })).ok, true, 'cung tau, cung ngay: ok');
  assert.strictEqual(s.post(giu({ maDon: MA + 'DC01', ngay: '2099-03-11' })).loi, 'da-chuyen');
  const mai = new Date(Date.now() + 7 * 3600e3 + 86400000);
  const maMai = 'VT' + String(mai.getUTCFullYear() % 100).padStart(2, '0') + String(mai.getUTCMonth() + 1).padStart(2, '0') + String(mai.getUTCDate()).padStart(2, '0') + 'MAI1';
  assert.strictEqual(s.post(giu({ maDon: maMai, sdt: '0912000124' })).ok, true);
});

test('email: bao chuyen khoan loi / don da huy duoc ghi ro cho Ms Nguyen', () => {
  global.CAU_HINH = require('../js/cau-hinh.js').CAU_HINH;
  const dc = require('../js/dat-cho.js');
  const { DANH_SACH_TAU, GIA_TRE_EM } = require('../js/du-lieu-tau.js');
  const tau = DANH_SACH_TAU.find((t) => t.slug === 'indochina-queen');
  const don = { slugTau: tau.slug, ngay: '2099-03-10', loai: 'buffet', buffetMa: '0:0', nguoiLon: 2, treEm50: 0, treEmMienPhi: 0, mon: {}, hoTen: 'A', soDienThoai: '0948170036', email: 'a@b.vn', maDon: MA + 'EM01', vat: false };
  const tk = dc.layTaiKhoan(CAU_HINH.thanhToan, don);
  const e = (them) => dc.taoDuLieuEmail(Object.assign({}, don, them), tau, GIA_TRE_EM, tk, '')['Báo chuyển khoản'];
  assert.match(e({ daChuyen: 'loi', loiChuyen: 'mang' }), /CHƯA báo được lên Google Sheet \(mã lỗi mang\)/);
  assert.match(e({ daChuyen: 'loi', loiChuyen: 'khong-co-don' }), /CHƯA CÓ dòng của đơn này/);
  assert.match(e({ daChuyen: 'da-huy' }), /ĐÃ BỊ HỦY/);
  assert.match(e({ daChuyen: 'ok' }), /Chờ xác nhận/);
  assert.strictEqual(e({}), undefined);
  const ma = doc('js/dat-cho.js');
  assert.ok(ma.includes("var baoChuyen = (don.giuCho === 'da-giu' || don.giuCho === 'loi')"), 'giu cho loi mang van gui daChuyen');
});

test('sheet mac dinh (dai ly): moi ngay nhan dat, chi khoa ngay ghi o tab Ngay het cho; giu cho khong bao han muc', () => {
  const s = taoSheetGia(true);
  for (let i = 0; i < 5; i++) assert.strictEqual(s.post(giu({ maDon: MA + 'KG0' + i, nguoiLon: 20, sdt: '091200050' + i })).ok, true, 'khong gioi han');
  const kq = s.post(giu({ maDon: MA + 'KG10', nguoiLon: 2, sdt: '0912000600' }));
  assert.strictEqual(kq.coHanMuc, false, 'khong co han muc: web khong hien "giu cho den"');
  assert.deepStrictEqual(s.get({ action: 'lich', tau: 'indochina-queen', thang: '2099-03', khach: '2' }).het, []);
  // Tàu báo hết ngày 15/3 (gõ dạng 15/3/2099) → web khoá đúng tàu, đúng ngày.
  s.tabs['Ngày hết chỗ'].o.push(['indochina-queen', '15/3/2099', 'tàu báo hết']);
  assert.deepStrictEqual(s.get({ action: 'lich', tau: 'indochina-queen', thang: '2099-03', khach: '1' }).het, ['2099-03-15']);
  assert.deepStrictEqual(s.get({ action: 'lich', tau: 'indochina-star', thang: '2099-03', khach: '1' }).het, []);
  assert.strictEqual(s.post(giu({ maDon: MA + 'KG11', ngay: '2099-03-15', nguoiLon: 1, sdt: '0912000601' })).loi, 'het');
  // Có hạn mức (tàu cấp 50) thì báo coHanMuc.
  s.tabs['Cài đặt'].o.find((r) => r && r[0] === 'Số chỗ mỗi ngày')[1] = 50;
  assert.strictEqual(s.post(giu({ maDon: MA + 'KG12', ngay: '2099-03-20', nguoiLon: 2, sdt: '0912000602' })).coHanMuc, true);
});

test('web: buoc thanh toan cam ket hoan 100% hoac doi ngay neu tau het cho; chi hien "giu cho den" khi co han muc', () => {
  global.CAU_HINH = require('../js/cau-hinh.js').CAU_HINH;
  const dc = require('../js/dat-cho.js');
  const { DANH_SACH_TAU, GIA_TRE_EM } = require('../js/du-lieu-tau.js');
  const tau = DANH_SACH_TAU.find((t) => t.slug === 'indochina-queen');
  const don = { slugTau: tau.slug, ngay: '2099-03-10', loai: 'buffet', buffetMa: '0:0', nguoiLon: 2, treEm50: 0, treEmMienPhi: 0, mon: {}, hoTen: 'A', soDienThoai: '0948170036', email: 'a@b.vn', maDon: MA + 'TT01', vat: false, taiKhoan: 'caNhan' };
  const html = dc.taoKhoiThanhToan(don, tau, GIA_TRE_EM, CAU_HINH.thanhToan);
  assert.ok(html.includes('<b>hoàn 100% số tiền</b> hoặc đổi sang ngày khác'));
  assert.ok(doc('js/dat-cho.js').includes("don.giuDen = kq.coHanMuc ? (kq.giuDen || '') : '';"));
});

// ---------- Tự báo khách khi Ms Nguyên xác nhận thanh toán ----------
const maQuanLy = (s) => s.tabs['Cài đặt'].o.find((r) => r && r[0] === 'Mã quản lý (không chia sẻ)')[1];
const hoiTT = (s, maDon) => s.get({ action: 'trangThai', maDon });

test('sheet: hoi trang thai don chi tra trang thai, khong lo thong tin khach', () => {
  const s = taoSheetGia(true);
  assert.deepStrictEqual(hoiTT(s, MA + 'TT01'), { ok: true, trangThai: 'khong-co' }, 'chua co don');
  assert.strictEqual(hoiTT(s, 'sai-ma').ok, false);
  s.post(giu({ maDon: MA + 'TT01', hoTen: 'Khach Bi Mat' }));
  assert.deepStrictEqual(hoiTT(s, MA + 'TT01'), { ok: true, trangThai: 'giu' }, 'dang giu cho');
  s.post({ action: 'daChuyen', maDon: MA + 'TT01', sdt: '0948170036' });
  assert.deepStrictEqual(hoiTT(s, MA + 'TT01'), { ok: true, trangThai: 'cho' }, 'cho xac nhan');
  assert.deepStrictEqual(s.post({ action: 'xacNhan', maDon: MA + 'TT01', ma: 'sai' }), { ok: false, loi: 'ma' });
  assert.deepStrictEqual(hoiTT(s, MA + 'TT01'), { ok: true, trangThai: 'cho' }, 'sai ma quan ly thi khong doi');
  assert.strictEqual(s.post({ action: 'xacNhan', maDon: MA + 'TT01', ma: maQuanLy(s) }).ok, true);
  assert.deepStrictEqual(hoiTT(s, MA.toLowerCase() + 'tt01'), { ok: true, trangThai: 'da-tt' });
  const dong = s.tabs['Đơn giữ chỗ'].o[1];
  // Ms Nguyên đổi tay cột Trạng thái nào thì web nhận đúng trạng thái đó.
  for (const [chu, tt] of [['Hủy', 'huy'], ['Hết hạn', 'het-han'], ['Chờ xác nhận', 'cho'], ['Đã thanh toán', 'da-tt'], ['Giữ chỗ', 'giu']]) {
    dong[7] = chu;
    assert.deepStrictEqual(hoiTT(s, MA + 'TT01'), { ok: true, trangThai: tt }, chu);
  }
  dong[8] = new Date(Date.now() - 60000);
  assert.deepStrictEqual(hoiTT(s, MA + 'TT01'), { ok: true, trangThai: 'het-han' }, 'giu cho qua han');
  assert.ok(!JSON.stringify(hoiTT(s, MA + 'TT01')).includes('Khach'), 'khong lo ten khach');
});

test('sheet: xac nhan don chua co dong thi them dong Da thanh toan, chi khi dung ma quan ly', () => {
  const s = taoSheetGia(true);
  const them = { action: 'xacNhan', maDon: MA + 'TT02', tau: 'indochina-star', ngay: NGAY, nguoiLon: 2, treEm: 1, beMienPhi: 1, hoTen: '=A', sdt: '0948170036' };
  assert.deepStrictEqual(s.post(Object.assign({}, them, { ma: 'sai' })), { ok: false, loi: 'ma' });
  assert.deepStrictEqual(hoiTT(s, MA + 'TT02'), { ok: true, trangThai: 'khong-co' });
  assert.deepStrictEqual(s.post(Object.assign({}, them, { ma: maQuanLy(s) })), { ok: true, moiTao: true });
  assert.deepStrictEqual(hoiTT(s, MA + 'TT02'), { ok: true, trangThai: 'da-tt' });
  const dong = s.tabs['Đơn giữ chỗ'].o.find((r) => r && r[0] === MA + 'TT02');
  assert.strictEqual(dong[6], 3, 'be mien phi khong tinh cho');
  assert.strictEqual(dong[10], "'=A", 'khong thanh cong thuc');
  assert.deepStrictEqual(s.post(Object.assign({}, them, { tau: 'tau-la', maDon: MA + 'TT03', ma: maQuanLy(s) })), { ok: false, loi: 'khong-co-don' });
});

test('khong co han muc van ap dung: toi da 50 khach moi don, moi SDT 1 don chua xong', () => {
  const s = taoSheetGia(true);
  assert.strictEqual(s.post(giu({ maDon: MA + 'TT04', nguoiLon: 51 })).loi, 'doan-dong');
  assert.strictEqual(s.post(giu({ maDon: MA + 'TT04', nguoiLon: 50 })).ok, true, '50 khach van duoc');
  assert.strictEqual(s.post(giu({ maDon: MA + 'TT05' })).loi, 'nhieu-don', 'SDT dang co don giu cho');
  assert.strictEqual(s.post(giu({ maDon: MA + 'TT04', nguoiLon: 10 })).ok, true, 'sua lai chinh don do van duoc');
  assert.strictEqual(s.post(giu({ maDon: MA + 'TT06', sdt: '0912000999' })).ok, true, 'SDT khac van duoc');
  s.post({ action: 'daChuyen', maDon: MA + 'TT04', sdt: '0948170036' });
  assert.strictEqual(s.post(giu({ maDon: MA + 'TT05' })).loi, 'nhieu-don', 'cho xac nhan van tinh');
  s.tabs['Đơn giữ chỗ'].o.find((r) => r && r[0] === MA + 'TT04')[7] = 'Đã thanh toán';
  assert.strictEqual(s.post(giu({ maDon: MA + 'TT05' })).ok, true, 'don truoc da thanh toan thi dat tiep duoc');
  for (const r of s.tabs['Cài đặt'].o) if (r && r[0] === 'Tối đa khách mỗi đơn online') r[1] = 80;
  assert.strictEqual(s.post(giu({ maDon: MA + 'TT07', nguoiLon: 70, sdt: '0912000888' })).ok, true, 'sua tay tab Cai dat co hieu luc ngay');
});

test('web: theo doi thanh toan hoi lai toi khi co ket qua, dung thi khong hoi nua', async () => {
  const { theoDoiThanhToan, trangThaiDonOnline } = require('../js/lich-cho.js');
  const setGoc = global.setTimeout, clearGoc = global.clearTimeout;
  const hen = [];
  global.setTimeout = (fn) => { hen.push(fn); return hen.length; };
  global.clearTimeout = () => {};
  const nghi = () => new Promise((xong) => setImmediate(xong));
  try {
    const dap = ['cho', '', 'da-tt'];
    const hoiMa = []; const ketQua = [];
    theoDoiThanhToan('VT261031ABCD', (tt) => ketQua.push(tt), (ma) => { hoiMa.push(ma); return Promise.resolve(dap.shift()); });
    await nghi();
    assert.deepStrictEqual(ketQua, ['cho'], 'bao trang thai dau tien');
    hen.shift()(); await nghi();
    assert.deepStrictEqual(ketQua, ['cho'], 'loi mang thi hoi tiep, khong bao');
    hen.shift()(); await nghi();
    assert.deepStrictEqual(ketQua, ['cho', 'da-tt']);
    assert.strictEqual(hoiMa.length, 3);
    assert.strictEqual(hen.length, 0, 'co ket qua thi khong hen nua');
    let hoi = 0;
    const baoSau = [];
    const dung = theoDoiThanhToan('VT261031ABCD', (tt) => baoSau.push(tt), () => { hoi++; return Promise.resolve('cho'); });
    await nghi();
    dung();
    assert.deepStrictEqual(baoSau, ['cho']);
    hen.splice(0).forEach((f) => f()); await nghi();
    assert.strictEqual(hoi, 1);
    assert.strictEqual(await trangThaiDonOnline('VT261031ABCD'), '', 'chua cai url');
  } finally { global.setTimeout = setGoc; global.clearTimeout = clearGoc; }
});

test('dat cho: nho nhieu don 7 ngay, quen dung ma; kho loi khong lam hong trang; man hinh co thong bao', () => {
  const dc = require('../js/dat-cho.js');
  const luu = {};
  const KHOA = 'veTauSaiGon.donChoXacNhan';
  const kho = { getItem: (k) => (k in luu ? luu[k] : null), setItem: (k, v) => { luu[k] = v; }, removeItem: (k) => { delete luu[k]; } };
  assert.deepStrictEqual(dc.layDonChoXacNhan(kho), []);
  dc.nhoDonChoXacNhan('VT261031AAAA', kho);
  dc.nhoDonChoXacNhan('VT261031BBBB', kho);
  dc.nhoDonChoXacNhan('VT261031AAAA', kho);
  assert.deepStrictEqual(dc.layDonChoXacNhan(kho), ['VT261031BBBB', 'VT261031AAAA'], 'don A khong bi don B ghi de, khong trung');
  dc.quenDonChoXacNhan('VT261031AAAA', kho);
  assert.deepStrictEqual(dc.layDonChoXacNhan(kho), ['VT261031BBBB'], 'chi quen dung ma');
  for (const m of ['CCCC', 'DDDD', 'EEEE', 'FFFF', 'GGGG']) dc.nhoDonChoXacNhan('VT261031' + m, kho);
  assert.strictEqual(dc.layDonChoXacNhan(kho).length, 5);
  luu[KHOA] = JSON.stringify([{ maDon: 'VT261031ABCD', luc: Date.now() - 8 * 24 * 3600e3 }, { maDon: 'sai', luc: Date.now() }]);
  assert.deepStrictEqual(dc.layDonChoXacNhan(kho), [], 'qua han, sai ma');
  luu[KHOA] = '{hong';
  assert.deepStrictEqual(dc.layDonChoXacNhan(kho), []);
  for (const hong of [null, { getItem() { throw new Error('x'); }, setItem() { throw new Error('x'); }, removeItem() { throw new Error('x'); } }]) {
    dc.nhoDonChoXacNhan('VT261031ABCD', hong); dc.quenDonChoXacNhan('VT261031ABCD', hong);
    assert.deepStrictEqual(dc.layDonChoXacNhan(hong), []);
  }
  const html = doc('dat-cho.html');
  for (const chu of ['id="cho-xac-nhan"', 'id="da-thanh-toan"', 'Giao dịch thành công', 'sẽ gửi code vé điện tử cho quý khách qua Zalo', 'id="don-da-huy"', 'id="don-cu"']) assert.ok(html.includes(chu), chu);
});

test('dat cho: man hinh ket qua doi dung, don huy nham roi xac nhan lai thi thanh thanh cong', () => {
  const dc = require('../js/dat-cho.js');
  const o = { '#da-thanh-toan': { hidden: true }, '#don-da-huy': { hidden: true }, '#cho-xac-nhan': { hidden: false }, '#nhac-zalo': { hidden: false }, '#ma-don-xong': { textContent: '' } };
  const goc = { querySelector: (s) => o[s] };
  dc.hienKetQuaThanhToan(goc, 'huy', 'VT261031ABCD');
  assert.ok(!o['#don-da-huy'].hidden && o['#da-thanh-toan'].hidden && o['#cho-xac-nhan'].hidden && o['#nhac-zalo'].hidden);
  dc.hienKetQuaThanhToan(goc, 'da-tt', 'VT261031ABCD');
  assert.ok(o['#don-da-huy'].hidden && !o['#da-thanh-toan'].hidden);
  assert.strictEqual(o['#ma-don-xong'].textContent, 'VT261031ABCD');
});

test('web: theo doi: huy van hoi tiep toi da-tt; tab an khong hoi, quay lai hoi ngay; khong hoi trung; loi khong ket; qua han hen gio van hoi khi quay lai tab', async () => {
  const { theoDoiThanhToan } = require('../js/lich-cho.js');
  const setGoc = global.setTimeout, clearGoc = global.clearTimeout, nowGoc = Date.now;
  const nghi = () => new Promise((xong) => setImmediate(xong));
  let nghe = null;
  global.document = { hidden: false, addEventListener: (_t, f) => { nghe = f; }, removeEventListener: () => { nghe = null; } };
  const hen = [];
  global.setTimeout = (fn) => { hen.push(fn); return hen.length; };
  global.clearTimeout = () => {};
  try {
    const kq = [];
    const dap = ['huy', 'huy', 'da-tt'];
    theoDoiThanhToan('VT261031ABCD', (t) => kq.push(t), () => Promise.resolve(dap.shift()));
    await nghi(); hen.shift()(); await nghi(); hen.shift()(); await nghi();
    assert.deepStrictEqual(kq, ['huy', 'da-tt'], 'huy bao 1 lan, sau do van thanh cong');
    assert.strictEqual(nghe, null, 'xong thi go listener');

    hen.length = 0;
    let hoi = 0;
    let traLoi = null;
    const dung = theoDoiThanhToan('VT261031ABCD', () => {}, () => { hoi++; return new Promise((x) => { traLoi = x; }); });
    assert.strictEqual(hoi, 1);
    nghe();
    assert.strictEqual(hoi, 1, 'dang cho phan hoi thi khong hoi trung');
    traLoi('cho'); await nghi();
    global.document.hidden = true;
    hen.shift()(); assert.strictEqual(hoi, 1, 'tab an khong hoi');
    assert.strictEqual(hen.length, 1, 'van hen lai');
    global.document.hidden = false;
    nghe(); assert.strictEqual(hoi, 2, 'quay lai tab hoi ngay');
    traLoi('cho'); await nghi();
    dung();

    hen.length = 0;
    let hoi2 = 0;
    const dung2 = theoDoiThanhToan('VT261031ABCD', () => {}, () => { hoi2++; return hoi2 === 1 ? Promise.reject(new Error('x')) : Promise.resolve('cho'); });
    await nghi();
    assert.strictEqual(hen.length, 1, 'loi van hen lai');
    const bayGio = nowGoc();
    Date.now = () => bayGio + 73 * 3600e3;
    hen.length = 0;
    nghe(); await nghi();
    assert.strictEqual(hoi2, 2, 'qua 3 ngay quay lai tab van hoi');
    assert.strictEqual(hen.length, 0, 'nhung khong hen gio nua');
    dung2();
  } finally {
    global.setTimeout = setGoc; global.clearTimeout = clearGoc; Date.now = nowGoc; delete global.document;
  }
});

test('web: trangThaiDonOnline: tra dung trang thai, loi thi rong', async () => {
  const { trangThaiDonOnline } = require('../js/lich-cho.js');
  const fetchGoc = global.fetch;
  global.CAU_HINH = { lichChoOnline: { url: 'https://script.google.com/macros/s/x/exec' } };
  try {
    let url = '';
    global.fetch = (u) => { url = u; return Promise.resolve({ json: () => ({ ok: true, trangThai: 'da-tt' }) }); };
    assert.strictEqual(await trangThaiDonOnline('VT261031ABCD'), 'da-tt');
    assert.ok(url.endsWith('?action=trangThai&maDon=VT261031ABCD'));
    global.fetch = () => Promise.resolve({ json: () => ({ ok: false, loi: 'action' }) });
    assert.strictEqual(await trangThaiDonOnline('VT261031ABCD'), '', 'chua trien khai ban moi');
    global.fetch = () => Promise.reject(new Error('mang'));
    assert.strictEqual(await trangThaiDonOnline('VT261031ABCD'), '');
  } finally { global.fetch = fetchGoc; delete global.CAU_HINH; }
});

test('sheet: tran 200 khach moi don; them don bao vuot; chu go tay Khong thanh toan khong thanh Da thanh toan', () => {
  const s = taoSheetGia(true);
  assert.strictEqual(s.post(giu({ maDon: MA + 'TT07', nguoiLon: 201 })).loi, 'doan-dong');
  for (const r of s.tabs['Cài đặt'].o) if (r && r[0] === 'Số chỗ mỗi ngày') r[1] = 2;
  const kq = s.post({ action: 'xacNhan', maDon: MA + 'TT08', tau: 'indochina-star', ngay: NGAY, nguoiLon: 5, treEm: 0, beMienPhi: 0, hoTen: 'A', sdt: '0948170036', ma: maQuanLy(s) });
  assert.deepStrictEqual(kq, { ok: true, moiTao: true, vuot: 3 });
  const dong = s.tabs['Đơn giữ chỗ'].o.find((r) => r && r[0] === MA + 'TT08');
  dong[7] = 'Không thanh toán';
  assert.deepStrictEqual(hoiTT(s, MA + 'TT08'), { ok: true, trangThai: 'cho' });
  dong[7] = 'đã thanh toán';
  assert.deepStrictEqual(hoiTT(s, MA + 'TT08'), { ok: true, trangThai: 'da-tt' });
});

// ---------- Đơn của tôi ----------
const donCuaToi = (them) => Object.assign({ slugTau: 'indochina-queen', ngay: '2099-03-10', loai: 'buffet', buffetMa: '0:0', nguoiLon: 2, treEm50: 0, treEmMienPhi: 0, mon: {}, hoTen: '<b>A</b>', soDienThoai: '0948170036', email: '', maDon: 'VT261031AAAA', vat: false, taiKhoan: 'caNhan', congTy: {}, dongY: true }, them);
const khoGia = () => { const luu = {}; return { luu, getItem: (k) => (k in luu ? luu[k] : null), setItem: (k, v) => { luu[k] = v; }, removeItem: (k) => { delete luu[k]; } }; };

test('don cua toi: luu qua tai lai trang, cap nhat khong trung, moi nhat len dau, khong ha trang thai da thanh toan', () => {
  const dc = require('../js/dat-cho.js');
  const kho = khoGia();
  assert.deepStrictEqual(dc.layDonCuaToi(kho), []);
  dc.luuDonCuaToi(donCuaToi(), 'chua-chuyen', kho);
  dc.luuDonCuaToi(donCuaToi({ maDon: 'VT261031BBBB' }), 'chua-chuyen', kho);
  dc.luuDonCuaToi(donCuaToi({ nguoiLon: 3 }), 'cho', kho);
  dc.luuDonCuaToi(donCuaToi({ nguoiLon: 9 }), 'chua-chuyen', kho);
  const ds = dc.layDonCuaToi(kho);
  assert.deepStrictEqual(ds.map((b) => [b.don.maDon, b.trangThai]), [['VT261031AAAA', 'cho'], ['VT261031BBBB', 'chua-chuyen']]);
  assert.strictEqual(ds[0].don.nguoiLon, 3, 'don da bao chuyen khong bi sua hay ha trang thai');
  assert.strictEqual(ds[0].don.dongY, undefined);
  dc.doiTrangThaiDonCuaToi('VT261031AAAA', 'huy', kho);
  assert.strictEqual(dc.layDonCuaToi(kho)[0].trangThai, 'huy');
  dc.doiTrangThaiDonCuaToi('VT261031AAAA', 'da-tt', kho);
  dc.luuDonCuaToi(donCuaToi({ nguoiLon: 9 }), 'chua-chuyen', kho);
  assert.strictEqual(dc.layDonCuaToi(kho)[0].trangThai, 'da-tt');
  assert.strictEqual(dc.layDonCuaToi(kho)[0].don.nguoiLon, 3);
  dc.xoaDonCuaToi('VT261031AAAA', kho);
  assert.deepStrictEqual(dc.layDonCuaToi(kho).map((b) => b.don.maDon), ['VT261031BBBB'], 'chi xoa dung ma');
});

test('don cua toi: qua ngay di 7 ngay thi bo, toi da 20 don, kho hong khong lam hong trang', () => {
  const dc = require('../js/dat-cho.js');
  const kho = khoGia();
  dc.luuDonCuaToi(donCuaToi({ ngay: '2099-03-10' }), 'cho', kho);
  assert.strictEqual(dc.layDonCuaToi(kho, '2099-03-17').length, 1, 'con trong 7 ngay');
  assert.strictEqual(dc.layDonCuaToi(kho, '2099-03-18').length, 0, 'qua 7 ngay');
  assert.strictEqual(JSON.parse(kho.luu['veTauSaiGon.donCuaToi']).length, 0, 'don het han bi xoa han khoi may');
  for (let i = 0; i < 25; i++) dc.luuDonCuaToi(donCuaToi({ maDon: 'VT261031M' + String(i).padStart(3, '0') }), 'cho', kho);
  assert.strictEqual(dc.layDonCuaToi(kho).length, 20);
  assert.strictEqual(dc.layDonCuaToi(kho)[0].don.maDon, 'VT261031M024');
  kho.luu['veTauSaiGon.donCuaToi'] = '{hong';
  assert.deepStrictEqual(dc.layDonCuaToi(kho), []);
  kho.luu['veTauSaiGon.donCuaToi'] = JSON.stringify([{ don: { maDon: 'x' }, trangThai: 'cho' }, null]);
  assert.deepStrictEqual(dc.layDonCuaToi(kho), [], 'du lieu sai bi bo');
  assert.deepStrictEqual(dc.layDonCuaToi(null), []);
  assert.doesNotThrow(() => { dc.luuDonCuaToi(donCuaToi(), 'cho', null); dc.xoaDonCuaToi('VT261031AAAA', null); });
});

test('don cua toi: the don dung theo trang thai, ten khach khong chen HTML, chi don chua chuyen moi co chuyen khoan', () => {
  const dc = require('../js/dat-cho.js');
  const { DANH_SACH_TAU, GIA_TRE_EM, LIEN_HE } = require('../js/du-lieu-tau.js');
  const { CAU_HINH } = require('../js/cau-hinh.js');
  const tau = DANH_SACH_TAU.find((t) => t.slug === 'indochina-queen');
  const the = (tt, mo) => dc.taoTheDonCuaToi({ don: donCuaToi(), trangThai: tt }, tau, GIA_TRE_EM, CAU_HINH.thanhToan, LIEN_HE, mo);
  assert.ok(the('chua-chuyen', false).includes('data-viec="mo-tt"') && !the('chua-chuyen', false).includes('25960437'));
  assert.ok(the('chua-chuyen', true).includes('data-viec="da-chuyen"') && the('chua-chuyen', true).includes('25960437'));
  for (const [tt, chu] of [['cho', 'Đang chờ xác nhận'], ['da-tt', 'Giao dịch thành công'], ['huy', 'Đơn đã được hủy']]) {
    const h = the(tt, true);
    assert.ok(h.includes(chu) && h.includes('VT261031AAAA') && !h.includes('25960437') && !h.includes('data-viec="da-chuyen"'), tt);
  }
  assert.ok(!the('cho', false).includes('<b>A</b>'));
  const html = doc('don-cua-toi.html');
  assert.ok(html.includes('noindex') && !html.includes('rel="canonical"') && doc('robots.txt').includes('Disallow: /don-cua-toi.html') && !doc('sitemap.xml').includes('don-cua-toi'));
  for (const f of ['index.html', 'dat-cho.html', 'faq.html']) assert.ok(doc(f).includes('href="don-cua-toi.html"'), f);
});

test('don cua toi: khong moi chuyen khoan khi qua gio tau chay, gia doi, het han giu cho; hien dung tong luc dat', () => {
  const dc = require('../js/dat-cho.js');
  const { DANH_SACH_TAU, GIA_TRE_EM, LIEN_HE } = require('../js/du-lieu-tau.js');
  const { CAU_HINH } = require('../js/cau-hinh.js');
  const tau = DANH_SACH_TAU.find((t) => t.slug === 'indochina-queen');
  const moc = (s) => new Date(s).getTime();
  const don = donCuaToi();
  dc.chupGiaDon(don, tau, GIA_TRE_EM);
  assert.strictEqual(dc.lyDoKhoaThanhToan(don, tau, GIA_TRE_EM, moc('2099-03-10T19:44:00+07:00')), '', 'truoc gio chay 19h45');
  assert.match(dc.lyDoKhoaThanhToan(don, tau, GIA_TRE_EM, moc('2099-03-10T19:45:00+07:00')), /Đã qua giờ tàu chạy/);
  const the = (d, tt) => dc.taoTheDonCuaToi({ don: d, trangThai: tt }, tau, GIA_TRE_EM, CAU_HINH.thanhToan, LIEN_HE, true, moc('2099-03-15T10:00:00+07:00'));
  assert.ok(!the(don, 'chua-chuyen').includes('25960437') && !the(don, 'chua-chuyen').includes('data-viec="da-chuyen"'), 'qua ngay di');
  const doiGia = Object.assign({}, don, { tongLucDat: 1000000 });
  assert.ok(dc.giaDonDaDoi(doiGia, tau, GIA_TRE_EM));
  assert.match(dc.lyDoKhoaThanhToan(doiGia, tau, GIA_TRE_EM, moc('2099-01-01T00:00:00+07:00')), /Giá hoặc thực đơn/);
  const daTra = dc.taoTheDonCuaToi({ don: doiGia, trangThai: 'cho' }, tau, GIA_TRE_EM, CAU_HINH.thanhToan, LIEN_HE, false);
  assert.ok(daTra.includes('1.000.000') && daTra.includes('Tổng lúc đặt'), 'don da tra hien gia luc dat');
  const mon = Object.assign({}, don, { buffetMa: '99:99' });
  assert.ok(dc.giaDonDaDoi(mon, tau, GIA_TRE_EM), 'mon khong con');
  assert.ok(dc.lyDoKhoaThanhToan(Object.assign({}, don, { giuDen: '2098-12-31T00:00:00Z' }), tau, GIA_TRE_EM, moc('2099-01-01T00:00:00Z')).includes('hết hạn giữ chỗ'));
  assert.strictEqual(dc.giaDonDaDoi(donCuaToi(), tau, GIA_TRE_EM), false, 'don khong co gia da chup');
  assert.strictEqual(dc.trangThaiSauKhiBao({ daChuyen: 'da-huy' }), 'huy');
  assert.strictEqual(dc.trangThaiSauKhiBao({ daChuyen: 'ok' }), 'cho');
});

test('don cua toi: bao chuyen khoan giu gia da chup, loi thi tra false, so tren menu chi dem don con han', async () => {
  const dc = require('../js/dat-cho.js');
  const { DANH_SACH_TAU, GIA_TRE_EM } = require('../js/du-lieu-tau.js');
  const { CAU_HINH } = require('../js/cau-hinh.js');
  const tau = DANH_SACH_TAU.find((t) => t.slug === 'indochina-queen');
  const fetchGoc = global.fetch, locGoc = global.location, winGoc = global.window;
  global.location = { href: 'https://vetausaigon.vn/don-cua-toi.html' };
  global.window = global;
  try {
    const don = donCuaToi({ tongLucDat: 1000000 });
    global.fetch = () => Promise.resolve({ ok: true, json: () => ({ success: 'true' }) });
    assert.strictEqual(await dc.guiBaoDaChuyen(don, tau, GIA_TRE_EM, CAU_HINH.thanhToan), true);
    assert.strictEqual(don.tongLucDat, 1000000, 'khong ghi de gia da chup');
    global.fetch = () => Promise.reject(new Error('mang'));
    assert.strictEqual(await dc.guiBaoDaChuyen(don, tau, GIA_TRE_EM, CAU_HINH.thanhToan), false);
    assert.strictEqual(await dc.guiBaoDaChuyen(Object.assign({}, don, { hoTen: 5 }), tau, GIA_TRE_EM, CAU_HINH.thanhToan), false, 'du lieu hong khong ket nut');
  } finally { global.fetch = fetchGoc; global.location = locGoc; if (winGoc === undefined) delete global.window; else global.window = winGoc; }
  const { locDonCuaToiConHan } = require('../js/hien-thi.js');
  const ds = [{ don: { maDon: 'A', ngay: '2099-03-10' } }, { don: { maDon: 'B', ngay: '2099-01-01' } }, null, { don: { ngay: 'sai', maDon: 'C' } }];
  assert.deepStrictEqual(locDonCuaToiConHan(ds, '2099-03-17').map((b) => b.don.maDon), ['A']);
});

test('thanh toan: phai chon 1 trong 2 moi hien QR; chon VAT la tai khoan cong ty; bo chu khong xuat hoa don o tai khoan ca nhan', () => {
  const dc = require('../js/dat-cho.js');
  const { DANH_SACH_TAU, GIA_TRE_EM, LIEN_HE } = require('../js/du-lieu-tau.js');
  const { CAU_HINH } = require('../js/cau-hinh.js');
  const tau = DANH_SACH_TAU.find((t) => t.slug === 'indochina-queen');
  const tt = (d) => dc.taoKhoiThanhToan(donCuaToi(d), tau, GIA_TRE_EM, CAU_HINH.thanhToan);
  const chua = tt({ taiKhoan: '' });
  assert.ok(chua.includes('value="caNhan"') && chua.includes('value="congTy"') && !chua.includes(' checked'));
  assert.ok(!chua.includes('vietqr') && !chua.includes('25960437') && chua.includes('để hiện mã QR'), 'chua chon thi chua co QR');
  assert.ok(chua.includes('Chuyển khoản cá nhân') && !chua.includes('không xuất hóa đơn') && chua.includes('Chuyển khoản công ty (xuất hóa đơn VAT)'));
  const canhan = tt({ taiKhoan: 'caNhan' });
  assert.ok(canhan.includes('vietqr') && canhan.includes('25960437') && canhan.includes(' checked'));
  // Từ 07/12/2026: không xuất VAT thì không được chuyển vào tài khoản công ty (ô công ty bị khoá, có nút điền VAT).
  const congty = tt({ taiKhoan: 'congTy' });
  assert.ok(!congty.includes('vietqr') && !congty.includes('4988888666'), 'cong ty khong VAT thi khong co QR');
  assert.ok(/value="congTy" disabled/.test(chua) && chua.includes('data-viec="dien-vat"'));
  assert.strictEqual(dc.daChonTaiKhoan({ taiKhoan: 'congTy' }), false);
  assert.strictEqual(dc.daChonTaiKhoan({ taiKhoan: 'congTy', vat: true }), true);
  const vat = tt({ taiKhoan: '', vat: true });
  assert.ok(vat.includes('4988888666') && !vat.includes('value="caNhan"'));
  assert.deepStrictEqual(['', 'rac', undefined].map((k) => dc.daChonTaiKhoan({ taiKhoan: k })), [false, false, false]);
  const the = dc.taoTheDonCuaToi({ don: donCuaToi({ taiKhoan: '' }), trangThai: 'chua-chuyen' }, tau, GIA_TRE_EM, CAU_HINH.thanhToan, LIEN_HE, true);
  assert.ok(!the.includes('data-viec="da-chuyen"') && !the.includes('vietqr'), 'the don chua chon');
  const html = doc('dat-cho.html');
  assert.ok(html.includes('name="vat"') && html.includes('name="congTyMst"'), 'o tich xuat hoa don van con');
});

test('email du phong: chi gui toi hop thu nhan don, du lieu xau bi tu choi, khong gui trung, co gioi han luot', () => {
  const s = taoSheetGia(true);
  const gui = (them) => s.post(Object.assign({ action: 'email', maDon: MA + 'EM09', duLieu: { _subject: 'Đặt chỗ mới - Indochina Queen\nBcc: x@y.z', _captcha: 'false', 'Họ tên': 'A', 'Tổng tiền': '1.210.000 VND' } }, them));
  assert.deepStrictEqual(gui(), { ok: true });
  assert.strictEqual(s.ctx.thu.length, 1);
  const thu = s.ctx.thu[0];
  assert.strictEqual(thu.to, 'bookingindochinaqueen@gmail.com');
  assert.ok(!/\n/.test(thu.subject) && thu.subject.includes(MA + 'EM09'), 'tieu de khong chen dong moi');
  assert.ok(thu.body.includes('Họ tên: A') && thu.body.includes('Tổng tiền: 1.210.000 VND') && !thu.body.includes('_captcha'));
  assert.deepStrictEqual(gui(), { ok: true, daGui: true }, 'cung don trong 2 phut khong gui lai');
  assert.strictEqual(s.ctx.thu.length, 1);
  assert.deepStrictEqual(gui({ maDon: 'VT990101AAAA' }), { ok: false, loi: 'du-lieu' }, 'ma don qua ngay');
  assert.deepStrictEqual(gui({ maDon: MA + 'EM10', duLieu: 'x' }), { ok: false, loi: 'du-lieu' });
  assert.deepStrictEqual(gui({ maDon: MA + 'EM11', to: 'ke-gian@x.com', duLieu: { a: 1 } }), { ok: true });
  assert.ok(s.ctx.thu.every((t) => t.to === 'bookingindochinaqueen@gmail.com'), 'khong doi duoc nguoi nhan');
  for (let i = 0; i < 30; i++) gui({ maDon: MA + 'Q' + String(i).padStart(3, '0'), duLieu: { a: i } });
  assert.ok(s.ctx.thu.length <= 50, 'gioi han 50 email / 10 phut: ' + s.ctx.thu.length);
});

test('web: Google Sheet gui email truoc (khong vao Spam); Sheet loi thi FormSubmit; ca hai loi thi bao loi; Sheet ok thi khong goi FormSubmit', async () => {
  const dc = require('../js/dat-cho.js');
  const { DANH_SACH_TAU, GIA_TRE_EM } = require('../js/du-lieu-tau.js');
  const { CAU_HINH } = require('../js/cau-hinh.js');
  const tau = DANH_SACH_TAU.find((t) => t.slug === 'indochina-queen');
  const fetchGoc = global.fetch, locGoc = global.location, winGoc = global.window, chGoc = global.CAU_HINH;
  global.location = { href: 'https://vetausaigon.vn/dat-cho.html' };
  global.window = global;
  global.CAU_HINH = { lichChoOnline: { url: 'https://script.google.com/macros/s/x/exec' } };
  const goi = [];
  const datFetch = (formOk, sheetOk) => { global.fetch = (u, o) => {
    goi.push(String(u).includes('formsubmit') ? 'form' : JSON.parse(o.body).action);
    if (String(u).includes('formsubmit')) return formOk ? Promise.resolve({ ok: true, json: () => ({ success: 'true' }) }) : Promise.resolve({ ok: false, status: 522 });
    return Promise.resolve({ json: () => ({ ok: sheetOk }) });
  }; };
  try {
    const don = () => donCuaToi({ maDon: MA + 'EM20', tongLucDat: 1210000 });
    datFetch(false, true);
    assert.strictEqual(await dc.guiBaoDaChuyen(don(), tau, GIA_TRE_EM, CAU_HINH.thanhToan), true);
    assert.deepStrictEqual(goi.splice(0), ['email'], 'Sheet gui duoc thi khong goi FormSubmit');
    datFetch(true, false);
    assert.strictEqual(await dc.guiBaoDaChuyen(don(), tau, GIA_TRE_EM, CAU_HINH.thanhToan), true);
    assert.deepStrictEqual(goi.splice(0), ['email', 'form'], 'Sheet loi thi FormSubmit');
    datFetch(false, false);
    assert.strictEqual(await dc.guiBaoDaChuyen(don(), tau, GIA_TRE_EM, CAU_HINH.thanhToan), false);
    goi.length = 0;
    global.CAU_HINH = { lichChoOnline: { url: '' } };
    datFetch(true, true);
    assert.strictEqual(await dc.guiBaoDaChuyen(don(), tau, GIA_TRE_EM, CAU_HINH.thanhToan), true);
    assert.deepStrictEqual(goi, ['form'], 'chua cai Sheet thi chi FormSubmit');
  } finally { global.fetch = fetchGoc; global.location = locGoc; global.CAU_HINH = chGoc; if (winGoc === undefined) delete global.window; else global.window = winGoc; }
});

test('noi dung chuyen khoan chi con ma don cho app ngan hang hien du', () => {
  const dc = require('../js/dat-cho.js');
  assert.strictEqual(dc.taoNoiDungChuyenKhoan({ maDon: 'VT261103MRWT', soDienThoai: '0967907959' }), 'VT261103MRWT');
});

test('email du phong: ham kiem tra trong trinh soan gui 1 thu; loi gui email tra kem ly do', () => {
  const s = taoSheetGia(true);
  const nhatKy = [];
  s.ctx.Logger = { log: (x) => nhatKy.push(x) };
  s.ctx.kiemTraEmailDuPhong();
  assert.strictEqual(s.ctx.thu.length, 1);
  assert.strictEqual(s.ctx.thu[0].to, 'bookingindochinaqueen@gmail.com');
  assert.match(nhatKy[0], /Kết quả: \{"ok":true\}/);
  s.ctx.MailApp.sendEmail = () => { throw new Error('You do not have permission to call MailApp.sendEmail'); };
  const kq = s.post({ action: 'email', maDon: MA + 'EM30', duLieu: { a: 1 } });
  assert.strictEqual(kq.loi, 'may-chu');
  assert.match(kq.chiTiet, /permission/);
  s.ctx.kiemTraEmailDuPhong();
  assert.match(nhatKy[1], /^LỖI: .*permission/);
});

test('dong bo trang thai: Sheet doi Huy, Het han, Cho, Da thanh toan, doi lai thi web theo; chi bao khi doi', async () => {
  const { theoDoiThanhToan } = require('../js/lich-cho.js');
  const dc = require('../js/dat-cho.js');
  assert.deepStrictEqual(['giu', 'cho', 'da-tt', 'huy', 'het-han', 'khong-co', '', 'rac'].map(dc.trangThaiTuSheet), ['chua-chuyen', 'cho', 'da-tt', 'huy', 'het-han', '', '', '']);
  const setGoc = global.setTimeout, clearGoc = global.clearTimeout;
  const hen = [];
  global.setTimeout = (fn) => { hen.push(fn); return hen.length; };
  global.clearTimeout = () => {};
  const nghi = () => new Promise((x) => setImmediate(x));
  try {
    const dap = ['giu', 'giu', 'huy', 'khong-co', 'cho', 'het-han', 'cho', 'da-tt'];
    const bao = [];
    theoDoiThanhToan('VT261031ABCD', (tt) => bao.push(tt), () => Promise.resolve(dap.shift()));
    await nghi();
    while (hen.length) { hen.shift()(); await nghi(); }
    assert.deepStrictEqual(bao, ['giu', 'huy', 'cho', 'het-han', 'cho', 'da-tt']);
  } finally { global.setTimeout = setGoc; global.clearTimeout = clearGoc; }
  const kho = khoGia();
  dc.luuDonCuaToi(donCuaToi(), 'cho', kho);
  assert.strictEqual(dc.doiTrangThaiDonCuaToi('VT261031AAAA', 'het-han', kho), true);
  assert.strictEqual(dc.layDonCuaToi(kho)[0].trangThai, 'het-han');
  assert.strictEqual(dc.doiTrangThaiDonCuaToi('VT261031AAAA', 'het-han', kho), false, 'khong doi thi khong ghi');
  assert.strictEqual(dc.doiTrangThaiDonCuaToi('VT261031AAAA', 'rac', kho), false);
  const { DANH_SACH_TAU, GIA_TRE_EM, LIEN_HE } = require('../js/du-lieu-tau.js');
  const { CAU_HINH } = require('../js/cau-hinh.js');
  const tau = DANH_SACH_TAU.find((t) => t.slug === 'indochina-queen');
  const the = dc.taoTheDonCuaToi({ don: donCuaToi(), trangThai: 'het-han' }, tau, GIA_TRE_EM, CAU_HINH.thanhToan, LIEN_HE, true);
  assert.ok(the.includes('Hết hạn giữ chỗ') && !the.includes('data-viec="da-chuyen"') && !the.includes('vietqr'));
});

test('tong hop: khong han muc thi hien so khach da dat theo tung tau, ngay het cho ghi HET; co han muc thi so cho con', () => {
  const s = taoSheetGia(true);
  const ngay = new Date(Date.now() + 7 * 3600e3 + 3 * 864e5).toISOString().slice(0, 10);
  for (const [ma, tau, nl] of [['TH01', 'ben-nghe', 2], ['TH02', 'ben-nghe', 3], ['TH03', 'indochina-star', 4]]) {
    assert.strictEqual(s.post(giu({ maDon: MA + ma, tau, ngay, nguoiLon: nl, sdt: '09010000' + ma.slice(2) })).ok, true, ma);
  }
  s.post({ action: 'daChuyen', maDon: MA + 'TH02', sdt: '0901000002' });
  s.tabs['Ngày hết chỗ'].o.push(['indochina-queen', ngay, '']);
  s.ctx.capNhatTongHop();
  const bang = s.tabs['Tổng hợp'].o;
  const tieuDe = bang[0];
  const dong = bang.find((r) => r && r[0] === ngay);
  const o = (ten) => dong[tieuDe.indexOf(ten)];
  assert.strictEqual(o('Bến Nghé'), 'Đã đặt 5 khách');
  assert.strictEqual(o('Indochina Star'), 'Đã đặt 4 khách');
  assert.strictEqual(o('Indochina Queen'), 'HẾT');
  assert.strictEqual(o('Elite of Saigon'), 'Nhận đặt');
  s.tabs['Đơn giữ chỗ'].o.find((r) => r && r[0] === MA + 'TH01')[7] = 'Hủy';
  s.ctx.onEdit({ range: { getSheet: () => ({ getName: () => 'Đơn giữ chỗ' }) } });
  assert.strictEqual(s.tabs['Tổng hợp'].o.find((r) => r && r[0] === ngay)[tieuDe.indexOf('Bến Nghé')], 'Đã đặt 3 khách', 'sua tay thi tong hop tu cap nhat');
  for (const r of s.tabs['Cài đặt'].o) if (r && r[0] === 'Số chỗ mỗi ngày') r[1] = 50;
  s.ctx.capNhatTongHop();
  assert.strictEqual(s.tabs['Tổng hợp'].o.find((r) => r && r[0] === ngay)[tieuDe.indexOf('Bến Nghé')], 47);
});

test('bao cao thang: theo ngay di, chi dem da thanh toan, co cho xac nhan va huy, dong tong; tu tao thang truoc', () => {
  const s = taoSheetGia(true);
  for (const r of s.tabs['Cài đặt'].o) if (r && r[0] === 'Tối đa đơn đang giữ mỗi SĐT') r[1] = 99;
  const dat = (ma, tau, ngay, nl, tt) => { s.post(giu({ maDon: MA + ma, tau, ngay, nguoiLon: nl })); s.tabs['Đơn giữ chỗ'].o.find((r) => r && r[0] === MA + ma)[7] = tt; };
  dat('BC01', 'ben-nghe', '2099-03-10', 2, 'Đã thanh toán');
  dat('BC02', 'ben-nghe', '2099-03-10', 3, 'Đã thanh toán');
  dat('BC03', 'indochina-star', '2099-03-31', 4, 'Đã thanh toán');
  dat('BC04', 'indochina-star', '2099-03-10', 5, 'Chờ xác nhận');
  dat('BC05', 'indochina-queen', '2099-03-10', 6, 'Hủy');
  dat('BC06', 'indochina-queen', '2099-04-01', 7, 'Đã thanh toán');
  s.ctx.taoBaoCaoThang(2099, 3);
  const tab = s.tabs['Tháng 03/2099'].o;
  const td = tab[0];
  const o = (dong, ten) => dong[td.indexOf(ten)];
  assert.strictEqual(tab.length - 1 >= 32, true);
  const d10 = tab.find((r) => r && r[0] === '10/03/2099');
  assert.strictEqual(o(d10, 'Bến Nghé – khách'), 5);
  assert.strictEqual(o(d10, 'Bến Nghé – đơn'), 2);
  assert.strictEqual(o(d10, 'Indochina Star – khách'), 0, 'cho xac nhan khong tinh khach');
  assert.strictEqual(o(d10, 'Đơn chờ xác nhận'), 1);
  assert.strictEqual(o(d10, 'Đơn hủy / hết hạn'), 1);
  const tong = tab.find((r) => r && r[0] === 'Tổng tháng');
  assert.strictEqual(o(tong, 'Tổng khách đã thanh toán'), 9, 'khong tinh don thang 4');
  assert.strictEqual(o(tong, 'Tổng đơn đã thanh toán'), 3);
  assert.strictEqual(o(tong, 'Indochina Star – khách'), 4);
  // Đổi trạng thái sau khi tạo: tab cũ không tự đổi.
  s.tabs['Đơn giữ chỗ'].o.find((r) => r && r[0] === MA + 'BC01')[7] = 'Hủy';
  assert.strictEqual(o(s.tabs['Tháng 03/2099'].o.find((r) => r && r[0] === 'Tổng tháng'), 'Tổng khách đã thanh toán'), 9);
  // Hẹn giờ ngày 1: tạo tháng trước, đã có thì không ghi đè.
  s.ctx.baoCaoThangTruoc();
  const vn = new Date(Date.now() + 7 * 3600e3);
  let nam = vn.getUTCFullYear(), th = vn.getUTCMonth();
  if (th === 0) { th = 12; nam--; }
  const ten = 'Tháng ' + String(th).padStart(2, '0') + '/' + nam;
  assert.ok(s.tabs[ten], ten);
  s.tabs[ten].o[0][0] = 'DA SUA';
  s.ctx.baoCaoThangTruoc();
  assert.strictEqual(s.tabs[ten].o[0][0], 'DA SUA', 'khong ghi de bao cao da co');
});

/* ---------- Đợt 06/12/2026: hỏi trạng thái gộp nhiều đơn + SePay ---------- */
const maSePay = (s) => s.tabs['Cài đặt'].o.find((r) => r && r[0] === 'Mã webhook SePay (không chia sẻ)')[1];
const sepay = (s, ma, gd) => JSON.parse(s.ctx.doPost({ parameter: { sepay: ma }, postData: { contents: JSON.stringify(gd) } }).s);
const gdMau = (them) => Object.assign({ id: 1001, gateway: 'Vietcombank', transactionDate: '2026-12-06 20:00:00', accountNumber: '0123', code: null, content: 'MBVCB.123 ' + MA + 'SP01 chuyen tien', transferType: 'in', transferAmount: 1210000, referenceCode: 'FT1' }, them);

test('sheet: trangThaiNhieu tra trang thai nhieu don trong 1 lan, bo ma sai, toi da 20, khong lo ten', () => {
  const s = taoSheetGia(true);
  s.post(giu({ maDon: MA + 'NH01', hoTen: 'Khach Bi Mat' }));
  s.post(giu({ maDon: MA + 'NH02', sdt: '0901234567' }));
  s.post({ action: 'daChuyen', maDon: MA + 'NH02', sdt: '0901234567' });
  const kq = s.get({ action: 'trangThaiNhieu', maDon: [MA + 'NH01', (MA + 'nh02').toLowerCase(), MA + 'NH03', 'sai'].join(',') });
  assert.deepStrictEqual(kq, { ok: true, trangThai: { [MA + 'NH01']: 'giu', [MA + 'NH02']: 'cho', [MA + 'NH03']: 'khong-co' } });
  assert.ok(!JSON.stringify(kq).includes('Khach'));
  assert.deepStrictEqual(s.get({ action: 'trangThaiNhieu', maDon: 'sai,,x' }), { ok: false, loi: 'du-lieu' });
  const nhieu = Array.from({ length: 30 }, (_, i) => MA + 'Z' + String(i).padStart(3, '0'));
  assert.strictEqual(Object.keys(s.get({ action: 'trangThaiNhieu', maDon: nhieu.join(',') }).trangThai).length, 20);
});

test('web: trangThaiNhieuDonOnline goi 1 lan cho nhieu ma; Apps Script cu (loi action) thi hoi tung don; loi mang tra rong', async () => {
  const { trangThaiNhieuDonOnline } = require('../js/lich-cho.js');
  const fetchGoc = global.fetch;
  global.CAU_HINH = { lichChoOnline: { url: 'https://script.google.com/macros/s/x/exec' } };
  try {
    const goi = [];
    global.fetch = (u) => { goi.push(u); return Promise.resolve({ json: () => ({ ok: true, trangThai: { VT261031AAAA: 'cho', VT261031BBBB: 'da-tt', LA: 'x' } }) }); };
    assert.deepStrictEqual(await trangThaiNhieuDonOnline(['VT261031AAAA', 'VT261031BBBB']), { VT261031AAAA: 'cho', VT261031BBBB: 'da-tt' });
    assert.strictEqual(goi.length, 1);
    assert.ok(goi[0].includes('action=trangThaiNhieu&maDon=VT261031AAAA%2CVT261031BBBB'));
    goi.length = 0;
    global.fetch = (u) => { goi.push(u); return Promise.resolve({ json: () => (u.includes('trangThaiNhieu') ? { ok: false, loi: 'action' } : { ok: true, trangThai: 'huy' }) }); };
    assert.deepStrictEqual(await trangThaiNhieuDonOnline(['VT261031AAAA', 'VT261031BBBB']), { VT261031AAAA: 'huy', VT261031BBBB: 'huy' });
    assert.strictEqual(goi.length, 3, '1 lan gop that bai + 2 lan tung don');
    global.fetch = () => Promise.reject(new Error('mang'));
    assert.deepStrictEqual(await trangThaiNhieuDonOnline(['VT261031AAAA', 'VT261031BBBB']), {});
    assert.deepStrictEqual(await trangThaiNhieuDonOnline([]), {});
  } finally { global.fetch = fetchGoc; delete global.CAU_HINH; }
});

test('web: theoDoiNhieuDon dung 1 dong ho cho moi don; don xong thi bo khoi lan hoi sau; them ma luc dang hoi thi hoi ngay sau do; het don thi khong hen', async () => {
  const { theoDoiNhieuDon } = require('../js/lich-cho.js');
  const setGoc = global.setTimeout, clearGoc = global.clearTimeout;
  const hen = [];
  global.setTimeout = (fn) => { hen.push(fn); return hen.length; };
  global.clearTimeout = (id) => { if (id) hen[id - 1] = null; };
  const chay = () => { const f = hen.filter(Boolean); hen.length = 0; f.forEach((x) => x()); };
  const nghi = () => new Promise((xong) => setImmediate(xong));
  try {
    const lanHoi = []; const bao = [];
    let dap = {};
    let traLoi = null;
    const tb = theoDoiNhieuDon((ma, tt) => bao.push(ma + ':' + tt), (ds) => { lanHoi.push(ds.slice()); return new Promise((x) => { traLoi = () => x(dap); }); });
    tb.them('VT261031AAAA');
    tb.them('VT261031BBBB');
    assert.deepStrictEqual(lanHoi, [['VT261031AAAA']], 'hoi ngay ma dau');
    dap = { VT261031AAAA: 'cho' };
    traLoi(); await nghi();
    assert.deepStrictEqual(lanHoi[1], ['VT261031AAAA', 'VT261031BBBB'], 'ma them luc dang hoi duoc hoi ngay, gop chung');
    dap = { VT261031AAAA: 'cho', VT261031BBBB: 'da-tt' };
    traLoi(); await nghi();
    assert.deepStrictEqual(bao, ['VT261031AAAA:cho', 'VT261031BBBB:da-tt'], 'khong bao lai trang thai cu');
    assert.strictEqual(hen.filter(Boolean).length, 1, 'chi 1 dong ho');
    chay();
    assert.deepStrictEqual(lanHoi[2], ['VT261031AAAA'], 'don da thanh toan khong hoi nua');
    dap = { VT261031AAAA: 'da-tt' };
    traLoi(); await nghi();
    assert.strictEqual(hen.filter(Boolean).length, 0, 'het don thi khong hen');
    tb.them('VT261031CCCC');
    tb.bo('VT261031CCCC');
    dap = { VT261031CCCC: 'huy' };
    traLoi(); await nghi();
    assert.ok(!bao.includes('VT261031CCCC:huy'), 'don da bo thi khong bao');
    tb.dung();
    tb.them('VT261031DDDD');
    assert.strictEqual(lanHoi.length, 4, 'da dung thi khong hoi');
  } finally { global.setTimeout = setGoc; global.clearTimeout = clearGoc; }
});

test('sheet SePay: dung ma, du tien thi tu sang Da thanh toan; gui lai cung giao dich khong tinh 2 lan; web cua khach thay da-tt', () => {
  const s = taoSheetGia(true);
  assert.ok(s.tabs['Giao dịch SePay'], 'co tab giao dich');
  assert.ok(maSePay(s).length >= 8, 'tu tao ma webhook');
  s.post(giu({ maDon: MA + 'SP01', soTien: 1210000 }));
  assert.strictEqual(s.tabs['Đơn giữ chỗ'].o[1][13], 1210000, 'luu so tien');
  assert.deepStrictEqual(sepay(s, 'sai-ma', gdMau()), { success: false, loi: 'ma' });
  assert.deepStrictEqual(hoiTT(s, MA + 'SP01').trangThai, 'giu', 'sai ma thi khong doi');
  assert.deepStrictEqual(sepay(s, maSePay(s), gdMau()), { success: true });
  assert.strictEqual(hoiTT(s, MA + 'SP01').trangThai, 'da-tt');
  assert.deepStrictEqual(sepay(s, maSePay(s), gdMau()), { success: true, trung: true }, 'SePay gui lai');
  const gd = s.tabs['Giao dịch SePay'].o;
  assert.strictEqual(gd.length, 2);
  assert.strictEqual(gd[1][6], MA + 'SP01');
  assert.strictEqual(gd[1][7], 'Đã xác nhận tự động');
  assert.ok(/SePay 1\.210\.000đ/.test(s.tabs['Đơn giữ chỗ'].o[1][12]), 'ghi chu don');
  assert.ok((s.ctx.thu || []).some((t) => /Đã nhận đủ tiền đơn/.test(t.subject) && t.to === 'bookingindochinaqueen@gmail.com'));
});

test('sheet SePay: chuyen thieu -> Cho xac nhan, chuyen bu du thi Da thanh toan; ma don viet thuong/co gach; tien ra bo qua; khong ma don thi bao Ms Nguyen', () => {
  const s = taoSheetGia(true);
  s.post(giu({ maDon: MA + 'SP02', soTien: 1210000 }));
  sepay(s, maSePay(s), gdMau({ id: 2001, transferAmount: 1000000, content: 'ck ' + MA.toLowerCase() + '-sp02' }));
  assert.strictEqual(hoiTT(s, MA + 'SP02').trangThai, 'cho');
  assert.ok(/Chuyển thiếu 210\.000đ/.test(s.tabs['Giao dịch SePay'].o[1][7]));
  sepay(s, maSePay(s), gdMau({ id: 2002, transferAmount: 210000, content: MA + 'SP02' }));
  assert.strictEqual(hoiTT(s, MA + 'SP02').trangThai, 'da-tt', 'cong 2 lan chuyen');
  sepay(s, maSePay(s), gdMau({ id: 2003, transferType: 'out', content: MA + 'SP02' }));
  assert.strictEqual(s.tabs['Giao dịch SePay'].o[3][7], 'Bỏ qua (tiền ra)');
  const truoc = (s.ctx.thu || []).length;
  sepay(s, maSePay(s), gdMau({ id: 2004, content: 'tien an toi' }));
  assert.ok(/Không thấy mã đơn/.test(s.tabs['Giao dịch SePay'].o[4][7]));
  assert.strictEqual((s.ctx.thu || []).length, truoc + 1);
});

test('sheet SePay: don huy, don khong co so tien, so tien thap bat thuong (duoi gia san) thi KHONG tu xac nhan', () => {
  const s = taoSheetGia(true);
  s.post(giu({ maDon: MA + 'SP03', soTien: 1210000 }));
  s.tabs['Đơn giữ chỗ'].o[1][7] = 'Hủy';
  sepay(s, maSePay(s), gdMau({ id: 3001, content: MA + 'SP03' }));
  assert.strictEqual(hoiTT(s, MA + 'SP03').trangThai, 'huy');
  s.post(giu({ maDon: MA + 'SP04', sdt: '0901111111' }));
  sepay(s, maSePay(s), gdMau({ id: 3002, content: MA + 'SP04' }));
  assert.strictEqual(hoiTT(s, MA + 'SP04').trangThai, 'cho', 'chua co so tien thi cho Ms Nguyen kiem tra');
  // Sửa giá trên máy khách xuống 1.000đ rồi chuyển 1.000đ: dưới giá sàn 2 khách x 605.000 nên không tự xác nhận.
  s.post(giu({ maDon: MA + 'SP05', sdt: '0902222222', soTien: 1000 }));
  sepay(s, maSePay(s), gdMau({ id: 3003, content: MA + 'SP05', transferAmount: 1000 }));
  assert.strictEqual(hoiTT(s, MA + 'SP05').trangThai, 'cho');
});

test('sheet SePay: gia san trong lich-cho.gs khop gia nguoi lon re nhat cua tung tau tren web', () => {
  const { DANH_SACH_TAU } = require('../js/du-lieu-tau.js');
  const { giaThapNhat } = require('../js/hien-thi.js');
  const s = taoSheetGia(true);
  const san = vm.runInContext('GIA_SAN', s.ctx);
  for (const t of DANH_SACH_TAU) assert.strictEqual(san[t.slug], giaThapNhat(t), t.slug + ': sua GIA_SAN trong lich-cho.gs');
});

test('dat cho: gui giu cho kem so tien dung so tren ma QR; xac nhan cung gui so tien', () => {
  const js = doc('js/dat-cho.js');
  assert.ok(/action: 'giu'[\s\S]{0,400}soTien: tomTatDon\(don, tauHienTai\(\), bangTreEm\)\.tong/.test(js));
  assert.ok(/action: 'xacNhan'[\s\S]{0,300}soTien: tomTatDon\(don, tau, GIA_TRE_EM\)\.tong/.test(js));
});

test('sheet: Sheet da cai ban cu, chay lai "Cai dat lan dau" thi them cot So tien, ma SePay, tab Giao dich ma khong mat don', () => {
  const s = taoSheetGia(true);
  s.post(giu({ maDon: MA + 'UP01' }));
  const cd = s.tabs['Cài đặt'];
  cd.o = cd.o.filter((r) => !(r && r[0] === 'Mã webhook SePay (không chia sẻ)'));
  delete s.tabs['Giao dịch SePay'];
  s.tabs['Đơn giữ chỗ'].o[0].length = 13;
  s.ctx.caiDat();
  assert.ok(maSePay(s));
  assert.strictEqual(s.tabs['Đơn giữ chỗ'].o[0][13], 'Số tiền');
  assert.ok(s.tabs['Giao dịch SePay']);
  assert.strictEqual(hoiTT(s, MA + 'UP01').trangThai, 'giu');
  s.ctx.caiDat();
  assert.strictEqual(cd.o.filter((r) => r && r[0] === 'Mã webhook SePay (không chia sẻ)').length, 1, 'khong them trung');
});

/* ---------- Giá đặc biệt (ngày lễ) ---------- */
test('sheet gia dac biet: luu can ma quan ly, doc lai dung, bo dot da qua, xoa ca dot; du lieu rac bi tu choi', () => {
  const s = taoSheetGia(true);
  const luu = (them) => s.post(Object.assign({ action: 'luuGiaDacBiet', ma: maQuanLy(s), tau: 'indochina-queen', tu: '2099-12-24', den: '2099-12-25', ghiChu: 'Giáng sinh', gia: { 'Buffet|Tầng 1': 800000, 'Set menu|Queen 1': '900.000', 'Buffet|Tầng 2': 0, '=HACK|x': 5 } }, them));
  assert.deepStrictEqual(luu({ ma: 'sai' }), { ok: false, loi: 'ma' });
  assert.deepStrictEqual(luu({ tu: '2099-12-25', den: '2099-12-24' }), { ok: false, loi: 'du-lieu' });
  assert.deepStrictEqual(luu({ gia: { 'Buffet|Tầng 1': -1 } }), { ok: false, loi: 'du-lieu' });
  const kq = luu();
  assert.strictEqual(kq.ok, true);
  assert.strictEqual(kq.soDong, 2, 'bo gia 0 va ten mon nguy hiem');
  const ds = s.get({ action: 'giaDacBiet' }).ds;
  assert.deepStrictEqual(ds.map((d) => [d.tau, d.tu, d.den, d.mon, d.gia, d.ghiChu]), [
    ['indochina-queen', '2099-12-24', '2099-12-25', 'Buffet|Tầng 1', 800000, 'Giáng sinh'],
    ['indochina-queen', '2099-12-24', '2099-12-25', 'Set menu|Queen 1', 900000, 'Giáng sinh']]);
  s.tabs['Giá đặc biệt'].o.push(['Dcu', 'indochina-queen', '2020-01-01', '2020-01-02', 'Buffet|Tầng 1', 1, '', new Date()]);
  assert.strictEqual(s.get({ action: 'giaDacBiet' }).ds.length, 2, 'dot da qua khong gui cho web');
  assert.deepStrictEqual(s.post({ action: 'xoaGiaDacBiet', ma: 'sai', dot: kq.dot }), { ok: false, loi: 'ma' });
  assert.deepStrictEqual(s.post({ action: 'xoaGiaDacBiet', ma: maQuanLy(s), dot: kq.dot }), { ok: true, soDong: 2 });
  assert.strictEqual(s.get({ action: 'giaDacBiet' }).ds.length, 0);
});

test('sheet SePay: ngay co gia dac biet thi khong tu xac nhan', () => {
  const s = taoSheetGia(true);
  s.post({ action: 'luuGiaDacBiet', ma: maQuanLy(s), tau: 'indochina-queen', tu: NGAY, den: NGAY, gia: { 'Buffet|Tầng 1': 800000 } });
  s.post(giu({ maDon: MA + 'LE01', soTien: 1600000 }));
  sepay(s, maSePay(s), gdMau({ id: 5001, content: MA + 'LE01', transferAmount: 1600000 }));
  assert.strictEqual(hoiTT(s, MA + 'LE01').trangThai, 'cho');
  assert.ok(/giá đặc biệt/.test(s.tabs['Giao dịch SePay'].o[1][7]));
});

test('web: giaDacBietCuaNgay doi ten mon sang ma mon dung tau, dung khoang ngay; dot sau de dot truoc; tai loi thi rong', async () => {
  const lc = require('../js/lich-cho.js');
  const { DANH_SACH_TAU } = require('../js/du-lieu-tau.js');
  const q = DANH_SACH_TAU.find((t) => t.slug === 'indochina-queen');
  const ds = [
    { dot: 'D1', tau: 'indochina-queen', tu: '2099-12-24', den: '2099-12-25', mon: 'Buffet|Tầng 1', gia: 800000 },
    { dot: 'D2', tau: 'indochina-queen', tu: '2099-12-25', den: '2099-12-25', mon: 'Buffet|Tầng 1', gia: 850000 },
    { dot: 'D1', tau: 'indochina-queen', tu: '2099-12-24', den: '2099-12-25', mon: 'Set menu|INDO8', gia: 990000 },
    { dot: 'D3', tau: 'indochina-star', tu: '2099-12-24', den: '2099-12-25', mon: 'Buffet|Tầng 1', gia: 1 },
    { dot: 'D4', tau: 'indochina-queen', tu: '2099-12-24', den: '2099-12-25', mon: 'Buffet|Không có', gia: 1 }
  ];
  assert.deepStrictEqual(lc.giaDacBietCuaNgay(q, '2099-12-24', ds), { '0:0': 800000, '1:1': 990000 });
  assert.deepStrictEqual(lc.giaDacBietCuaNgay(q, '2099-12-25', ds), { '0:0': 850000, '1:1': 990000 });
  assert.deepStrictEqual(lc.giaDacBietCuaNgay(q, '2099-12-26', ds), {});
  assert.strictEqual(lc.dotGiaDacBietCuaTau('indochina-queen', '2099-01-01', ds).length, 3);
  const fetchGoc = global.fetch;
  global.CAU_HINH = { lichChoOnline: { url: 'https://script.google.com/macros/s/x/exec' } };
  try {
    global.fetch = () => Promise.resolve({ json: () => ({ ok: true, ds: ds.concat([{ tau: 'x', tu: 'sai', den: '2099-01-01', mon: 'a|b', gia: 1 }]) }) });
    assert.strictEqual((await lc.taiGiaDacBiet(true)).length, 5, 'bo dong sai');
    global.fetch = () => Promise.reject(new Error('mang'));
    assert.strictEqual((await lc.taiGiaDacBiet(true)).length, 5, 'loi mang thi giu ban da tai');
  } finally { global.fetch = fetchGoc; delete global.CAU_HINH; }
});

test('quan ly gia: kiem tra dot gia, o gia du moi mon cua tau, danh sach thoat HTML; trang an khoi Google', () => {
  const ql = require('../js/quan-ly-gia.js');
  global.escapeHtml = require('../js/hien-thi.js').escapeHtml; global.dinhDangGia = require('../js/hien-thi.js').dinhDangGia;
  try {
    const { DANH_SACH_TAU } = require('../js/du-lieu-tau.js');
    const q = DANH_SACH_TAU.find((t) => t.slug === 'indochina-queen');
    const html = ql.taoOGiaLe(q);
    assert.strictEqual((html.match(/data-mon="/g) || []).length, 14);
    assert.ok(html.includes('data-mon="Set menu|INDO17"'));
    const kt = (v) => ql.kiemTraDotGia(Object.assign({ ma: 'm', tau: 'indochina-queen', tu: '2099-12-24', den: '', ghiChu: '', gia: { 'Buffet|Tầng 1': '800000' } }, v), '2026-12-07');
    assert.deepStrictEqual(kt({}).loi, {});
    assert.deepStrictEqual(kt({}).duLieu.gia, { 'Buffet|Tầng 1': 800000 });
    assert.strictEqual(kt({}).duLieu.den, '2099-12-24', '1 ngay');
    assert.ok(kt({ ma: '' }).loi.ma && kt({ tu: '' }).loi.tu && kt({ den: '2099-12-01' }).loi.den && kt({ gia: {} }).loi.gia && kt({ gia: { a: '1.5' } }).loi.gia);
    const ds = ql.taoDanhSachDotGia([{ dot: 'D1', tau: 'indochina-queen', tu: '2099-12-24', den: '2099-12-24', mon: 'Buffet|Tầng 1', gia: 800000, ghiChu: '<img src=x>' }], DANH_SACH_TAU);
    assert.ok(ds.includes('Indochina Queen') && ds.includes('24/12/2099') && ds.includes('data-xoa-dot="D1"') && !ds.includes('<img'));
  } finally { delete global.escapeHtml; delete global.dinhDangGia; }
  assert.ok(doc('quan-ly-gia.html').includes('noindex') && doc('robots.txt').includes('Disallow: /quan-ly-gia.html'));
  for (const f of ['index.html', 'faq.html', 'dat-cho.html']) assert.ok(!doc(f).includes('quan-ly-gia.html'), f);
});

test('sheet: ban sua (trang chinh-sua) - doc, luu, bo; sai ma bi tu choi; anh tai len Drive chi nhan JPEG', () => {
  const s = taoSheetGia(true);
  const ma = s.tabs['Cài đặt'].o.find((r) => r && r[0] === 'Mã quản lý (không chia sẻ)')[1];
  assert.deepStrictEqual(s.get({ action: 'banSua' }), { ok: true, duLieu: {} });
  assert.strictEqual(s.post({ action: 'luuBanSua', ma: 'sai', tau: 'indochina-queen', duLieu: { noiBat: ['a'] } }).loi, 'ma');
  assert.strictEqual(s.post({ action: 'luuBanSua', ma, tau: 'tau-la', duLieu: { noiBat: ['a'] } }).loi, 'du-lieu');
  assert.strictEqual(s.post({ action: 'luuBanSua', ma, tau: 'indochina-queen', duLieu: [1] }).loi, 'du-lieu');
  assert.ok(s.post({ action: 'luuBanSua', ma, tau: 'indochina-queen', duLieu: { noiBat: ['a'] } }).ok);
  assert.ok(s.post({ action: 'luuBanSua', ma, tau: 'indochina-queen', duLieu: { noiBat: ['b'] } }).ok, 'ghi de dong cu');
  assert.ok(s.post({ action: 'luuBanSua', ma, tau: 'ben-nghe', duLieu: { loTrinh: ['x'] } }).ok);
  assert.deepStrictEqual(s.get({ action: 'banSua' }).duLieu, { 'indochina-queen': { noiBat: ['b'] }, 'ben-nghe': { loTrinh: ['x'] } });
  assert.strictEqual(s.tabs['Bản sửa (demo)'].o.length, 3);
  assert.ok(s.post({ action: 'luuBanSua', ma, tau: 'indochina-queen', duLieu: null }).ok);
  assert.deepStrictEqual(Object.keys(s.get({ action: 'banSua' }).duLieu), ['ben-nghe']);
  // Ảnh: giả DriveApp.
  const tep = [];
  s.ctx.Utilities.base64Decode = (b) => Array.from(Buffer.from(b, 'base64')).map((x) => (x > 127 ? x - 256 : x));
  s.ctx.Utilities.newBlob = (bytes, loai, ten) => ({ bytes, loai, ten });
  s.ctx.DriveApp = {
    Access: { ANYONE_WITH_LINK: 'a' }, Permission: { VIEW: 'v' },
    getFoldersByName: () => ({ hasNext: () => false }),
    createFolder: () => ({ createFile: (b) => { tep.push(b); return { getId: () => 'ID123', setSharing() {} }; } })
  };
  const jpeg = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 1, 2, 3]).toString('base64');
  assert.strictEqual(s.post({ action: 'taiAnhSua', ma: 'sai', tau: 'ben-nghe', duLieu: jpeg }).loi, 'ma');
  assert.strictEqual(s.post({ action: 'taiAnhSua', ma, tau: 'ben-nghe', duLieu: Buffer.from('<html>').toString('base64') }).loi, 'du-lieu');
  const kq = s.post({ action: 'taiAnhSua', ma, tau: 'ben-nghe', ten: 'Set <A>', duLieu: jpeg });
  assert.deepStrictEqual(kq, { ok: true, url: 'https://drive.google.com/thumbnail?id=ID123&sz=w1600' });
  assert.ok(/^ben-nghe-Set A-.+\.jpg$/.test(tep[0].ten), tep[0].ten);
});

test('sheet: so phieu nhan rieng luu theo ma don (ghi de khi sua), tim lai bang ma don; can ma quan ly; demo tab rieng', () => {
  const s = taoSheetGia();
  const ma = s.tabs['Cài đặt'].o.find((r) => r[0] === 'Mã quản lý (không chia sẻ)')[1];
  const goi = (them) => Object.assign({ action: 'luuPhieu', ma, maDon: 'VT261208ABCD', loai: 'chuyen-khoan', hoTen: 'Khách A', tong: 1124000, duLieu: 'eyJtYURvbiI6IlZUMjYxMjA4QUJDRCJ9' }, them);
  assert.strictEqual(s.post(goi({ ma: 'sai' })).loi, 'ma');
  assert.strictEqual(s.post(goi({ maDon: 'ABC' })).loi, 'du-lieu');
  assert.strictEqual(s.post(goi({ loai: 'khac' })).loi, 'du-lieu');
  assert.strictEqual(s.post(goi({ duLieu: '<script>' })).loi, 'du-lieu');
  assert.ok(s.post(goi()).ok);
  assert.ok(s.post(goi({ loai: 'xac-nhan', tong: 1686000, duLieu: 'eyJtYURvbiI6IlZUMjYxMjA4QUJDRCIsIngiOjF9' })).ok);
  const tab = s.tabs['Phiếu nhắn riêng'].o;
  assert.strictEqual(tab.length, 2, '1 dong tieu de + 1 dong don (ghi de)');
  assert.strictEqual(tab[1][3], 1686000);
  assert.strictEqual(s.post({ action: 'timPhieu', ma: 'sai', maDon: 'VT261208ABCD' }).loi, 'ma');
  const kq = s.post({ action: 'timPhieu', ma, maDon: ' vt261208abcd ' });
  assert.strictEqual(kq.ok, true);
  assert.strictEqual(kq.loai, 'xac-nhan');
  assert.strictEqual(kq.duLieu, 'eyJtYURvbiI6IlZUMjYxMjA4QUJDRCIsIngiOjF9');
  assert.strictEqual(s.post({ action: 'timPhieu', ma, maDon: 'VT261208ZZZZ' }).loi, 'khong-co');
  // Bản demo ghi tab riêng, không lẫn với đơn thật.
  assert.ok(s.post(goi({ maDon: 'VT261208DEMO', demo: true })).ok);
  assert.ok(s.tabs['Phiếu nhắn riêng (demo)']);
  assert.strictEqual(s.post({ action: 'timPhieu', ma, maDon: 'VT261208DEMO' }).loi, 'khong-co');
  assert.strictEqual(s.post({ action: 'timPhieu', ma, maDon: 'VT261208DEMO', demo: true }).ok, true);
});

test('sheet: don khach dat tren web luu ca don (cot Du lieu don); timPhieu mo duoc don web, don web cu thi tra phan co ban', () => {
  const s = taoSheetGia();
  const ma = s.tabs['Cài đặt'].o.find((r) => r[0] === 'Mã quản lý (không chia sẻ)')[1];
  assert.ok(s.post(giu({ maDon: MA + 'WEB1', duLieu: 'eyJtYURvbiI6IlZUMSJ9' })).ok);
  assert.ok(s.post(giu({ maDon: MA + 'WEB2', sdt: '0912345678', duLieu: '<rac>' })).ok);
  const d1 = s.post({ action: 'timPhieu', ma, maDon: MA + 'WEB1' });
  assert.deepStrictEqual([d1.ok, d1.loai, d1.duLieu], [true, 'web', 'eyJtYURvbiI6IlZUMSJ9']);
  const d2 = s.post({ action: 'timPhieu', ma, maDon: MA + 'WEB2' });
  assert.strictEqual(d2.loai, 'web-thieu');
  assert.strictEqual(JSON.stringify(d2.coBan), JSON.stringify({ tau: 'indochina-queen', ngay: NGAY, nguoiLon: 2, treEm: 0, beMienPhi: 0, hoTen: 'A', sdt: '0912345678', soTien: 0 }));
  assert.strictEqual(s.post({ action: 'timPhieu', ma: 'sai', maDon: MA + 'WEB1' }).loi, 'ma');
  // Bản demo không đọc đơn thật của khách.
  assert.strictEqual(s.post({ action: 'timPhieu', ma, maDon: MA + 'WEB1', demo: true }).loi, 'khong-co');
});

test('sheet: phieu nhan rieng ghi luon vao tab Don giu cho (tinh cho, trang thai); xac nhan thi Da thanh toan; demo thi khong', () => {
  const s = taoSheetGia();
  const ma = s.tabs['Cài đặt'].o.find((r) => r[0] === 'Mã quản lý (không chia sẻ)')[1];
  const goi = (them) => Object.assign({ action: 'luuPhieu', ma, maDon: 'VT261208EUCU', loai: 'chuyen-khoan', hoTen: 'test', tong: 1830000, duLieu: 'eyJtYURvbiI6IlZUMjYxMjA4RVVDVSJ9',
    tau: 'saigon-princess', ngay: NGAY, sdt: '0819891439', nguoiLon: 2, treEm: 0, beMienPhi: 0 }, them);
  assert.ok(s.post(goi()).ok);
  const don = () => s.tabs['Đơn giữ chỗ'].o.filter((r) => r && r[0] === 'VT261208EUCU');
  assert.strictEqual(don().length, 1);
  assert.deepStrictEqual([don()[0][1], don()[0][3], don()[0][6], don()[0][7], don()[0][10], don()[0][11], don()[0][12], don()[0][13]],
    ['saigon-princess', 2, 2, 'Giữ chỗ', 'test', '0819891439', 'Phiếu nhắn riêng', 1830000]);
  assert.strictEqual(s.get({ action: 'trangThai', maDon: 'VT261208EUCU' }).trangThai, 'giu');
  // Thêm 2 khách rồi tạo phiếu xác nhận: cùng dòng, đổi số khách và trạng thái.
  assert.ok(s.post(goi({ loai: 'xac-nhan', nguoiLon: 4, tong: 3660000 })).ok);
  assert.strictEqual(don().length, 1);
  assert.deepStrictEqual([don()[0][3], don()[0][7], don()[0][13]], [4, 'Đã thanh toán', 3660000]);
  // Sửa lại phiếu chuyển khoản sau khi đã thanh toán: không hạ trạng thái.
  assert.ok(s.post(goi({ nguoiLon: 5 })).ok);
  assert.strictEqual(don()[0][7], 'Đã thanh toán');
  assert.ok(s.post(goi({ maDon: 'VT261208DEMO', demo: true })).ok);
  assert.strictEqual(s.tabs['Đơn giữ chỗ'].o.filter((r) => r && r[0] === 'VT261208DEMO').length, 0);
});
