/** Vietnamese lunar calendar (Hồ Ngọc Đức's algorithm, UTC+7), the same one the app uses. */
const { floor, PI } = Math;
const sn = (x: number) => Math.sin((x * PI) / 180);
function julian(d: number, m: number, y: number) {
  const a = floor((14 - m) / 12), yy = y + 4800 - a, mm = m + 12 * a - 3;
  return d + floor((153 * mm + 2) / 5) + 365 * yy + floor(yy / 4) - floor(yy / 100) + floor(yy / 400) - 32045;
}
function newMoon(k: number) {
  const T = k / 1236.85, T2 = T * T, T3 = T2 * T;
  const J = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3 + 0.00033 * sn(166.56 + 132.87 * T - 0.009173 * T2);
  const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
  const P = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
  const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
  const C = (0.1734 - 0.000393 * T) * sn(M) + 0.0021 * sn(2 * M) - 0.4068 * sn(P) + 0.0161 * sn(2 * P) - 0.0004 * sn(3 * P) + 0.0104 * sn(2 * F)
    - 0.0051 * sn(M + P) - 0.0074 * sn(M - P) + 0.0004 * sn(2 * F + M) - 0.0004 * sn(2 * F - M) - 0.0006 * sn(2 * F + P) + 0.001 * sn(2 * F - P) + 0.0005 * sn(2 * P + M);
  return floor(J + C - (-0.000278 + 0.000265 * T + 0.000262 * T2) + 0.5 + 7 / 24);
}
function sunSector(j: number) {
  const T = (j - 2451545.5 - 7 / 24) / 36525, T2 = T * T, M = 357.5291 + 35999.0503 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
  let L = 280.46645 + 36000.76983 * T + 0.0003032 * T2 + (1.9146 - 0.004817 * T - 0.000014 * T2) * sn(M) + (0.019993 - 0.000101 * T) * sn(2 * M) + 0.00029 * sn(3 * M);
  L -= 360 * floor(L / 360);
  return floor(L / 30);
}
function month11(y: number) {
  const k = floor((julian(31, 12, y) - 2415021) / 29.530588853), n = newMoon(k);
  return sunSector(n) >= 9 ? newMoon(k - 1) : n;
}
function leapOffset(a: number) {
  const k = floor((a - 2415021.076998695) / 29.530588853 + 0.5);
  let last, i = 1, arc = sunSector(newMoon(k + i));
  do { last = arc; i++; arc = sunSector(newMoon(k + i)); } while (arc !== last && i < 14);
  return i - 1;
}
export function lunar(d: number, m: number, y: number) {
  const n = julian(d, m, y), k = floor((n - 2415021.076998695) / 29.530588853);
  let start = newMoon(k + 1);
  if (start > n) start = newMoon(k);
  let a = month11(y), b = a;
  if (a >= start) a = month11(y - 1); else b = month11(y + 1);
  const diff = floor((start - a) / 29);
  let month = diff + 11, leap = false;
  if (b - a > 365) { const at = leapOffset(a); if (diff >= at) { month = diff + 10; leap = diff === at; } }
  if (month > 12) month -= 12;
  return { d: n - start + 1, m: month, leap };
}

const VI_DAYS = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];
const VI_MONTHS = ['Giêng', 'Hai', 'Ba', 'Tư', 'Năm', 'Sáu', 'Bảy', 'Tám', 'Chín', 'Mười', 'Mười một', 'Chạp'];
/** One calendar page, `offset` days from today, in the page's language. */
export function dayInfo(offset: number, lang: string, today = new Date()) {
  const t = new Date(today); t.setHours(12, 0, 0, 0); t.setDate(t.getDate() + offset);
  const l = lunar(t.getDate(), t.getMonth() + 1, t.getFullYear());
  const tet = l.m === 1 && !l.leap && l.d <= 3, double = l.d === 1 || l.d === 15, vi = lang === 'vi';
  return {
    day: String(t.getDate()), hot: t.getDay() === 0 || tet, special: tet || double,
    dow: vi ? VI_DAYS[t.getDay()] : t.toLocaleDateString('en-US', { weekday: 'long' }),
    month: vi ? `Tháng ${t.getMonth() + 1} năm ${t.getFullYear()}` : t.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
    lunar: vi
      ? `${l.d === 15 ? 'Rằm' : l.d <= 10 ? `Mùng ${l.d}` : `Ngày ${l.d}`} tháng ${VI_MONTHS[l.m - 1]}${l.leap ? ' nhuận' : ''} âm lịch`
      : `Lunar ${l.m}/${l.d}${l.leap ? ' (leap month)' : ''}${l.d === 15 ? ', full moon' : l.d === 1 ? ', new moon' : ''}`,
    bonus: vi ? (tet ? 'Tết, công đức x3' : double ? 'Công đức x2, gõ đi' : 'Công đức tính như thường')
      : (tet ? 'Tết, merit x3' : double ? 'Merit x2, get tapping' : 'Merit at the usual rate'),
  };
}
