// Fail if any internal link in dist/ points at a missing file, or if a
// calendar date from the trip window survived the build.
import fs from 'node:fs';
import path from 'node:path';

const OUT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..', 'dist');
const walk = (d) => fs.readdirSync(d, { withFileTypes: true })
  .flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));

const problems = [];
const dateLeak = /\b(December|Dec\.?|January|Jan\.?) \d{1,2}\b|\b2026-12-\d\d\b|\b2027-01-0[1-3]\b/;
for (const file of walk(OUT).filter((f) => f.endsWith('.html'))) {
  const html = fs.readFileSync(file, 'utf8');
  for (const [, href] of html.matchAll(/href="([^"]+)"/g)) {
    if (/^(https?:|mailto:|#)/.test(href)) continue;
    const clean = href.split('#')[0];
    const target = clean.startsWith('/')
      ? path.join(OUT, clean)
      : path.resolve(path.dirname(file), clean);
    const ok = fs.existsSync(target) && (fs.statSync(target).isFile() || fs.existsSync(path.join(target, 'index.html')));
    if (!ok) problems.push(`${path.relative(OUT, file)}: broken link ${href}`);
  }
  const text = html.replace(/<[^>]+>/g, ' ').replace(/href="[^"]*"/g, '');
  const leak = text.match(dateLeak);
  const raw = text.match(/\]\([^)\n]+\)/);
  if (raw) problems.push(`${path.relative(OUT, file)}: unrendered Markdown link: "${raw[0]}"`);
  if (leak) problems.push(`${path.relative(OUT, file)}: calendar date left in text: "${leak[0]}"`);
}
if (problems.length) {
  console.error(problems.join('\n'));
  console.error(`\n${problems.length} problem(s)`);
  process.exit(1);
}
console.log('All internal links resolve; no trip calendar dates in page text.');
