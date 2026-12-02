export const siteUrl = 'https://taiyoyamada.com';

export type Lang = 'ja' | 'en';

// 訳す文言は日英を組で持ち、片方を書き忘れると型検査で落ちるようにする
export type Localized = { ja: string; en: string };

// 英語版があるページ。英語版は '/en' を頭に付けた URL に置く
export const englishPaths = ['/about'];

export const langOf = (pathname: string): Lang => (pathname.startsWith('/en/') ? 'en' : 'ja');
