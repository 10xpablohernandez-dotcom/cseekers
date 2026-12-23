/* CSeekers Recursos: calculadoras, ventanas de ayuda, escalera de valor y semáforo.
   Todo corre en el navegador; nada de lo que se escribe se envía.
   Los precios, márgenes y comisiones de las guías son de EJEMPLO. */
(function () {
  'use strict';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var money = function (n) { return '$' + Math.round(n).toLocaleString('es-MX'); };
  var num = function (n, d) { return n.toLocaleString('es-MX', { maximumFractionDigits: d === undefined ? 1 : d }); };
  var val = function (id) {
    var el = document.getElementById(id);
    var v = el ? parseFloat(el.value) : 0;
    return isFinite(v) && v > 0 ? v : 0;
  };
  var pct = function (id) { return Math.min(val(id), 100) / 100; };
  var set = function (id, text) { var el = document.getElementById(id); if (el) el.textContent = text; };
  var el = function (tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  };

  /* ---------- Escalera de valor ---------- */
  $$('#ladder button').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('#ladder button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      $('#ladderDetail').textContent = b.getAttribute('data-d');
    });
  });

  /* ---------- Ventanas de ayuda ---------- */
  $$('[data-open]').forEach(function (b) {
    var dlg = document.getElementById(b.getAttribute('data-open'));
    if (!dlg || !dlg.showModal) { b.hidden = true; return; }
    b.addEventListener('click', function () {
      dlg.showModal();
      $('.help-body', dlg).scrollTop = 0;
    });
    // Un clic sobre el fondo oscuro también la cierra.
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    $$('[data-close]', dlg).forEach(function (x) { x.addEventListener('click', function () { dlg.close(); }); });
  });

  /* ---------- CAC máximo ---------- */
  function calcCac() {
    if (!$('#calcCac')) return;
    var utilidad = val('cacTicket') * pct('cacMargen') * val('cacCompras');
    var cac = utilidad * pct('cacInv');
    var cita = cac * pct('cacAsiste') * pct('cacCierra');
    set('cacUtil', money(utilidad));
    set('cacMax', money(cac));
    set('cacCita', money(cita));
    set('cacLead', money(cita * pct('cacAgenda')));
  }

  /* ---------- Meses sin intereses ---------- */
  var plazo = 6;
  var PLAZOS = [3, 6, 9, 12];
  function msiRow(n) {
    var ticket = val('msiTicket');
    var iva = $('#msiIva').checked ? 1.16 : 1;
    var base = val('msiBase') / 100;
    var total = (base + val('msi' + n) / 100) * iva;
    var contado = $('#msiHoy').value === 'tarjeta' ? base * iva : 0;
    var costo = ticket * (1 - pct('msiMargen'));
    var utilContado = ticket * (1 - contado) - costo;
    var util = ticket * (1 - total) - costo;
    return {
      comision: ticket * total,
      recibes: ticket * (1 - total),
      utilContado: utilContado,
      util: util,
      mensual: Math.ceil(ticket / n),
      lista: total < 1 ? ticket * (1 - contado) / (1 - total) : 0
    };
  }
  function calcMsi() {
    if (!$('#calcMsi')) return;
    var r = msiRow(plazo);
    var ticket = val('msiTicket');
    set('msiComision', money(r.comision));
    set('msiRecibes', money(r.recibes));
    set('msiMensual', money(r.mensual));
    set('msiUtil', money(r.util));
    var extra = $('#msiExtra');
    var verdict = $('#msiVerdict');
    verdict.classList.remove('bad');
    if (ticket === 0) {
      extra.textContent = '0%';
      verdict.textContent = 'Escribe el precio de tu servicio para ver el resultado.';
    } else if (r.util <= 0) {
      extra.textContent = 'No alcanza';
      verdict.classList.add('bad');
      verdict.textContent = 'Con estos números, cada venta a ' + plazo + ' meses pierde dinero. Revisa precio, costos o usa un plazo más corto.';
    } else {
      var mas = Math.max(0, r.utilContado / r.util - 1) * 100;
      extra.textContent = '+' + num(mas, 0) + '%';
      verdict.textContent = 'Si todos tus compradores actuales pasaran a ' + plazo + ' meses, necesitarías ' + num(mas, 0) +
        '% más ventas para ganar lo mismo. Cada venta que consigues gracias a los meses te deja ' + money(r.util) + '.';
    }
    set('msiLista', r.lista ? money(r.lista) : 'No aplica');

    var body = $('#msiTable');
    body.textContent = '';
    PLAZOS.forEach(function (n) {
      var row = msiRow(n);
      var tr = el('tr', n === plazo ? 'on' : '');
      [n + ' meses', money(row.mensual), money(row.comision), money(row.recibes), money(row.util)].forEach(function (t) {
        tr.appendChild(el('td', '', t));
      });
      body.appendChild(tr);
    });
    set('adTotal', money(ticket));
    set('adMensual', money(r.mensual));
    $$('[data-plazo]').forEach(function (e) { e.textContent = plazo; });
  }

  /* ---------- No-show ---------- */
  function calcNoShow() {
    if (!$('#calcNs')) return;
    var citas = val('nsCitas');
    var perdidas = citas * pct('nsRate');
    var utilVenta = val('nsTicket') * pct('nsMargen');
    var ventas = perdidas * pct('nsCierre');
    var rec = Math.min(citas * pct('nsMejora'), perdidas);
    set('nsPerdidas', num(perdidas));
    set('nsVentas', num(ventas));
    set('nsUtil', money(ventas * utilVenta));
    set('nsRec', money(rec * pct('nsCierre') * utilVenta));
  }

  [['#calcCac', calcCac], ['#calcMsi', calcMsi], ['#calcNs', calcNoShow]].forEach(function (pair) {
    var box = $(pair[0]);
    if (!box) return;
    box.addEventListener('input', pair[1]);
    box.addEventListener('change', pair[1]);
  });
  $$('[data-set-plazo]').forEach(function (b) {
    b.addEventListener('click', function () {
      plazo = parseInt(b.getAttribute('data-set-plazo'), 10);
      $$('[data-set-plazo]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      calcMsi();
    });
  });

  /* ---------- Copiar mensajes ---------- */
  $$('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var text = $('[data-msj="' + b.getAttribute('data-copy') + '"]').textContent;
      var done = function (label) {
        b.textContent = label;
        setTimeout(function () { b.textContent = 'Copiar mensaje'; }, 1800);
      };
      if (!navigator.clipboard) { done('Selecciona y copia el texto'); return; }
      navigator.clipboard.writeText(text).then(
        function () { done('Copiado'); },
        function () { done('Selecciona y copia el texto'); }
      );
    });
  });

  /* ---------- Semáforo ---------- */
  var questions = $$('.q');
  if (questions.length) {
    var answers = {};
    var evaluate = function () {
      var done = Object.keys(answers).length;
      var score = 0, criticalMissing = false;
      var todo = $('#todo');
      todo.textContent = '';
      questions.forEach(function (q, i) {
        var a = answers[i];
        if (a === undefined) return;
        score += a;
        if (a === 2) return;
        if (q.hasAttribute('data-critico')) criticalMissing = true;
        var li = el('li');
        li.appendChild(el('span', '', q.getAttribute('data-tarea')));
        var link = el('a', 'inline', 'Ver guía');
        link.href = q.getAttribute('data-guia');
        li.appendChild(link);
        todo.appendChild(li);
      });
      var box = $('#result');
      if (done < questions.length) {
        box.removeAttribute('data-state');
        set('resTitle', 'Llevas ' + done + ' de ' + questions.length + ' respuestas');
        set('resText', 'Contesta todas para ver tu semáforo.');
        return;
      }
      var state = score < 10 ? 'rojo' : (score < 16 || criticalMissing ? 'amarillo' : 'verde');
      box.setAttribute('data-state', state);
      var copy = {
        rojo: ['Rojo: ordena antes de anunciar', 'Si anuncias hoy, llegarán personas a un proceso que todavía las pierde.'],
        amarillo: ['Amarillo: empieza con poco', 'Prueba con un presupuesto pequeño mientras resuelves los pendientes.'],
        verde: ['Verde: puedes empezar', 'Tienes lo básico para anunciarte y aprender de los resultados.']
      }[state];
      set('resTitle', copy[0]);
      set('resText', score + ' de ' + questions.length * 2 + ' puntos. ' + copy[1]);
    };
    questions.forEach(function (q, i) {
      $$('button', q).forEach(function (b) {
        b.addEventListener('click', function () {
          answers[i] = parseInt(b.getAttribute('data-v'), 10);
          $$('button', q).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
          evaluate();
        });
      });
    });
    evaluate();
  }

  /* ---------- Progreso de lectura e índice lateral ---------- */
  var bar = $('#progress');
  var links = $$('.toc a');
  var sections = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
  var onScroll = function () {
    if (bar) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (max > 0 ? Math.min(100, window.scrollY / max * 100) : 0) + '%';
    }
    var current = 0;
    sections.forEach(function (s, i) { if (s && s.getBoundingClientRect().top < 140) current = i; });
    links.forEach(function (a, i) { a.classList.toggle('on', i === current); });
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  calcCac();
  calcMsi();
  calcNoShow();
  onScroll();
})();
