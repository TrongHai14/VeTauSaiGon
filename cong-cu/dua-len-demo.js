// Đưa bản đang làm lên TRANG DEMO riêng (repo GitHub khác, không phải vetausaigon.vn) để anh Hải và Ms Nguyên xem thử.
//
//   node cong-cu/dua-len-demo.js            → dựng bản demo vào thư mục tạm và đẩy lên repo demo
//   node cong-cu/dua-len-demo.js --khong-day → chỉ dựng, in đường dẫn thư mục để mở xem (không đẩy)
//
// Bản demo lấy đúng các file của commit hiện tại (HEAD), rồi đổi cho an toàn:
//   - bỏ CNAME (không tranh tên miền vetausaigon.vn), chặn Google (robots + noindex mọi trang);
//   - tắt nối Google Sheet (không giữ chỗ, không ghi đơn, không gửi email qua Sheet) và tắt FormSubmit;
//   - hiện băng đỏ "BẢN DEMO" trên mọi trang, ẩn mã QR / số tài khoản ở bước thanh toán.
// Web thật không bị đụng tới. Xem ưng rồi mới đưa lên web thật (git push origin master).
'use strict';
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const REPO_DEMO = process.env.REPO_DEMO || 'https://github.com/TrongHai14/VeTauSaiGon-demo.git';
const GOC = path.join(__dirname, '..');
const chay = (lenh, thamSo, cwd) => execFileSync(lenh, thamSo, { cwd: cwd || GOC, stdio: ['ignore', 'pipe', 'inherit'] }).toString();

const BANG_DEMO = '<div id="bang-demo" style="position:sticky;top:0;z-index:9999;background:#c62828;color:#fff;text-align:center;padding:8px 12px;font:600 14px/1.4 system-ui,sans-serif">' +
  'BẢN DEMO – chỉ để xem thử, không đặt vé hay chuyển khoản ở đây. Đặt vé thật tại <a href="https://vetausaigon.vn" style="color:#fff;text-decoration:underline">vetausaigon.vn</a></div>';
const CSS_DEMO = '<style id="css-demo">.hop-chuyen-khoan{filter:blur(8px)!important;pointer-events:none!important;user-select:none!important}</style>';

// Đổi nội dung từng loại file cho chế độ demo. Hàm thuần để test được.
function doiChoDemo(tenFile, noiDung) {
  if (tenFile === 'robots.txt') return 'User-agent: *\nDisallow: /\n';
  if (tenFile === 'js/cau-hinh.js') {
    // Link Web App chỉ còn dùng để ĐỌC bản sửa của trang chinh-sua.html (duLieuDemo); không giữ chỗ, không ghi đơn.
    const m = /lichChoOnline:\s*\{\s*url:\s*'([^']*)'/.exec(noiDung);
    return noiDung.replace(/(lichChoOnline:\s*\{\s*url:\s*)'[^']*'/, "$1''")
      .replace(/(duLieuDemo:\s*\{\s*url:\s*)'[^']*'/, "$1'" + (m ? m[1] : '') + "'");
  }
  if (tenFile === 'js/dat-cho.js') {
    return noiDung.replace(/var URL_FORMSUBMIT = [^;]+;/, "var URL_FORMSUBMIT = 'https://demo.invalid/khong-gui-email';");
  }
  if (/\.html$/.test(tenFile)) {
    let h = noiDung;
    if (!/<meta name="robots"/.test(h)) h = h.replace('<head>', '<head>\n  <meta name="robots" content="noindex, nofollow">');
    else h = h.replace(/<meta name="robots" content="[^"]*">/, '<meta name="robots" content="noindex, nofollow">');
    h = h.replace(/<title>/, '<title>[DEMO] ');
    h = h.replace('</head>', '  ' + CSS_DEMO + '\n</head>');
    h = h.replace(/<body([^>]*)>/, '<body$1>\n  ' + BANG_DEMO);
    // Dựng trang sau khi đã tải bản sửa (trang chinh-sua.html) từ Google Sheet.
    h = h.replace(/<script>(khoiChay\w+\([^)<]*\));<\/script>/g, '<script>choDuLieuDemo(function () { $1; });</script>');
    return h;
  }
  return null; // giữ nguyên
}

function dungBanDemo() {
  const thuMuc = fs.mkdtempSync(path.join(os.tmpdir(), 've-tau-demo-'));
  // Lấy đúng các file đã commit (không lấy ảnh gốc, khoá bí mật hay file chưa commit).
  const tep = chay('git', ['ls-files', '-z']).split('\0').filter(Boolean);
  for (const ten of tep) {
    if (ten === 'CNAME') continue;
    const dich = path.join(thuMuc, ten);
    fs.mkdirSync(path.dirname(dich), { recursive: true });
    const nguon = path.join(GOC, ten);
    if (!fs.existsSync(nguon)) continue;
    const coDoi = /\.(html|js|txt)$/.test(ten) ? doiChoDemo(ten, fs.readFileSync(nguon, 'utf8')) : null;
    if (coDoi === null) fs.copyFileSync(nguon, dich); else fs.writeFileSync(dich, coDoi);
  }
  fs.writeFileSync(path.join(thuMuc, '.nojekyll'), '');
  return thuMuc;
}

function dayLenDemo(thuMuc) {
  const banGoc = chay('git', ['rev-parse', '--short', 'HEAD']).trim();
  chay('git', ['init', '-q', '-b', 'main'], thuMuc);
  chay('git', ['add', '-A'], thuMuc);
  chay('git', ['-c', 'user.name=Trong Hai', '-c', 'user.email=demo@vetausaigon.vn', 'commit', '-q', '-m', 'Ban demo tu ' + banGoc], thuMuc);
  // Repo demo chỉ chứa bản dựng, mỗi lần đẩy thay toàn bộ (không có lịch sử cần giữ).
  execFileSync('git', ['push', '-f', REPO_DEMO, 'main'], { cwd: thuMuc, stdio: 'inherit' });
}

if (require.main === module) {
  const thuMuc = dungBanDemo();
  if (process.argv.includes('--khong-day')) {
    console.log('Đã dựng bản demo ở: ' + thuMuc);
  } else {
    try { dayLenDemo(thuMuc); } finally { fs.rmSync(thuMuc, { recursive: true, force: true }); } // không để lại bản dựng ~150 MB trong thư mục Temp
    console.log('Đã đẩy lên trang demo: https://tronghai14.github.io/VeTauSaiGon-demo/');
  }
}

module.exports = { doiChoDemo, BANG_DEMO };
