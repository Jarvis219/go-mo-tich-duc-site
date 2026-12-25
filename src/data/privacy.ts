import type { Lang } from './site';
/** Row text is trusted HTML written here. Change EFFECTIVE in site.ts together with it. The last row (contact) gets a copy button. */
export const PRIVACY: Record<Lang, { summary: string; rows: [string, string][]; title: string; description: string; h1: string; sumTitle: string; effective: string; stamp: string; art: string }> = {
  "vi": {
    "summary": "Gõ Mõ Tích Đức không thu thập, không gửi đi và không bán bất kỳ dữ liệu nào của bạn. App không có tài khoản, không có máy chủ, không quảng cáo, không công cụ phân tích hay theo dõi của bên thứ ba.",
    "rows": [
      [
        "Dữ liệu nằm ở đâu",
        "<ul>\n<li>Sổ công đức (số cú gõ, công đức, nghiệp, ghi chú nghiệp, nhiệm vụ, biên lai chuyển khoản gồm tên người nhận và lời nhắn, đồ trong shop, câu phán đã mở, cài đặt) được lưu trong bộ nhớ của app trên chính thiết bị của bạn.</li>\n<li>Widget đọc một bản tóm tắt nhỏ (công đức hôm nay, chuỗi ngày) qua vùng chia sẻ giữa app và widget trên cùng thiết bị.</li>\n<li>App trên Apple Watch gửi số cú gõ sang iPhone của bạn, và nhận lại công đức hôm nay, qua kết nối trực tiếp giữa hai thiết bị của Apple, không qua máy chủ của chúng tôi.</li>\n<li>Ghi chú nghiệp bạn tự gõ chỉ nằm trên máy, không ai khác đọc được.</li>\n</ul>"
      ],
      [
        "Sao lưu",
        "<ul>\n<li><strong>Xuất backup:</strong> chỉ khi bạn bấm, app tạo một file JSON và mở bảng chia sẻ của iOS để bạn tự chọn nơi lưu.</li>\n<li><strong>Sao lưu iCloud (tuỳ chọn, mặc định tắt):</strong> nếu bạn bật, bản backup được lưu vào kho iCloud key-value của chính tài khoản Apple của bạn. Chúng tôi không truy cập được dữ liệu này.</li>\n</ul>"
      ],
      [
        "Quyền app sử dụng",
        "<ul>\n<li><strong>Chuyển động (Motion):</strong> để nhận biết khi bạn lắc máy (lắc là mang nghiệp). Dữ liệu cảm biến được xử lý ngay trên máy, không lưu, không gửi đi. Tắt được trong Cài đặt.</li>\n<li><strong>Thông báo:</strong> nhắc gõ mõ, nhắc giữ chuỗi, nhắc ngày rằm. Đây là thông báo cục bộ do app tự lên lịch trên máy, không qua máy chủ.</li>\n</ul>"
      ],
      [
        "Trẻ em",
        "<p>App phù hợp mọi lứa tuổi và không thu thập dữ liệu của bất kỳ ai, kể cả trẻ em.</p>"
      ],
      [
        "Xoá dữ liệu",
        "<p>Vào Cài đặt → Hoàn tục để xoá toàn bộ, hoặc xoá app. Nếu đã bật sao lưu iCloud, tắt nó trong app trước, hoặc xoá dữ liệu app trong cài đặt iCloud của iOS.</p>"
      ],
      [
        "Thay đổi chính sách",
        "<p>Nếu chính sách thay đổi, trang này sẽ được cập nhật kèm ngày hiệu lực mới.</p>"
      ],
      [
        "Liên hệ",
        "<p><a href=\"mailto:jarvis.219.studio@gmail.com\">jarvis.219.studio@gmail.com</a></p>"
      ]
    ],
    "title": "Chính sách quyền riêng tư · Gõ Mõ Tích Đức",
    "description": "Gõ Mõ Tích Đức không thu thập, không gửi đi và không bán dữ liệu của bạn. Không tài khoản, không máy chủ, không quảng cáo, không theo dõi.",
    "h1": "Chính sách|quyền riêng tư",
    "sumTitle": "Tóm tắt",
    "effective": "Hiệu lực từ",
    "stamp": "Không|thu thập|dữ liệu",
    "art": "Capybara nằm ngủ yên"
  },
  "en": {
    "summary": "Merit Tap (Gõ Mõ Tích Đức) does not collect, transmit or sell any of your data. There is no account, no server, no advertising and no third-party analytics or tracking.",
    "rows": [
      [
        "Where your data lives",
        "<ul>\n<li>Your merit ledger (taps, merit, karma, karma notes, quests, transfer receipts with the recipient name and message you typed, shop items, unlocked oracles, settings) is stored in the app's own storage on your device.</li>\n<li>The widget reads a small summary (today's merit, streak) through the app group shared between the app and its widget on the same device.</li>\n<li>The Apple Watch app sends your tap counts to your iPhone, and gets today's merit back, over Apple's own link between your two devices, never through a server of ours.</li>\n<li>Karma notes you type stay on your device; nobody else can read them.</li>\n</ul>"
      ],
      [
        "Backups",
        "<ul>\n<li><strong>Export backup:</strong> only when you tap it, the app creates a JSON file and opens the iOS share sheet so you choose where it goes.</li>\n<li><strong>iCloud backup (optional, off by default):</strong> when you turn it on, the backup is stored in the iCloud key-value store of your own Apple account. We cannot access it.</li>\n</ul>"
      ],
      [
        "Permissions",
        "<ul>\n<li><strong>Motion:</strong> to notice when you shake the phone (shaking adds karma). Sensor data is processed on the device, never stored or sent. You can turn it off in Settings.</li>\n<li><strong>Notifications:</strong> tap nudges, streak reminders and full/new moon mornings. These are local notifications scheduled on the device, with no server involved.</li>\n</ul>"
      ],
      [
        "Children",
        "<p>The app is suitable for all ages and collects no data from anyone, including children.</p>"
      ],
      [
        "Deleting your data",
        "<p>Use Settings → Leave the temple to erase everything, or delete the app. If iCloud backup is on, turn it off in the app first, or remove the app's data in iOS iCloud settings.</p>"
      ],
      [
        "Changes",
        "<p>If this policy changes, this page will be updated with a new effective date.</p>"
      ],
      [
        "Contact",
        "<p><a href=\"mailto:jarvis.219.studio@gmail.com\">jarvis.219.studio@gmail.com</a></p>"
      ]
    ],
    "title": "Privacy Policy · Merit Tap",
    "description": "Merit Tap does not collect, transmit or sell your data. No account, no server, no ads, no tracking.",
    "h1": "Privacy|Policy",
    "sumTitle": "Summary",
    "effective": "Effective",
    "stamp": "Data|not|collected",
    "art": "A capybara sleeping soundly"
  }
};
