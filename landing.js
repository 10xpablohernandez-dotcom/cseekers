/* CSeekers · Comportamiento de las páginas de servicio y del inicio:
   aparición, pestañas, preguntas frecuentes, contadores y gráficas. */
(function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Corre fn(elemento) una sola vez, cuando el elemento entra en pantalla */
  function alEntrar(els, opciones, fn) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        fn(e.target);
      });
    }, opciones);
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Aparición ---------- */
  alEntrar(document.querySelectorAll('.reveal'), { threshold: 0.08, rootMargin: '0px 0px -6% 0px' }, function (el) { el.classList.add('in'); });

  /* ---------- Pestañas (cada grupo por separado) ---------- */
  document.querySelectorAll('[role="tablist"]').forEach(function (lista) {
    var tabs = Array.prototype.slice.call(lista.querySelectorAll('[role="tab"]'));
    function activar(tab, foco) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.classList.toggle('active', on);
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).classList.toggle('active', on);
      });
      if (foco) tab.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { activar(t); });
      t.addEventListener('keydown', function (e) {
        var salto = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (!salto) return;
        e.preventDefault();
        activar(tabs[(i + salto + tabs.length) % tabs.length], true);
      });
    });
  });

  /* ---------- Preguntas frecuentes (una abierta a la vez) ---------- */
  var faq = Array.prototype.slice.call(document.querySelectorAll('.faq-item'));
  function abrir(item, on) {
    item.classList.toggle('open', on);
    item.querySelector('.faq-q').setAttribute('aria-expanded', String(on));
  }
  faq.forEach(function (item) {
    item.querySelector('.faq-q').addEventListener('click', function () {
      var on = !item.classList.contains('open');
      faq.forEach(function (otro) { abrir(otro, otro === item && on); });
    });
  });

  /* ---------- Contadores ---------- */
  function contar(el) {
    var meta = parseFloat(el.dataset.target);
    var dec = parseInt(el.dataset.decimals || '0', 10);
    var pre = el.dataset.prefix || '';
    var suf = el.dataset.suffix || '';
    function fmt(v) { return pre + v.toLocaleString('es-MX', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf; }
    function fin() { el.textContent = fmt(meta); if (el.dataset.ok) el.classList.add('ok'); }
    if (reduced) { fin(); return; }
    var t0 = performance.now();
    (function cuadro(ahora) {
      var p = Math.min(1, Math.max(0, (ahora - t0) / 1200));
      el.textContent = fmt(meta * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(cuadro); else fin();
    })(t0);
  }
  alEntrar(document.querySelectorAll('[data-target]'), { threshold: 0.6 }, contar);

  /* ---------- La venta que se va en costos ----------
     data-venta: lo que se cobra. data-costos: los costos, en el orden de la lista. */
  document.querySelectorAll('.mech-stage').forEach(function (stage) {
    var VENTA = Number(stage.dataset.venta || 1000);
    var COSTOS = (stage.dataset.costos || '450,120,85,135,250').split(',').map(Number);
    var segs = stage.querySelectorAll('.bar-roas .seg.cost');
    var rest = stage.querySelector('.bar-roas .seg.rest');
    var queda = stage.querySelector('.bar-roas-title .rem');
    var items = stage.querySelectorAll('.mech-costs li');
    var contrib = stage.querySelector('.mech-contrib');
    var veredicto = stage.querySelector('.mech-verdict');
    var pesos = function (v) { return v < 0 ? '−$' + Math.abs(v).toLocaleString('es-MX') : '$' + v.toLocaleString('es-MX'); };
    var paso = function (n) {
      var r = VENTA;
      COSTOS.forEach(function (c, i) {
        var ido = i < n;
        if (segs[i]) segs[i].classList.toggle('gone', ido);
        if (items[i]) items[i].classList.toggle('on', ido);
        if (ido) r -= c;
      });
      if (queda) { queda.textContent = 'QUEDA: ' + pesos(r); queda.classList.toggle('neg', r < 0); }
      if (rest) rest.classList.toggle('neg', r < 0);
      var final = n >= COSTOS.length;
      if (contrib) contrib.classList.toggle('show', final);
      if (veredicto) veredicto.classList.toggle('show', final);
    };
    if (reduced) paso(COSTOS.length);
    else alEntrar([stage], { threshold: 0.35 }, function () {
      var n = 0;
      var t = setInterval(function () { paso(++n); if (n >= COSTOS.length) clearInterval(t); }, 650);
    });
  });

  /* ---------- El camino: los pasos se encienden en orden ---------- */
  alEntrar(document.querySelectorAll('.path'), { threshold: 0.25 }, function (path) {
    path.classList.add('in');
    path.querySelectorAll('.path-node').forEach(function (n, i) {
      setTimeout(function () { n.classList.add('lit'); if (i === 0) n.classList.add('hot'); }, reduced ? 0 : 400 + i * 350);
    });
  });

  /* ---------- Valor por separado: filas y luego el tachado ---------- */
  alEntrar(document.querySelectorAll('#stack'), { threshold: 0.3 }, function (stack) {
    stack.querySelectorAll('.stack-row').forEach(function (r, i) {
      setTimeout(function () {
        r.classList.add('shown');
        if (r.classList.contains('total')) setTimeout(function () { r.classList.add('struck'); }, reduced ? 0 : 400);
      }, reduced ? 0 : i * 160);
    });
  });
})();
