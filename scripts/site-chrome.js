/**
 * Menú y pie de página compartidos por todo el sitio.
 *
 * Los generadores del Blog lo usan directamente. Las páginas estáticas llevan
 * el mismo HTML pegado: después de cambiar algo aquí, corre
 *
 *   node scripts/site-chrome.js
 *
 * y se actualiza el menú y el pie en todas ellas (entre las marcas
 * <!-- MENU --> ... <!-- /MENU --> y <!-- PIE --> ... <!-- /PIE -->).
 */
const fs = require('fs');
const path = require('path');

const WHATSAPP = 'https://wa.me/525583939495';

const ICON = {
  chevron: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
};

const SERVICIOS = [
  ['google-ads', 'Google Ads', 'Gestion%20de%20Google%20Ads.html'],
  ['meta-ads', 'Meta Ads', 'Gestion%20de%20Meta%20Ads.html'],
  ['seo', 'SEO', 'Gestion%20de%20SEO.html'],
];

/**
 * @param {object} o
 * @param {string} o.root     '' en la raíz, '../' en blog/ y recursos/
 * @param {string} o.current  página activa: home, google-ads, meta-ads, seo, servicios, diagnostico, recursos, nosotros, blog
 * @param {boolean} o.dark    true si la portada es oscura (menú transparente con texto blanco arriba)
 */
function menu({ root = '', current = '', dark = false } = {}) {
  const home = current === 'home' ? '' : `${root}index.html`;
  const inicio = current === 'home' ? '#top' : home;
  const cur = (k) => (k === current ? ' aria-current="page"' : '');
  const enServicios = current === 'servicios' || SERVICIOS.some(([k]) => k === current);
  const links = [
    ['', 'Método', `${home}#metodo`],
    ['diagnostico', 'Diagnóstico', `${root}Servicio%20de%20Diagnostico.html`],
    ['', 'Caso real', `${home}#caso`],
    ['recursos', 'Recursos', `${root}recursos/index.html`],
    ['nosotros', 'Nosotros', `${root}Respaldo%20y%20sustento.html`],
    ['', 'FAQ', `${home}#faq`],
    ['blog', 'Blog', `${root}blog/index.html`],
  ];
  const agendar = `${root}Agendar%20Sesion.html`;
  return `<!-- MENU -->
<a href="#contenido" class="skip-link">Saltar al contenido</a>
<nav class="topnav${dark ? ' topnav--oscuro' : ''}" id="topnav" aria-label="Principal">
  <div class="nav-inner">
    <a href="${inicio}" class="logo" aria-label="CSeekers, inicio"><img class="logo-tinta" src="${root}assets/cseekers-logo-black.png" alt="" width="86" height="38"><img class="logo-luz" src="${root}assets/cseekers-logo-white.png" alt="" width="86" height="38"></a>
    <ul class="nav-links">
      <li class="has-sub${enServicios ? ' is-current' : ''}">
        <a href="${home}#servicios" aria-haspopup="true">Servicios ${ICON.chevron}</a>
        <ul class="subnav">
${SERVICIOS.map(([k, t, h]) => `          <li><a href="${root}${h}"${cur(k)}>${t}</a></li>`).join('\n')}
        </ul>
      </li>
${links.map(([k, t, h]) => `      <li><a href="${h}"${k ? cur(k) : ''}>${t}</a></li>`).join('\n')}
    </ul>
    <div class="nav-actions">
      <a href="${agendar}" class="nav-cta">Agendar sesión ${ICON.arrow}</a>
    </div>
    <button class="nav-burger" id="navBurger" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="mobileSheet">
      ${ICON.menu}
    </button>
  </div>
</nav>
<div class="sheet-backdrop" id="sheetBackdrop"></div>
<aside class="mobile-sheet on-dark" id="mobileSheet" role="dialog" aria-modal="true" aria-label="Menú" aria-hidden="true">
  <div class="sheet-head">
    <a href="${inicio}" class="logo" aria-label="CSeekers, inicio"><img src="${root}assets/cseekers-logo-white.png" alt="" width="86" height="38"></a>
    <button class="sheet-close" id="sheetClose" type="button" aria-label="Cerrar menú">
      ${ICON.close}
    </button>
  </div>
  <nav class="sheet-links" aria-label="Menú móvil">
    <a href="${home}#servicios">Servicios</a>
${SERVICIOS.map(([k, t, h]) => `    <a href="${root}${h}" class="sub"${cur(k)}>${t}</a>`).join('\n')}
${links.map(([k, t, h]) => `    <a href="${h}"${k ? cur(k) : ''}>${t}</a>`).join('\n')}
  </nav>
  <div class="sheet-ctas">
    <a href="${agendar}" class="nav-cta">Agendar sesión ${ICON.arrow}</a>
  </div>
</aside>
<!-- /MENU -->`;
}

function pie({ root = '' } = {}) {
  return `<!-- PIE -->
<footer class="site-footer on-dark">
  <div class="footer-inner">
    <div class="footer-brand">
      <a href="${root}index.html" class="footer-logo" aria-label="CSeekers, inicio"><img src="${root}assets/cseekers-logo-white.png" alt="" width="86" height="38" loading="lazy"></a>
      <p class="footer-tag">Consistency Seekers. Google Ads, Meta Ads y SEO optimizados al margen.</p>
    </div>
    <div>
      <h2>Servicios</h2>
      <ul>
${SERVICIOS.map(([, t, h]) => `        <li><a href="${root}${h}">${t}</a></li>`).join('\n')}
        <li><a href="${root}Servicio%20de%20Diagnostico.html">Diagnóstico</a></li>
      </ul>
    </div>
    <div>
      <h2>CSeekers</h2>
      <ul>
        <li><a href="${root}Respaldo%20y%20sustento.html">Nosotros</a></li>
        <li><a href="${root}recursos/index.html">Recursos</a></li>
        <li><a href="${root}blog/index.html">Blog</a></li>
      </ul>
    </div>
    <div>
      <h2>Contacto</h2>
      <ul>
        <li><a href="${root}Agendar%20Sesion.html">Agendar sesión</a></li>
        <li><a href="${WHATSAPP}" target="_blank" rel="noopener">WhatsApp</a></li>
      </ul>
    </div>
  </div>
  <div class="footer-copy"><span>© 2026 Consistency Seekers. Todos los derechos reservados.</span><a href="${root}Aviso%20de%20Privacidad.html">Aviso de privacidad</a></div>
</footer>
<!-- /PIE -->`;
}

/* Páginas estáticas que llevan el menú y el pie pegados */
const PAGINAS = {
  'index.html': { current: 'home', dark: true },
  'Gestion de Google Ads.html': { current: 'google-ads', dark: true },
  'Gestion de Meta Ads.html': { current: 'meta-ads', dark: true },
  'Gestion de SEO.html': { current: 'seo', dark: true },
  'Gestion de Anuncios y SEO.html': { current: 'servicios', dark: true },
  'Servicio de Diagnostico.html': { current: 'diagnostico', dark: true },
  'Cronograma Diagnostico.html': { current: 'diagnostico', dark: true },
  'Respaldo y sustento.html': { current: 'nosotros' },
  'Aviso de Privacidad.html': {},
  'recursos/index.html': { root: '../', current: 'recursos' },
  'recursos/listo-para-anunciar.html': { root: '../', current: 'recursos' },
  'recursos/meses-sin-intereses.html': { root: '../', current: 'recursos' },
  'recursos/precio-y-margen.html': { root: '../', current: 'recursos' },
  'recursos/seguimiento-y-no-show.html': { root: '../', current: 'recursos' },
  'recursos/venta-en-consulta.html': { root: '../', current: 'recursos' },
};

module.exports = { menu, pie, PAGINAS };

if (require.main === module) {
  const RAIZ = path.join(__dirname, '..');
  for (const [archivo, opciones] of Object.entries(PAGINAS)) {
    const ruta = path.join(RAIZ, archivo);
    const antes = fs.readFileSync(ruta, 'utf8');
    if (!/<!-- MENU -->/.test(antes) || !/<!-- PIE -->/.test(antes)) {
      console.error(`Faltan las marcas de menú o pie en ${archivo}`);
      process.exitCode = 1;
      continue;
    }
    const despues = antes
      .replace(/<!-- MENU -->[\s\S]*?<!-- \/MENU -->/, () => menu(opciones))
      .replace(/<!-- PIE -->[\s\S]*?<!-- \/PIE -->/, () => pie(opciones));
    if (despues !== antes) fs.writeFileSync(ruta, despues);
    console.log(`${despues === antes ? 'sin cambios ' : 'actualizado '} ${archivo}`);
  }
}
