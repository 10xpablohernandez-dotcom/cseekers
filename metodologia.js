/* CSeekers · Páginas de metodología: proceso interactivo y calculadoras */
(function () {
  var pesos = function (v) { return (v < 0 ? '−$' : '$') + Math.abs(Math.round(v)).toLocaleString('es-MX'); };

  /* ---------- El proceso: cada botón muestra otro escenario ---------- */
  document.querySelectorAll('.esc').forEach(function (grupo) {
    var botones = grupo.querySelectorAll('button');
    var pasos = grupo.parentNode.querySelectorAll('.paso');
    var lee = grupo.parentNode.querySelector('.proceso-lee');
    /* Cada barra compara su paso con el mejor escenario de ese mismo paso */
    var topes = [0, 0, 0, 0];
    botones.forEach(function (b) { b.dataset.n.split(',').forEach(function (v, i) { topes[i] = Math.max(topes[i], Number(v)); }); });
    function mostrar(b) {
      var n = b.dataset.n.split(',').map(Number);
      botones.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      pasos.forEach(function (p, i) {
        var alto = n[i] / topes[i] * 100;
        p.querySelector('.n').textContent = n[i].toLocaleString('es-MX');
        var barra = p.querySelector('.paso-barra i');
        barra.style.height = alto + '%';
        barra.style.setProperty('--w', alto + '%');
      });
      lee.textContent = b.dataset.lee;
    }
    botones.forEach(function (b) { b.addEventListener('click', function () { mostrar(b); }); });
    mostrar(grupo.querySelector('[aria-pressed="true"]'));
  });

  /* ---------- Calculadoras ---------- */
  var form = document.getElementById('cuenta');
  if (!form) return;
  var val = function (id) { var n = parseFloat(document.getElementById(id).value); return isFinite(n) && n > 0 ? n : 0; };
  var pon = function (id, texto, mal) {
    var el = document.getElementById(id);
    el.textContent = texto;
    el.classList.toggle('mal', Boolean(mal));
  };
  var lee = document.getElementById('rLee');

  function servicios() {
    var max = val('cPrecio') - val('cCosto') - val('cQueda');
    var n = ['cContactos', 'cCalifican', 'cCotizas', 'cClientes'].map(val);
    var enOrden = n[0] >= n[1] && n[1] >= n[2] && n[2] >= n[3];
    var sirve = max > 0 && enOrden && n[3] > 0;
    pon('rCliente', pesos(max), max <= 0);
    pon('rContacto', sirve ? pesos(max * n[3] / n[0]) : 'Sin dato');
    pon('rPresupuesto', sirve ? pesos(max * n[3]) : 'Sin dato');
    pon('rMes', enOrden ? pesos(val('cQueda') * n[3]) : 'Sin dato');
    if (max <= 0) lee.textContent = 'Con estos números no queda dinero para conseguir clientes. Antes de anunciar conviene revisar el precio, el costo o lo que esperas que te quede.';
    else if (!enOrden) lee.textContent = 'Revisa tu mes: cada paso debe ser igual o menor que el anterior.';
    else if (!n[3]) lee.textContent = 'Escribe cuántos contratan al mes para saber cuánto puedes pagar por cada contacto.';
    else lee.textContent = 'Hoy contrata 1 de cada ' + (Math.round(n[0] / n[3] * 10) / 10).toLocaleString('es-MX') + ' contactos. Si más contactos cierran, puedes pagar más por cada uno y crecer más rápido.';
  }

  function tiendas() {
    var antes = val('cPrecio') - val('cProducto') - val('cEnvio') - val('cComision') - val('cDevol');
    var hoy = val('cPublicidad');
    var max = antes - val('cQueda');
    var sirve = max > 0;
    pon('rMax', pesos(max), !sirve);
    pon('rHoy', pesos(antes - hoy), antes - hoy < 0);
    pon('rRoas', sirve ? (Math.ceil(val('cPrecio') / max * 10) / 10).toLocaleString('es-MX') : 'Sin dato');
    pon('rPresupuesto', sirve ? pesos(max * val('cVentas')) : 'Sin dato');
    if (!sirve) lee.textContent = 'Con estos números no queda dinero para publicidad. Antes de anunciar conviene revisar el precio, los costos o lo que esperas que te quede.';
    else if (hoy > max) lee.textContent = 'Hoy pagas ' + pesos(hoy) + ' de publicidad por venta y tu máximo es ' + pesos(max) + '. Vender más así te aleja de lo que quieres ganar.';
    else lee.textContent = 'Hoy pagas ' + pesos(hoy) + ' de publicidad por venta y tu máximo es ' + pesos(max) + '. Tienes espacio para invertir más.';
  }

  var calcular = form.dataset.tipo === 'servicios' ? servicios : tiendas;
  form.addEventListener('input', calcular);
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  calcular();
})();
