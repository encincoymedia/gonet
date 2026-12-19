// Descarga los artículos de origen del centro de ayuda (solo para uso interno).
// Uso: node scripts/fetch-soporte.mjs <producto> <slug> [<slug> …]   (o "--all")
// Guarda:
//   soporte/_content/_originales/<slug>.html  → título + HTML del cuerpo original (NO se publica)
//   soporte/_content/_originales/<slug>.json  → metadatos: título, imágenes, vídeos, enlaces
//   soporte/assets/img/<producto>/<slug>/01.webp …  → imágenes del cuerpo, en orden
// Actualiza fetched_at en soporte/_content/sources.json (NO se publica).
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SOURCES = path.join(ROOT, 'soporte/_content/sources.json');
const ORIG = path.join(ROOT, 'soporte/_content/_originales');
const DELAY_MS = 1500;
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36';

const sleep = ms => new Promise(r => setTimeout(r, ms));
const decode = s => s
  .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
  .replace(/&(\w+);/g, (m, n) => ({ aacute: 'á', eacute: 'é', iacute: 'í', oacute: 'ó', uacute: 'ú', ntilde: 'ñ', Aacute: 'Á', Eacute: 'É', Iacute: 'Í', Oacute: 'Ó', Uacute: 'Ú', Ntilde: 'Ñ', uuml: 'ü', rarr: '→', larr: '←', iquest: '¿', iexcl: '¡', laquo: '«', raquo: '»', ordm: 'º', ordf: 'ª', euro: '€', middot: '·', hellip: '…', ndash: '–', mdash: '—' }[n] ?? m));

// Dimensiones de WebP / PNG / JPEG leyendo la cabecera.
function imageSize(buf) {
  if (buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') {
    const chunk = buf.toString('ascii', 12, 16);
    if (chunk === 'VP8X') return { width: 1 + buf.readUIntLE(24, 3), height: 1 + buf.readUIntLE(27, 3) };
    if (chunk === 'VP8L') { const b = buf.readUInt32LE(21); return { width: 1 + (b & 0x3fff), height: 1 + ((b >> 14) & 0x3fff) }; }
    if (chunk === 'VP8 ') return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
  }
  if (buf.readUInt32BE(0) === 0x89504e47) return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i < buf.length) {
      const marker = buf[i + 1]; const len = buf.readUInt16BE(i + 2);
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) return { width: buf.readUInt16BE(i + 7), height: buf.readUInt16BE(i + 5) };
      i += 2 + len;
    }
  }
  return null;
}

async function fetchArticle(product, slug, entry) {
  const res = await fetch(entry.url, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const html = await res.text();
  const titleRaw = (html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || '';
  const title = decode(titleRaw).replace(/\s*\|\s*[^|]*$/, '').trim();
  // Cuerpo: los <article> interiores de <article class="… doc-article">, hasta el <hr> que precede
  // a «Entradas relacionadas». El cuerpo puede venir partido en varios <article> consecutivos.
  // A veces no hay <article> interior y el cuerpo va directamente en el exterior.
  const outerMatch = html.match(/<article\b[^>]*class="[^"]*doc-article[^"]*"[^>]*>/);
  if (!outerMatch) throw new Error('estructura no reconocida');
  const start = outerMatch.index + outerMatch[0].length;
  let end = html.slice(start).search(/<hr class="my-4"/);
  end = end < 0 ? html.indexOf('</main>', start) : start + end;
  if (end < 0) throw new Error('estructura no reconocida');
  const body = html.slice(start, end).replace(/<\/?article\b[^>]*>/gi, '').trim();
  if (body.replace(/<[^>]+>/g, '').trim().length < 80) throw new Error('cuerpo vacío o demasiado corto');

  const origin = new URL(entry.url).origin;
  const images = [];
  const imgTags = [...body.matchAll(/<img\b[^>]*>/gi)].map(m => m[0]);
  let n = 0;
  for (const tag of imgTags) {
    const src = (tag.match(/\bsrc="([^"]+)"/i) || [])[1];
    if (!src) continue;
    n += 1;
    const url = new URL(src, origin).href;
    await sleep(DELAY_MS);
    const r = await fetch(url, { headers: { 'User-Agent': UA } });
    if (!r.ok) { images.push({ n, url, error: `HTTP ${r.status}` }); continue; }
    let buf = Buffer.from(await r.arrayBuffer());
    let ext = (path.extname(new URL(url).pathname) || '.webp').toLowerCase();
    // El sitio usa WebP: se convierte cualquier otro formato (PNG, JPEG) a WebP.
    if (ext !== '.webp') {
      try {
        const { default: sharp } = await import('sharp');
        buf = await sharp(buf).webp({ quality: 86 }).toBuffer();
        ext = '.webp';
      } catch (err) {
        console.warn(`  ! ${slug} imagen ${n}: no se pudo convertir a WebP (${err.message}); se guarda en su formato original`);
      }
    }
    const file = `${String(n).padStart(2, '0')}${ext}`;
    const dir = path.join(ROOT, 'soporte/assets/img', product, slug);
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(path.join(dir, file), buf);
    images.push({ n, file, alt: decode((tag.match(/\balt="([^"]*)"/i) || [])[1] || ''), ...imageSize(buf), bytes: buf.length });
  }
  const iframes = [...body.matchAll(/<iframe\b[^>]*\bsrc="([^"]+)"/gi)].map(m => m[1]);
  const links = [...body.matchAll(/<a\b[^>]*\bhref="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)].map(m => ({ href: m[1], text: decode(m[2].replace(/<[^>]+>/g, '')).trim() }));

  await fs.writeFile(path.join(ORIG, `${slug}.html`), `<h1>${title}</h1>\n${body}\n`);
  await fs.writeFile(path.join(ORIG, `${slug}.json`), JSON.stringify({ slug, title, images, iframes, links }, null, 2));
  return { title, images: images.length, iframes: iframes.length, links: links.length };
}

const [product, ...args] = process.argv.slice(2);
if (!product) { console.error('Uso: node scripts/fetch-soporte.mjs <producto> <slug…|--all>'); process.exit(1); }
const sources = JSON.parse(await fs.readFile(SOURCES, 'utf8'));
const list = sources[product] || {};
const slugs = args.includes('--all') ? Object.keys(list) : args;
await fs.mkdir(ORIG, { recursive: true });
let first = true;
for (const slug of slugs) {
  const entry = list[slug];
  if (!entry) { console.error(`✗ ${slug}: no está en sources.json`); continue; }
  if (!first) await sleep(DELAY_MS);
  first = false;
  try {
    const info = await fetchArticle(product, slug, entry);
    entry.fetched_at = new Date().toISOString();
    entry.title_original = info.title;
    console.log(`✓ ${slug}: "${info.title}" · ${info.images} img · ${info.iframes} vídeos · ${info.links} enlaces`);
  } catch (err) {
    entry.fetch_error = String(err.message || err);
    console.error(`✗ ${slug}: ${entry.fetch_error}`);
  }
}
await fs.writeFile(SOURCES, JSON.stringify(sources, null, 2));
