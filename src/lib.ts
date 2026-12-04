import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const read = (f: string) => JSON.parse(readFileSync(join(process.cwd(), 'data', f), 'utf8'));

export const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
/** 画像のパス（今のサイトから写した画像は /img/site/…） */
export const img = (p: string | null | undefined) => (p ? (p.startsWith('http') ? p : `${base}${p}`) : null);

export type Item = { date?: string; title: string; img?: string | null; url?: string | null; desc?: string; sub?: string; media?: string; kind?: string };
/** 日付（YYYY.MM.DD / YYYY.MM / YYYY）で新しい順に並べる。日付のないものは最後 */
export const byDate = <T extends { date?: string | null }>(a: T[]) =>
  [...a].sort((x, y) => (y.date ?? '').localeCompare(x.date ?? ''));
export type Site = {
  pick: { label: string; img: string; title: string; text: string[]; url?: string; steps?: [string, string][] }[];
  result: Item[];
  result_more: { text: string; url: string | null }[];
  snsmedia: { caption: string; url: string; img: string }[];
  gyosei: { img: string; text: string }[];
  gyosei_list: string[];
  lecture: Item[];
  tv: Item[];
  web: Item[];
  magazine: Item[];
  profile: { pdf: string };
};
export function site(): Site {
  return read('site.json');
}

export type Feed = {
  dx: { slug: string; vol: number | null; date: string; title: string; region: string; image: string | null }[];
  note: { key: string; title: string; url: string; date: string; image: string | null }[];
};
export function feed(): Feed {
  try {
    return read('feed.json');
  } catch {
    return { dx: [], note: [] };
  }
}

export const LINKS = {
  iryo4: 'https://hirokato-med.github.io/iryo4/',
  iryo4dx: 'https://hirokato-med.github.io/iryo4/dx/',
  iryo4why: 'https://hirokato-med.github.io/iryo4/about/why/',
  db: 'https://hirokato-med.github.io/healthtech-db/',
  news: 'https://hirokato-med.github.io/healthbiz-news/',
  newsletter: 'https://hiroakikato.substack.com/',
  note: 'https://note.com/hiroakikato',
  youtube: 'https://www.youtube.com/@digitalhealthch',
  salon: 'https://lounge.dmm.com/detail/504/',
  voicy: 'https://voicy.jp/channel/1603',
  hatena: 'https://hiroakikato.hatenablog.jp/',
  facebook: 'https://www.facebook.com/hiroaki.kato.161009',
  x: 'https://twitter.com/HiroakiKato',
};

/** 目次（ヘッダーとフッター） */
export const NAV = [
  { href: '/#iryo4', label: '医療4.0' },
  { href: '/#works', label: '実績' },
  { href: '/#books', label: '著書' },
  { href: '/#media', label: '講演' },
  { href: '/#press', label: 'メディア' },
  { href: '/#salon', label: '研究会' },
  { href: '/profile/', label: 'プロフィール' },
];
