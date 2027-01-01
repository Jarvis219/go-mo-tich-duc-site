import raw from './holidays.json';
import { lunar } from '../scripts/lunar';
import type { Lang } from './site';

/** Years in the table and the page title. Move on each December. */
/** The year of the build and the next: a rebuild each January moves the whole page on. */
const THIS_YEAR = new Date().getFullYear();
export const YEARS = [THIS_YEAR, THIS_YEAR + 1] as const;
export type Item = { slot: string; key: string; price: number; vi: string; en: string };
export const SETS = raw.sets as Record<string, Item[]>;
export const DISCOUNT = raw.discount;
/** What a set costs bought together, rounded item by item like the app. */
export const setPrice = (items: Item[]) => items.reduce((sum, i) => sum + Math.floor((i.price * (100 - DISCOUNT)) / 100), 0);

type Holiday = { key: string; vi: string; en: string; solar?: [number, number]; lunar?: [number, number] };
/** Same rules as the app's DayEvent: lunar holidays skip a leap month. */
export const HOLIDAYS: Holiday[] = [
  { key: 'newYear', vi: 'Tết Dương lịch', en: "New Year's Day", solar: [1, 1] },
  { key: 'kitchenGods', vi: 'Ông Công ông Táo', en: 'Kitchen Gods Day', lunar: [23, 12] },
  { key: 'tet', vi: 'Tết Nguyên đán (mùng 1)', en: 'Tết, Lunar New Year', lunar: [1, 1] },
  { key: 'valentine', vi: 'Valentine', en: "Valentine's Day", solar: [14, 2] },
  { key: 'womensDay', vi: 'Quốc tế Phụ nữ', en: "Women's Day", solar: [8, 3] },
  { key: 'hungKings', vi: 'Giỗ Tổ Hùng Vương', en: 'Hùng Kings Day', lunar: [10, 3] },
  { key: 'reunification', vi: 'Giải phóng miền Nam', en: 'Reunification Day', solar: [30, 4] },
  { key: 'labourDay', vi: 'Quốc tế Lao động', en: 'Labour Day', solar: [1, 5] },
  { key: 'buddhaDay', vi: 'Phật Đản', en: "Buddha's birthday", lunar: [15, 4] },
  { key: 'childrensDay', vi: 'Quốc tế Thiếu nhi', en: "Children's Day", solar: [1, 6] },
  { key: 'doanNgo', vi: 'Tết Đoan ngọ', en: 'Đoan Ngọ Festival', lunar: [5, 5] },
  { key: 'vuLan', vi: 'Vu Lan', en: 'Vu Lan', lunar: [15, 7] },
  { key: 'nationalDay', vi: 'Quốc khánh', en: 'National Day', solar: [2, 9] },
  { key: 'midAutumn', vi: 'Trung thu', en: 'Mid-Autumn Festival', lunar: [15, 8] },
  { key: 'vnWomensDay', vi: 'Phụ nữ Việt Nam', en: "Vietnamese Women's Day", solar: [20, 10] },
  { key: 'halloween', vi: 'Halloween', en: 'Halloween', solar: [31, 10] },
  { key: 'teachersDay', vi: 'Nhà giáo Việt Nam', en: "Vietnamese Teachers' Day", solar: [20, 11] },
  { key: 'christmas', vi: 'Giáng sinh', en: 'Christmas', solar: [25, 12] },
];

/** The Gregorian date of a holiday in `year`, at noon UTC so no time zone moves it. */
export function dateOf(h: Holiday, year: number): Date {
  if (h.solar) return new Date(Date.UTC(year, h.solar[1] - 1, h.solar[0], 12));
  for (let t = new Date(Date.UTC(year, 0, 1, 12)); t.getUTCFullYear() === year; t = new Date(t.getTime() + 864e5)) {
    const l = lunar(t.getUTCDate(), t.getUTCMonth() + 1, year);
    if (!l.leap && l.d === h.lunar![0] && l.m === h.lunar![1]) return t;
  }
  throw new Error(`${h.key} ${year}: not found`);
}
const VI_DOW = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];
export const shortDate = (d: Date, lang: Lang) => lang === 'vi' ? `${d.getUTCDate()}/${d.getUTCMonth() + 1}` : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
export const weekday = (d: Date, lang: Lang) => lang === 'vi' ? VI_DOW[d.getUTCDay()] : d.toLocaleDateString('en-US', { weekday: 'long', timeZone: 'UTC' });
export const longDate = (d: Date, lang: Lang) => lang === 'vi' ? `${weekday(d, lang).toLowerCase()}, ngày ${d.getUTCDate()}/${d.getUTCMonth() + 1}/${d.getUTCFullYear()}`
  : d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const on = (key: string, year: number, lang: Lang) => longDate(dateOf(HOLIDAYS.find((h) => h.key === key)!, year), lang);
const [Y, Z] = YEARS;

export const PAGE = {
  vi: {
    title: `Lịch ngày lễ ${Y}: Tết, Giỗ Tổ, Trung thu là ngày nào?`,
    description: `Tra ngày dương của Tết Nguyên đán, Giỗ Tổ Hùng Vương, Vu Lan, Trung thu ${Y} và ${Z}, kèm 12 bộ đồ lễ trong app Gõ Mõ Tích Đức: mõ, tiếng gõ, trang phục.`,
    h1: `Ngày lễ ${Y}`, lead: `Lễ âm lịch ${Y} và ${Z} rơi vào ngày dương nào, và tới lễ thì chùa bày gì ra gõ.`, art: 'Capybara mặc đồ Tết, cầm bao lì xì đỏ',
    next: 'Sắp tới: {name}, còn {n} ngày.', today: 'Hôm nay là {name}.',
    table: { title: 'Lễ nào, ngày nào', sub: 'Ngày âm tính theo lịch Việt Nam (GMT+7), cùng thuật toán với app. Tháng nhuận không tính lễ hai lần.', head: ['Ngày lễ', 'Âm lịch'], solar: 'Dương lịch' },
    sets: { title: 'Mỗi lễ một bộ đồ', sub: `Đồ lễ bán từ ${raw.leadDays} ngày trước đến hết ngày lễ. Tết bán từ 23 tháng Chạp đến mùng 10, Giáng sinh bán cả tháng 12. Mua bằng công đức, mua rồi dùng quanh năm.`,
      price: 'Trọn bộ {p} công đức', was: 'mua lẻ {p}', listen: 'Nghe tiếng gõ', alt: 'Bộ đồ {name} trong app Gõ Mõ Tích Đức',
      lone: 'Có một trang phục riêng', loneText: 'Năm dịp này Tĩnh thay đồ, mõ giữ nguyên.' },
    slots: { mo: 'Mõ', sound: 'Tiếng gõ', background: 'Nền', fx: 'Hiệu ứng', outfit: 'Trang phục', pack: 'Gói câu phán' } as Record<string, string>,
    app: { title: 'Trong app', text: 'Tới mùa, trang gõ mõ có nhãn hộp quà mang tên ngày lễ. Chạm vào là thấy cả bộ, nghe thử tiếng gõ và giá trọn bộ. Chưa tới mùa thì Shop ghi sẵn ngày bán.', alt: ['Màn gõ mõ mặc đồ Tết: mõ bánh chưng, hoa đào và hoa mai', 'Trang giới thiệu bộ đồ Trung thu với giá từng món'] },
    faq: { title: 'Hỏi nhanh ngày lễ', art: 'Capybara đội búp sen ngồi trả lời câu hỏi', items: [
      [`Tết Nguyên đán ${Y} là ngày nào?`, `Mùng 1 Tết ${Y} là ${on('tet', Y, 'vi')}. Ông Công ông Táo (23 tháng Chạp) là ${on('kitchenGods', Y, 'vi')}.`, 'Tết|x3'],
      [`Giỗ Tổ Hùng Vương ${Y} là ngày nào?`, `Mùng 10 tháng 3 âm lịch năm ${Y} là ${on('hungKings', Y, 'vi')}. Năm ${Z} là ${on('hungKings', Z, 'vi')}.`, '10/3|âm'],
      [`Trung thu ${Y} là ngày nào?`, `Rằm tháng 8 năm ${Y} là ${on('midAutumn', Y, 'vi')}. Vu Lan, rằm tháng 7, là ${on('vuLan', Y, 'vi')}.`, 'Rằm|x2'],
      ['Đồ lễ có tốn tiền không?', `Không. Đồ lễ mua bằng công đức gõ ra, như mọi món trong shop. Mua trọn bộ giảm ${DISCOUNT}%, món nào có rồi thì không tính lại.`, 'Miễn|phí'],
      ['Lỡ mùa thì sao?', 'Món chưa mua vẫn nằm trong shop, mờ đi và ghi ngày bán lại. Món đã mua thì là của bạn, dùng lúc nào cũng được.', 'Chờ|mùa'],
      ['Ngày lễ lớn có đùa không?', 'Giỗ Tổ, 30/4 và 2/9 thì trang chủ cất mấy nhãn đùa, trang bộ đồ lễ nói năng đàng hoàng. Câu phán vẫn chỉ chọc chuyện công sở.', 'Đàng|hoàng'],
    ] as string[][] },
    end: { title: 'Gõ trước, lễ tới khỏi thiếu', text: 'Một bộ đồ lễ mất cả tuần gõ. Bắt đầu từ hôm nay là vừa.', art: 'Capybara vẫy tay chào' },
  },
  en: {
    title: `Vietnamese holidays ${Y}: dates for Tết, Hùng Kings, Mid-Autumn`,
    description: `When Tết, Hùng Kings Day, Vu Lan and Mid-Autumn fall in ${Y} and ${Z}, with the 12 holiday sets in the Merit Tap app: fish, sounds and outfits.`,
    h1: `Vietnamese holidays ${Y}`, lead: `Where the lunar holidays of ${Y} and ${Z} land on your calendar, and what the temple puts out for each.`, art: 'A capybara in Tết clothes holding a red envelope',
    next: 'Coming up: {name}, in {n} days.', today: 'Today is {name}.',
    table: { title: 'Which day is it?', sub: 'Lunar dates follow the Vietnamese calendar (GMT+7), with the same algorithm as the app. Leap months never repeat a holiday.', head: ['Holiday', 'Lunar date'], solar: 'Date' },
    sets: { title: 'A set for every holiday', sub: `Holiday items go on sale ${raw.leadDays} days before the day and leave when it ends. Tết runs from lunar 12/23 to 1/10, Christmas all December. Paid in merit, yours all year.`,
      price: 'Full set {p} merit', was: '{p} one by one', listen: 'Hear the tap', alt: 'The {name} set in Merit Tap',
      lone: 'One outfit each', loneText: 'For these five days the capybara dresses up and the fish stays as it is.' },
    slots: { mo: 'Fish', sound: 'Tap sound', background: 'Background', fx: 'Effect', outfit: 'Outfit', pack: 'Oracle pack' } as Record<string, string>,
    app: { title: 'In the app', text: 'When a season starts, a gift label with its name appears on the tapping screen. Tap it to see the whole set, try the sound and check the set price. Out of season, the Shop shows the date each item returns.', alt: ['The tapping screen dressed for Tết: a bánh chưng fish with peach and apricot blossoms', 'The Mid-Autumn set page with the price of each item'] },
    faq: { title: 'Quick holiday answers', art: 'A capybara with a lotus bud, answering questions', items: [
      [`When is Tết ${Y}?`, `The first day of Tết ${Y} is ${on('tet', Y, 'en')}. Kitchen Gods Day (lunar 12/23) is ${on('kitchenGods', Y, 'en')}.`, 'Tết|x3'],
      [`When is Hùng Kings Day ${Y}?`, `The 10th day of the 3rd lunar month falls on ${on('hungKings', Y, 'en')}. In ${Z} it is ${on('hungKings', Z, 'en')}.`, 'Lunar|3/10'],
      [`When is the Mid-Autumn Festival ${Y}?`, `The full moon of the 8th lunar month is ${on('midAutumn', Y, 'en')}. Vu Lan, the full moon of the 7th, is ${on('vuLan', Y, 'en')}.`, 'Full|moon'],
      ['Do holiday items cost money?', `No. They cost merit, like everything in the shop. A full set is ${DISCOUNT}% off, and anything you already own is not charged again.`, 'Free|as air'],
      ['What if I miss the season?', 'The item stays in the shop, faded, with the date it returns. Anything you bought is yours to use all year.', 'Wait|for it'],
      ['Are there jokes on national days?', 'On Hùng Kings Day, Reunification Day and National Day the joke labels leave the home screen and the set page stays respectful. Oracles still tease office life, as on any day.', 'Mostly|quiet'],
    ] as string[][] },
    end: { title: 'Tap now, dress up later', text: 'A full set takes days of tapping. Today is a good day to start.', art: 'A capybara waving' },
  },
};
/** The teaser on the home page. */
export const TEASER = {
  vi: { title: 'Tới lễ thì thay đồ', sub: '12 dịp lễ trong năm có bộ riêng: mõ bánh chưng ngày Tết, mõ trống đồng Giỗ Tổ, mõ bánh nướng Trung thu có cả tiếng trống lân.', link: `Xem lịch lễ ${Y} và các bộ đồ` },
  en: { title: 'Dressed for every holiday', sub: 'Twelve holidays bring their own set: a bánh chưng fish for Tết, a bronze-drum fish for Hùng Kings Day, a mooncake fish with a lion-dance drum for Mid-Autumn.', link: `See the ${Y} holidays and their sets` },
};
