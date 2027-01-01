export type Lang = 'vi' | 'en';
export type PageKey = 'home' | 'support' | 'privacy' | 'holidays';

export const EMAIL = 'jarvis.219.studio@gmail.com';
export const APP_STORE = {
  vi: 'https://apps.apple.com/vn/app/merit-tap-wooden-fish/id6825687058',
  en: 'https://apps.apple.com/us/app/merit-tap-wooden-fish/id6825687058',
};
/** Shown on the privacy page; change it whenever the policy text changes. */
export const EFFECTIVE = { vi: '25/12/2026', en: 'December 25, 2026' };

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
/** An absolute path on this site. */
export const url = (path: string) => `${base}/${path.replace(/^\//, '')}`;
export const img = (name: string) => url(`assets/img/${name}.webp`);
export const pagePath = (lang: Lang, page: PageKey) => (lang === 'en' ? 'en/' : '') + (page === 'home' ? '' : page === 'holidays' && lang === 'vi' ? 'ngay-le/' : `${page}/`);

export const UI = {
  vi: {
    name: 'Gõ Mõ Tích Đức', other: 'English', otherShort: 'EN', get: 'Tải app', store: 'Tải trên App Store',
    privacy: 'Quyền riêng tư', support: 'Hỗ trợ', holidays: 'Ngày lễ', season: 'Dịp {name}: xem đồ lễ trong app', copy: 'Chép địa chỉ', copied: 'Đã chép', copyFail: 'Chưa chép được, chọn tay nhé',
    rights: '© 2026–2027 Jarvis 219 Studio. Ảnh minh hoạ và nội dung thuộc về Gõ Mõ Tích Đức.',
  },
  en: {
    name: 'Merit Tap', other: 'Tiếng Việt', otherShort: 'VI', get: 'Get the app', store: 'Get it on the App Store',
    privacy: 'Privacy', support: 'Support', holidays: 'Holidays', season: '{name}: see what the app is wearing', copy: 'Copy address', copied: 'Copied', copyFail: 'Select it by hand',
    rights: '© 2026–2027 Jarvis 219 Studio. Artwork and copy belong to Merit Tap / Gõ Mõ Tích Đức.',
  },
} as const;
