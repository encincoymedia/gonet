// Comprobaciones del Centro de ayuda. Uso: npm run soporte:check
//  1. Enlaces e imágenes relativos de las páginas generadas → deben existir.
//  2. Marca de origen en textos, alts y nombres de archivo publicables → 0 resultados.
//  3. Parecido con el original (si existe la copia local en _content/_originales/): frases de 8+ palabras
//     idénticas y párrafos casi iguales.
import fs from 'node:fs/promises';
import path from 'node:path';
import { ROOT, parseFrontmatter } from './lib-soporte.mjs';

// Los términos de la marca de origen viven en sources.json (local, no se publica), no en el repo.
const SOURCES_FILE = path.join(ROOT, 'soporte/_content/sources.json');
const brandTerms = await fs.readFile(SOURCES_FILE, 'utf8').then(t => JSON.parse(t)._brand_terms || [], () => []);
const BRAND_RE = brandTerms.length ? new RegExp(brandTerms.join('|'), 'i') : null;
if (!BRAND_RE) console.log('! sin sources.json local: se omite la búsqueda de la marca de origen');
let problems = 0;
const fail = msg => { problems += 1; console.log(`✗ ${msg}`); };

async function walk(dir, out = []) {
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) await walk(p, out); else out.push(p);
  }
  return out;
}
const exists = p => fs.stat(p).then(() => true, () => false);

const all = await walk(path.join(ROOT, 'soporte'));
const publishable = all.filter(f => !path.relative(ROOT, f).split(path.sep).some(s => s.startsWith('_')));

// 1. Enlaces e imágenes
let linkCount = 0;
for (const file of publishable.filter(f => f.endsWith('.html'))) {
  const html = await fs.readFile(file, 'utf8');
  for (const [, attr, value] of html.matchAll(/\b(href|src)="([^"]*)"/g)) {
    if (/^(#|[a-z][a-z0-9+.-]*:|\/\/)/i.test(value)) continue;
    linkCount += 1;
    const clean = value.split(/[?#]/)[0];
    let target = path.resolve(path.dirname(file), clean);
    if (clean.endsWith('/') || clean === '') target = path.join(target, 'index.html');
    if (!(await exists(target))) fail(`${path.relative(ROOT, file)}: ${attr}="${value}" no existe`);
  }
  for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
    if (tag.includes('class="') && !tag.includes('sp-') && !html.includes('sp-figure')) continue;
    if (/sp-zoom|loading="lazy"/.test(tag) || html.includes('sp-figure')) {
      if (tag.includes('assets/img/gobuilder') && !(/width="\d+"/.test(tag) && /height="\d+"/.test(tag) && /loading="lazy"/.test(tag))) fail(`${path.relative(ROOT, file)}: imagen sin width/height/loading: ${tag.slice(0, 90)}`);
    }
  }
}
console.log(`· ${linkCount} enlaces y recursos relativos comprobados`);

// 2. Marca de origen
for (const file of BRAND_RE ? publishable.concat(all.filter(f => /_content\/(gobuilder|products)/.test(f))).concat((await walk(path.join(ROOT, 'scripts')))) : []) {
  const rel = path.relative(ROOT, file);
  if (BRAND_RE.test(rel)) fail(`nombre de archivo con la marca de origen: ${rel}`);
  if (/\.(html|json|md|css|js)$/.test(file)) {
    const text = await fs.readFile(file, 'utf8');
    const m = text.match(new RegExp(`.{0,40}(${BRAND_RE.source}).{0,40}`, 'i'));
    if (m) fail(`${rel}: «${m[0]}»`);
  }
}
console.log('· búsqueda de la marca de origen terminada');

// 3. Parecido con el original
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  .replace(BRAND_RE ? new RegExp(brandTerms.concat('gobuilder').join('|'), 'g') : /gobuilder/g, 'marca').replace(/[^a-z0-9ñ ]+/g, ' ').replace(/\s+/g, ' ').trim();
const decode = s => s.replace(/&(\w+);/g, (m, n) => ({ aacute: 'á', eacute: 'é', iacute: 'í', oacute: 'ó', uacute: 'ú', ntilde: 'ñ', rarr: '→', iquest: '¿', nbsp: ' ', amp: '&', gt: '>', lt: '<' }[n] ?? ' '));
const sentences = text => text.split(/(?<=[.:;!?])\s+|\n+/).map(norm).filter(s => s.split(' ').length >= 8);

const report = [];
for (const md of all.filter(f => f.endsWith('.md') && f.includes(`${path.sep}_content${path.sep}gobuilder${path.sep}`))) {
  const { data, body } = parseFrontmatter(await fs.readFile(md, 'utf8'));
  const origFile = path.join(ROOT, 'soporte/_content/_originales', `${data.slug}.html`);
  if (!(await exists(origFile))) continue;
  const orig = decode((await fs.readFile(origFile, 'utf8')).replace(/<h1>[\s\S]*?<\/h1>/, '').replace(/<\/(p|li|h\d|div)>/g, '\n').replace(/<br\s*\/?>/g, '\n').replace(/<[^>]+>/g, ' '));
  const mine = body.replace(/^#{1,6} .*$/gm, '').replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/[*_>#`|-]/g, ' ').replace(/\[!(NOTE|WARNING|TIP)\]/g, '');
  const origSet = new Set(sentences(orig));
  // Excepción: rutas o frases formadas casi solo por nombres de interfaz (texto en negrita), que deben
  // coincidir con lo que el usuario ve en pantalla. Se informan como aviso, no como problema.
  const uiWords = new Set([...body.matchAll(/\*\*([^*]+)\*\*/g)].flatMap(m => norm(m[1]).split(' ')));
  const isUiPath = s => s.split(' ').filter(w => !uiWords.has(w) && !/^(el|la|los|las|de|del|en|y|o|a|→|boton|bloque|menu|icono|desde|haz|clic)$/.test(w)).length <= 2;
  const same = [];
  for (const s of sentences(mine).filter(x => origSet.has(x))) {
    if (isUiPath(s)) console.log(`  · ${data.slug}: ruta de interfaz igual al original (permitido): «${s}»`);
    else same.push(s);
  }
  // Secuencias de 8 palabras seguidas compartidas, dentro de un mismo bloque (párrafo, elemento de lista
  // o encabezado), para no contar uniones entre un encabezado y el párrafo siguiente.
  const grams = text => {
    const g = new Set();
    for (const block of text.split(/\n+/)) {
      const w = norm(block).split(' ').filter(Boolean);
      for (let i = 0; i + 8 <= w.length; i++) g.add(w.slice(i, i + 8).join(' '));
    }
    return g;
  };
  const og = grams(orig);
  const shared = [...grams(mine)].filter(g => og.has(g));
  report.push({ slug: data.slug, identical: same.length, shared8: shared.length });
  if (process.env.VERBOSE) shared.forEach(g => console.log(`    ${data.slug}: ${g}`));
  if (same.length) same.forEach(s => fail(`${data.slug}: frase idéntica al original: «${s}»`));
}
for (const r of report) console.log(`· ${r.slug}: ${r.identical} frases idénticas · ${r.shared8} secuencias de 8 palabras compartidas`);

console.log(problems ? `\n${problems} problemas` : '\n✓ Sin problemas');
process.exitCode = problems ? 1 : 0;
