/* CSeekers: comportamiento del menú (estado al hacer scroll y panel móvil) */
(function () {
  var nav = document.getElementById('topnav');
  if (nav) {
    var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 12); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  var burger = document.getElementById('navBurger');
  var closeBtn = document.getElementById('sheetClose');
  var backdrop = document.getElementById('sheetBackdrop');
  var sheet = document.getElementById('mobileSheet');
  if (!burger || !sheet) return;

  function setSheet(open) {
    document.body.classList.toggle('sheet-open', open);
    sheet.setAttribute('aria-hidden', String(!open));
  }
  burger.addEventListener('click', function () { setSheet(true); });
  if (closeBtn) closeBtn.addEventListener('click', function () { setSheet(false); });
  if (backdrop) backdrop.addEventListener('click', function () { setSheet(false); });
  sheet.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { setSheet(false); });
  });
})();
