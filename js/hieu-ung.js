// Hiệu ứng nhẹ bằng GSAP (trang chủ và trang tàu): chữ ảnh bìa hiện dần, các khối trượt nhẹ lên khi cuộn tới.
// Không tải được GSAP, hoặc máy bật "giảm chuyển động": bỏ qua, nội dung vẫn hiện đầy đủ.
(function () {
  if (typeof gsap === 'undefined' || typeof document === 'undefined') return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  try {
    if (document.querySelector && document.querySelector('.hero-toan-man')) {
      gsap.from('.hero-toan-man .nhan-hero, .hero-toan-man h1, .hero-toan-man p, .hero-toan-man .nut-hero', {
        y: 36, autoAlpha: 0, duration: 1.1, stagger: 0.14, delay: 0.15, ease: 'expo.out', clearProps: 'all'
      });
    }
  } catch (loi) { return; }

  if (typeof IntersectionObserver !== 'function') return;
  // Chỉ chạy khi khối vào màn hình; không ẩn sẵn nên không có khối nào bị kẹt ở trạng thái ẩn.
  var theoDoi = new IntersectionObserver(function (cacMuc) {
    var thuTu = 0;
    cacMuc.forEach(function (muc) {
      if (!muc.isIntersecting) return;
      theoDoi.unobserve(muc.target);
      try {
        // Tắt transition CSS của thẻ trong lúc chạy để GSAP không bị giật.
        muc.target.style.transition = 'none';
        gsap.from(muc.target, { y: 32, autoAlpha: 0, duration: 0.9, delay: thuTu * 0.12, ease: 'power3.out', clearProps: 'all', onComplete: function () { muc.target.style.transition = ''; } });
      } catch (loi) { /* khối vẫn hiện bình thường */ }
      thuTu++;
    });
  }, { rootMargin: '0px 0px -40px 0px' });
  var khoi = document.querySelectorAll('.the-tau, .muc, .khoi-dau');
  for (var i = 0; i < khoi.length; i++) theoDoi.observe(khoi[i]);
})();
