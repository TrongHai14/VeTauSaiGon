// Hiệu ứng chuyển cảnh nhẹ, không dùng thư viện (trang chủ và trang tàu):
//  - header trong suốt nằm trên ảnh bìa, cuộn xuống thì thành nền kem;
//  - ảnh lộ dần (mặt nạ mở từ trên xuống) khi cuộn tới;
//  - ảnh bìa trôi chậm hơn nội dung (parallax nhẹ).
// Máy bật "giảm chuyển động" thì chỉ giữ header, không chạy hiệu ứng. Lỗi bất kỳ: bỏ qua, trang vẫn hiện đủ.
(function () {
  if (typeof document === 'undefined' || typeof window === 'undefined' || !document.querySelector) return;
  try {
    var giamChuyenDong = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    var dau = document.querySelector('.dau-trang');
    var hero = document.querySelector('.hero-toan-man');

    // Header trên ảnh bìa (chỉ trang chủ).
    if (dau && hero && dau.nextElementSibling === hero) {
      var datViTri = function () {
        var cao = dau.offsetHeight;
        hero.style.marginTop = -cao + 'px';
        hero.style.paddingTop = (cao + 32) + 'px';
      };
      var capNhatDau = function () {
        if (window.scrollY > 40) dau.classList.remove('tren-anh'); else dau.classList.add('tren-anh');
      };
      dau.classList.add('co-anh-bia');
      datViTri();
      capNhatDau();
      window.addEventListener('scroll', capNhatDau, { passive: true });
      window.addEventListener('resize', datViTri);
      // Font tải xong hoặc menu xuống dòng làm header cao lên: đo lại để ảnh bìa luôn nằm sát mép trên.
      window.addEventListener('load', datViTri);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(datViTri);
      if (typeof ResizeObserver === 'function') new ResizeObserver(datViTri).observe(dau);
    }
    if (giamChuyenDong) return;

    // Ảnh lộ dần khi cuộn tới.
    if (typeof IntersectionObserver === 'function') {
      var cacAnh = document.querySelectorAll('.the-tau-anh, .luoi-anh, .luoi-anh-nho, .tt-tau img');
      var theoDoi = new IntersectionObserver(function (ds) {
        ds.forEach(function (m) {
          if (!m.isIntersecting) return;
          m.target.classList.add('da-mo');
          theoDoi.unobserve(m.target);
        });
      }, { rootMargin: '0px 0px -6% 0px' });
      for (var i = 0; i < cacAnh.length; i++) { cacAnh[i].classList.add('cho-mo'); theoDoi.observe(cacAnh[i]); }
      // Phòng khi trình duyệt không báo: sau 4 giây mở hết.
      setTimeout(function () { for (var k = 0; k < cacAnh.length; k++) cacAnh[k].classList.add('da-mo'); }, 4000);
    }

    // Ảnh bìa trôi chậm (chỉ transform, không làm giật).
    var nen = hero && hero.querySelector('.hero-nen');
    if (nen && window.requestAnimationFrame) {
      var dangCho = false;
      var troi = function () {
        dangCho = false;
        var y = window.scrollY;
        if (y > hero.offsetHeight) return;
        nen.style.transform = 'translate3d(0,' + (y * 0.3).toFixed(1) + 'px,0)';
      };
      window.addEventListener('scroll', function () {
        if (!dangCho) { dangCho = true; window.requestAnimationFrame(troi); }
      }, { passive: true });
    }
  } catch (loi) { /* trang vẫn hiện bình thường */ }
})();
