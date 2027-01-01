import type { Lang } from './site';
type QA = { q: string; a: string; stamp: string; tilt: number };
type Group = { icon: string; title: string; items: QA[] };
export const SUPPORT: Record<Lang, { title: string; description: string; h1: string; lead: string; label: string; placeholder: string; clear: string; chips: string[]; count: string; found: string; foundOne: string; none: string; art: string; groups: Group[]; more: { title: string; text: string; button: string } }> = {
  vi: {
    title: 'Hỗ trợ · Gõ Mõ Tích Đức', description: 'Trả lời các câu hỏi hay gặp về app Gõ Mõ Tích Đức: không nghe tiếng mõ, mất chuỗi ngày, widget, Apple Watch, đồ theo lễ, đổi máy và backup.',
    h1: 'Hỗ trợ', lead: 'Mười hai chuyện hay gặp nhất, thủ quỹ đã trả lời sẵn.', label: 'Bạn đang gặp chuyện gì?', placeholder: 'Ví dụ: mất chuỗi', clear: 'Xoá',
    chips: ['tiếng', 'chuỗi', 'widget', 'đồng hồ', 'backup', 'lễ'], count: 'Có {n} câu trả lời.', found: 'Thấy {n} câu cho "{q}".', foundOne: 'Thấy {n} câu cho "{q}".', none: 'Không thấy câu nào cho "{q}". Thử từ khác, hoặc gửi email cho chùa.', art: 'Capybara đội hoa sen vẫy tay chào',
    groups: [
      { icon: 'mo_wood', title: 'Gõ, lắc và widget', items: [
        { q: 'Gõ mà không nghe tiếng', a: 'Kiểm tra công tắc im lặng bên hông iPhone (app tôn trọng chế độ im lặng), âm lượng, và trong Cài đặt app: Âm thanh đang bật, "Gõ trong họp (chỉ rung)" đang tắt.', stamp: 'Bật|tiếng', tilt: -8 },
        { q: 'Lắc máy mà không tính nghiệp', a: 'Vào Cài đặt → Nghiệp, bật "Lắc máy là mang nghiệp" và chỉnh độ nhạy. Mỗi lần lắc cách nhau ít nhất 2 giây mới tính.', stamp: 'Chỉnh|độ nhạy', tilt: 6 },
        { q: 'Gõ trên widget không thấy cộng', a: 'Cú gõ trên widget được ghi hàng chờ, mở app là công đức vào sổ.', stamp: 'Mở app|là có', tilt: 7 } ] },
      { icon: 'item_charm', title: 'Chuỗi và danh hiệu', items: [
        { q: 'Mất chuỗi ngày', a: 'Chuỗi tính theo ngày đủ mục tiêu. Mỗi 7 ngày liên tiếp app tặng 1 bùa giữ chuỗi (giữ tối đa 2), bùa tự dùng khi bạn lỡ một ngày. Có thể mua thêm ở Chùa Shop.', stamp: 'Có bùa|giữ', tilt: -5 },
        { q: 'Tiêu công đức có làm tụt danh hiệu?', a: 'Không. Danh hiệu tính theo công đức tích luỹ (không bao giờ giảm), ví chỉ để mua sắm.', stamp: 'Không|tụt', tilt: -6 },
        { q: 'Chỉnh giờ máy để qua ngày?', a: 'Sổ chỉ đi tới, không đi lùi. Chỉnh giờ lùi lại sẽ không mở lại ngày cũ hay làm mới nhiệm vụ.', stamp: 'Đừng|gian', tilt: 8 } ] },
      { icon: 'mascot_shop', title: 'Đồng hồ, đổi máy', items: [
        { q: 'Gõ trên Apple Watch chưa thấy cộng', a: 'Đồng hồ giữ số cú gõ và gửi sang iPhone khi hai máy kết nối. Mở app trên iPhone, để đồng hồ ở gần một lát. Cú gõ trên đồng hồ luôn là +1, không có cú may mắn hay x2.', stamp: 'Để gần|iPhone', tilt: -4 },
        { q: 'Đổi máy mới', a: 'Cài đặt → Xuất backup trên máy cũ, gửi file sang máy mới rồi Nhập backup. Hoặc bật Sao lưu vào iCloud của tôi rồi Khôi phục từ iCloud trên máy mới.', stamp: 'Nhớ|backup', tilt: 5 },
        { q: 'Backup báo đã bị sửa', a: 'File backup có chữ ký chống sửa. Nếu file bị chỉnh tay, app sẽ không nhận. Dùng file gốc do app xuất ra.', stamp: 'Dùng|file gốc', tilt: -7 } ] },
      { icon: 'mo_banhchung', title: 'Đồ theo lễ', items: [
        { q: 'Mõ ngày lễ bị mờ, không mua được', a: 'Món đó chưa tới mùa. Dưới tên có ghi ngày bán, thường là 7 ngày trước lễ. Mua rồi thì dùng quanh năm.', stamp: 'Chờ|tới mùa', tilt: 6 },
        { q: 'Mua trọn bộ tính giá sao?', a: 'Mỗi món chưa có được giảm 30%. Món bạn có rồi không bị tính lại. Mua xong app mặc luôn cả bộ.', stamp: 'Giảm|30%', tilt: -6 },
        { q: 'Mở lại trang giới thiệu bộ đồ lễ', a: 'Chạm nhãn hộp quà mang tên ngày lễ trên màn gõ mõ. Nhãn có suốt mùa bán. Dịp chỉ có một món thì nhãn dẫn thẳng vào Shop.', stamp: 'Chạm|hộp quà', tilt: 5 } ] },
    ],
    more: { title: 'Không thấy câu trả lời?', text: 'Gửi email, kèm phiên bản app (Cài đặt → Giới thiệu) và đời iPhone.', button: 'Gửi email cho chùa' },
  },
  en: {
    title: 'Support · Merit Tap', description: 'Answers to common questions about Merit Tap: no sound, lost streaks, widgets, Apple Watch, holiday items, moving to a new iPhone and backups.',
    h1: 'Support', lead: 'The twelve things people ask most, already answered.', label: 'What went wrong?', placeholder: 'For example: lost streak', clear: 'Clear',
    chips: ['sound', 'streak', 'widget', 'watch', 'backup', 'holiday'], count: '{n} answers.', found: '{n} answers for "{q}".', foundOne: '{n} answer for "{q}".', none: 'Nothing for "{q}". Try another word, or email the temple.', art: 'A capybara with a lotus on its head, waving',
    groups: [
      { icon: 'mo_wood', title: 'Taps, shakes, widget', items: [
        { q: 'No sound when tapping', a: "Check the silent switch (the app respects it), the volume, and in the app's Settings: Sound on, \"Meeting mode (vibrate only)\" off.", stamp: 'Sound|on', tilt: -8 },
        { q: "Shaking doesn't add karma", a: 'Settings → Karma: turn on "Shaking adds karma" and adjust the sensitivity. Shakes less than 2 seconds apart count once.', stamp: 'Check|settings', tilt: 6 },
        { q: "Widget taps don't show up", a: 'Taps on the widget are queued; they land in your ledger when you open the app.', stamp: 'Open|the app', tilt: 7 } ] },
      { icon: 'item_charm', title: 'Streaks and ranks', items: [
        { q: 'I lost my streak', a: 'A streak counts days you reach the goal. Every 7 days in a row gives a streak charm (hold up to 2), used automatically when you miss a day. More in the temple shop.', stamp: 'Use a|charm', tilt: -5 },
        { q: 'Does spending merit lower my rank?', a: 'No. Ranks follow lifetime merit, which never goes down; the wallet is only for shopping.', stamp: 'Never|drops', tilt: -6 },
        { q: 'Changing the clock to skip a day?', a: 'The ledger only moves forward. Turning the clock back never reopens a past day or refreshes quests.', stamp: 'No|cheating', tilt: 8 } ] },
      { icon: 'mascot_shop', title: 'Watch, new phone', items: [
        { q: "Apple Watch taps haven't arrived", a: 'The watch keeps the count and sends it to your iPhone when the two are connected. Open the app on the iPhone with the watch nearby for a moment. Watch taps are always +1, with no lucky taps or multipliers.', stamp: 'Keep it|nearby', tilt: -4 },
        { q: 'Moving to a new phone', a: 'Settings → Export backup on the old phone, send the file over and Import backup. Or turn on Back up to my iCloud and Restore from iCloud on the new phone.', stamp: 'Export|first', tilt: 5 },
        { q: 'The backup says it was edited', a: 'Backups are signed. A hand-edited file is refused; use the original file the app exported.', stamp: 'Use the|original', tilt: -7 } ] },
      { icon: 'mo_banhchung', title: 'Holiday items', items: [
        { q: "A holiday fish is faded and can't be bought", a: 'Its season has not started. The date under its name says when it goes on sale, usually 7 days before the holiday. Once bought, it is yours all year.', stamp: 'Wait|for it', tilt: 6 },
        { q: 'How is a full set priced?', a: 'Every item you are missing is 30% off. Items you already own are not charged again. The app puts the whole set on right away.', stamp: '30%|off', tilt: -6 },
        { q: 'Reopening the holiday set page', a: "Tap the gift label with the holiday's name on the tapping screen. It stays for the whole sale. If a holiday has a single item, the label opens the Shop.", stamp: 'Tap the|gift', tilt: 5 } ] },
    ],
    more: { title: "Didn't find it?", text: 'Email us with the app version (Settings → About) and your iPhone model.', button: 'Email the temple' },
  },
};
