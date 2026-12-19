// Genera el Centro de ayuda estático a partir del contenido en Markdown.
// Uso: npm run soporte:build
//
// Entrada:
//   soporte/_content/products.json                 → productos y secciones (orden, iconos, textos)
//   soporte/_content/<producto>/<seccion>/<slug>.md → artículos (frontmatter + Markdown)
//   soporte/assets/img/<producto>/<slug>/NN.webp   → imágenes de cada artículo
//   gobuilder-erp/index.html                       → de aquí se copian cabecera, footer e iconos
// Salida (se commitea; GitHub Pages la sirve tal cual):
//   soporte/index.html, soporte/<producto>/index.html, soporte/<producto>/<slug>/index.html
//   soporte/search-index.json
//
// Markdown admitido: el estándar (GFM) más avisos con «> [!NOTE]» o «> [!WARNING]» en la primera
// línea de una cita, e imágenes con el nombre del archivo a secas: ![Texto alternativo](01.webp).
import fs from 'node:fs/promises';
import path from 'node:path';
import { Marked } from 'marked';
import { ROOT, imageSize, parseFrontmatter, escapeHtml, slugify } from './lib-soporte.mjs';

const CONTENT = path.join(ROOT, 'soporte/_content');
const TEMPLATE_PAGE = 'gobuilder-erp/index.html';
const TEMPLATE_DIR = '/gobuilder-erp/';
const ASSET_VERSION = '1';
const SITE_TITLE = 'GO NET';

/* ---------- Plantilla: cabecera, footer e iconos de una página existente ---------- */

const templateHtml = await fs.readFile(path.join(ROOT, TEMPLATE_PAGE), 'utf8');
const pick = (re, name) => {
  const m = templateHtml.match(re);
  if (!m) throw new Error(`No encuentro ${name} en ${TEMPLATE_PAGE}`);
  return m[0];
};
const tplSprite = pick(/<svg class="icon-definitions"[\s\S]*?<\/svg>/, 'el sprite de iconos');
const tplHeader = pick(/<header class="site-header">[\s\S]*?<\/header>/, 'la cabecera');
const tplFooter = pick(/<footer class="site-footer">[\s\S]*?<\/footer>/, 'el footer');

// Iconos propios del Centro de ayuda, con el mismo trazo que los del sitio.
const EXTRA_ICONS = {
  'sp-rocket': '<path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.1 2.1 0 0 0-2.9-.1ZM12 15l-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2Z"/><path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0m1 7v5s3-.6 4-2c1.1-1.6 0-5 0-5"/>',
  'sp-receipt': '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
  'sp-cart': '<path d="M3 4h2.2l2.3 11h10.3L20 7H6.1"/><circle cx="9" cy="20" r="1"/><circle cx="17" cy="20" r="1"/>',
  'sp-upload': '<path d="M12 15V4M7 9l5-5 5 5M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4"/>',
  'sp-file': '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8l-5-5Z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  'sp-scale': '<path d="M12 3v18M7 21h10M5 7h14"/><path d="m5 7-3 7a3 3 0 0 0 6 0L5 7ZM19 7l-3 7a3 3 0 0 0 6 0l-3-7Z"/>',
  'sp-wallet': '<path d="M3 7a2 2 0 0 1 2-2h12v4"/><path d="M3 7v11a2 2 0 0 0 2 2h15V9H5a2 2 0 0 1-2-2Z"/><path d="M16 14.5h.01"/>',
  'sp-ledger': '<path d="M5 19V5a2 2 0 0 1 2-2h12v14H7a2 2 0 0 0-2 2Zm0 0a2 2 0 0 0 2 2h12"/><path d="M9 7h6M9 11h6"/>',
  'sp-users': '<path d="M16 20v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1"/><circle cx="9" cy="7" r="4"/><path d="M22 20v-1a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  'sp-box': '<path d="m21 8-9-5-9 5v8l9 5 9-5V8Z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
  'sp-search': '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  'sp-mail': '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  'sp-monitor': '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  'sp-info': '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  'sp-alert': '<path d="M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/>',
  'sp-close': '<path d="M6 6l12 12M18 6 6 18"/>',
  'sp-chevron-left': '<path d="m15 18-6-6 6-6"/>',
  'sp-chevron-right': '<path d="m9 18 6-6-6-6"/>',
  'sp-list': '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>'
};
const sprite = tplSprite.replace('</defs>',
  Object.entries(EXTRA_ICONS).map(([id, p]) => `  <symbol id="${id}" viewBox="0 0 24 24">${p}</symbol>\n    `).join('') + '</defs>');

// Reescribe las rutas relativas de la plantilla para la carpeta de destino.
function relink(html, toDir) {
  return html.replace(/\b(href|src)="([^"]*)"/g, (all, attr, value) => {
    if (/^(#|[a-z][a-z0-9+.-]*:|\/\/)/i.test(value)) return all;
    const url = new URL(value, `https://x${TEMPLATE_DIR}`);
    let rel = path.posix.relative(toDir, url.pathname);
    if (url.pathname.endsWith('/') && rel) rel += '/';
    if (!rel) rel = './';
    return `${attr}="${rel}${url.search}${url.hash}"`;
  });
}

const icon = (id, cls = 'icon') => `<svg class="${cls}" aria-hidden="true"><use href="#${id}"/></svg>`;
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

function page({ dir, title, description, main, bodyClass = '' }) {
  const root = path.posix.relative(dir, '/') + '/';
  let header = relink(tplHeader, dir);
  // Marca «Recursos» como sección actual.
  header = header.replace(/<a class="nav-direct" href="([^"]*)">Recursos<\/a>/, '<a class="nav-direct" href="$1" aria-current="page">Recursos</a>');
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"> <!-- QUITAR noindex cuando se aprueben los textos del Centro de ayuda --><link rel="icon" href="data:,"><title>${escapeHtml(title)}</title><meta name="description" content="${escapeHtml(description)}"><link rel="preload" href="${root}assets/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="${root}assets/css/styles.css?v=7"><link rel="stylesheet" href="${root}assets/css/brand.css?v=18"><link rel="stylesheet" href="${root}soporte/assets/soporte.css?v=${ASSET_VERSION}"><script src="${root}assets/js/script.js?v=8" defer></script><script src="${root}soporte/assets/soporte.js?v=${ASSET_VERSION}" defer></script></head><body class="sp-body ${bodyClass}"><a class="skip-link" href="#contenido">Saltar al contenido</a>${sprite}${header}<main id="contenido" class="sp-main" tabindex="-1">
${main}
</main>${relink(tplFooter, dir)}</body></html>
`;
}

/* ---------- Markdown ---------- */

function makeMarked(product, slug, imagesDir, imagesUrl) {
  const marked = new Marked({ gfm: true });
  const usedIds = new Set();
  const images = [];
  marked.use({
    renderer: {
      heading({ tokens, depth }) {
        const text = this.parser.parseInline(tokens);
        let id = slugify(text.replace(/<[^>]+>/g, '')) || 'seccion';
        while (usedIds.has(id)) id += '-2';
        usedIds.add(id);
        return `<h${depth} id="${id}">${text}</h${depth}>\n`;
      },
      image({ href, text }) {
        const file = href.includes('/') ? href : `${imagesDir}/${href}`;
        images.push({ href, file, alt: text });
        const src = href.includes('/') ? href : `${imagesUrl}${href}`;
        return `\u0000IMG${images.length - 1}\u0000${escapeHtml(src)}\u0000${escapeHtml(text)}\u0000`;
      },
      link({ href, title, tokens }) {
        const text = this.parser.parseInline(tokens);
        const external = /^https?:/i.test(href);
        return `<a href="${escapeHtml(href)}"${title ? ` title="${escapeHtml(title)}"` : ''}${external ? ' target="_blank" rel="noopener"' : ''}>${text}</a>`;
      }
    }
  });
  return { marked, images };
}

async function renderBody(md, product, slug, imagesUrl) {
  const imagesDir = path.join(ROOT, 'soporte/assets/img', product, slug);
  const { marked, images } = makeMarked(product, slug, imagesDir, imagesUrl);
  let html = marked.parse(md);
  // Tablas anchas: envoltorio con scroll horizontal en móvil.
  html = html.replace(/<table>[\s\S]*?<\/table>/g, t => `<div class="sp-table-wrap" tabindex="0" role="region" aria-label="Tabla">${t}</div>`);

  // Imágenes: figura a ancho completo, con enlace a la imagen original para el lightbox.
  const sizes = await Promise.all(images.map(async img => {
    try { return imageSize(await fs.readFile(img.file)); } catch { throw new Error(`${slug}: falta la imagen ${img.href}`); }
  }));
  html = html.replace(/<p>\s*(\u0000IMG\d+\u0000[^\u0000]*\u0000[^\u0000]*\u0000)\s*<\/p>/g, '$1');
  html = html.replace(/\u0000IMG(\d+)\u0000([^\u0000]*)\u0000([^\u0000]*)\u0000/g, (_, i, src, alt) => {
    const s = sizes[+i] || {};
    const img = `<img src="${src}" alt="${alt}" width="${s.width}" height="${s.height}" loading="lazy" decoding="async">`;
    // Iconos (< 100 px): a su tamaño, sin zoom. Capturas medianas (< 600 px): a su tamaño, con zoom.
    // Capturas grandes: a ancho completo del cuerpo, con zoom.
    if (s.width < 100) return `<figure class="sp-figure sp-figure--icon">${img}</figure>`;
    const size = s.width < 600 ? ` sp-figure--natural" style="--w:${s.width}px` : '';
    return `<figure class="sp-figure${size}"><a class="sp-zoom" href="${src}" aria-label="Ampliar imagen: ${alt}">${img}</a></figure>`;
  });

  // Avisos: «> [!NOTE]» y «> [!WARNING]».
  html = html.replace(/<blockquote>\s*<p>\[!(NOTE|WARNING|TIP)\]\s*([\s\S]*?)<\/blockquote>/g, (_, kind, inner) => {
    const k = kind.toLowerCase();
    const label = { note: 'Nota', tip: 'Consejo', warning: 'Atención' }[k];
    const body = ('<p>' + inner).replace(/<p>\s*<\/p>/g, '').replace(/(<p>[\s\S]*?<\/p>)/g, p => p.replace(/\n(?!<\/p>)/g, '<br>\n'));
    return `<aside class="sp-callout sp-callout--${k}" role="note" aria-label="${label}">${icon(k === 'warning' ? 'sp-alert' : 'sp-info', 'icon sp-callout-icon')}<div>${body}</div></aside>\n`;
  });
  return html;
}

const toText = html => html
  .replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
  .replace(/\s+/g, ' ').trim();

/* ---------- Carga de contenido ---------- */

const { products } = JSON.parse(await fs.readFile(path.join(CONTENT, 'products.json'), 'utf8'));

async function loadArticles(product) {
  const articles = [];
  for (const section of product.sections) {
    const dir = path.join(CONTENT, product.id, section.id);
    let files = [];
    try { files = (await fs.readdir(dir)).filter(f => f.endsWith('.md')); } catch { /* sección sin artículos */ }
    for (const file of files) {
      const { data, body } = parseFrontmatter(await fs.readFile(path.join(dir, file), 'utf8'));
      const slug = data.slug || file.replace(/\.md$/, '');
      if (data.section && data.section !== section.id) throw new Error(`${file}: section "${data.section}" no coincide con la carpeta ${section.id}`);
      if (data.status === 'pendiente') continue;
      articles.push({ ...data, slug, section, md: body, sectionIndex: product.sections.indexOf(section) });
    }
  }
  articles.sort((a, b) => a.sectionIndex - b.sectionIndex || (a.order ?? 999) - (b.order ?? 999) || a.title.localeCompare(b.title, 'es'));
  return articles;
}

/* ---------- Bloques comunes ---------- */

const searchBox = ({ root, product = '', label, placeholder }) => `
<div class="sp-search" data-search data-root="${root}"${product ? ` data-product="${product}"` : ''}>
  <label class="sp-visually-hidden" for="sp-search-input">${label}</label>
  <div class="sp-search-field">
    ${icon('sp-search', 'icon sp-search-icon')}
    <input id="sp-search-input" class="sp-search-input" type="search" placeholder="${placeholder}" autocomplete="off" spellcheck="false" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="sp-search-results">
  </div>
  <div id="sp-search-results" class="sp-search-results" role="listbox" aria-label="Resultados de búsqueda" hidden></div>
  <p class="sp-visually-hidden" aria-live="polite" data-search-status></p>
</div>`;

const breadcrumb = items => `<nav class="sp-breadcrumb" aria-label="Ruta de navegación"><ol>${items.map((it, i) =>
  i === items.length - 1 ? `<li><span aria-current="page">${escapeHtml(it.name)}</span></li>` : `<li><a href="${it.href}">${escapeHtml(it.name)}</a></li>`).join('')}</ol></nav>`;

const helpCta = root => `
<section class="sp-cta" aria-labelledby="sp-cta-title">
  <div>
    <h2 id="sp-cta-title">¿No encuentras lo que buscas?</h2>
    <p>Escríbenos y nuestro equipo te ayudará con tu consulta.</p>
  </div>
  <a class="button button-white" href="${root}contacto/">Contactar <svg class="icon" aria-hidden="true"><use href="#icon-arrow"/></svg></a>
</section>`;

/* ---------- Páginas ---------- */

const searchIndex = [];
const outputs = [];
const productData = [];

for (const product of products) {
  const articles = await loadArticles(product);
  productData.push({ product, articles });
  const productDir = `/soporte/${product.id}/`;

  // Artículos
  for (const [i, a] of articles.entries()) {
    const dir = `${productDir}${a.slug}/`;
    const root = '../../../';
    const imagesUrl = `../../assets/img/${product.id}/${a.slug}/`;
    const bodyHtml = await renderBody(a.md, product.id, a.slug, imagesUrl);
    const sectionArticles = articles.filter(x => x.section === a.section);
    const idx = sectionArticles.indexOf(a);
    const related = [...sectionArticles.slice(idx + 1), ...sectionArticles.slice(0, idx)].slice(0, 3);
    const prev = articles[i - 1];
    const next = articles[i + 1];

    const sideList = sectionArticles.map(x => x === a
      ? `<li><a href="./" aria-current="page">${escapeHtml(x.title)}</a></li>`
      : `<li><a href="../${x.slug}/">${escapeHtml(x.title)}</a></li>`).join('');

    const main = `
<div class="container sp-article-layout">
  ${breadcrumb([{ name: 'Centro de ayuda', href: '../../' }, { name: product.name, href: '../' }, { name: a.section.name, href: `../#${a.section.id}` }])}
  <aside class="sp-aside" aria-label="Artículos de ${escapeHtml(a.section.name)}">
    <details class="sp-aside-mobile">
      <summary>${icon('sp-list')}<span>En esta sección <small>${escapeHtml(a.section.name)} · ${plural(sectionArticles.length, 'artículo', 'artículos')}</small></span><svg class="chevron" viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg></summary>
      <ul class="sp-aside-list">${sideList}</ul>
    </details>
    <nav class="sp-aside-desktop" aria-label="${escapeHtml(a.section.name)}">
      <p class="sp-aside-title">${icon(a.section.icon)}${escapeHtml(a.section.name)}</p>
      <ul class="sp-aside-list">${sideList}</ul>
      <a class="sp-aside-back" href="../">${icon('sp-chevron-left')}Todas las guías de ${escapeHtml(product.name)}</a>
    </nav>
  </aside>
  <article class="sp-article">
    <header class="sp-article-header">
      <p class="eyebrow">${escapeHtml(a.section.name)}</p>
      <h1>${escapeHtml(a.title)}</h1>
    </header>
    <div class="sp-prose">
${bodyHtml}
    </div>
    ${related.length ? `<section class="sp-related" aria-labelledby="sp-related-title"><h2 id="sp-related-title">Artículos relacionados</h2><ul>${related.map(r => `<li><a href="../${r.slug}/">${icon('icon-book')}<span>${escapeHtml(r.title)}</span></a></li>`).join('')}</ul></section>` : ''}
    <nav class="sp-pager" aria-label="Artículo anterior y siguiente">
      ${prev ? `<a class="sp-pager-prev" href="../${prev.slug}/" rel="prev"><span>${icon('sp-chevron-left')}Anterior</span><strong>${escapeHtml(prev.title)}</strong></a>` : '<span></span>'}
      ${next ? `<a class="sp-pager-next" href="../${next.slug}/" rel="next"><span>Siguiente${icon('sp-chevron-right')}</span><strong>${escapeHtml(next.title)}</strong></a>` : '<span></span>'}
    </nav>
    ${helpCta(root)}
  </article>
</div>
<div class="sp-lightbox" data-lightbox hidden>
  <button class="sp-lightbox-close" type="button" aria-label="Cerrar imagen">${icon('sp-close')}</button>
  <img alt="">
</div>`;
    outputs.push({
      file: `soporte/${product.id}/${a.slug}/index.html`,
      html: page({ dir, title: `${a.seo_title || a.title} | Centro de ayuda ${SITE_TITLE}`, description: a.description || `${a.title}. Guía de ${product.name}.`, main, bodyClass: 'sp-body-article' })
    });
    searchIndex.push({ t: a.title, p: product.id, pn: product.name, s: a.section.name, u: `${product.id}/${a.slug}/`, x: toText(bodyHtml) });
  }

  // Portada del producto
  const cards = product.sections.map(section => {
    const list = articles.filter(a => a.section === section);
    const items = list.map((a, j) => `<li${j >= 5 ? ' data-extra hidden' : ''}><a href="${a.slug}/">${escapeHtml(a.title)}</a></li>`).join('');
    return `
  <section class="sp-section-card" id="${section.id}" aria-labelledby="sec-${section.id}">
    <div class="sp-section-card-top">
      <span class="sp-icon-tile">${icon(section.icon)}</span>
      <span class="sp-count">${list.length ? plural(list.length, 'artículo', 'artículos') : 'Próximamente'}</span>
    </div>
    <h2 id="sec-${section.id}">${escapeHtml(section.name)}</h2>
    ${list.length
      ? `<ul class="sp-section-list">${items}</ul>${list.length > 5 ? `<button class="sp-show-all" type="button" data-show-all aria-expanded="false">Ver todos (${list.length})</button>` : ''}`
      : '<p class="sp-section-empty">Estamos preparando las guías de esta sección.</p>'}
  </section>`;
  }).join('');

  const productMain = `
<section class="sp-hero">
  <div class="container">
    ${breadcrumb([{ name: 'Centro de ayuda', href: '../' }, { name: product.name }])}
    <h1>${escapeHtml(product.name)}</h1>
    <p class="sp-hero-intro">${escapeHtml(product.intro)}</p>
    ${searchBox({ root: '../', product: product.id, label: `Buscar en la documentación de ${product.name}`, placeholder: `Buscar en ${product.name}…` })}
  </div>
</section>
<div class="container sp-block">
  <div class="sp-section-grid">${cards}
  </div>
  ${helpCta('../../')}
</div>`;
  outputs.push({
    file: `soporte/${product.id}/index.html`,
    html: page({ dir: productDir, title: `${product.name} · Guías y documentación | Centro de ayuda ${SITE_TITLE}`, description: `${product.intro} ${plural(articles.length, 'guía', 'guías')} organizadas por secciones.`, main: productMain })
  });
}

// Portada del Centro de ayuda
const productCards = productData.map(({ product, articles }, i) => `
    <article class="sp-product-card${i === 0 ? ' sp-product-card--featured' : ''}">
      <div class="sp-product-card-main">
        <span class="sp-icon-tile sp-icon-tile--lg">${icon(product.icon)}</span>
        <div>
          <p class="sp-product-kicker">${escapeHtml(product.kicker)}</p>
          <h2>${escapeHtml(product.name)}</h2>
          <p>${escapeHtml(product.description)}</p>
        </div>
      </div>
      <div class="sp-product-card-side">
        <p class="sp-product-stat"><strong>${articles.length}</strong> ${articles.length === 1 ? 'guía' : 'guías'}<span>${product.sections.length} secciones</span></p>
        <a class="button button-dark" href="${product.id}/">Ver documentación <svg class="icon" aria-hidden="true"><use href="#icon-arrow"/></svg></a>
      </div>
    </article>`).join('');

const homeMain = `
<section class="sp-hero">
  <div class="container">
    <p class="eyebrow">Recursos</p>
    <h1>Centro de ayuda</h1>
    <p class="sp-hero-intro">Documentación, guías y soporte para los productos de GoNet.</p>
    ${searchBox({ root: './', label: 'Buscar en el Centro de ayuda', placeholder: 'Buscar una guía…' })}
  </div>
</section>
<div class="container sp-block">
  <h2 class="sp-block-title">Productos</h2>
  <div class="sp-product-grid">${productCards}
  </div>
</div>
<div class="container sp-block sp-block--last">
  <h2 class="sp-block-title">Otras vías de ayuda</h2>
  <div class="sp-help-grid">
    <div class="sp-help-card is-soon">
      <div class="sp-section-card-top"><span class="sp-icon-tile">${icon('icon-play')}</span><span class="sp-badge">Próximamente</span></div>
      <h3>Videotutoriales</h3>
      <p>Vídeos cortos para aprender las tareas más habituales paso a paso.</p>
    </div>
    <div class="sp-help-card is-soon">
      <div class="sp-section-card-top"><span class="sp-icon-tile">${icon('sp-monitor')}</span><span class="sp-badge">Próximamente</span></div>
      <h3>Soporte remoto</h3>
      <p>Un técnico se conectará a tu equipo para resolver la incidencia contigo.</p>
    </div>
    <a class="sp-help-card is-link" href="../contacto/">
      <div class="sp-section-card-top"><span class="sp-icon-tile">${icon('sp-mail')}</span><span class="sp-help-arrow" aria-hidden="true">↗</span></div>
      <h3>Contacto</h3>
      <p>Cuéntanos qué necesitas y te responderemos lo antes posible.</p>
    </a>
  </div>
</div>`;
outputs.push({
  file: 'soporte/index.html',
  html: page({ dir: '/soporte/', title: `Centro de ayuda | ${SITE_TITLE}`, description: 'Documentación, guías y soporte para los productos de GoNet: busca una guía o consulta la documentación de GoBuilder ERP.', main: homeMain })
});

/* ---------- Escritura ---------- */

for (const o of outputs) {
  const file = path.join(ROOT, o.file);
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, o.html);
}
await fs.writeFile(path.join(ROOT, 'soporte/search-index.json'), JSON.stringify(searchIndex));

// Elimina páginas de artículos que ya no existen en el contenido.
for (const { product, articles } of productData) {
  const dir = path.join(ROOT, 'soporte', product.id);
  const keep = new Set(articles.map(a => a.slug));
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    if (entry.isDirectory() && !keep.has(entry.name)) {
      const stale = path.join(dir, entry.name, 'index.html');
      try { await fs.rm(stale); await fs.rmdir(path.dirname(stale)); console.log(`· eliminado ${path.relative(ROOT, stale)}`); } catch { /* no es una página generada */ }
    }
  }
}

console.log(`✓ ${outputs.length} páginas · ${searchIndex.length} artículos en el índice de búsqueda`);
