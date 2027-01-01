// Renders public/assets/og-{vi,en}.jpg (1200x630 link previews) with the installed Chrome:  node scripts/build-og.mjs
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import sharp from 'sharp';
const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const file = (p) => 'file://' + encodeURI(resolve(p)), img = (n) => file(`public/assets/img/${n}.webp`);
const COPY = {
  vi: { h: 'Gõ một cái,<br><i>+</i>1 công đức', p: 'Nút xả stress 5 giây giữa hai cuộc họp.', b: 'Gõ Mõ Tích Đức', f: 'Miễn phí, không quảng cáo' },
  en: { h: 'Tap once,<br><i>+</i>1 merit', p: 'A five-second stress button between two meetings.', b: 'Merit Tap', f: 'Free, no ads' },
  'holidays-vi': { h: 'Ngày lễ<br>2027', p: 'Tết, Giỗ Tổ, Trung thu rơi vào ngày nào, và mõ cho từng lễ.', b: 'Gõ Mõ Tích Đức', f: 'Xem lịch lễ', mo: 'mo_banhchung' },
  'holidays-en': { h: 'Vietnamese<br>holidays 2027', size: 76, p: 'When Tết, Hùng Kings Day and Mid-Autumn fall, and a fish for each.', b: 'Merit Tap', f: 'See the dates', mo: 'mo_banhchung' },
};
const faces = [['Phudu', 'phudu', 900], ['Phudu', 'phudu', 800], ['BV', 'be-vietnam-pro', 500], ['BV', 'be-vietnam-pro', 800]].flatMap(([f, pkg, w]) => [['latin', 'U+0000-00FF,U+2212'], ['vietnamese', 'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB']]
  .map(([s, r]) => `@font-face{font-family:${f};font-weight:${w};unicode-range:${r};src:url("${file(`node_modules/@fontsource/${pkg}/files/${pkg}-${s}-${w}-normal.woff2`)}")}`)).join('');
const dir = mkdtempSync(join(tmpdir(), 'og-'));
for (const [lang, c] of Object.entries(COPY)) {
  writeFileSync(join(dir, `${lang}.html`), `<!doctype html><meta charset="utf-8"><style>${faces}
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;overflow:hidden;position:relative;color:#2B2420;font:500 31px/1.4 BV;background:repeating-conic-gradient(from 0deg at 76% 56%,rgba(160,103,58,.09) 0deg 7.5deg,transparent 7.5deg 15deg),#F4EEE3 url("${img('bg_paper')}") center/cover}
header{height:92px;padding:0 60px;display:flex;align-items:center;gap:18px;background:#6B4426;border-bottom:5px solid #B8893E;color:#FBF8F2;font:800 38px Phudu}header img{width:62px;border:2px solid #F3D27E;border-radius:14px}
h1{position:absolute;left:60px;top:150px;font:900 ${c.size ?? 94}px/1.08 Phudu;color:#6B4426;white-space:nowrap}i{font:800 80px BV}p{position:absolute;left:60px;top:384px;width:520px;text-wrap:balance}
b{position:absolute;left:60px;top:506px;padding:15px 28px;border:3px solid #F3D27E;border-radius:14px;background:#B5432F;color:#FBF8F2;font:800 28px BV}
.mo{position:absolute;right:56px;top:196px;width:440px}.mal{position:absolute;right:108px;top:116px;width:230px;transform:rotate(12deg)}</style>
<header><img src="${img('icon')}">${c.b}</header><h1>${c.h}</h1><p>${c.p}</p><b>${c.f}</b><img class="mo" src="${img(c.mo ?? 'mo_wood')}"><img class="mal" src="${img('mallet_left')}">`);
  execFileSync(CHROME, ['--headless=new', '--hide-scrollbars', '--window-size=1200,630', `--user-data-dir=${dir}/p`, '--virtual-time-budget=3000', `--screenshot=${dir}/${lang}.png`, `file://${dir}/${lang}.html`], { stdio: 'ignore', timeout: 40000 });
  await sharp(join(dir, `${lang}.png`)).jpeg({ quality: 86, mozjpeg: true }).toFile(`public/assets/og-${lang}.jpg`);
}
rmSync(dir, { recursive: true, force: true });
