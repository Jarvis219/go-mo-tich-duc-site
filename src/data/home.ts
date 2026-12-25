import type { Lang } from './site';

/** Trial prices on the website only; the app's own prices are far higher. */
export const SKINS = [
  { id: 'wood', price: 0, vi: 'Mõ gỗ', en: 'Wooden fish' },
  { id: 'bamboo', price: 10, vi: 'Mõ tre', en: 'Bamboo fish' },
  { id: 'red', price: 15, vi: 'Mõ đỏ may mắn', en: 'Lucky red fish' },
  { id: 'pixel', price: 20, vi: 'Mõ 8-bit', en: '8-bit fish' },
  { id: 'noel', price: 25, vi: 'Mõ đội mũ Noel', en: 'Santa fish' },
  { id: 'banhchung', price: 30, vi: 'Mõ bánh chưng', en: 'Bánh chưng fish' },
  { id: 'jade', price: 40, vi: 'Mõ ngọc bích', en: 'Jade fish' },
  { id: 'rgb', price: 60, vi: 'Mõ RGB gaming', en: 'RGB gaming fish' },
  { id: 'gold', price: 80, vi: 'Mõ vàng ròng', en: 'Solid gold fish' },
  { id: 'diamond', price: 108, vi: 'Mõ kim cương', en: 'Diamond fish' },
] as const;

export const CARD_KEYS = ['day', 'quote', 'rank', 'ach', 'year'] as const;

/** Everything the page script says. `{n}`-style slots are filled in src/scripts/home.ts. */
export const LIVE = {
  vi: {
    locale: 'vi-VN', start: 'Chưa gõ cú nào. Thủ quỹ đang đợi.', shopStart: 'Gõ mõ này kiếm công đức, rồi chọn món.',
    fresh: 'Phiếu mới. Thủ quỹ đang đợi.', chanting: 'Đang niệm. Thả tay ra là dừng.',
    one: '1 công đức', five: '5 gõ có tâm', hundred: '100 trúng lớn',
    wallet: 'Trong ví có {n} công đức. Chọn món đi.', logged: 'Đã ghi sổ.',
    repent: 'Gõ 10 cú trong 10 giây. Đã sám hối, xoá nghiệp.', round: 'Đủ 108 cú, trọn một vòng hạt. Giờ quay lại họp được rồi.',
    got100: 'Trúng lớn. Thủ quỹ ghi +100.', got5: 'Gõ có tâm. Thủ quỹ ghi +5.', burdened: 'Đang mang nghiệp. Gõ 10 cú trong 10 giây để sám hối.',
    vented: 'Xả xong: −1 công đức, +1 nghiệp. Gõ 10 cú trong 10 giây để sám hối.',
    using: 'Đang gõ {name}.', short: '{Name} giá {p}. Còn thiếu {n} công đức, gõ tiếp đi.', bought: 'Đã thỉnh {name}. Trừ {p} công đức.',
    spentNote: 'Đã chi {p} công đức ở Chùa Shop.', refundShop: 'Đã hoàn {p} công đức vào ví.', refund: 'Đã hoàn {p} công đức.',
    inUse: 'Đang dùng', use: 'Dùng', buy: 'Mua', price: 'Giá', soundOn: 'Tiếng bật', soundOff: 'Tiếng tắt',
    seals: [['Chưa', 'gõ'], ['Đã', 'ghi sổ'], ['Đủ', '108']],
    endTitle: 'Bạn vừa gõ {n} cú', endText: 'Công đức trên web không mang sang app được. Vào app gõ lại từ đầu, có người ghi sổ.',
    cardHint: 'Bấm vào một tấm để xem gần.',
    cards: { day: 'Đang xem tấm sổ: thu, nghiệp, số dư và số cú trong ngày.', quote: 'Đang xem tấm câu phán của hôm nay.', rank: 'Đang xem tấm báo lên danh hiệu.', ach: 'Đang xem tấm thành tựu kèm công đức thưởng.', year: 'Đang xem tấm tổng kết năm.' },
  },
  en: {
    locale: 'en-US', start: 'No taps yet. The treasurer is waiting.', shopStart: 'Tap this fish for merit, then pick something.',
    fresh: 'New slip. The treasurer is waiting.', chanting: 'Chanting. Let go to stop.',
    one: '1 merit', five: '5 mindful tap', hundred: '100 jackpot',
    wallet: '{n} merit in the wallet. Pick something.', logged: 'Logged.',
    repent: '10 taps in 10 seconds. Repented, karma cleared.', round: '108 taps, one full round of beads. You may go back to the meeting.',
    got100: 'Jackpot. The treasurer logs +100.', got5: 'A mindful tap. The treasurer logs +5.', burdened: 'You are carrying karma. Tap 10 times in 10 seconds to repent.',
    vented: 'Vented: −1 merit, +1 karma. Tap 10 times in 10 seconds to repent.',
    using: 'Now tapping: {name}.', short: '{Name} costs {p}. {n} merit to go, keep tapping.', bought: 'You got the {name}. {p} merit paid.',
    spentNote: 'Spent {p} merit at the temple shop.', refundShop: '{p} merit is back in the wallet.', refund: '{p} merit refunded.',
    inUse: 'In use', use: 'Use', buy: 'Buy', price: 'Price', soundOn: 'Sound on', soundOff: 'Sound off',
    seals: [['No', 'taps'], ['In the', 'ledger'], ['Full', '108']],
    endTitle: 'You just tapped {n} times', endText: "Merit from the web doesn't carry over. Start again in the app, where someone keeps the books.",
    cardHint: 'Tap a card for a closer look.',
    cards: { day: "The day's ledger: earned, karma, balance and taps.", quote: "Today's oracle card.", rank: 'A new rank, announced.', ach: 'A badge, with its merit reward.', year: 'The year in review.' },
  },
};

export const HOME: Record<Lang, any> = {
  vi: {
    title: 'Gõ Mõ Tích Đức · App gõ mõ điện tử, gõ một cái +1 công đức',
    description: 'App gõ mõ điện tử vô tri cho dân văn phòng: gõ là +1 công đức, xả là mang nghiệp. Miễn phí, offline, không quảng cáo. Gõ thử ngay trên web.',
    h1: ['Gõ một cái,', '1 công đức'],
    lead: 'Nút xả stress 5 giây giữa hai cuộc họp. Có sổ sách đàng hoàng.',
    fine: 'Miễn phí, cho iPhone, iPad từ iOS 17 và Apple Watch. Không quảng cáo, không tài khoản, offline 100%.',
    tap: 'Gõ mõ', beads: 'cú. Gõ từng cái, hoặc giữ để niệm.', vent: 'Xả một cái, −1',
    slip: { title: 'Phiếu công đức', to: 'Cấp cho', who: 'Người phàm', taps: 'đã gõ {n} cú', balance: 'Số dư tâm linh', earned: 'Đã thu', karma: 'Nghiệp', spent: 'Đã tiêu', reset: 'Xé phiếu, gõ lại từ đầu', clerk: 'Capybara đội búp sen, thủ quỹ của chùa' },
    trailer: { title: '36 giây, đỡ phải đọc', sub: 'Từ tin nhắn 17:58 của sếp đến cú gõ đầu tiên. Có tiếng mõ, nhớ đeo tai nghe nếu đang họp.', play: 'Xem trailer', name: 'Trailer app Gõ Mõ Tích Đức' },
    how: {
      title: 'Cách tích đức', sub: 'Công đức là tiền tệ duy nhất. Gõ thì có, xả thì mất, tiêu thì ra Chùa Shop.', art: 'Capybara thủ quỹ vui vẻ', head: ['Việc bạn làm', 'Công đức'],
      rows: [
        ['mo_wood', 'Gõ mõ', 'Mỗi cú cốc là một công đức.', '+1'], ['mallet_left', 'Gõ có tâm', 'Thỉnh thoảng mới dính.', '+5'],
        ['mo_gold', 'Trúng lớn', 'Hiếm hơn nữa.', '+100'], ['mascot_dizzy', 'Lắc máy hoặc bấm Xả', 'Kèm +1 nghiệp. Gõ 10 cú trong 10 giây để sám hối.', '−1'],
        ['mascot_shop', 'Mua đồ ở Chùa Shop', 'Trừ ví thôi. Danh hiệu không bao giờ tụt.', 'tuỳ món'],
      ],
    },
    shop: {
      title: 'Chùa Shop', sub: 'Mua bằng công đức, không bằng tiền.', try: 'Gõ thử mõ đang dùng', undo: 'Hoàn lại',
      notes: [['Giá trên web là giá gõ thử', 'Trong app phải gõ lâu hơn nhiều. Shop trong app còn bán cả tiếng ting ting chuyển khoản.'], ['Tiếng thật, chạy nhẹ', 'Tiếng mõ, chuông, phím cơ đều là bản thu thật. Gõ 15 cú mỗi giây vẫn mượt, pin vẫn khoẻ.']],
    },
    cal: { title: 'Xem ngày rồi hẵng gõ', sub: 'Rằm và mùng 1 công đức x2, Tết x3. Ngày âm hiện ngay trên màn chính.', tear: 'Xé một tờ', bonus: 'Tới ngày x2 gần nhất', today: 'Về hôm nay', leaf: 'Xé tờ lịch này', oracles: '540 câu phán', quote: 'Hôm nay hợp ăn bún đậu, kỵ mở Excel trước 10 giờ.', packs: 'Mỗi ngày một câu. Có gói Dev, Thất tình, Thi cử, Tết và quẻ hiếm.', tube: 'Ống xin xăm' },
    share: { title: 'Khoe công đức', sub: 'Mỗi ngày một tấm sổ công đức, câu phán, danh hiệu, tổng kết năm. Story 9:16 hoặc vuông 1:1.', alts: ['Tấm sổ công đức trong ngày', 'Tấm câu phán', 'Tấm lên danh hiệu Đắc đạo hệ văn phòng', 'Tấm thành tựu chuỗi 7 ngày', 'Tấm tổng kết năm 2026'] },
    app: {
      title: 'Vô tri nhưng có sổ sách',
      items: [
        ['ledger', 'Sổ nghiệp', 'Thu, chi, số dư tâm linh mỗi ngày. Ghi chú vì sao xả, chuyển khoản công đức cho sếp, có biên lai đàng hoàng.', 'Màn Sổ trong app'],
        ['badges', 'Danh hiệu và thành tựu', 'Từ Người phàm tới Ngón tay vàng. 33 thành tựu, có cái phải gõ lúc nửa đêm.', 'Màn Thành tựu trong app'],
        ['home', 'Niệm và hẹn giờ', 'Giữ nút Niệm để tự gõ, hoặc hẹn giờ tụng 1, 5, 15 phút, có Live Activity.', 'Màn gõ mõ trong app'],
        ['stats', 'Thống kê và KPI', 'Tổng công đức, tổng nghiệp, chuỗi dài nhất. Mỗi tuần một phiếu KPI công đức, xếp loại từ S đến D.', 'Màn Thống kê trong app'],
      ],
    },
    widgets: { title: 'Gõ ngay trên màn hình chính', sub: 'Widget có nút Gõ, công đức hôm nay, vòng mục tiêu trên màn hình khoá, và câu phán mới mỗi sáng.', live: ['Bấm thử nút Gõ trên widget. Bạn đã gõ', 'cú từ lúc mở trang.'], small: 'Gõ trên widget nhỏ', medium: 'Gõ trên widget vừa', alts: ['Widget công đức hôm nay', 'Widget câu phán hôm nay'] },
    watch: { title: 'Gõ mõ trên cổ tay', sub: 'Giữa cuộc họp, chạm mặt đồng hồ là một cú cốc, rung nhẹ, không ai biết. Tiếng mõ mặc định tắt cho kín đáo.', points: ['Chạm đâu trên màn hình cũng là gõ', 'Vòng 27 hạt theo mục tiêu trong ngày', 'Công đức tự cộng về iPhone, gõ lúc xa máy vẫn không mất'], note: 'Có sẵn trong app, cần Apple Watch chạy watchOS 10 trở lên.', alt: 'Màn hình Gõ Mõ Tích Đức trên Apple Watch' },
    promise: { title: 'Lời hứa của chùa', sub: 'Không gửi gì cho chúng tôi. Không bán gì cho bạn.', art: 'Capybara ngâm mình thư giãn', items: ['Miễn phí mãi mãi', 'Không mua trong app', 'Không quảng cáo', 'Không theo dõi', 'Không tài khoản', 'Dữ liệu chỉ trên máy'] },
    faq: {
      title: 'Hỏi nhanh', art: 'Capybara đội búp sen ngồi trả lời câu hỏi',
      items: [
        ['App có tốn tiền không?', 'Không. Miễn phí hoàn toàn, không mua trong app, không quảng cáo. Mọi thứ trong shop mua bằng công đức gõ ra.', 'Miễn|phí'],
        ['Công đức có giá trị gì không?', 'Không có giá trị gì ngoài giá trị tinh thần và giá trị khoe. App là đồ vô tri, không phải lời khuyên tâm linh.', 'Để|khoe'],
        ['Đổi máy có mất công đức không?', 'Vào Cài đặt, chọn Xuất backup, hoặc bật sao lưu iCloud của chính bạn. Không có máy chủ nào giữ hộ.', 'Nhớ|backup'],
        ['App có đùa về Phật không?', 'Không. Câu đùa là về đời văn phòng, deadline và chính mình.', 'Không|đùa'],
      ],
    },
    end: { title: 'Chưa gõ cú nào à?', text: 'Trên web chỉ là gõ thử. Vào app gõ thật, có người ghi sổ.', art: 'Capybara vẫy tay chào' },
  },
  en: {
    title: 'Merit Tap · Wooden fish app: tap once, +1 merit',
    description: 'A deadpan wooden fish (mokugyo) app for office survivors: every knock is +1 merit. Free, offline, no ads. Tap the fish right here.',
    h1: ['Tap once,', '1 merit'],
    lead: 'A five-second stress button between two meetings. With proper bookkeeping.',
    fine: 'Free, for iPhone and iPad on iOS 17 or later, and Apple Watch. No ads, no account, 100% offline.',
    tap: 'Tap the wooden fish', beads: 'taps. Tap away, or hold to chant.', vent: 'Vent once, −1',
    slip: { title: 'Merit slip', to: 'Issued to', who: 'Mere Mortal', taps: '{n} taps', balance: 'Spiritual balance', earned: 'Earned', karma: 'Karma', spent: 'Spent', reset: 'Tear it up and start over', clerk: 'A capybara with a lotus bud on its head, the temple treasurer' },
    trailer: { title: '36 seconds, no reading', sub: "From the boss's 17:58 message to the first tap. It has sound, so wear headphones if you're in a meeting.", play: 'Watch the trailer', name: 'Merit Tap app trailer' },
    how: {
      title: 'How merit works', sub: 'Merit is the only currency. Tapping earns it, venting costs it, and the temple shop takes the rest.', art: 'The capybara treasurer in a good mood', head: ['What you do', 'Merit'],
      rows: [
        ['mo_wood', 'Tap the fish', 'Every knock is one merit.', '+1'], ['mallet_left', 'A mindful tap', 'Happens now and then.', '+5'],
        ['mo_gold', 'Jackpot', 'Rarer still.', '+100'], ['mascot_dizzy', 'Shake the phone or press Vent', 'Comes with +1 karma. Tap 10 times in 10 seconds to repent.', '−1'],
        ['mascot_shop', 'Buy from the temple shop', 'Only the wallet pays. Your rank never drops.', 'varies'],
      ],
    },
    shop: {
      title: 'The temple shop', sub: 'Paid in merit, never in money.', try: 'Try the fish in use', undo: 'Undo',
      notes: [['Web prices are for practice', 'The app makes you work much harder. Its shop also sells the payment-received ding.'], ['Real sounds, light on battery', 'The fish, the bell and the keyboard are all real recordings. Smooth at 15 taps a second.']],
    },
    cal: { title: 'Check the date first', sub: 'Full and new moon days pay x2, Tết (Lunar New Year) x3. The lunar date sits on the main screen.', tear: 'Tear off a page', bonus: 'Next x2 day', today: 'Back to today', leaf: 'Tear off this page', oracles: '540 oracles', quote: 'Today favors noodles. Avoid opening Excel before 10 a.m.', packs: 'One a day. Packs for devs, heartbreak, exams and Tết, plus rare fortunes.', tube: 'A tube of fortune sticks' },
    share: { title: 'Show off your merit', sub: 'A daily merit ledger, oracles, ranks and a year in review, as 9:16 stories or 1:1 squares.', alts: ["The day's merit ledger card", 'An oracle card', 'A new rank card', 'A 7-day streak badge card', 'The 2026 year in review card'] },
    app: {
      title: 'Pointless, but with a ledger',
      items: [
        ['ledger', 'Karma ledger', "Earned, lost and the day's spiritual balance. Note why you vented, or send merit to your boss with a proper receipt.", 'The ledger screen'],
        ['badges', 'Ranks and badges', 'From Mere Mortal to The Golden Finger. 33 badges, some only after midnight.', 'The badges screen'],
        ['home', 'Chant and timer', 'Hold Chant to tap for you, or set a 1, 5 or 15 minute chant with a Live Activity.', 'The tapping screen'],
        ['stats', 'Stats and KPI', 'Total merit, total karma, longest streak. A merit KPI report every week, graded S to D.', 'The stats screen'],
      ],
    },
    widgets: { title: 'Tap right from your home screen', sub: "A widget with a Tap button, today's merit, a goal ring on the lock screen, and a fresh oracle every morning.", live: ['Try the Tap button on a widget. Taps since you opened this page:', ''], small: 'Tap on the small widget', medium: 'Tap on the medium widget', alts: ["Widget with today's merit", "Widget with today's oracle"] },
    watch: { title: 'Tap from your wrist', sub: 'Mid-meeting, touch the watch face: one knock, one soft buzz, nobody knows. Sound is off by default, to keep it discreet.', points: ['Anywhere on the screen is a tap', 'A ring of 27 beads follows your daily goal', 'Merit syncs to your iPhone, even if you tapped away from it'], note: 'Included with the app. Needs an Apple Watch on watchOS 10 or later.', alt: 'Merit Tap on Apple Watch' },
    promise: { title: "The temple's promise", sub: 'Nothing is sent to us. Nothing is for sale.', art: 'A capybara soaking in a hot spring', items: ['Free forever', 'No in-app purchases', 'No ads', 'No tracking', 'No account', 'Data stays on device'] },
    faq: {
      title: 'Quick answers', art: 'A capybara with a lotus bud, answering questions',
      items: [
        ['Does it cost anything?', 'No. Completely free, no in-app purchases, no ads. Everything in the shop is bought with merit you tap out.', 'Free|as air'],
        ['Is merit worth anything?', "Only emotionally, and for bragging. It's a joke app, not spiritual advice.", 'For|show'],
        ['Will I lose merit on a new phone?', 'Export a backup from Settings, or turn on backup to your own iCloud. There is no server holding it for you.', 'Back|it up'],
        ['Does it make fun of Buddhism?', 'No. The jokes are about office life, deadlines and ourselves.', 'No|jokes'],
      ],
    },
    end: { title: 'Not a single tap?', text: 'The web is only practice. Tap for real in the app, where someone keeps the books.', art: 'A capybara waving' },
  },
};
