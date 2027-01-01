// After a build: every local link, image and script in dist exists, and every page has one h1, a title, a description and a canonical.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
const DIST = 'dist', BASE = '', bad = [];
const walk = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
const pages = walk(DIST).filter((f) => f.endsWith('.html'));
for (const f of pages) {
  const html = readFileSync(f, 'utf8'), name = relative(DIST, f);
  const markup = html.replace(/(<script[^>]*>)[\s\S]*?<\/script>/g, '$1');   // templates inside scripts aren't links
  const refs = [...markup.matchAll(/(?:href|src|srcset|data-sound|data-tall)="([^"]+)"|url\((?:"|&quot;|&#34;)?([^)"&]+)/g)].map((m) => m[1] ?? m[2]);
  for (const ref of refs) {
    if (/^(https?:|mailto:|#|data:)/.test(ref)) continue;
    if (!ref.startsWith(`${BASE}/`)) { bad.push(`${name}: outside the base path: ${ref}`); continue; }
    const path = join(DIST, decodeURI(ref.slice(BASE.length).split(/[?#]/)[0]));
    if (!existsSync(path.endsWith('/') ? join(path, 'index.html') : path)) bad.push(`${name}: missing ${ref}`);
  }
  if ((html.match(/<h1/g) ?? []).length !== 1) bad.push(`${name}: needs exactly one h1`);
  if (name !== '404.html') for (const s of ['<title>', 'name="description"', 'rel="canonical"', 'hreflang="x-default"']) if (!html.includes(s)) bad.push(`${name}: no ${s}`);
}
if (bad.length) { console.error([...new Set(bad)].join('\n')); process.exit(1); }
console.log(`dist ok: ${pages.length} pages`);
