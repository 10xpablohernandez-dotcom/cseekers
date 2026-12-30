/* CSeekers · Confirmación de sesión: lista para prepararse.
   El estado vive solo en memoria. */
(function () {
  var items = document.querySelectorAll('.check-item');
  var contador = document.getElementById('prepCount');
  var listo = document.getElementById('prepDone');

  function actualizar() {
    var hechos = document.querySelectorAll('.check-item.done').length;
    if (contador) contador.textContent = hechos + '/' + items.length;
    if (listo) listo.classList.toggle('show', hechos === items.length);
  }
  items.forEach(function (item) {
    item.addEventListener('click', function () {
      item.setAttribute('aria-checked', String(item.classList.toggle('done')));
      actualizar();
    });
    item.addEventListener('keydown', function (e) {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); item.click(); }
    });
  });
  actualizar();
})();
