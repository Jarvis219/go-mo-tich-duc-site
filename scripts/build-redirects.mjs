// Pages for the old GitHub Pages address: each one sends the visitor (and search engines) to the same page on the new domain,
// keeping the #vi / #en hash that the app adds.  node scripts/build-redirects.mjs → redirects/
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const SITE = 'https://go-mo.jarvistran.com';
const page = (to, noindex = '') => `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Gõ Mõ Tích Đức · Merit Tap</title>${noindex}
<link rel="canonical" href="${to}">
<script>location.replace(${JSON.stringify(to)} + location.hash)</script>
<meta http-equiv="refresh" content="0; url=${to}">
</head><body><p>Trang đã chuyển sang <a href="${to}">${to}</a></p><p lang="en">This page has moved to <a href="${to}">${to}</a></p></body></html>
`;
for (const path of ['', 'support/', 'privacy/', 'en/', 'en/support/', 'en/privacy/']) {
  mkdirSync(join('redirects', path), { recursive: true });
  writeFileSync(join('redirects', path, 'index.html'), page(`${SITE}/${path}`));
}
writeFileSync('redirects/404.html', page(`${SITE}/`, '<meta name="robots" content="noindex">'));
console.log('redirects ok');
