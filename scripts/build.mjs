// Build the static site: guide/*.md -> dist/*.html
// Calendar dates in the trip window are rewritten as trip days (Day 1 = first
// driving day) so the public site carries no calendar dates.
import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';
import crypto from 'node:crypto';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SRC = path.join(ROOT, 'guide');
const OUT = path.join(ROOT, 'dist');
const SITE_TITLE = 'LA → Yonkers Road Trip';
const TRIP_START = Date.UTC(2026, 11, 4); // Day 1
const LAST_DAY = 31; // end of the Yonkers stay
const DRIVING_DAYS = 12;
const maps = JSON.parse(fs.readFileSync(path.join(ROOT, 'maps.json'), 'utf8'));

// ---------- date neutralizing ----------
const MONTH = '(December|Dec\\.?|January|Jan\\.?)';
const WEEKDAY = '(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|Mon|Tues|Tue|Wed|Thurs|Thur|Thu|Fri|Sat|Sun)';

function dayNumber(month, d, year) {
  const m = month.startsWith('Jan') ? 0 : 11;
  const y = year ? Number(year) : m === 0 ? 2027 : 2026;
  const n = Math.round((Date.UTC(y, m, Number(d)) - TRIP_START) / 86400000) + 1;
  return n >= 1 && n <= LAST_DAY ? n : null;
}
function isoDay(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const n = Math.round((Date.UTC(y, m - 1, d) - TRIP_START) / 86400000) + 1;
  return n >= 1 && n <= LAST_DAY ? n : null;
}

function neutralizeDates(md) {
  // day-page file links first, so the ISO rule below doesn't touch them
  // (both "../days/2026-12-05.md" and the same-folder "2026-12-05.md")
  md = md.replace(/(\]\([^)\s]*?)(\d{4}-\d{2}-\d{2})\.md/g, (m, pre, iso) => {
    const n = isoDay(iso);
    return n ? `${pre}day-${n}.md` : m;
  });
  // set link targets and bare URLs aside so dates inside them (ticket URLs
  // like /show/2026-12-09-…) are left intact
  const kept = [];
  md = md.replace(/\]\([^)\s]+\)|<https?:[^>\s]+>|https?:\/\/[^\s)>\]]+/g, (m) => `\u0000${kept.push(m) - 1}\u0000`);
  // "# Day 2 · Saturday, December 5" -> "# Day 2 · Saturday"
  md = md.replace(new RegExp(`^# Day (\\d+) · ${WEEKDAY}, ${MONTH} \\d{1,2}$`, 'gm'), '# Day $1 · $2');
  // ranges: "December 4–15, 2026", "December 16, 2026–January 3, 2027"
  md = md.replace(
    new RegExp(`${MONTH} (\\d{1,2})(?:, (\\d{4}))?\\s*[–-]\\s*(?:${MONTH} )?(\\d{1,2})(?:, (\\d{4}))?(?!\\d)`, 'g'),
    (m, m1, d1, y1, m2, d2, y2) => {
      const a = dayNumber(m1, d1, y1);
      const b = dayNumber(m2 || m1, d2, y2);
      return a && b ? `Days ${a}–${b}` : m;
    },
  );
  // single dates, with optional weekday: "Wed, Dec 16" -> "Day 13 (Wed)"
  md = md.replace(
    new RegExp(`(?:${WEEKDAY},? )?${MONTH} (\\d{1,2})(?:, (\\d{4}))?(?![\\d–])`, 'g'),
    (m, wd, mon, d, y) => {
      const n = dayNumber(mon, d, y);
      if (!n) return m;
      return wd ? `Day ${n} (${wd})` : `Day ${n}`;
    },
  );
  // ISO dates inside the trip window (verification dates stay as they are)
  md = md.replace(/\b(\d{4}-\d{2}-\d{2})\b/g, (m, iso) => {
    const n = isoDay(iso);
    return n ? `Day ${n}` : m;
  });
  // tidy wording the rewrite leaves behind
  md = md
    .replace(/\[(\d+) · Day \1\]/g, '[Day $1]')
    .replace(/\| Day \/ date \|/g, '| Day |')
    .replace(/Dated itinerary/g, 'Itinerary')
    .replace(/^\*\*Days 1–12 · 12 days · /m, '**12 days · ');
  return md.replace(/\u0000(\d+)\u0000/g, (m, i) => kept[Number(i)]);
}

// ---------- helpers ----------
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const mapsSearch = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
const mapsDir = (q) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`;

function parseFrontMatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) return { meta: {}, body: text };
  const meta = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([\w-]+):\s*(.*)$/);
    if (!kv) continue;
    try { meta[kv[1]] = JSON.parse(kv[2]); } catch { meta[kv[1]] = kv[2]; }
  }
  return { meta, body: text.slice(m[0].length) };
}

const label = (s) => String(s).replace(/-/g, ' ');

// Source path (relative to guide/) -> output path (relative to dist/)
function outPath(rel) {
  if (rel === 'README.md') return 'index.html';
  const day = rel.match(/^days\/(\d{4}-\d{2}-\d{2})\.md$/);
  if (day) return `days/day-${isoDay(day[1])}.html`;
  return rel.replace(/\.md$/, '.html');
}

// ---------- page chrome ----------
const NAV = [
  ['index.html', 'Home'],
  ['itinerary.html', 'Itinerary'],
  ['places.html', 'Places'],
  ['food.html', 'Food'],
  ['music.html', 'Music'],
  ['travel-notes.html', 'Road notes'],
];

function dayStrip(prefix, current) {
  const links = [];
  for (let n = 1; n <= DRIVING_DAYS; n++) {
    links.push(n === current
      ? `<span aria-current="page">${n}</span>`
      : `<a href="${prefix}days/day-${n}.html">${n}</a>`);
  }
  return `<nav class="days" aria-label="Trip days"><span class="days-label">Day</span>${links.join('')}</nav>`;
}

function page({ title, body, rel, dayNum }) {
  const depth = rel.split('/').length - 1;
  const prefix = '../'.repeat(depth);
  const nav = NAV.map(([href, text]) =>
    `<a href="${prefix}${href}"${href === rel ? ' aria-current="page"' : ''}>${text}</a>`).join('');
  const docTitle = rel === 'index.html' ? SITE_TITLE : `${title} · ${SITE_TITLE}`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow, noarchive, nosnippet, noimageindex">
<meta name="referrer" content="no-referrer">
<meta name="color-scheme" content="light dark">
<title>${esc(docTitle)}</title>
<link rel="stylesheet" href="${prefix}style.css">
<script src="${prefix}offline.js" defer></script>
</head>
<body>
<header class="site">
  <a class="brand" href="${prefix}index.html">${esc(SITE_TITLE)}</a>
  <nav class="main" aria-label="Main">${nav}</nav>
  ${dayStrip(prefix, dayNum)}
</header>
<main>
${body}
</main>
<footer class="site"><span id="offline-status"></span></footer>
</body>
</html>
`;
}

// ---------- rendering ----------
marked.use({ gfm: true });

function render(rel, text) {
  let { meta, body } = parseFrontMatter(text);
  const isDay = rel.startsWith('days/');
  const isPlace = rel.startsWith('places/');
  let dayNum = null;

  if (rel === 'README.md') {
    // drop the authoring note about this being Markdown for a future website
    body = body.replace(/^This section is self-contained Markdown.*$/m, '');
  }

  body = neutralizeDates(body);

  if (isDay) {
    dayNum = Number(meta.day_number);
    // hotel address -> map search + directions
    body = body.replace(/^\| Overnight \| \*\*(.+?)\*\*, (.+?) \|$/m, (m, name, addr) => {
      const q = `${name}, ${addr}`;
      return `| Overnight | **${name}**, [${addr}](${mapsSearch(q)}) · [Directions](${mapsDir(q)}) |`;
    });
  }

  let html = marked.parse(body);

  // .md links -> .html pages
  html = html.replace(/href="([^"#:]+?)\.md(#[^"]*)?"/g, (m, p, hash = '') => {
    const target = path.posix.normalize(path.posix.join(path.posix.dirname(rel), `${p}.md`));
    const from = path.posix.dirname(outPath(rel));
    let to = path.posix.relative(from, outPath(target));
    return `href="${to}${hash}"`;
  });
  // the guide's JSON research files aren't published; keep the words, drop the link
  html = html.replace(/<a href="[^":]+\.json">([^<]+)<\/a>/g, '$1');
  // external links
  html = html.replace(/<a href="(https?:[^"]+)"/g, '<a href="$1" rel="noopener noreferrer"');
  // scrollable tables on phones
  html = html.replace(/<table>/g, '<div class="table-wrap"><table>').replace(/<\/table>/g, '</table></div>');

  const h1 = (body.match(/^# (.+)$/m) || [, rel])[1].replace(/[*_`]/g, '');
  let title = h1;

  if (isDay) {
    title = `Day ${dayNum} · ${meta.start} → ${meta.destination}`;
    const extras = [];
    if (maps[String(dayNum)]) {
      extras.push(`<a class="button" href="${esc(maps[String(dayNum)])}" rel="noopener noreferrer">Open Day ${dayNum} map</a>`);
    }
    const pager = [
      dayNum > 1 ? `<a href="day-${dayNum - 1}.html">← Day ${dayNum - 1}</a>` : '<span></span>',
      dayNum < DRIVING_DAYS ? `<a href="day-${dayNum + 1}.html">Day ${dayNum + 1} →</a>` : '<span></span>',
    ].join('');
    // put map button right after the route heading
    if (extras.length) html = html.replace(/(<\/h2>)/, `$1\n<p class="actions">${extras.join(' ')}</p>`);
    html += `\n<nav class="pager" aria-label="Previous and next day">${pager}</nav>`;
  }

  if (isPlace) {
    const tags = [];
    if (meta.states) tags.push([].concat(meta.states).join(', '));
    if (meta.venue_type) tags.push(meta.venue_type);
    else if (meta.type) tags.push(label(meta.type));
    if (meta.route_relevance) tags.push(label(meta.route_relevance));
    const status = meta.visit_status ? `<span class="tag status-${esc(meta.visit_status)}">${esc(label(meta.visit_status))}</span>` : '';
    const line = `<p class="meta">${tags.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}${status}</p>`;
    html = html.replace(/(<\/h1>)/, `$1\n${line}`);
  }

  if (rel === 'README.md' || rel === 'itinerary.md') {
    const tripMap = maps.trip ? `<p class="actions"><a class="button" href="${esc(maps.trip)}" rel="noopener noreferrer">Open the whole-trip map</a></p>` : '';
    if (tripMap) html = html.replace(/(<\/h1>)/, `$1\n${tripMap}`);
  }

  return page({ title, body: html, rel: outPath(rel), dayNum });
}

// ---------- build ----------
fs.rmSync(OUT, { recursive: true, force: true });
const files = [];
for (const dir of ['', 'days', 'places']) {
  for (const f of fs.readdirSync(path.join(SRC, dir))) {
    if (f.endsWith('.md')) files.push(dir ? `${dir}/${f}` : f);
  }
}
for (const rel of files) {
  const out = path.join(OUT, outPath(rel));
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, render(rel, fs.readFileSync(path.join(SRC, rel), 'utf8')));
}
fs.copyFileSync(path.join(ROOT, 'static/style.css'), path.join(OUT, 'style.css'));
fs.copyFileSync(path.join(ROOT, 'static/_headers'), path.join(OUT, '_headers'));
fs.copyFileSync(path.join(ROOT, 'static/robots.txt'), path.join(OUT, 'robots.txt'));
fs.writeFileSync(path.join(OUT, '404.html'), page({
  title: 'Not found',
  rel: '404.html',
  body: '<h1>Page not found</h1><p><a href="/">Back to the guide</a></p>',
}).replace(/(href|src)="(?!https?:|\/)/g, '$1="/'));

// ---------- offline: service worker that saves every page ----------
const walk = (d) => fs.readdirSync(d, { withFileTypes: true })
  .flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const assets = walk(OUT)
  .map((f) => path.relative(OUT, f).split(path.sep).join('/'))
  .filter((f) => !['_headers', 'robots.txt'].includes(f))
  .sort();
const hash = crypto.createHash('sha256');
for (const f of assets) hash.update(f).update(fs.readFileSync(path.join(OUT, f)));
const version = hash.digest('hex').slice(0, 12);
assets.push('offline.js'); // written below; saved too so pages keep their status line offline
const tpl = (name) => fs.readFileSync(path.join(ROOT, 'static', name), 'utf8')
  .replace('__VERSION__', version)
  .replace('__COUNT__', String(assets.length))
  .replace('__ASSETS__', JSON.stringify(assets.map((f) => `/${f}`)));
fs.writeFileSync(path.join(OUT, 'sw.js'), tpl('sw.js'));
fs.writeFileSync(path.join(OUT, 'offline.js'), tpl('offline.js'));
console.log(`Built ${files.length} pages into dist/ (offline cache ${version}, ${assets.length} files)`);
