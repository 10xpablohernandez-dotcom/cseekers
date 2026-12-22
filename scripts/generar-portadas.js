#!/usr/bin/env node
/**
 * Genera las portadas de /recursos (1200x630) en assets/recursos usando Chrome.
 * Uso: node scripts/generar-portadas.js   (opcional: variable CHROME con la ruta)
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const { pathToFileURL } = require('url');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'assets', 'recursos');
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const LOGO = pathToFileURL(path.join(ROOT, 'assets', 'cseekers-logo-white.png')).href;

const G = '#39FF14';
const art = {
  indice: [0, 1, 2, 3, 4].map((i) => `<rect x="${20 + i * 66}" y="${300 - i * 58}" width="52" height="${60 + i * 58}" rx="6" fill="${i === 4 ? G : 'none'}" stroke="${G}" stroke-width="3" opacity="${0.45 + i * 0.13}"/>`).join(''),
  'precio-y-margen': `<rect x="20" y="270" width="72" height="90" rx="6" fill="none" stroke="${G}" stroke-width="3"/><rect x="108" y="200" width="72" height="160" rx="6" fill="none" stroke="${G}" stroke-width="3"/><rect x="196" y="100" width="72" height="260" rx="6" fill="${G}"/><rect x="284" y="230" width="60" height="130" rx="6" fill="none" stroke="${G}" stroke-width="3" stroke-dasharray="9 8"/><text x="232" y="152" text-anchor="middle" font-family="DM Sans" font-weight="900" font-size="38" fill="#0a0a0a">$</text>`,
  'meses-sin-intereses': `<rect x="20" y="60" width="300" height="188" rx="18" fill="${G}"/><rect x="20" y="96" width="300" height="34" fill="#0a0a0a"/><rect x="46" y="160" width="54" height="40" rx="7" fill="#0a0a0a" opacity="0.8"/><rect x="46" y="218" width="150" height="10" rx="5" fill="#0a0a0a" opacity="0.6"/>${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${20 + i * 52}" y="286" width="40" height="74" rx="6" fill="none" stroke="${G}" stroke-width="3" opacity="${1 - i * 0.12}"/><text x="${40 + i * 52}" y="331" text-anchor="middle" font-family="JetBrains Mono" font-size="17" fill="#fff" opacity="${1 - i * 0.12}">${i + 1}</text>`).join('')}`,
  'seguimiento-y-no-show': `<path d="M20 46h220a18 18 0 0 1 18 18v48a18 18 0 0 1-18 18H56l-36 28z" fill="none" stroke="${G}" stroke-width="3"/><path d="M344 166H124a18 18 0 0 0-18 18v48a18 18 0 0 0 18 18h184l36 28z" fill="${G}"/><circle cx="182" cy="208" r="8" fill="#0a0a0a"/><circle cx="216" cy="208" r="8" fill="#0a0a0a"/><circle cx="250" cy="208" r="8" fill="#0a0a0a"/><circle cx="70" cy="326" r="34" fill="none" stroke="${G}" stroke-width="3"/><path d="m54 326 12 12 22-24" fill="none" stroke="${G}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M118 326h220" stroke="${G}" stroke-width="3" stroke-dasharray="4 10"/><rect x="60" y="78" width="140" height="10" rx="5" fill="#fff" opacity="0.5"/><rect x="60" y="100" width="100" height="10" rx="5" fill="#fff" opacity="0.3"/>`,
  'venta-en-consulta': `${[0, 1, 2].map((i) => `<rect x="${14 + i * 114}" y="${i === 1 ? 70 : 110}" width="104" height="${i === 1 ? 290 : 250}" rx="10" fill="${i === 1 ? G : 'none'}" stroke="${G}" stroke-width="3"/><rect x="${34 + i * 114}" y="${i === 1 ? 110 : 150}" width="64" height="12" rx="6" fill="${i === 1 ? '#0a0a0a' : '#fff'}" opacity="0.75"/>${[0, 1, 2].map((j) => `<rect x="${34 + i * 114}" y="${(i === 1 ? 160 : 200) + j * 30}" width="${64 - j * 10}" height="8" rx="4" fill="${i === 1 ? '#0a0a0a' : '#fff'}" opacity="0.4"/>`).join('')}`).join('')}<path d="m154 312 16 16 32-34" fill="none" stroke="#0a0a0a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`,
  'listo-para-anunciar': `<rect x="112" y="20" width="136" height="360" rx="68" fill="none" stroke="${G}" stroke-width="3"/><circle cx="180" cy="96" r="44" fill="#ff5a5a" opacity="0.35"/><circle cx="180" cy="200" r="44" fill="#ffd43b" opacity="0.35"/><circle cx="180" cy="304" r="44" fill="${G}"/><path d="m160 304 14 14 28-30" fill="none" stroke="#0a0a0a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`
};

const covers = [
  ['indice', 'Recursos CSeekers', 'Vende tickets<br>altos.', 'Guías interactivas'],
  ['precio-y-margen', 'Recurso 01 · Oferta y números', '¿Tu margen<br>aguanta<br>anunciar?', 'Calculadora de costo máximo'],
  ['meses-sin-intereses', 'Recurso 02 · Cobro', 'Meses sin<br>intereses, sin<br>misterio.', 'Calculadora de comisiones'],
  ['seguimiento-y-no-show', 'Recurso 03 · Del lead a la cita', 'Citas que sí<br>llegan.', 'Mensajes de ejemplo'],
  ['venta-en-consulta', 'Recurso 04 · Consulta', 'Del gancho al<br>ticket alto.', 'Guion y objeciones'],
  ['listo-para-anunciar', 'Recurso 05 · Pauta', '¿Listo para<br>anunciar?', 'Semáforo de 10 preguntas']
];

const page = (slug, eyebrow, title, chip) => `<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8">
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,700;9..40,900&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1200px;height:630px;overflow:hidden;background:#0a0a0a}
.c{position:relative;width:1200px;height:630px;overflow:hidden;background:#0a0a0a;color:#fff}
.glow{position:absolute;right:-220px;top:-260px;width:820px;height:820px;border-radius:50%;background:radial-gradient(circle,rgba(57,255,20,.34),rgba(57,255,20,0) 68%)}
.e{position:absolute;left:72px;top:68px;font:700 20px 'JetBrains Mono',monospace;letter-spacing:.1em;text-transform:uppercase;color:${G}}
h1{position:absolute;left:68px;top:128px;width:740px;height:340px;display:flex;align-items:center;font:900 92px/0.98 'DM Sans',sans-serif;letter-spacing:-.045em}
.chip{position:absolute;left:72px;bottom:62px;background:${G};color:#0a0a0a;font:700 19px 'JetBrains Mono',monospace;padding:13px 22px;border-radius:999px}
svg{position:absolute;right:66px;top:104px;width:360px;height:400px}
img{position:absolute;right:72px;bottom:58px;height:52px}
</style></head><body><div class="c"><div class="glow"></div><div class="e">${eyebrow}</div><h1><span>${title}</span></h1><div class="chip">${chip}</div>
<svg viewBox="0 0 360 400">${art[slug]}</svg><img src="${LOGO}" alt=""></div></body></html>`;

fs.mkdirSync(OUT, { recursive: true });
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'portadas-'));
for (const [slug, eyebrow, title, chip] of covers) {
  const html = path.join(tmp, slug + '.html');
  fs.writeFileSync(html, page(slug, eyebrow, title, chip));
  execFileSync(CHROME, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
    '--window-size=1200,630', '--virtual-time-budget=8000',
    '--user-data-dir=' + path.join(tmp, 'perfil'),
    '--screenshot=' + path.join(OUT, slug + '.png'),
    pathToFileURL(html).href
  ], { stdio: 'ignore', timeout: 60000 });
  console.log('Portada: ' + slug + '.png');
}
fs.rmSync(tmp, { recursive: true, force: true });
