#!/usr/bin/env node
/* ============================================================================
   Genera una página real por curso y por tema (para que Google las encuentre),
   además de 404.html, sitemap.xml y robots.txt.

   Uso:  node tools/generar-paginas.mjs        (Node 18+, sin dependencias)

   Cuándo ejecutarlo: después de cambiar index.html (cabecera, pie…) o los
   cursos, temas, vídeos o PDF de assets/app.js. Las páginas generadas llevan
   un aviso al principio: no se editan a mano.

   Cómo funciona: cada página es una copia de index.html con su propio título,
   descripción y dirección canónica, y con el contenido del tema ya escrito en
   HTML (vídeos y PDF). Al cargarse, assets/app.js dibuja encima la misma
   interfaz de siempre.
   ============================================================================ */
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { CURSO, NOMBRE, LAB, SIM, PRAC, AFINES } from './enlaces.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://' + readFileSync(join(ROOT, 'CNAME'), 'utf8').trim();
const INDEX = readFileSync(join(ROOT, 'index.html'), 'utf8');
/* El bloque <!--seo:…--> y el <main> de index.html los escribe este programa; no se copian a las demás páginas. */
const SHELL = INDEX.replace(/<!--seo:inicio-->[\s\S]*?<!--seo:fin-->\n?/, '');
const APP = readFileSync(join(ROOT, 'assets/app.js'), 'utf8');
const MARK = '<!-- GENERADO por tools/generar-paginas.mjs a partir de index.html y assets/app.js: no editar a mano -->';

/* ---- datos del catálogo (la parte de app.js anterior a las utilidades) ---- */
const a = APP.indexOf('const P = '), b = APP.indexOf('/* ===================== utilidades');
if (a < 0 || b < 0) throw new Error('No encuentro el catálogo en assets/app.js');
const D = vm.runInNewContext(APP.slice(a, b) + ';({L, COURSES, MATS, LOOK, TABS, BOOKS})');
const { L, COURSES, MATS, LOOK, TABS, BOOKS } = D;

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const cu = (c) => `/${c.id}/`;
const tu = (c, i) => `/${c.id}/${c.topics[i].s}/`;
const mats = (c, i) => MATS[`${c.id}/${i + 1}`] || [];
const vcount = (keys) => keys.reduce((s, k) => s + (L[k]?.[2] || 0), 0);

/* ---- comprobaciones ---- */
for (const c of COURSES) {
  const seen = new Set();
  c.topics.forEach((t, i) => {
    if (!t.s) throw new Error(`Falta el slug (s:) en ${c.id}, tema ${i + 1}`);
    if (seen.has(t.s)) throw new Error(`Slug repetido en ${c.id}: ${t.s}`);
    seen.add(t.s);
  });
}

/* ---- plantilla de página ---- */
const OGIMG = `<meta property="og:image" content="${SITE}/img/compartir.png">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta property="og:locale" content="es_ES">\n<meta name="twitter:card" content="summary_large_image">`;
const ldjson = (o) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': o }).replace(/</g, '\\u003c')}</script>`;
const AUTOR = { '@type': 'Person', '@id': SITE + '/#alfonso', name: 'Alfonso Ortega Lorca', jobTitle: 'Profesor de Física y Química', url: SITE + '/', sameAs: ['https://www.youtube.com/channel/UCa2BZMhRhM8FObBprOeLCcA'] };
const migas = (...xs) => ({ '@type': 'BreadcrumbList', itemListElement: xs.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + path })) });
function page({ path, title, description, main, robots, ld }) {
  let h = SHELL;
  const rep = (re, val, what) => { if (!re.test(h)) throw new Error(`No encuentro ${what} en index.html`); h = h.replace(re, val); };
  rep(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`, '<title>');
  rep(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(description)}">`, 'la meta descripción');
  rep(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${SITE}${path}">` +
    `\n<meta property="og:type" content="website">\n<meta property="og:site_name" content="La Pizarra de Alfonso">` +
    `\n<meta property="og:title" content="${esc(title)}">\n<meta property="og:description" content="${esc(description)}">` +
    `\n<meta property="og:url" content="${SITE}${path}">\n${OGIMG}` + (ld ? '\n' + ldjson(ld) : '') +
    (robots ? `\n<meta name="robots" content="${robots}">` : ''), 'la dirección canónica');
  rep(/<main id="app">[\s\S]*?<\/main>/, `<main id="app">\n${main}\n</main>`, '<main id="app">');
  return h.replace('<!DOCTYPE html>', '<!DOCTYPE html>\n' + MARK);
}

const head = (c, crumb, isTopic) => `<section class="chead" style="--c:${LOOK[c.id].c};--t:${LOOK[c.id].t}"><div class="wrap">
<div class="crumb"><a href="/">Inicio</a> › <a href="${cu(c)}">${esc(c.full)}</a>${crumb ? ` › ${esc(crumb)}` : ''}</div>
${isTopic ? `<p class="ct">${esc(c.full)}</p>` : `<h1>${esc(c.full)}</h1>`}</div></section>`;

const side = (c, cur) => `<nav class="side" aria-label="Temas"><p>Temas de ${esc(c.name)}</p>${c.topics.map((t, i) =>
  `<a href="${tu(c, i)}"${i === cur ? ' aria-current="page"' : ''}><b>${i + 1}</b><span>${esc(t.t)}</span></a>`).join('')}</nav>`;

/* ---- título para buscadores: tema + nivel + lo que hay de verdad en el tema ---- */
const NIVEL = { '2-eso': '2.º ESO', '3-eso': '3.º ESO', '4-eso': '4.º ESO', '1-bach': '1.º Bachillerato', 'quimica-2-bach': '2.º Bachillerato', 'fisica-2-bach': '2.º Bachillerato' };
const MATERIA = { 'quimica-2-bach': 'Química', 'fisica-2-bach': 'Física' };
const resuelto = (m) => /_sol\d|resuelt|resoluci|\bsoluci|solucionari/i.test(m.title + ' ' + m.url) && !/sin (resolver|soluci)/i.test(m.title);
function tituloTema(c, t, M) {
  const pr = M.filter((m) => m.tipo === 'problemas'), nv = NIVEL[c.id];
  if (/^ex[aá]men/i.test(t.t)) return `${t.t} de ${MATERIA[c.id] || 'Física y Química'} ${nv} (PDF)`;
  const base = `${t.t} ${nv}`;
  const q = [pr.length ? (pr.some(resuelto) ? 'problemas resueltos' : 'problemas') : '', M.some((m) => m.tipo === 'apuntes') ? 'apuntes' : '', M.some((m) => m.tipo === 'examenes') ? 'exámenes' : '', t.pl.length && !M.length ? 'vídeos' : ''].filter(Boolean);
  const junta = (a) => a.length > 1 ? a.slice(0, -1).join(', ') + (/^i/i.test(a.at(-1)) ? ' e ' : ' y ') + a.at(-1) : a[0];
  while (q.length > 1 && `${base}: ${junta(q)} (PDF)`.length > 72) q.pop();
  return q.length ? `${base}: ${junta(q)}${M.length ? ' (PDF)' : ''}` : base;
}

/* ---- texto propio del tema: textos/<curso>/<slug>.html (opcional) ---- */
const texto = (c, t) => { const f = join(ROOT, 'textos', c.id, t.s + '.html'); return existsSync(f) ? `<article id="explicacion" class="txt">\n${readFileSync(f, 'utf8').trim()}\n</article>\n` : ''; };

/* ---- enlaces internos: temas, prácticas, simulaciones y ejercicios (datos en tools/enlaces.mjs) ---- */
const REF = Object.fromEntries(Object.entries(CURSO).map(([k, id]) => [id, k]));
const tema = (ref) => { const [k, i] = ref.split('.'), c = COURSES.find((x) => x.id === CURSO[k]), t = c?.topics[i - 1]; if (!t) throw new Error('tools/enlaces.mjs: no existe el tema ' + ref); return { url: tu(c, i - 1), t: t.t, curso: NOMBRE[k] }; };
const aTema = (ref) => { const x = tema(ref); return `<a href="${x.url}">${esc(x.t)} (${esc(x.curso)})</a>`; };
const labT = {};
for (const k of Object.keys(LAB)) { const f = join(ROOT, 'lab', k, 'index.html'); if (!existsSync(f)) throw new Error('tools/enlaces.mjs: no existe la práctica ' + k); labT[k] = readFileSync(f, 'utf8').match(/<title>[^·<]*· (.*?) · El laboratorio/)[1]; }
const simT = {};
for (const k of Object.keys(SIM)) simT[k] = esc(readFileSync(join(ROOT, 'simulaciones', k + '.html'), 'utf8').match(/<title>([^<]*)<\/title>/)[1]);
const LI = (a) => `<ul>${a.map((x) => `<li>${x}</li>`).join('')}</ul>`;
function relacionado(c, i) {
  const ref = `${REF[c.id]}.${i + 1}`, o = [];
  const de = (M) => Object.keys(M).filter((k) => M[k].includes(ref));
  const pr = de(PRAC), si = de(SIM), la = de(LAB), af = AFINES(ref);
  if (pr.length) o.push(`<h3>Ejercicios con datos nuevos</h3>${LI(pr.map((k) => `<a href="/practica/#${k}">Practica: ${esc(PRAC_T[k])}</a>`))}`);
  if (si.length) o.push(`<h3>Laboratorio virtual</h3>${LI(si.map((k) => `<a href="/simulaciones/${k}.html">${simT[k]}</a>`))}`);
  if (la.length) o.push(`<h3>Prácticas de laboratorio</h3><p>Tablas y hojas de cálculo para descargar de las prácticas de mi libro <a href="/libro/">El laboratorio listo para usar</a>:</p>${LI(la.map((k) => `<a href="/lab/${k}/">${labT[k]}</a>`))}`);
  if (af.length) o.push(`<h3>Temas relacionados</h3>${LI(af.map(aTema))}`);
  return o.length ? `<section id="relacionado" class="txt rel"><h2>Sigue con este tema</h2>${o.join('')}</section>\n` : '';
}
/* escribe un bloque entre marcas en una página que no es generada (se puede repetir sin duplicarlo) */
function bloque(f, html, ancla, despues) {
  const p = join(ROOT, f), a = '<!--enlaces:inicio-->', z = '<!--enlaces:fin-->';
  let h = readFileSync(p, 'utf8').replace(new RegExp(`${a}[\\s\\S]*?${z}\\n?`), '');
  const n = h.indexOf(ancla); if (n < 0) throw new Error(`${f}: no encuentro ${ancla}`);
  const q = despues ? n + ancla.length : n;
  h = h.slice(0, q) + (despues ? '\n' : '') + a + html + z + (despues ? '' : '\n') + h.slice(q);
  h = despues ? h.replace(z + '\n\n', z + '\n') : h;
  writeFileSync(p, h);
}
const PRAC_T = {};
{ const h = readFileSync(join(ROOT, 'practica/index.html'), 'utf8'); let cur = '', cl = '';
  for (const l of h.slice(h.indexOf('const STAGES')).split('\n')) { let m; if ((m = l.match(/^\s*\{ id: '(\w+)', label: '([^']+)', topics:/))) { cur = m[1]; cl = m[2]; } else if ((m = l.match(/^\s*\{ id: '(\w+)', label: '([^']+)', gens:/))) PRAC_T[`${cur}-${m[1]}`] = `${m[2]} (${cl})`; if (/^\s*function /.test(l)) break; }
  for (const k of new Set([...Object.keys(PRAC), ...Object.keys(PRAC_T)])) if (!PRAC[k] || !PRAC_T[k]) throw new Error('tools/enlaces.mjs: revisa el ejercicio ' + k); }
for (const k of Object.keys(LAB)) bloque(`lab/${k}/index.html`, `<div class="tips"><p><b>La teoría de esta práctica:</b> ${LAB[k].map((r) => aTema(r).replace('<a ', '<a style="color:var(--c);font-weight:700;text-decoration:underline" ')).join(' · ')}</p></div>`, '<div class="bkline">');
const EST = 'max-width:80rem;margin:24px auto;padding:16px 20px;border:2px solid #6366f1;border-radius:16px;font-size:16px;line-height:1.6';
for (const k of Object.keys(SIM)) bloque(`simulaciones/${k}.html`, `<nav aria-label="Temas relacionados" style="width:calc(100% - 32px);box-sizing:border-box;${EST}"><b>Apuntes, problemas y vídeos de este tema:</b> ${SIM[k].map((r) => aTema(r).replace('<a ', '<a style="text-decoration:underline;font-weight:700" ')).join(' · ')}</nav>`, '</main>', true);
bloque('practica/index.html', `<nav aria-label="Temas" style="margin-top:24px;padding:18px 20px;background:#fff;border:1px solid #e2e8f0;border-radius:16px;font-size:15px;line-height:1.7"><p id="ver-tema" style="font-weight:700"></p><details><summary style="cursor:pointer;font-weight:700">Todos los temas con ejercicios</summary><ul>${[...new Set(Object.values(PRAC).flat())].map((r) => `<li>${aTema(r).replace('<a ', '<a style="text-decoration:underline" ')}</li>`).join('')}</ul></details><script type="application/json" id="temas-json">${JSON.stringify(Object.fromEntries(Object.entries(PRAC).map(([k, [r]]) => [k, [tema(r).url, `${tema(r).t} (${tema(r).curso})`]])))}</script></nav>`, '</main>', true);

/* ---- páginas de tema ---- */
/* ---- página «Mis libros» (/libros/), a partir de BOOKS; usa el aspecto de las páginas de libro ---- */
{
  const tpl = readFileSync(join(ROOT, 'libro-termoquimica/index.html'), 'utf8');
  const gc = tpl.slice(tpl.indexOf('<script data-goatcounter'), tpl.indexOf('<script type="application/ld+json">'));
  const foot = tpl.slice(tpl.indexOf('<footer>'));
  const AMZ = (b) => `https://www.amazon.es/dp/${b.asin}?tag=alfonso0a9-21`;
  const cards = BOOKS.map((b) => `<div class="bkcard" data-book="${esc(b.id)}"><a href="../${b.url}"><img src="../${b.img}" width="480" height="${b.h}" alt="Portada de ${esc(b.t)}" loading="lazy"></a><div>${b.nuevo ? '<span class="nv">Novedad</span>' : ''}<span class="para">Para el ${esc(b.para)}</span><h2><a href="../${b.url}">${esc(b.t)}</a></h2><p>${esc(b.d)}</p><div class="bkbtns" data-w="libros"><a class="amz" href="${AMZ(b)}" target="_blank" rel="sponsored noopener">Ver en Amazon</a><a class="btn ghost" href="../${b.url}">Qué incluye</a></div></div></div>`).join('\n');
  const html = `<!DOCTYPE html>
${MARK}
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Mis libros de Física y Química | La Pizarra de Alfonso</title>
<meta name="description" content="Libros de Alfonso Ortega Lorca: problemas resueltos paso a paso para 2.º de Bachillerato y la PAU, y prácticas de laboratorio de Física y Química para el profesorado.">
<link rel="canonical" href="${SITE}/libros/">
<meta property="og:type" content="website">
<meta property="og:title" content="Mis libros · La Pizarra de Alfonso">
<meta property="og:url" content="${SITE}/libros/">
${OGIMG}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../lab/lab.css?v=5">
<style>
.bklist{display:grid;gap:22px}
.bkcard{display:flex;gap:clamp(18px,3vw,34px);align-items:flex-start;background:#fff;border:3px solid var(--ink);border-radius:22px;padding:clamp(18px,2.6vw,28px);box-shadow:0 5px 0 var(--ink)}
.bkcard>a{flex:none}
.bkcard img{width:clamp(110px,16vw,160px);height:auto;border:3px solid var(--ink);border-radius:4px 10px 10px 4px;box-shadow:5px 7px 0 var(--ink);background:#fff}
.bkcard h2{font-size:clamp(21px,2.4vw,27px);line-height:1.15;margin:6px 0 8px}
.bkcard p{margin:0 0 16px;font-weight:600;color:#3d3a52}
.bkcard .para{font-weight:800;font-size:13px;letter-spacing:.04em;text-transform:uppercase;color:var(--c)}
.bkcard .nv{display:inline-block;margin-right:8px;background:#f97316;color:#fff;border:2px solid var(--ink);border-radius:999px;padding:0 9px;font-weight:800;font-size:12px}
@media(max-width:560px){.bkcard{flex-direction:column}}
</style>
${gc}</head>
<body style="--c:#5b3fd1;--t:#ece8ff">
<header>
  <div class="wrap bar">
    <a href="../" class="brand"><span class="mark" aria-hidden="true"></span><span>La Pizarra de Alfonso<small>Física y Química · ESO y Bachillerato</small></span></a>
    <a class="btn ghost hb" href="../practica/"><span class="lg">Practica con ejercicios</span><span class="sm">Practica</span></a>
  </div>
</header>
<main>
<section class="hero"><div class="wrap" style="position:relative;z-index:1;padding-block:clamp(28px,4vw,48px)">
  <div class="crumb"><a href="../">Inicio</a> › Mis libros</div>
  <h1><span>Mis libros</span></h1>
  <p class="lede">Problemas resueltos paso a paso para 2.º de Bachillerato y la PAU, y prácticas de laboratorio para el profesorado. Todos en papel, en Amazon.</p>
</div></section>
<div class="wrap bklist" style="padding-block:34px 46px;max-width:1080px">
${cards}
</div>
</main>
${foot}`;
  mkdirSync(join(ROOT, 'libros'), { recursive: true });
  writeFileSync(join(ROOT, 'libros/index.html'), html);
}

const urls = [{ loc: '/', pr: '1.0' }, { loc: '/libros/', pr: '0.9' }, ...BOOKS.map((b) => ({ loc: '/' + b.url, pr: '0.9' })), { loc: '/practica/', pr: '0.8' }];
let n = 0;
for (const c of COURSES) {
  c.topics.forEach((t, i) => {
    const M = mats(c, i);
    const vids = vcount(t.pl);
    const parts = [];
    if (t.pl.length) parts.push(`<h2>Vídeos</h2><ul>${t.pl.map((k) => `<li><a href="https://www.youtube.com/playlist?list=${esc(L[k][0])}" target="_blank" rel="noopener">${esc(L[k][3])}</a>${L[k][2] ? ` (${L[k][2]} vídeos)` : ''}</li>`).join('')}</ul>`);
    if (t.sim) parts.push(`<h2>Laboratorio virtual</h2><ul>${t.sim.map(([f, l]) => `<li><a href="/simulaciones/${f}.html">Simulación interactiva: ${esc(l)}</a></li>`).join('')}</ul>`);
    for (const [key, name] of TABS.slice(1)) {
      const list = M.filter((m) => m.tipo === key);
      if (list.length) parts.push(`<h2>${esc(name)}</h2><ul>${list.map((m) => `<li><a href="/${esc(m.url)}" target="_blank" rel="noopener">${esc(m.title)}</a> · PDF, ${m.pages} ${m.pages === 1 ? 'página' : 'páginas'}</li>`).join('')}</ul>`);
    }
    const what = [vids ? `${vids} vídeos` : (t.pl.length ? 'vídeos' : ''), M.some((m) => m.tipo === 'apuntes') ? 'apuntes' : '', M.some((m) => m.tipo === 'problemas') ? (M.some((m) => m.tipo === 'problemas' && resuelto(m)) ? 'problemas resueltos' : 'problemas') : '', M.some((m) => m.tipo === 'examenes') ? 'exámenes' : ''].filter(Boolean);
    const whatTxt = what.length > 1 ? what.slice(0, -1).join(', ') + ' y ' + what.at(-1) : (what[0] || 'materiales');
    let description = `${t.t} (${c.full}): ${whatTxt}, gratis. ${t.d || ''}`.trim();
    if (description.length > 160) description = description.slice(0, 157).replace(/\s+\S*$/, '') + '…';
    const main = `${head(c, `Tema ${i + 1}`, true)}
<div class="wrap layout">${side(c, i)}<div>
<div class="thead"><h1>${i + 1}. ${esc(t.t)}</h1>${t.d ? `<p class="tintro">${esc(t.d)}</p>` : ''}</div>
${parts.join('\n') || '<p>Pronto habrá materiales en este tema.</p>'}
${texto(c, t)}${relacionado(c, i)}<p>${i > 0 ? `<a href="${tu(c, i - 1)}">← Tema ${i}: ${esc(c.topics[i - 1].t)}</a>` : ''}${i < c.topics.length - 1 ? ` · <a href="${tu(c, i + 1)}">Tema ${i + 2}: ${esc(c.topics[i + 1].t)} →</a>` : ''}</p>
</div></div>`;
    const path = tu(c, i);
    mkdirSync(join(ROOT, path), { recursive: true });
    writeFileSync(join(ROOT, path, 'index.html'), page({ path, title: tituloTema(c, t, M), description, main, ld: [
      migas(['Inicio', '/'], [c.full, cu(c)], [t.t, path]),
      { '@type': 'LearningResource', name: `${t.t} (${c.full})`, description, url: SITE + path, inLanguage: 'es', isAccessibleForFree: true, educationalLevel: c.full.replace(/^(Química|Física) /, ''), learningResourceType: what, about: t.t, author: AUTOR },
    ] }));
    urls.push({ loc: path, pr: '0.7' }); n++;
  });

  /* ---- página de curso ---- */
  const total = c.topics.reduce((s, t, i) => s + mats(c, i).length, 0);
  const main = `${head(c, '', false)}
<div class="wrap layout">${side(c, -1)}<div>
<div class="thead"><h2>Temas del curso</h2></div>
<ul>${c.topics.map((t, i) => `<li><a href="${tu(c, i)}">${i + 1}. ${esc(t.t)}</a>${t.d ? ` — ${esc(t.d)}` : ''}</li>`).join('')}</ul>
</div></div>`;
  mkdirSync(join(ROOT, cu(c)), { recursive: true });
  writeFileSync(join(ROOT, cu(c), 'index.html'), page({
    path: cu(c), main, ld: [migas(['Inicio', '/'], [c.full, cu(c)])],
    title: `${c.full}: vídeos, apuntes y problemas resueltos | La Pizarra de Alfonso`,
    description: `${c.full} explicada tema a tema: vídeos, apuntes, problemas resueltos y exámenes${total ? ` (${total} PDF)` : ''}. Gratis.`,
  }));
  urls.push({ loc: cu(c), pr: '0.9' });
}

/* ---- portada: contenido y enlaces escritos en HTML (assets/app.js dibuja encima) ---- */
{
  const title = INDEX.match(/<title>([\s\S]*?)<\/title>/)[1], desc = INDEX.match(/<meta name="description" content="([^"]*)">/)[1];
  const seo = `<!--seo:inicio--><meta property="og:type" content="website">\n<meta property="og:site_name" content="La Pizarra de Alfonso">\n<meta property="og:title" content="${title}">\n<meta property="og:description" content="${desc}">\n<meta property="og:url" content="${SITE}/">\n${OGIMG}\n${ldjson([
    { '@type': 'WebSite', '@id': SITE + '/#web', name: 'La Pizarra de Alfonso', alternateName: ['La Pizarra de Alfonso Ortega', 'lapizarradealfonso.com'], url: SITE + '/', inLanguage: 'es', publisher: { '@id': SITE + '/#alfonso' } }, AUTOR])}<!--seo:fin-->`;
  const main = `<main id="app">
<section class="hero"><div class="wrap"><h1>Física y Química <span>explicada fácil</span>, de 2º ESO a 2º Bachillerato</h1>
<p class="lede">Vídeos, apuntes, problemas resueltos y exámenes, ordenados por curso y por tema.</p></div></section>
<div class="wrap">
${COURSES.map((c) => `<h2><a href="${cu(c)}">${esc(c.full)}</a></h2>\n<ul>${c.topics.map((t, i) => `<li><a href="${tu(c, i)}">${esc(t.t)}</a></li>`).join('')}</ul>`).join('\n')}
</div>
</main>`;
  writeFileSync(join(ROOT, 'index.html'), INDEX.replace(/<!--seo:inicio-->[\s\S]*?<!--seo:fin-->/, () => seo).replace(/<main id="app">[\s\S]*?<\/main>/, () => main));
}

/* ---- contacto y privacidad: cabecera y pie comunes, contenido en textos/ ---- */
for (const [id, title, description] of [
  ['contacto', 'Contacto | La Pizarra de Alfonso', 'Escribe a Alfonso Ortega, profesor de Física y Química: errores en los materiales, sugerencias y consultas del profesorado.'],
  ['privacidad', 'Política de privacidad | La Pizarra de Alfonso', 'Qué datos recoge La Pizarra de Alfonso, para qué se usan y cómo pedir que se borren.'],
]) {
  const main = readFileSync(join(ROOT, `textos/${id}.html`), 'utf8');
  if (main.includes('CLAVE_WEB3FORMS')) console.warn('⚠ Falta la clave de Web3Forms en textos/contacto.html: el formulario no enviará mensajes.');
  mkdirSync(join(ROOT, id), { recursive: true });
  writeFileSync(join(ROOT, id, 'index.html'), page({ path: `/${id}/`, title, description, main }));
  urls.push({ loc: `/${id}/`, pr: '0.3' });
}

/* ---- 404: misma web (muestra la portada), sin indexar ---- */
writeFileSync(join(ROOT, '404.html'), page({ path: '/404.html', title: 'Página no encontrada | La Pizarra de Alfonso', description: 'Esta página no existe. Vuelve a la portada de La Pizarra de Alfonso.', main: '', robots: 'noindex' }));

/* ---- prácticas de /lab/ ---- */
const labDir = join(ROOT, 'lab');
if (existsSync(join(labDir, 'index.html'))) urls.push({ loc: '/lab/', pr: '0.8' });
if (existsSync(labDir)) for (const d of readdirSync(labDir).sort()) if (existsSync(join(labDir, d, 'index.html'))) urls.push({ loc: `/lab/${d}/`, pr: '0.6' });

/* ---- simulaciones de /simulaciones/ ---- */
const simDir = join(ROOT, 'simulaciones');
if (existsSync(simDir)) {
  urls.push({ loc: '/simulaciones/', pr: '0.8' });
  for (const f of readdirSync(simDir).sort()) if (f.endsWith('.html') && f !== 'index.html') urls.push({ loc: `/simulaciones/${f}`, pr: '0.7' });
}

/* ---- sitemap y robots ---- */
const today = new Date().toISOString().slice(0, 10);
writeFileSync(join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}${u.loc}</loc><lastmod>${today}</lastmod><priority>${u.pr}</priority></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

console.log(`✔ ${n} temas, ${COURSES.length} cursos, 404.html, sitemap.xml (${urls.length} direcciones) y robots.txt`);
