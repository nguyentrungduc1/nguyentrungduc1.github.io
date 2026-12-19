(function () {
  var root = document.documentElement, btn = document.querySelector('.theme');
  function dark() {
    return root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches;
  }
  function label() {
    btn.setAttribute('aria-label', dark() ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối');
  }
  btn.addEventListener('click', function () {
    root.dataset.theme = dark() ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
    label();
  });
  label();

  var videos = [].slice.call(document.querySelectorAll('video'));
  videos.forEach(function (v) {
    v.addEventListener('play', function () {
      videos.forEach(function (o) { if (o !== v) o.pause(); });
    });
  });

  var dlg = document.querySelector('dialog');
  if (dlg) {
    document.querySelector('[data-zoom]').addEventListener('click', function () { dlg.showModal(); });
    dlg.addEventListener('click', function (e) { if (e.target.tagName !== 'IMG') dlg.close(); });
  }
})();
