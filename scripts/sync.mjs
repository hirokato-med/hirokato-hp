/**
 * ビルドの前に、最新の発信を data/feed.json に取り込む。
 * - 医療4.0（hirokato-med/iryo4）の「医療DXの最前線」：data/dx.json の新しい号の見出し
 * - 加藤浩晃の note（https://note.com/hiroakikato）：新しい記事の見出し
 * 取れなかったものは、前に取り込んだ分をそのまま使う。
 */
import { readFile, writeFile } from 'node:fs/promises';

const OUT = new URL('../data/feed.json', import.meta.url);
const UA = { 'User-Agent': 'Mozilla/5.0 (compatible; hirokato-hp-sync)' };
const old = JSON.parse(await readFile(OUT, 'utf8').catch(() => '{"dx":[],"note":[]}'));

async function dx() {
  const r = await fetch('https://raw.githubusercontent.com/hirokato-med/iryo4/main/data/dx.json', { headers: UA });
  if (!r.ok) throw new Error(String(r.status));
  return (await r.json()).posts.slice(0, 4).map((p) => ({ slug: p.slug, vol: p.vol, date: p.date.slice(0, 10), title: p.title, region: p.region, image: p.image ?? null }));
}
async function note() {
  const r = await fetch('https://note.com/api/v2/creators/hiroakikato/contents?kind=note&page=1', { headers: UA });
  if (!r.ok) throw new Error(String(r.status));
  return (await r.json()).data.contents.filter((n) => !n.price).slice(0, 4).map((n) => ({ key: n.key, title: n.name, url: n.noteUrl, date: (n.publishAt || '').slice(0, 10), image: n.eyecatch || null }));
}

const feed = { updatedAt: new Date().toISOString(), dx: old.dx, note: old.note };
for (const [k, f] of [['dx', dx], ['note', note]]) {
  try { feed[k] = await f(); } catch (e) { console.warn(`${k}: 取り込めなかったので前のデータを使います`, e.message); }
}
await writeFile(OUT, JSON.stringify(feed, null, 1) + '\n');
console.log(`feed: 医療DXの最前線 ${feed.dx.length}本、note ${feed.note.length}本`);
