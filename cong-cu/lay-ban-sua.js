// Chép bản sửa (trang chinh-sua.html trên BẢN DEMO, lưu ở Google Sheet) sang web thật.
//
//   node cong-cu/lay-ban-sua.js --xem   → chỉ in tàu nào, mục nào sẽ đổi (không ghi file)
//   node cong-cu/lay-ban-sua.js         → ghi vào js/du-lieu-sua.js, tải ảnh Google Drive về anh/<tàu>/menu/, tạo lại các trang HTML
//
// Chạy xong: npm test, xem lại, commit rồi push (web thật mới đổi).
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { execFileSync } = require('node:child_process');

const GOC = path.join(__dirname, '..');
const TEP_SUA = path.join(GOC, 'js/du-lieu-sua.js');
const { DANH_SACH_TAU } = require(path.join(GOC, 'js/du-lieu-tau.js'));
const { CAU_HINH } = require(path.join(GOC, 'js/cau-hinh.js'));
const { chuanBanSuaTau, MUC_SUA_TAU } = require(TEP_SUA);

// Ghi bản sửa (đã chuẩn hoá) vào giữa hai dòng đánh dấu của js/du-lieu-sua.js. Hàm thuần để test được.
function ghiVaoTepSua(noiDungTep, banSua) {
  const dau = noiDungTep.indexOf('// BAT-DAU-DU-LIEU-SUA');
  const cuoi = noiDungTep.indexOf('// HET-DU-LIEU-SUA');
  if (dau === -1 || cuoi < dau) throw new Error('js/du-lieu-sua.js thiếu dòng đánh dấu BAT-DAU / HET-DU-LIEU-SUA');
  const dongDau = noiDungTep.slice(dau, noiDungTep.indexOf('\n', dau) + 1);
  const json = JSON.stringify(banSua, null, 2).replace(/</g, '\\u003c');
  return noiDungTep.slice(0, dau) + dongDau + 'var DU_LIEU_SUA = ' + json + ';\n' + noiDungTep.slice(cuoi);
}

// Chuẩn hoá toàn bộ bản sửa theo dữ liệu gốc; bỏ tàu lạ. Trả { banSua, tomTat: ['Tên tàu: mục, mục'] }.
function chuanToanBo(duLieu, dsTau) {
  const banSua = {};
  const tomTat = [];
  for (const tau of dsTau) {
    if (!duLieu || !Object.prototype.hasOwnProperty.call(duLieu, tau.slug)) continue;
    const c = chuanBanSuaTau(duLieu[tau.slug], tau);
    if (!c || !Object.keys(c).length) continue;
    banSua[tau.slug] = c;
    tomTat.push(tau.ten + ': ' + MUC_SUA_TAU.filter((k) => k in c).join(', '));
  }
  return { banSua, tomTat };
}

async function taiAnhVe(banSua) {
  for (const slug of Object.keys(banSua)) {
    const anhMon = banSua[slug].anhMon || {};
    for (const tieuDe of Object.keys(anhMon)) {
      for (const mon of Object.keys(anhMon[tieuDe])) {
        anhMon[tieuDe][mon] = await Promise.all(anhMon[tieuDe][mon].map(async (link) => {
          if (!/^https:\/\//.test(link)) return link;
          try {
            const tl = await fetch(link);
            const loai = tl.headers.get('content-type') || '';
            if (!tl.ok || !/^image\//.test(loai)) throw new Error('khong phai anh');
            const du = Buffer.from(await tl.arrayBuffer());
            const ten = 'anh/' + slug + '/menu/sua-' + crypto.createHash('sha1').update(du).digest('hex').slice(0, 10) + '.jpg';
            fs.mkdirSync(path.join(GOC, path.dirname(ten)), { recursive: true });
            fs.writeFileSync(path.join(GOC, ten), du);
            return ten;
          } catch (loi) {
            console.warn('Không tải được ảnh (giữ link):', link, loi.message);
            return link;
          }
        }));
      }
    }
  }
}

async function chay() {
  const url = CAU_HINH.lichChoOnline && CAU_HINH.lichChoOnline.url;
  if (!url) throw new Error('js/cau-hinh.js chưa có lichChoOnline.url');
  const kq = await (await fetch(url + '?action=banSua')).json();
  if (!kq || kq.ok !== true || !kq.duLieu) throw new Error('Apps Script không trả bản sửa (đã deploy bản lich-cho.gs mới chưa?)');
  const { banSua, tomTat } = chuanToanBo(kq.duLieu, DANH_SACH_TAU);
  console.log(tomTat.length ? 'Bản sửa:\n  ' + tomTat.join('\n  ') : 'Không có bản sửa nào (web thật sẽ về dữ liệu gốc).');
  if (process.argv.includes('--xem')) return;
  await taiAnhVe(banSua);
  fs.writeFileSync(TEP_SUA, ghiVaoTepSua(fs.readFileSync(TEP_SUA, 'utf8'), banSua));
  execFileSync(process.execPath, [path.join(GOC, 'cong-cu/tao-trang.js')], { stdio: 'inherit' });
  console.log('Đã ghi js/du-lieu-sua.js. Chạy npm test, xem lại rồi commit và push.');
}

if (require.main === module) chay().catch((loi) => { console.error(loi.message); process.exit(1); });

module.exports = { ghiVaoTepSua, chuanToanBo };
