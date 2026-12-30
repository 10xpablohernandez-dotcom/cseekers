#!/usr/bin/env node
/**
 * Último paso del build: direcciones cortas y favicon.
 *
 * Trabaja solo sobre /dist (lo que se publica). Los archivos del proyecto
 * conservan su nombre y los enlaces se siguen escribiendo igual que siempre,
 * por ejemplo href="Agendar Sesion.html". Aquí se convierten en /agendar.
 *
 *  1. Renombra las páginas de NOMBRES (las demás solo pierden el .html).
 *  2. Reescribe enlaces, canonical, og:url, datos estructurados y sitemap.
 *  3. Agrega el favicon a todas las páginas.
 *  4. Revisa que ningún enlace interno quede roto; si hay uno, el build falla
 *     y se queda publicada la versión anterior.
 *
 * Quitar el .html y redirigir las direcciones viejas lo hace vercel.json
 * (cleanUrls y redirects). Si agregas una página a NOMBRES, agrega también su
 * redirección allá: el paso 4 avisa si falta.
 */
const fs = require('fs');
const path = require('path');

const RAIZ = path.resolve(__dirname, '..');
const DIST = path.resolve(process.env.OUTPUT_DIR || 'dist');
const ORIGEN = 'https://www.cseekers.com';

/* archivo -> dirección */
const NOMBRES = {
  'Agendar Sesion.html': 'agendar',
  'Aviso de Privacidad.html': 'aviso-de-privacidad',
  'Confirmacion Diagnostico.html': 'confirmacion',
  'Cronograma Diagnostico.html': 'cronograma-diagnostico',
  'Gestion de Anuncios y SEO.html': 'anuncios-y-seo',
  'Gestion de Google Ads.html': 'google-ads',
  'Gestion de Meta Ads.html': 'meta-ads',
  'Gestion de SEO.html': 'seo',
  'Respaldo y sustento.html': 'nosotros',
  'Servicio de Diagnostico.html': 'diagnostico',
};

const FAVICON = `<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">`;

const errores = [];

/* "/Agendar Sesion.html" -> "/agendar", "/blog/index.html" -> "/blog" */
function limpia(ruta) {
  let r = decodeURIComponent(ruta);
  if (NOMBRES[r.slice(1)]) return '/' + NOMBRES[r.slice(1)];
  if (r.endsWith('.html')) r = r.slice(0, -5).replace(/(^|\/)index$/, '$1');
  if (r.length > 1) r = r.replace(/\/$/, '');
  return encodeURI(r) || '/';
}

/* Convierte un enlace escrito en la página `rel` a su dirección final */
function enlace(valor, rel) {
  if (!valor || /^(#|\/\/|data:|mailto:|tel:|javascript:)/i.test(valor)) return valor;
  const externo = /^[a-z]+:/i.test(valor);
  if (externo && !valor.startsWith(ORIGEN)) return valor;
  const u = new URL(valor, `${ORIGEN}/${encodeURI(rel)}`);
  return (externo ? ORIGEN : '') + limpia(u.pathname) + u.search + u.hash;
}

function archivos(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const abs = path.join(dir, e.name);
    return e.isDirectory() ? archivos(abs) : [abs];
  });
}

const relativo = (abs) => path.relative(DIST, abs).split(path.sep).join('/');
const absolutas = (texto) => texto.replace(/https:\/\/www\.cseekers\.com\/[^"'<>\s\\]*/g, (u) => enlace(u, ''));

const paginas = archivos(DIST).filter((f) => f.endsWith('.html'));
const destinos = new Map();

for (const abs of paginas) {
  const rel = relativo(abs);
  let html = fs.readFileSync(abs, 'utf8');
  html = html
    .replace(/(\s(?:href|src|data-guia)=")([^"]*)(")/g, (m, a, v, z) => a + enlace(v, rel) + z)
    .replace(/(location\.href\s*=\s*')([^']+)(')/g, (m, a, v, z) => a + enlace(v, rel) + z);
  html = absolutas(html);
  if (!/<link rel="icon"/.test(html)) html = html.replace(/<\/head>/i, `${FAVICON}\n</head>`);

  const nuevo = NOMBRES[rel] ? path.join(DIST, `${NOMBRES[rel]}.html`) : abs;
  fs.writeFileSync(nuevo, html, 'utf8');
  if (nuevo !== abs) fs.unlinkSync(abs);
  destinos.set(limpia('/' + rel), html);
}

for (const nombre of ['sitemap.xml', 'robots.txt']) {
  const abs = path.join(DIST, nombre);
  if (fs.existsSync(abs)) fs.writeFileSync(abs, absolutas(fs.readFileSync(abs, 'utf8')), 'utf8');
}

/* ---------- Revisión ---------- */
let revisados = 0;
for (const [pagina, html] of destinos) {
  for (const [, valor] of html.matchAll(/\s(?:href|src|data-guia)="([^"]*)"/g)) {
    if (!valor.startsWith('/') || valor.startsWith('//')) continue;
    revisados++;
    const [ruta, ancla] = valor.split('#');
    const limpio = ruta.split('?')[0];
    const destino = destinos.get(limpio);
    if (destino === undefined && !fs.existsSync(path.join(DIST, decodeURIComponent(limpio)))) errores.push(`${pagina}: ${valor} no existe`);
    if (destino && ancla && !destino.includes(`id="${ancla}"`)) errores.push(`${pagina}: ${valor} no tiene esa sección`);
  }
}

const { redirects = [] } = JSON.parse(fs.readFileSync(path.join(RAIZ, 'vercel.json'), 'utf8'));
for (const [archivo, slug] of Object.entries(NOMBRES)) {
  const vieja = '/' + encodeURI(archivo.replace(/\.html$/, ''));
  if (!redirects.some((r) => r.source === vieja && r.destination === '/' + slug)) errores.push(`falta en vercel.json la redirección de ${vieja} a /${slug}`);
}

console.log(`Direcciones limpias en ${destinos.size} páginas, ${revisados} enlaces revisados.`);
if (errores.length) {
  console.error(`\nERROR: ${errores.length} problema(s):`);
  errores.slice(0, 40).forEach((e) => console.error(`  - ${e}`));
  process.exit(1);
}
