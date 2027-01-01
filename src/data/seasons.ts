import { HOLIDAYS, SETS, dateOf } from './holidays';
import type { Lang } from './site';

/** Header colour while a holiday's sale is on. Each keeps white text above 4.5:1. */
const BARS: Record<string, string> = {
  newYear: '#8A4B2A', tet: '#9B2F22', womensDay: '#94405A', hungKings: '#5B4A1F', reunification: '#2F5D73', childrensDay: '#3C6650',
  nationalDay: '#9B2F22', midAutumn: '#7A3E14', vnWomensDay: '#94405A', halloween: '#4A3550', teachersDay: '#2F5443', christmas: '#2F5240',
};
const NAMES: Record<string, { vi: string; en: string }> = { tet: { vi: 'Tết Nguyên đán', en: 'Tết' } };
export const seasonName = (key: string, lang: Lang) => (NAMES[key] ?? HOLIDAYS.find((h) => h.key === key)!)[lang];

const day = (d: Date, plus = 0) => { const t = new Date(d.getTime() + plus * 864e5); return t.getUTCFullYear() * 10000 + (t.getUTCMonth() + 1) * 100 + t.getUTCDate(); };
/** First and last day of a holiday's sale, as in the app: a week before; Tết from 23 tháng Chạp to mùng 10; Christmas all December. */
export function saleOf(key: string, year: number): [number, number] {
  const h = HOLIDAYS.find((x) => x.key === key)!;
  if (key === 'christmas') return [year * 10000 + 1201, year * 10000 + 1231];
  if (key === 'tet') return [day(dateOf(HOLIDAYS.find((x) => x.key === 'kitchenGods')!, year)), day(dateOf(h, year), 9)];
  return [day(dateOf(h, year), -7), day(dateOf(h, year))];
}

/** What the layout embeds: sale windows for this year and the next two, full sets first, then whichever ends first. */
export function seasonTable(lang: Lang) {
  const year = new Date().getFullYear(), keys = Object.keys(SETS);
  const windows = [year, year + 1, year + 2, year + 3].flatMap((y) => keys.map((k) => [k, ...saleOf(k, y)] as [string, number, number]))
    .sort((a, b) => Number(SETS[b[0]].length > 1) - Number(SETS[a[0]].length > 1) || a[2] - b[2]);
  const seasons = Object.fromEntries(keys.map((k) => {
    const pick = (slot: string, prefix: string) => { const i = SETS[k].find((x) => x.slot === slot); return i && prefix + i.key; };
    return [k, { name: seasonName(k, lang), bar: BARS[k], bg: pick('background', 'bg_') ?? (SETS[k].length > 1 ? `set_${k}` : undefined), mo: pick('mo', 'mo_'), outfit: pick('outfit', 'mascot_idle_'), fx: pick('fx', 'fx_'), sound: pick('sound', '') }];
  }));
  return { windows, seasons };
}
