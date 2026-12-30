/* CSeekers · Menú: estado al hacer scroll y panel móvil accesible */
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

  function setSheet(open, devolverFoco) {
    document.body.classList.toggle('sheet-open', open);
    sheet.setAttribute('aria-hidden', String(!open));
    burger.setAttribute('aria-expanded', String(open));
    if (open && closeBtn) setTimeout(function () { closeBtn.focus(); }, 60);
    else if (devolverFoco) burger.focus();
  }
  burger.addEventListener('click', function () { setSheet(true); });
  if (closeBtn) closeBtn.addEventListener('click', function () { setSheet(false, true); });
  if (backdrop) backdrop.addEventListener('click', function () { setSheet(false, true); });
  sheet.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { setSheet(false); });
  });

  document.addEventListener('keydown', function (e) {
    if (!document.body.classList.contains('sheet-open')) return;
    if (e.key === 'Escape') { setSheet(false, true); return; }
    if (e.key !== 'Tab') return;
    /* El foco se queda dentro del panel mientras está abierto */
    var f = sheet.querySelectorAll('a[href], button');
    var primero = f[0], ultimo = f[f.length - 1];
    if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); ultimo.focus(); }
    else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus(); }
  });

  /* Si la ventana crece hasta mostrar el menú completo, el panel se cierra */
  window.matchMedia('(min-width: 1041px)').addEventListener('change', function (m) { if (m.matches) setSheet(false); });
})();
