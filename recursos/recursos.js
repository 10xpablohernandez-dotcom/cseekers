/* CSeekers Recursos: ejemplos por giro, calculadoras y semáforo.
   Todo corre en el navegador; nada de lo que se escribe se envía.
   Los precios, márgenes y comisiones de este archivo son de EJEMPLO. */
(function () {
  'use strict';

  var GIROS = {
    dentista: {
      nombre: 'Consultorio dental',
      cliente: 'paciente',
      servicio: 'ortodoncia con alineadores',
      ticket: 28000, margen: 55, citas: 40, noshow: 30, cierre: 35,
      escalera: [
        { k: 'Gancho', n: 'Valoración y limpieza', p: 600, d: 'Puerta de entrada de bajo riesgo. Su trabajo no es dar utilidad: es que la persona llegue, te conozca y reciba un diagnóstico claro.' },
        { k: 'Principal', n: 'Ortodoncia con alineadores', p: 28000, d: 'El servicio que sostiene el negocio. Aquí es donde pagar a meses cambia la conversación.' },
        { k: 'Premium', n: 'Rehabilitación o diseño de sonrisa', p: 45000, d: 'Para quien quiere resolver todo en un solo plan. También sirve de ancla: hace que el principal se vea alcanzable.' },
        { k: 'Recurrencia', n: 'Limpieza y revisión semestral', p: 900, d: 'Mantiene la relación, genera referidos y hace que el costo de haber conseguido al paciente se pague varias veces.' }
      ],
      gancho: 'valoración',
      preguntas: ['¿Qué te hizo agendar justo ahora?', '¿Qué te molesta hoy al sonreír o al masticar?', '¿Ya intentaste algún tratamiento antes? ¿Qué pasó?', '¿Para cuándo te gustaría ver el cambio?', '¿Alguien más participa en la decisión?'],
      msj: {
        primero: 'Hola, [nombre]. Soy [tu nombre], de [consultorio]. Vi que te interesa la valoración. Para apartarte el horario correcto: ¿buscas revisar alineación, dolor o una limpieza? Tengo espacio el [día 1] a las [hora] o el [día 2] a las [hora]. ¿Cuál te acomoda?',
        confirma: 'Listo, [nombre]. Tu valoración quedó el [día] a las [hora] en [dirección con mapa].\nIncluye: revisión, fotos y explicación de opciones con precios.\nSi necesitas moverla, respóndeme aquí y la cambiamos.',
        dia: 'Hola, [nombre]. Mañana a las [hora] te esperamos para tu valoración. ¿Confirmas con un "sí"? Si ya no puedes, dime y le doy el espacio a otra persona.',
        horas: '[nombre], nos vemos hoy a las [hora]. Estamos en [referencia]. Si vienes en auto, [dato de estacionamiento].',
        falta: 'Hola, [nombre]. Te esperamos hoy y no alcanzaste a llegar, no pasa nada. ¿Te aparto el [día 1] a las [hora] o prefieres el [día 2]?',
        despues: 'Hola, [nombre]. Te comparto el resumen de lo que vimos: [hallazgo], opción recomendada [plan], total $[precio] o desde $[mensualidad] a [plazo] meses sin intereses con tarjetas participantes. ¿Qué duda te quedó?'
      },
      objeciones: [
        ['"Está caro"', 'Entiendo. ¿Caro comparado con qué? Si es por el pago de una sola vez, podemos verlo a meses. Si es porque no está claro qué incluye, repasemos el plan punto por punto.'],
        ['"Lo voy a pensar"', 'Claro. Para que lo pienses con la información completa, ¿qué es lo que te falta resolver: el precio, el tiempo de tratamiento o si va a funcionar en tu caso?'],
        ['"Lo platico con mi pareja"', 'Muy bien. Te mando un resumen de una página para que lo vean juntos. ¿Te parece si el jueves te escribo para resolver las dudas de los dos?'],
        ['"Vi uno más barato"', 'Puede ser. Antes de comparar, revisa que incluya lo mismo: estudios, número de revisiones, retenedores y quién te atiende.']
      ],
      ad: { antes: 'Ortodoncia con alineadores', antesSub: 'Agenda tu cita.' }
    },
    nutricion: {
      nombre: 'Consulta de nutrición',
      cliente: 'paciente',
      servicio: 'programa de acompañamiento de 6 meses',
      ticket: 12000, margen: 70, citas: 50, noshow: 30, cierre: 30,
      escalera: [
        { k: 'Gancho', n: 'Consulta inicial con composición corporal', p: 700, d: 'Da un diagnóstico útil por sí solo. La persona sale sabiendo dónde está y qué seguiría.' },
        { k: 'Principal', n: 'Programa de 3 meses', p: 6900, d: 'Un proceso con principio y fin, con sesiones ya programadas. Se vende un acompañamiento, no consultas sueltas.' },
        { k: 'Premium', n: 'Programa de 6 meses con seguimiento', p: 12000, d: 'Más tiempo y más contacto entre sesiones. Con meses sin intereses, la mensualidad puede quedar cerca de lo que ya paga por una consulta.' },
        { k: 'Recurrencia', n: 'Seguimiento mensual', p: 900, d: 'Para conservar resultados. Es el ingreso que te permite invertir con calma en conseguir pacientes nuevos.' }
      ],
      gancho: 'consulta inicial',
      preguntas: ['¿Qué te hizo buscar ayuda en este momento?', '¿Qué has intentado antes y por qué lo dejaste?', '¿Cómo es un día normal tuyo: horarios, comidas, trabajo?', '¿Cómo sabrías en seis meses que valió la pena?', '¿Qué te preocupa de empezar?'],
      msj: {
        primero: 'Hola, [nombre]. Soy [tu nombre], nutrióloga o nutriólogo en [consultorio]. Para preparar tu consulta: ¿cuál es tu objetivo principal? Tengo espacio el [día 1] a las [hora] o el [día 2] a las [hora].',
        confirma: 'Listo, [nombre]. Tu consulta inicial quedó el [día] a las [hora].\nTrae, si tienes, estudios recientes y ven con ropa ligera para la medición.\nSi necesitas moverla, respóndeme aquí.',
        dia: 'Hola, [nombre]. Mañana a las [hora] es tu consulta. ¿Confirmas con un "sí"? Si se te complicó, la movemos sin problema.',
        horas: '[nombre], nos vemos hoy a las [hora]. Aquí va la ubicación: [mapa]. Si es en línea, este es tu enlace: [enlace].',
        falta: 'Hola, [nombre]. Hoy no coincidimos. Tu objetivo sigue ahí cuando quieras retomarlo: ¿te acomoda el [día 1] o el [día 2]?',
        despues: 'Hola, [nombre]. Te resumo tu punto de partida: [dato], meta realista [meta] y el plan que te propongo: [programa], total $[precio] o desde $[mensualidad] a [plazo] meses sin intereses con tarjetas participantes. ¿Qué duda tienes?'
      },
      objeciones: [
        ['"Está caro"', 'Te entiendo. Hagamos la cuenta por mes y veamos qué incluye cada uno. Si aun así no te acomoda, el programa de 3 meses es una buena forma de empezar.'],
        ['"Ya he intentado de todo"', 'Y es frustrante. ¿En qué momento se rompió las veces anteriores? El plan se diseña justo alrededor de ese momento.'],
        ['"Empiezo el próximo mes"', 'Claro. ¿Qué va a ser distinto el próximo mes? Si no cambia nada, podemos empezar ligero ahora con dos hábitos.'],
        ['"Solo quiero la dieta"', 'Puedo darte un plan de alimentación, pero lo que cambia el resultado son los ajustes. Te explico la diferencia y eliges con calma.']
      ],
      ad: { antes: 'Programa de nutrición de 6 meses', antesSub: 'Escríbenos para informes.' }
    },
    mantenimiento: {
      nombre: 'Mantenimiento de casas y edificios',
      cliente: 'cliente',
      servicio: 'impermeabilización y mantenimiento',
      ticket: 24000, margen: 35, citas: 30, noshow: 20, cierre: 30,
      escalera: [
        { k: 'Gancho', n: 'Levantamiento y diagnóstico del inmueble', p: 900, d: 'Se puede abonar al trabajo. Filtra curiosos y te da la información para cotizar bien.' },
        { k: 'Principal', n: 'Impermeabilización', p: 24000, d: 'El trabajo que el cliente ya sabe que necesita. Suele decidirse rápido cuando hay un problema visible.' },
        { k: 'Premium', n: 'Póliza anual de mantenimiento', p: 60000, d: 'Para administraciones y empresas. Convierte urgencias sueltas en un ingreso previsible.' },
        { k: 'Recurrencia', n: 'Visita preventiva trimestral', p: 1800, d: 'Mantiene la relación y detecta el siguiente trabajo antes de que el cliente busque a alguien más.' }
      ],
      gancho: 'visita de diagnóstico',
      preguntas: ['¿Qué problema detonó la llamada y desde cuándo ocurre?', '¿Qué pasa si no se resuelve antes de la temporada de lluvias?', '¿Quién autoriza el gasto y cómo lo aprueban?', '¿Han tenido una mala experiencia con otro proveedor?', '¿Necesitan factura, orden de compra o pago por avances?'],
      msj: {
        primero: 'Hola, [nombre]. Soy [tu nombre], de [empresa]. ¿El trabajo es en casa, edificio o local, y qué está pasando? Si me mandas 2 o 3 fotos, te digo qué revisar. Puedo visitarte el [día 1] a las [hora] o el [día 2].',
        confirma: 'Listo, [nombre]. Visita de diagnóstico el [día] a las [hora] en [dirección].\nRevisamos [área] y te entregamos cotización con alcance y garantía por escrito.\n¿Quién nos recibe?',
        dia: 'Hola, [nombre]. Mañana a las [hora] pasa [nombre del técnico] a revisar. ¿Confirmas acceso al inmueble? Si hay que mover la hora, avísame hoy.',
        horas: '[nombre], [nombre del técnico] va en camino y llega cerca de las [hora]. Viene identificado.',
        falta: 'Hola, [nombre]. Hoy no pudimos entrar para la revisión. ¿La reprogramamos el [día 1] o el [día 2]? Antes de las lluvias tenemos más margen de agenda.',
        despues: 'Hola, [nombre]. Va la cotización: alcance [resumen], garantía [plazo], total $[precio]. Puedes pagar con anticipo y avances, o a [plazo] meses sin intereses con tarjetas participantes. ¿Quién más necesita verla?'
      },
      objeciones: [
        ['"Me cotizaron más barato"', 'Comparemos el alcance: preparación de la superficie, marca y capas del material, garantía por escrito y quién responde si hay filtración.'],
        ['"Tiene que aprobarlo el comité"', 'Perfecto. Te preparo una hoja con el problema, las fotos, dos opciones y la forma de pago para que la presentes. ¿Cuándo sesionan?'],
        ['"No hay presupuesto ahorita"', 'Podemos resolver primero lo urgente y programar el resto, o repartir el pago por avances. ¿Qué daño no puede esperar?'],
        ['"Solo arregla la filtración"', 'Podemos hacerlo. Te muestro en las fotos por qué el origen está más arriba y lo que pasaría con un parche, y tú decides.']
      ],
      ad: { antes: 'Impermeabilización para casas y edificios', antesSub: 'Pide tu cotización.' }
    }
  };

  var KEY = 'cs-recursos-giro';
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
  var fill = function (id, v) { var el = document.getElementById(id); if (el) el.value = v; };
  var el = function (tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  };

  function readGiro() {
    var fromUrl = new URLSearchParams(location.search).get('giro');
    if (GIROS[fromUrl]) return fromUrl;
    try { var s = localStorage.getItem(KEY); if (GIROS[s]) return s; } catch (e) { /* sin almacenamiento */ }
    return 'dentista';
  }
  var giro = readGiro();
  var g = function () { return GIROS[giro]; };

  /* ---------- Escalera de valor ---------- */
  var step = 1;
  function renderLadder() {
    var box = $('#ladder');
    if (!box) return;
    box.textContent = '';
    g().escalera.forEach(function (s, i) {
      var b = el('button');
      b.type = 'button';
      b.setAttribute('aria-pressed', String(i === step));
      b.appendChild(el('span', 'k', s.k));
      b.appendChild(el('span', 'n', s.n));
      b.appendChild(el('span', 'v', money(s.p)));
      b.addEventListener('click', function () { step = i; renderLadder(); });
      box.appendChild(b);
    });
    var detail = $('#ladderDetail');
    detail.textContent = '';
    detail.appendChild(el('p', '', g().escalera[step].d));
  }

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
        '% más ventas para ganar lo mismo. Cada venta que no habría ocurrido sin meses te deja ' + money(r.util) + '.';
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

  /* ---------- Mensajes, preguntas y objeciones ---------- */
  function renderTexts() {
    $$('[data-msj]').forEach(function (b) { b.textContent = g().msj[b.getAttribute('data-msj')]; });
    $$('[data-g]').forEach(function (e) { e.textContent = g()[e.getAttribute('data-g')]; });
    var q = $('#preguntas');
    if (q) {
      q.textContent = '';
      g().preguntas.forEach(function (t) { q.appendChild(el('li', '', t)); });
    }
    var o = $('#objeciones');
    if (o) {
      o.textContent = '';
      g().objeciones.forEach(function (pair) {
        var d = el('details', 'acc');
        d.appendChild(el('summary', '', pair[0]));
        var body = el('div', 'acc-body');
        body.appendChild(el('p', '', pair[1]));
        d.appendChild(body);
        o.appendChild(d);
      });
    }
    var opts = $('#opciones');
    if (opts) {
      opts.textContent = '';
      var e = g().escalera;
      [['Para empezar', e[1], 'Lo necesario para resolver el problema principal.'],
       ['La que recomiendo', e[2], 'La opción completa, con la mensualidad a la vista.'],
       ['Para mantener', e[3], 'El siguiente paso después de terminar.']].forEach(function (o3) {
        var c = el('div', 'card');
        c.appendChild(el('span', 'k', o3[0]));
        c.appendChild(el('strong', '', o3[1].n));
        c.appendChild(el('p', '', money(o3[1].p) + '. ' + o3[2]));
        opts.appendChild(c);
      });
    }
    set('adAntes', g().ad.antes);
    set('adAntesSub', g().ad.antesSub);
    set('adDespues', g().ad.antes);
  }

  /* ---------- Cambio de giro ---------- */
  function loadDefaults() {
    var d = g();
    fill('cacTicket', d.ticket); fill('cacMargen', d.margen); fill('cacAsiste', 100 - d.noshow); fill('cacCierra', d.cierre);
    fill('msiTicket', d.ticket); fill('msiMargen', d.margen);
    fill('nsCitas', d.citas); fill('nsRate', d.noshow); fill('nsCierre', d.cierre); fill('nsTicket', d.ticket); fill('nsMargen', d.margen);
  }
  function renderAll() {
    $$('[data-giro]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-giro') === giro)); });
    loadDefaults();
    renderTexts();
    renderLadder();
    calcCac();
    calcMsi();
    calcNoShow();
  }
  $$('[data-giro]').forEach(function (b) {
    b.addEventListener('click', function () {
      giro = b.getAttribute('data-giro');
      try { localStorage.setItem(KEY, giro); } catch (e) { /* sin almacenamiento */ }
      var url = new URL(location.href);
      if (url.searchParams.has('giro')) { url.searchParams.set('giro', giro); history.replaceState(null, '', url); }
      renderAll();
    });
  });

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
        rojo: ['Rojo: ordena antes de anunciar', 'Encender pauta hoy mandaría personas a un proceso que todavía las pierde.'],
        amarillo: ['Amarillo: puedes probar con poco', 'Arranca con un presupuesto de prueba mientras resuelves los pendientes.'],
        verde: ['Verde: listo para encender', 'Tienes lo básico para invertir y aprender de los resultados.']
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

  renderAll();
  onScroll();
})();
