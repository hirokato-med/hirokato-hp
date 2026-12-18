// サイトのデータから「執筆・講演実績一覧」PDF をつくる（node scripts/jisseki.mjs）
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const J = (f) => JSON.parse(readFileSync(`data/${f}.json`, 'utf8'));
const act = J('activity'), books = J('books'), press = J('press'), ichu = J('ichushi'), pol = J('policy');
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
const today = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
const asc = (a, k) => [...a].sort((x, y) => String(x[k] ?? '').localeCompare(String(y[k] ?? '')));
const li = (n, s) => `<li><span class="n">${n}.</span>${s}</li>`;
const norm = (s) => s.replace(/[\s　「」『』（）()・、。:：\-－―〜~]/g, '').slice(0, 18);

let h = '';
// 主な講演（古い順）
const lec = asc(act.lectures, 'date');
h += `<h2>◆主な講演◆（招待講演・特別講演・シンポジウム等）</h2><ol>${lec.map((x, i) => li(i + 1, `${esc(x.date)}　${esc(x.title)}${x.kind === '予定' || x.plan ? '（予定）' : ''}`)).join('')}</ol>`;
// 政策提言
h += `<h2>◆政策提言◆</h2><ol>${asc(pol.proposals, 'date').map((x, i) => li(i + 1, `加藤浩晃：${esc(x.title)}、${esc(x.org)}、${esc(x.date)}（${esc(x.role)}）`)).join('')}</ol>`;
h += `<h3>研究協力者として関わった報告書</h3><ol>${asc(pol.reports, 'date').map((x, i) => li(i + 1, `${esc(x.title)}、${esc(x.date)}`)).join('')}</ol>`;
// 執筆
h += `<h2>◆執筆◆</h2>`;
for (const g of ['単著', '共著']) {
  const L = asc(books.all.filter((x) => x.group === g), 'year');
  h += `<h3>A. 著書（${g}）</h3><ol>${L.map((x, i) => li(i + 1, `加藤浩晃${x.role ? `（${esc(x.role)}）` : ''}：${esc(x.title)}、${esc(x.publisher)}、${esc(x.year)}`)).join('')}</ol>`;
}
h += `<h3>B. 連載</h3><ol>${asc(act.series, 'from').map((x, i) => li(i + 1, `${esc(x.media)}、${esc(x.from)}〜${x.to && !(x.countLabel || '').includes('連載中') ? esc(x.to) : ''}（${esc(x.countLabel || (x.count ? `全${x.count}回` : ''))}）`)).join('')}</ol>`;
// 2024年6月の一覧にない古い雑誌（あとで見つかったもの。activity.json で pdf: true をつけたもの）を足す
const pressAll = [...press.map((x) => `${esc(x.authors || '加藤浩晃')}：${esc(x.title)}、${esc(x.source)}${x.vol ? ` ${esc(x.vol)}` : ''}、${esc(x.year)}`), ...asc(act.articles.filter((x) => x.pdf), 'date').map((x) => `加藤浩晃：${esc(x.title)}、${esc(x.media)}、${esc(x.date)}`)];
h += `<h3>C. 学術誌・メディア（〜2024年6月）</h3><ol>${pressAll.map((t, i) => li(i + 1, t)).join('')}</ol>`;
const after = asc([...act.articles.map((x) => ({ d: x.date, t: x.title, m: x.media })), ...act.web.map((x) => ({ d: x.date, t: x.title, m: x.media })), ...act.video.map((x) => ({ d: x.date, t: x.title, m: x.media }))].filter((x) => x.d >= '2024.06'), 'd');
h += `<h3>D. 雑誌・Web・新聞・テレビ（2024年6月〜）</h3><ol>${after.map((x, i) => li(i + 1, `加藤浩晃：${esc(x.t)}、${esc(x.m || '')}、${esc(x.d)}`)).join('')}</ol>`;
const ps = new Set(press.map((x) => norm(x.title)));
const ic = asc(ichu.filter((x) => !ps.has(norm(x.title))), 'date');
h += `<h3>E. 医学論文・学会発表（医中誌Web 収載分）</h3><ol>${ic.map((x, i) => li(i + 1, `${esc(x.authors)}：${esc(x.title)}、${esc(x.source)}、${esc(x.date)}${x.kind ? `（${esc(x.kind)}）` : ''}`)).join('')}</ol>`;

const html = `<!doctype html><html lang="ja"><meta charset="utf-8"><style>
@page { size: A4; margin: 18mm 16mm; }
body { font-family: 'Noto Sans CJK JP', sans-serif; font-size: 9.2pt; line-height: 1.6; color: #111; }
.top { font-size: 9pt; } h1 { text-align: center; font-size: 14pt; margin: 4mm 0 1mm; } .who { text-align: center; margin: 0 0 6mm; }
h2 { font-size: 11pt; margin: 6mm 0 2mm; } h3 { font-size: 10pt; margin: 4mm 0 1.5mm; }
ol { list-style: none; margin: 0; padding: 0; } li { display: flex; gap: 4px; margin: 0 0 1.2mm; break-inside: avoid; } .n { flex: 0 0 auto; min-width: 2.2em; }
</style><body><p class="top">${today.replace(/-/g, '')} 更新</p><h1>執筆・講演実績一覧</h1><p class="who">加藤浩晃（医師事業家・MBA）</p>${h}</body></html>`;
mkdirSync('public/pdf', { recursive: true });
const out = `public/pdf/jisseki-${today.replace(/-/g, '')}.pdf`;
const b = await chromium.launch(); const p = await b.newPage();
await p.setContent(html, { waitUntil: 'load' });
await p.pdf({ path: out, format: 'A4', printBackground: true, displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: '<div style="font-size:8px;width:100%;text-align:center;color:#666"><span class="pageNumber"></span> / <span class="totalPages"></span></div>', margin: { top: '16mm', bottom: '16mm', left: '16mm', right: '16mm' } });
await b.close();
writeFileSync('/tmp/jisseki.html', html);
console.log(out, lec.length, pol.proposals.length, books.all.length, press.length, after.length, ic.length);
