/* CSeekers · Blog: marca en el índice lateral la sección que se está leyendo */
(function () {
  var enlaces = Array.prototype.slice.call(document.querySelectorAll('.post-toc a'));
  var titulos = enlaces.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
  if (!enlaces.length) return;
  var pendiente = false;
  function marcar() {
    pendiente = false;
    var actual = -1;
    titulos.forEach(function (t, i) { if (t && t.getBoundingClientRect().top < 160) actual = i; });
    enlaces.forEach(function (a, i) {
      if (i === actual) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', function () {
    if (!pendiente) { pendiente = true; requestAnimationFrame(marcar); }
  }, { passive: true });
  marcar();
})();
