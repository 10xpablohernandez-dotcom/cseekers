/* CSeekers · Cronograma del Diagnóstico: animaciones propias de la página.
   Menú, aparición, contadores y preguntas viven en nav.js y landing.js */
(function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function alEntrar(els, umbral, fn) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); fn(e.target); } });
    }, { threshold: umbral });
    els.forEach(function (el) { io.observe(el); });
  }

  /* Tachado de "16 semanas" */
  alEntrar(document.querySelectorAll('.strike16'), 0.4, function (el) { el.classList.add('in'); });

  /* Línea del día 0 al 10: avanza con el scroll y enciende cada día */
  var tl = document.querySelector('.tl-wrap');
  var fill = document.querySelector('.tl-fill');
  if (tl && fill) {
    if (reduced) fill.style.height = '100%';
    else {
      var avanzar = function () {
        var r = tl.getBoundingClientRect();
        var p = Math.min(1, Math.max(0, (window.innerHeight * 0.62 - r.top) / r.height));
        fill.style.height = (p * 100) + '%';
      };
      window.addEventListener('scroll', avanzar, { passive: true });
      avanzar();
    }
    alEntrar(document.querySelectorAll('.tl-item'), reduced ? 0 : 0.35, function (el) { el.classList.add('lit'); });
  }

  /* Relojes de 45, 20 y 60 minutos sobre una hora */
  var C = 2 * Math.PI * 26; /* r = 26 */
  var rings = document.querySelectorAll('.ring-fill');
  function lleno(r) { return C * (1 - Math.min(1, parseFloat(r.dataset.mins) / 60)); }
  rings.forEach(function (r) {
    r.style.strokeDasharray = C;
    r.style.strokeDashoffset = reduced ? lleno(r) : C;
  });
  if (!reduced) alEntrar(rings, 0.5, function (r) { r.style.strokeDashoffset = lleno(r); });
})();
