import { CARD_KEYS, LIVE, SKINS } from '../data/home';
import { dayInfo } from './lunar';

const root = document.querySelector<HTMLElement>('[data-home]')!;
const lang = document.documentElement.lang === 'en' ? 'en' : 'vi', T = LIVE[lang], IMG = root.dataset.img!;
const all = <E extends HTMLElement>(sel: string) => [...root.querySelectorAll<E>(sel)];
const one = <E extends HTMLElement>(sel: string) => root.querySelector<E>(sel)!;
const put = (key: string, text: string) => all(`[data-b="${key}"]`).forEach((e) => { if (e.textContent !== text) e.textContent = text; });
const num = (v: number) => (v < 0 ? '−' : '') + Math.abs(v).toLocaleString(T.locale);
const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ''));
const replay = (e: HTMLElement, cls: string) => { e.classList.remove(cls); void e.offsetWidth; e.classList.add(cls); };
const art = (name: string) => IMG.replace('*', name);

/** Set by the layout while a holiday's sale is on: its mõ, costume and sound. */
const season = (window as { __season?: { mo?: string; outfit?: string; sound?: string } }).__season;
// Tết and December's mõ is also in this page's shop: then it starts owned and in use.
const START = season?.mo ? SKINS.find((k) => `mo_${k.id}` === season.mo)?.id ?? 'season' : 'wood';

type Skin = (typeof SKINS)[number];
const nameOf = (s: Skin) => s[lang], lower = (s: Skin) => (lang === 'vi' ? s.vi.replace(/^Mõ/, 'mõ') : s.en.replace(/^(Wooden|Bamboo|Lucky|Jade|Solid|Diamond)/, (w) => w.toLowerCase()));
const fresh = () => ({ taps: 0, earned: 0, karma: 0, spent: 0, skin: START, owned: new Set<string>(['wood', START]), last: null as null | { id: string; price: number; prev: string } });
let s = fresh(), recent: number[] = [], mute = false, mood = 'idle', moodTimer = 0, walletTimer = 0;
const FACES: Record<string, string> = { idle: season?.outfit ?? 'mascot_idle', dizzy: 'mascot_dizzy', happy: 'mascot_happy', shop: 'mascot_shop' };

const setMood = (m: string, ms: number) => { mood = m; clearTimeout(moodTimer); moodTimer = window.setTimeout(() => { mood = 'idle'; render(); }, ms); };
const balance = () => s.earned - s.karma - s.spent;

function render() {
  const bal = balance(), beads = s.taps === 0 ? 0 : ((s.taps - 1) % 108) + 1;
  put('balance', num(bal)); put('taps', num(s.taps)); put('earned', num(s.earned)); put('karma', num(s.karma)); put('spent', num(s.spent)); put('beads', `${beads}/108`);
  one('.bal').className = `d bal n${Math.min(5, num(bal).replace(/\D/g, '').length)}`;
  const seal = T.seals[s.taps === 0 ? 0 : s.taps % 108 ? 1 : 2]; put('seal1', seal[0]); put('seal2', seal[1]);
  one('[data-beads]').setAttribute('stroke-dasharray', `${beads} 200`);
  one<HTMLButtonElement>('[data-reset]').style.visibility = s.taps || s.karma ? 'visible' : 'hidden';
  one('[data-undo]').hidden = !s.last;
  const face = one<HTMLImageElement>('.face'), src = art(FACES[mood]); if (face.getAttribute('src') !== src) face.src = src;
  all<HTMLImageElement>('.fish .mo').forEach((i) => { const m = art(s.skin === 'season' ? season!.mo! : `mo_${s.skin}`); if (i.getAttribute('src') !== m) i.src = m; });
  SKINS.forEach((k) => {
    const b = one(`[data-skin="${k.id}"]`), on = s.skin === k.id, own = s.owned.has(k.id), can = bal >= k.price;
    b.setAttribute('aria-pressed', String(on)); b.dataset.state = on ? 'on' : own ? 'own' : can ? 'buy' : 'far';
    b.querySelector('.tag')!.textContent = on ? T.inUse : own ? T.use : `${can ? T.buy : T.price} ${k.price}`;
    b.querySelector<HTMLElement>('.bar i')!.style.width = own ? '100%' : `${Math.max(0, Math.min(100, Math.round((bal / k.price) * 100)))}%`;
  });
  if (s.taps) { put('endTitle', fill(T.endTitle, { n: num(s.taps) })); put('endText', T.endText); }
}

// --- the knock: fetched on load, decoded on the first tap (browsers only allow sound after a gesture)
const sound = fetch(season?.sound ? root.dataset.sound!.replace('mo.m4a', `${season.sound}.m4a`) : root.dataset.sound!).then((r) => r.arrayBuffer()).catch(() => null);
let audio: AudioContext | null = null, knock: AudioBuffer | null = null;
function play() { if (!audio || !knock) return; const n = audio.createBufferSource(); n.buffer = knock; n.connect(audio.destination); n.start(); }
function ring() {
  if (mute) return;
  if (audio) { if (audio.state !== 'running') void audio.resume(); return play(); }
  audio = new AudioContext();
  sound.then((b) => b && audio!.decodeAudioData(b)).then((b) => { if (b) { knock = b; play(); } }).catch(() => {});
}

function tap(zone: HTMLElement, at: { x: number; y: number } | null, chanting = false) {
  const now = Date.now(), r = Math.random(), gain = r < 0.015 ? 100 : r < 0.09 ? 5 : 1;
  recent = recent.filter((t) => now - t < 10000).concat(now);
  ring();
  s.taps++; s.earned += gain;
  const stage = zone.closest<HTMLElement>('.stage');
  if (stage) {
    stage.classList.add('hit'); setTimeout(() => stage.classList.remove('hit'), 95);
    const f = document.createElement('span'); f.className = `fl d${gain > 1 ? ' big' : ''}`;
    f.innerHTML = '<span class="sign">+</span>'; f.append(gain === 100 ? T.hundred : gain === 5 ? T.five : T.one);
    const box = stage.getBoundingClientRect();
    f.style.left = at ? `${at.x - box.left}px` : '50%'; f.style.top = at ? `${at.y - box.top}px` : '30%';
    stage.append(f); setTimeout(() => f.remove(), 900);
  }
  if (zone.dataset.tap === 'shop') s.last = null;
  clearTimeout(walletTimer); walletTimer = window.setTimeout(() => one('p[data-b="shopNote"]').setAttribute('aria-live', 'polite'), 1200);
  one('p[data-b="shopNote"]').setAttribute('aria-live', 'off');                      // silent while tapping; shop actions still speak
  put('shopNote', fill(T.wallet, { n: num(balance()) }));
  if (s.karma > 0 && recent.length >= 10) { s.karma = 0; recent = []; put('note', T.repent); setMood('happy', 1800); }
  else if (s.taps % 108 === 0) { put('note', T.round); setMood('happy', 2400); }
  else if (gain > 1) { put('note', gain === 100 ? T.got100 : T.got5); setMood('happy', 1500); }
  else if (mood === 'idle' && !chanting) put('note', s.karma > 0 ? T.burdened : T.logged);
  replay(one('.seal'), 'sealed');
  render();
}

let holdTimer = 0, chant = 0;
const release = () => { clearTimeout(holdTimer); clearInterval(chant); };
all<HTMLButtonElement>('[data-tap]').forEach((b) => {
  b.addEventListener('pointerdown', (e) => {
    if (e.button) return;
    tap(b, { x: e.clientX, y: e.clientY }); release();
    holdTimer = window.setTimeout(() => { put('note', T.chanting); chant = window.setInterval(() => tap(b, null, true), 190); }, 480);
  });
  for (const type of ['pointerup', 'pointerleave', 'pointercancel'] as const) b.addEventListener(type, release);
  b.addEventListener('contextmenu', (e) => e.preventDefault());
  b.addEventListener('click', (e) => { if (e.detail === 0) tap(b, null); });        // Enter, Space, assistive tech
});
addEventListener('blur', release);

one('[data-mute]').addEventListener('click', (e) => {
  mute = !mute; const b = e.currentTarget as HTMLElement; b.setAttribute('aria-pressed', String(!mute)); put('mute', mute ? T.soundOff : T.soundOn);
  b.querySelector('[data-wave]')!.setAttribute('d', mute ? 'M16 9.5l5 5M21 9.5l-5 5' : 'M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11');
});
one('[data-vent]').addEventListener('click', () => { recent = []; s.karma++; put('note', T.vented); setMood('dizzy', 1600); render(); });
one('[data-reset]').addEventListener('click', () => { release(); clearTimeout(moodTimer); mood = 'idle'; recent = []; s = fresh(); put('note', T.fresh); put('shopNote', T.shopStart); replay(one('.phieu'), 'ripped'); render(); });

all<HTMLButtonElement>('[data-skin]').forEach((b) => b.addEventListener('click', () => {
  one('p[data-b="shopNote"]').setAttribute('aria-live', 'polite');
  const k = SKINS.find((x) => x.id === b.dataset.skin)!, bal = balance(), words = { name: lower(k), Name: nameOf(k), p: k.price, n: num(k.price - bal) };
  if (s.owned.has(k.id)) { s.skin = k.id; s.last = null; put('shopNote', fill(T.using, words)); }
  else if (bal < k.price) { s.last = null; put('shopNote', fill(T.short, words)); replay(b, 'no'); }
  else { s.last = { id: k.id, price: k.price, prev: s.skin }; s.owned.add(k.id); s.skin = k.id; s.spent += k.price; put('shopNote', fill(T.bought, words)); put('note', fill(T.spentNote, words)); setMood('shop', 2000); }
  render();
}));
one('[data-undo]').addEventListener('click', () => {
  if (!s.last) return;
  const { id, price: p, prev } = s.last; s.owned.delete(id); s.spent -= p; s.skin = prev; s.last = null;
  put('shopNote', fill(T.refundShop, { p })); put('note', fill(T.refund, { p })); render();
});

// --- tear-off calendar
let offset = 0;
const sheet = one('.sheet1');
function showDay() {
  const d = dayInfo(offset, lang);
  put('day', d.day); put('dow', d.dow); put('month', d.month); put('lunar', d.lunar); put('bonus', d.bonus);
  sheet.classList.toggle('hot', d.hot); one('[data-today]').style.visibility = offset ? 'visible' : 'hidden';
}
function tear(to: number) {
  const ghost = sheet.cloneNode(true) as HTMLElement;
  ghost.classList.add('ghost'); ghost.setAttribute('aria-hidden', 'true'); ghost.removeAttribute('aria-live');
  ghost.querySelectorAll('[data-b]').forEach((e) => e.removeAttribute('data-b'));
  one('.pad').append(ghost); setTimeout(() => ghost.remove(), 560);
  offset = to; showDay();
}
all('[data-tear]').forEach((b) => b.addEventListener('click', () => tear(offset + 1)));
one('[data-bonus]').addEventListener('click', () => { let i = offset + 1; while (!dayInfo(i, lang).special && i < offset + 40) i++; tear(i); });
one('[data-today]').addEventListener('click', () => tear(0));
// A page left open past midnight turns to the new day (checked every 30 s, and when the tab comes back).
let today = new Date().toDateString();
function newDay() { const now = new Date().toDateString(); if (now !== today) { today = now; tear(0); } }
setInterval(newDay, 30000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) newDay(); });

// --- share cards
all<HTMLButtonElement>('[data-card]').forEach((b) => b.addEventListener('click', () => {
  const on = b.getAttribute('aria-pressed') !== 'true';
  all('[data-card]').forEach((x) => x.setAttribute('aria-pressed', String(on && x === b)));
  put('cardNote', on ? T.cards[b.dataset.card as (typeof CARD_KEYS)[number]] : T.cardHint);
}));

showDay();
render();

// The trailer loads only when asked for: the tall cut on phones, the wide one elsewhere.
const film = one('[data-film]'), poster = film.querySelector('a')!;
poster.addEventListener('click', (e) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  const video = document.createElement('video');
  video.src = matchMedia('(max-width:700px)').matches ? poster.dataset.tall! : poster.href;
  video.controls = video.autoplay = video.playsInline = true;
  video.setAttribute('aria-label', poster.getAttribute('aria-label')!);
  poster.replaceWith(video); video.focus(); video.play().catch(() => {});
});
