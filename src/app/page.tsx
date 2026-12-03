import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import Link from 'next/link';
import { Chapter, Footer, Header, Mark } from '@/components/Chrome';
import { PROFILE_600, PROFILE_TITLE } from '@/content/profile';
import { base, byDate, feed, img, LINKS, site, type Item } from '@/lib';

/** 数字で見る加藤浩晃（確定版プロフィールにある数字だけを使う） */
const NUMBERS = [
  { n: '1,500', u: '件以上', t: '眼科手術の執刀', c: '#1f9ad9' },
  { n: '日本初', u: '', t: 'AI新医療機器「nodoca」の承認・保険適用', c: '#00a89c' },
  { n: '200', u: '事業以上', t: '新規事業への伴走（100社以上）', c: '#2fa85a' },
  { n: '50', u: '冊以上', t: '著書（共著を含む）', c: '#f29100' },
];

/** 代表実績（構想・制度・実装・伴走）。nodoca は「日本で初めて『新医療機器』として承認されたAI搭載医療機器」の条件を省かない。制度は「一助」の書き方 */
const PROOFS = [
  { k: '構想', t: '「医療4.0」を提唱', s: '2017年から、医療の変化を「多角化・個別化・主体化」で読み解く。著書『医療4.0』（日経BP、2018年）。', more: '医療4.0とは', href: '#iryo4', c: '#1f9ad9' },
  { k: '制度', t: '元 厚生労働省', s: '医療ベンチャー政策に携わり、MEDISO の立ち上げや「オンライン診療料」の新設などの一助に。', more: '制度づくりに関わったこと', href: '#public', c: '#2fa85a' },
  { k: '実装', t: 'アイリスを共同創業', s: 'AI医療機器「nodoca」は、日本で初めて「新医療機器」として承認されたAI搭載医療機器。チームで承認・保険適用を実現。', more: '主な実績', href: '#works', c: '#00a89c' },
  { k: '伴走', t: '200事業以上', s: '大企業・自治体・スタートアップ100社以上の新規事業に伴走。講演・顧問・事業の相談を受けています。', more: '相談する', href: `${base}/contact/`, c: '#f29100' },
];
/** 医療4.0 の3つの変化（医療4.0「なぜ医療4.0を提唱したのか」の言葉） */
const CONCEPT = [
  { k: '多角化', t: '医療との接点が、病院の外へ広がる。', c: '#1f9ad9' },
  { k: '個別化', t: '一人ひとりに合った医療が届く。', c: '#00a89c' },
  { k: '主体化', t: '患者・生活者自身が、健康に主体的に関わる。', c: '#2fa85a' },
];
/** 代表実績に出す3つ（data/policy.json の outcomes から。立場は Claude の下書き） */
const RECORD = [
  { k: '制度', title: 'MEDISO', role: '厚生労働省 医系技官として', c: '#2fa85a' },
  { k: '制度', title: 'オンライン診療料', role: '日本医療ベンチャー協会 理事として', c: '#2fa85a' },
  { k: '実装', title: 'AI医療機器で診療報酬', role: 'アイリス共同創業者として', c: '#00a89c' },
];
/** 厚みを補う数字 */
const FACTS: [string, string][] = [
  ['1,500件以上', '眼科手術の執刀'],
  ['50冊以上', '著書（共著を含む）'],
  ['2017年〜', 'ヘルスケアビジネス研究会を主宰'],
  ['臨床教授', '東京科学大学医学部'],
];

/** 主な実績（確定版プロフィールにある事実だけ。受賞は「共同創業したアイリス株式会社が受賞」の形） */
/** 主な実績（年の順） */
const HIGHLIGHTS = [
  { y: '2016', t: '厚生労働省 医系技官', s: '医療ベンチャー政策・法律制定に従事' },
  { y: '2022', t: '日本初のAI新医療機器「nodoca」', s: 'アイリスで薬事承認・保険適用を実現' },
  { y: '2023', t: 'Startup World Cup 2023 世界大会 優勝', s: 'アイリス株式会社' },
  { y: '2025', t: '第7回 日本医療研究開発大賞 スタートアップ奨励賞', s: 'アイリス株式会社' },
  { y: '2025', t: '日本ヘルスケアイノベーション学会を設立', s: '理事長に就任' },
  { y: '2026', t: '日本スタートアップ大賞2026 審査委員会特別賞', s: 'アイリス株式会社' },
];

const CHANNELS = [{"k": "newsletter", "name": "メルマガ", "sub": "加藤浩晃のヘルスケアイノベーション通信", "d": "毎朝、海外と国内の医療DXをひとつ読み解く。", "logo": null}, {"k": "note", "name": "note", "sub": "医療とヘルスケアビジネス", "d": "しくみを毎日ひとつ解説。", "logo": "/img/ch/note.png"}, {"k": "youtube", "name": "YouTube", "sub": "医療ビジネスチャンネル", "d": "#月刊ヘルステック、対談、日々の考え。", "logo": "/img/ch/yt.png"}, {"k": "voicy", "name": "Voicy", "sub": "ヘルスケアスタートアップトーク", "d": "音声配信", "logo": "/img/ch/voicy.png"}, {"k": "x", "name": "X", "sub": "@HiroakiKato", "d": "最新のお知らせと活動。", "logo": "/img/ch/x.png"}, {"k": "hatena", "name": "はてなブログ", "sub": "ヘルスケアビジネスの新戦略", "d": "ブログ", "logo": "/img/ch/hatena.png"}, {"k": "facebook", "name": "Facebook", "sub": "加藤浩晃", "d": "活動のお知らせ", "logo": "/img/ch/fb.png"}] as const;

/** 医療・起業・政策・大学の4つの顔 */
const ROLES = [
  { k: '医療', t: '眼科専門医。抗加齢医学・メンズヘルス・健康経営の専門医', c: '#1f9ad9' },
  { k: '起業', t: 'アイリス株式会社 共同創業者・取締役副社長CSO', c: '#00a89c' },
  { k: '政策', t: '元厚生労働省 医系技官。経産省・厚労省のアドバイザー', c: '#2fa85a' },
  { k: '研究・教育', t: '東京科学大学医学部 臨床教授／デジタルハリウッド大学大学院 特任教授', c: '#f29100' },
];

function Cards({ items, n, sm }: { items: Item[]; n: number; sm?: boolean }) {
  return (
    <ul className={sm ? 'mcards sm' : 'mcards'}>
      {items.slice(0, n).map((x) => {
        const src = img(x.img);
        const year = x.date?.slice(0, 4);
        const inner = (
          <>
            {src ? (
              <span className="mc-img" style={{ '--bg': `url("${src}")` } as React.CSSProperties}>
                {/* 横長の枠に、切らずに全体を収める（余白は同じ画像をぼかして埋める） */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" loading="lazy" />
              </span>
            ) : (
              <span className="mc-img mc-text" aria-hidden>
                <small>{x.kind ?? ''}</small>
                <b>{x.media ?? (x.date ? x.date.slice(5) : '')}</b>
              </span>
            )}
            <span className="mc-meta">
              {x.kind === '予定' && <span className="plan">予定</span>}
              {x.date && <time>{x.date}</time>}
              {x.media && <em className={src ? undefined : 'sp-only'}>{x.media}</em>}
            </span>
            <b>{x.title}</b>
          </>
        );
        return <li key={x.title}>{x.url ? <a href={x.url}>{inner}</a> : <div>{inner}</div>}</li>;
      })}
    </ul>
  );
}

/** 最初の n 件を見せ、残りは「もっと見る」で開く（今のサイトの掲載分はすべて載せる） */
/** 件数が多い欄（講演）：いちばん新しい年はすべてカードで見せ、それより前は一覧で開く */
function MoreList({ items }: { items: Item[] }) {
  // いちばん新しい年は、写真のない回もふくめてすべてカードで見せる（飛び飛びにしない）
  const y = items.find((x) => x.kind !== '予定')?.date?.slice(0, 4) ?? '';
  const top = items.filter((x) => (x.date ?? '') >= y);
  const rest = items.filter((x) => !top.includes(x));
  return (
    <>
      <Cards items={top} n={top.length} sm />
      <details className="more">
        <summary>{Number(y) - 1}年以前の {rest.length} 件を見る（新しい順）</summary>
        <ol className="press-list">
          {rest.map((x) => (
            <li key={(x.date ?? '') + x.title}>
              <time>{x.date}</time>
              <span>
                {x.url ? <a href={x.url}>{x.title}</a> : x.title}
                {x.media && <small>{x.media}</small>}
              </span>
            </li>
          ))}
        </ol>
      </details>
    </>
  );
}

function More({ items, n, sm }: { items: Item[]; n: number; sm?: boolean }) {
  if (items.length <= n) return <Cards items={items} n={n} sm={sm} />;
  return (
    <>
      <Cards items={items} n={n} sm={sm} />
      <details className="more">
        <summary>ほか {items.length - n} 件を見る</summary>
        <Cards items={items.slice(n)} n={items.length} sm={sm} />
      </details>
    </>
  );
}

type Book = { part?: string; title: string; role: string; publisher: string; year?: string | null; isbn?: string | null; amazon?: string | null; img?: string | null; url?: string | null; group?: string };
const books: { featured: Record<string, Book[]>; all: Book[] } = JSON.parse(readFileSync(join(process.cwd(), 'data', 'books.json'), 'utf8'));
/** 著書の分け方（本人の指示：単著と共著を分ける） */
const BOOK_GROUPS: { key: string; label: string; note?: string }[] = [
  { key: '単著', label: '単著・編著', note: '数学の本は、医学部時代に予備校で教えていたころのものです。' },
  { key: '共著', label: '共著' },
];
const LIST_GROUPS = ['単著', '共著'];

function BookShelf({ items }: { items: Book[] }) {
  return (
    <ul className="books">
      {items.map((b) => {
        const cover = b.img ? img(b.img) : null;
        const title = b.title.split('：')[0];
        const inner = (
          <>
            {cover ? (
              <span className="bk-cov">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={cover} alt={`『${title}』`} decoding="async" fetchPriority="low" />
              </span>
            ) : (
              <span className="bk-text" aria-hidden>
                {title}
              </span>
            )}
            <b>{title}</b>
            {b.part && <em className="bk-part">{b.part}</em>}
            <small>
              {b.year ? `${b.year.slice(0, 4)}　` : ''}
              {b.publisher}
              {!['著', '共著'].includes(b.role) ? `（${b.role.replace(/（出演）/, '')}）` : ''}
            </small>
          </>
        );
        const href = b.amazon ?? b.url;
        return <li key={b.title}>{href ? <a href={href}>{inner}</a> : <div>{inner}</div>}</li>;
      })}
    </ul>
  );
}

type Series = { media: string; count?: number; countLabel?: string; from: string; to: string; latest: { date: string; title: string; url: string | null }; img?: string | null };
type Press = { no: number; authors: string; title: string; source: string; vol: string; year: string; url: string };
type Ichu = { no: number; title: string; authors: string; source: string; date: string; kind: string };
type Salon = { short: string; name: string; since: string; lead: string; what: string[][]; for: string[]; facts: string[][]; voices: string[][]; cta: string };
const salon: Salon = JSON.parse(readFileSync(join(process.cwd(), 'data', 'salon.json'), 'utf8'));
type Themes = { intro: string; lead: string; groups: { t: string; d: string; tags: string[]; talks: string[]; books: string[][] }[] };
const themes: Themes = JSON.parse(readFileSync(join(process.cwd(), 'data', 'themes.json'), 'utf8'));
type Policy = { committees: { years: string; org: string; name: string; role: string; out: string; url?: string }[]; outcomes: { year: string; title: string; text: string }[]; proposals: { date: string; org: string; title: string; role: string; url?: string; img?: string }[]; reports: { date: string; title: string; role: string; url?: string }[] };
const policy: Policy = JSON.parse(readFileSync(join(process.cwd(), 'data', 'policy.json'), 'utf8'));
const ichushi: Ichu[] = JSON.parse(readFileSync(join(process.cwd(), 'data', 'ichushi.json'), 'utf8'));
const press: Press[] = JSON.parse(readFileSync(join(process.cwd(), 'data', 'press.json'), 'utf8'));
const act: { lectures: Item[]; video: Item[]; web: Item[]; series: Series[]; magazine: Item[]; articles: { date: string; title: string; media: string; img?: string | null; logo?: boolean }[]; episodes: { series: string; items: { date: string; title: string; url: string }[] }[] } = JSON.parse(readFileSync(join(process.cwd(), 'data', 'activity.json'), 'utf8'));

export default function Home() {
  const s = site();
  const f = feed();
  return (
    <>
      <Header />
      <main>
        {/* ヒーロー：医療4.0 と同じ構成（右に大きなモチーフの絵、左に言葉、顔は小さな「想い」カードだけ） */}
        <section className="wrap hero-wrap">
          <div className="hero">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="hero-motif" src={`${base}/img/motif/hero.webp`} srcSet={`${base}/img/motif/hero-sp.webp 900w, ${base}/img/motif/hero.webp 1600w`} sizes="(max-width: 860px) 100vw, 1120px" alt="" fetchPriority="high" />
            <div className="hero-copy">
              <p className="kicker">「医療4.0」の提唱者</p>
              <h1>
                どんな未来を、
                <br />
                <em>つくるのか。</em>
              </h1>
              <p className="hero-sub">医療の未来を、構想から実装まで。</p>
              <p className="hero-name">
                加藤浩晃<span>{PROFILE_TITLE}</span>
              </p>
              <p className="hero-lead">眼科医として現場を知り、厚生労働省で制度づくりに携わり、アイリスを共同創業してAI医療機器を社会に届けた。臨床・政策・事業をつなぎ、医療の未来を構想し、実装する。</p>
              <Link className="omoi" href="/profile/">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${base}/img/kato-2026.webp`} alt="" />
                <span>
                  <b>加藤浩晃のプロフィール</b>
                  <small>医療現場・制度・ビジネスをつなぐ ── {PROFILE_TITLE}</small>
                </span>
                <i>読む →</i>
              </Link>
              <p className="hero-cta">
                <Link href="/contact/?type=講演">講演・取材のご依頼 →</Link>
                <a href="#salon">ヘルスケアビジネス研究会 →</a>
              </p>
            </div>
          </div>
        </section>

        {/* 代表実績：構想・制度・実装・伴走（初めて来た人に「何の人か」が一目でわかるように） */}
        <section className="wrap proofs" aria-label="代表実績">
          {PROOFS.map((x) => (
            <a key={x.k} href={x.href} style={{ '--pc': x.c } as React.CSSProperties}>
              <span className="pf-k">{x.k}</span>
              <b>{x.t}</b>
              <small>{x.s}</small>
              <i>{x.more} →</i>
            </a>
          ))}
        </section>
        <section className="wrap facts" aria-label="数字で見る加藤浩晃">
          {FACTS.map(([n, t]) => (
            <span key={t}>
              <b>{n}</b>
              {t}
            </span>
          ))}
        </section>

        {/* 「医療4.0」という考え方を先に。メディアはそのあと（医療4.0 の「なぜ医療4.0を提唱したのか」の言葉から） */}
        <section className="sec c-blue" id="iryo4">
          <div className="wrap">
            <Chapter en="CONCEPT" title="「医療4.0」とは" lead="日本の医療は、およそ20年ごとに形を変えてきました。2020年からの20年を、デジタルで医療のあり方そのものが変わる「医療4.0」と呼び、2018年の著書『医療4.0』から提唱しています。" />
            <ol className="concept">
              {CONCEPT.map((x, i) => (
                <li key={x.k} style={{ '--cc2': x.c } as React.CSSProperties}>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  <b>{x.k}</b>
                  <p>{x.t}</p>
                </li>
              ))}
              <li className="cc-zero">
                <span>→</span>
                <b>0次予防</b>
                <p>3つが重なったとき、病気になりにくい構造を社会の側で設計する「0次予防」が始まる。</p>
              </li>
            </ol>
            <div className="iryo4">
              <div className="i4-l">
                <span className="i4-k">この視点で読み解く、主宰メディア</span>
                <a className="i4-logo" href={LINKS.iryo4}>
                  <Mark size={58} />
                  <span>
                    医療<em>4.0</em>
                  </span>
                </a>
                <p className="i4-tag">医療の未来を読み解き、実装する。</p>
                <p>医療DXとヘルスケアビジネスの専門メディア。2017年から提唱してきた「医療4.0」を、多角化・個別化・主体化の3つの変化と、2040年の「0次予防」で読み解きます。</p>
                <div className="i4-links">
                  <a href={LINKS.iryo4}>医療4.0 を開く →</a>
                  <a href={LINKS.iryo4why}>なぜ医療4.0を提唱したのか →</a>
                </div>
              </div>
              <div className="i4-r">
                <p className="i4-h">医療DXの最前線　毎朝更新</p>
                <ul>
                  {f.dx.map((d) => (
                    <li key={d.slug}>
                      <a href={`${LINKS.iryo4dx}${d.slug}/`}>
                        <time>{d.date.replace(/-/g, '.')}</time>
                        <span className={`rg ${d.region === '海外' ? 'abroad' : 'domestic'}`}>{d.region}</span>
                        <b>{d.title}</b>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 代表実績：どんな課題に、どの立場で関わり、何につながったか（文は data/policy.json の本人確認ずみの文） */}
        <section className="sec c-green" id="record">
          <div className="wrap">
            <Chapter en="TRACK RECORD" title="代表実績" lead="どんな課題に、どの立場で関わり、何につながったか。" more={{ href: '#public', label: '制度づくりに関わったことをすべて見る' }} />
            <ul className="record">
              {RECORD.map((r) => {
                const o = policy.outcomes.find((x) => x.title.startsWith(r.title))!;
                return (
                  <li key={r.title} style={{ '--rc2': r.c } as React.CSSProperties}>
                    <span className="rc-k">{r.k}</span>
                    <time>{o.year}</time>
                    <b>{o.title}</b>
                    <em>{r.role}</em>
                    <p>{o.text}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* ご相談いただけること（問い合わせ・研究会への入口） */}
        <section className="sec c-orange" id="consult">
          <div className="wrap">
            <Chapter en="SERVICES" title="ご相談いただけること" lead="医療の未来を見据えた構想づくりから、制度を踏まえた事業化まで。" />
            <ul className="consult">
              <li>
                <span>01</span>
                <b>講演</b>
                <p>{themes.groups.map((g) => g.t).join('／')}</p>
                <Link href="/contact/?type=講演">講演を依頼する →</Link>
              </li>
              <li>
                <span>02</span>
                <b>事業・顧問の相談</b>
                <p>事業戦略・新規事業・投資の相談。大企業・自治体・スタートアップ100社以上、200事業以上に伴走してきました。</p>
                <Link href="/contact/?type=顧問">相談する →</Link>
              </li>
              <li>
                <span>03</span>
                <b>取材・執筆</b>
                <p>医療DX・AI・ヘルスケアビジネス・医療政策について、取材や寄稿をお受けしています。</p>
                <Link href="/contact/?type=取材">取材を依頼する →</Link>
              </li>
              <li className="cs-salon">
                <span>04</span>
                <b>ヘルスケアビジネス研究会</b>
                <p>医療・ヘルスケアで事業をする人が集まる会員制の研究会。2017年から主宰しています。</p>
                <a href="#salon">研究会を見る →</a>
              </li>
            </ul>
          </div>
        </section>

        {/* 実績 */}
        <section className="sec c-blue" id="works">
          <div className="wrap">
            <Chapter en="WORKS" title="実績・活動" lead="医療の課題を見つけるだけでなく、制度に沿って続けられる事業の形まで考える。医療現場・制度・ビジネスの3つの視点から、日本初となる事業を形にしてきました。" />
            <ol className="hl">
              {HIGHLIGHTS.map((h) => (
                <li key={h.t}>
                  <span>{h.y}</span>
                  <b>{h.t}</b>
                  <small>{h.s}</small>
                </li>
              ))}
            </ol>
            <div className="picks">
              {s.pick.map((p) => (
                <a key={p.title} className="pick" href={p.url ?? '#'}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img(p.img)!} alt="" loading="lazy" />
                  <span className="pk-k">{p.label}</span>
                  <b>{p.title}</b>
                  <p>{p.text.join('')}</p>
                </a>
              ))}
            </div>
            <ul className="results">
              {s.result.map((r) => (
                <li key={r.title}>
                  <a href={r.url ?? '#'}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img(r.img)!} alt="" loading="lazy" />
                    <span>
                      <b>{r.title}</b>
                      <small>{r.sub}</small>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <a className="pdf-link" href={img(s.profile.pdf)!}>
              執筆・講演 実績一覧（PDF）→
            </a>
          </div>
        </section>

        {/* 著書（data/books.json。押すと Amazon へ） */}
        <section className="sec c-teal" id="books">
          <div className="wrap">
            <Chapter en="BOOKS" title="著書" lead="『医療4.0』から『0次予防から始まる健康国家戦略』まで。共著を含め50冊以上。" />
            {BOOK_GROUPS.map((g) => (
              <div key={g.key} className="bk-group">
                <h3 className="sub-h">
                  {g.label}
                  <small>{books.all.filter((b) => b.group === g.key).length} 冊</small>
                </h3>
                {g.note && <p className="bk-note">{g.note}</p>}
                <BookShelf items={books.featured[g.key]} />
              </div>
            ))}
            <details className="more">
              <summary>すべての著書・執筆（版ちがいを含む {books.all.length} 冊）を見る</summary>
              {LIST_GROUPS.map((g) => (
                <div key={g} className="bk-list">
                  <h4>
                    {g}（{books.all.filter((b) => b.group === g).length}）
                  </h4>
                  <ul className="part-books">
                    {books.all
                      .filter((b) => b.group === g)
                      .map((b) => (
                        <li key={b.year + b.title}>
                          <time>{b.year}</time>
                          <span>{b.title}</span>
                          <small>
                            {b.publisher}
                            {!['著', '共著', '分担執筆'].includes(b.role) ? `（${b.role}）` : ''}
                          </small>
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
            </details>
          </div>
        </section>

        {/* 講演（data/activity.json。新しい順） */}
        <section className="sec c-green" id="media">
          <div className="wrap">
            <Chapter en="LECTURE" title="講演・登壇" lead="学会・大学・官公庁・企業での講演、モデレーター。" more={{ href: img(s.profile.pdf)!, label: '執筆・講演 実績一覧（PDF）' }} />
            <h3 className="sub-h">講演テーマ</h3>
            <p className="th-intro">{themes.intro}</p>
            <p className="th-lead">{themes.lead}</p>
            <ul className="themes">
              {themes.groups.map((x, i) => (
                <li key={x.t}>
                  <span className="th-no">THEME {String(i + 1).padStart(2, '0')}</span>
                  <h4>{x.t}</h4>
                  <p className="th-d">{x.d}</p>
                  <p className="th-tags">
                    {x.tags.map((k) => (
                      <span key={k}>{k}</span>
                    ))}
                  </p>
                  <ul className="th-talks">
                    {x.talks.map((k) => (
                      <li key={k}>{k}</li>
                    ))}
                  </ul>
                  <div className="th-books">
                    {x.books.map(([n, src]) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img key={n} src={img(src)!} alt={n} title={n} loading="lazy" />
                    ))}
                  </div>
                </li>
              ))}
            </ul>
            <p className="th-cta">
              <a href={`${base}/contact/?type=講演`}>講演のご依頼・ご相談はこちら →</a>
            </p>
            <h3 className="sub-h">講演の実績（主なもの）</h3>
            <MoreList items={act.lectures} />
          </div>
        </section>

        {/* メディア */}
        <section className="sec c-orange" id="press">
          <div className="wrap">
            <Chapter en="MEDIA" title="メディア" lead="新聞・Webの連載、テレビ・動画・ラジオ、Web・雑誌の記事。" />
            <h3 className="sub-h">連載</h3>
            <ul className="series">
              {act.series.map((r) => {
                const inner = (
                  <>
                    {r.img ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={img(r.img)!} alt="" decoding="async" fetchPriority="low" className={r.img.includes('/mags/') ? 'port' : undefined} />
                    ) : (
                      <span className="se-mag" aria-hidden>
                        連載
                      </span>
                    )}
                    <span>
                      <em>
                        <strong className="se-n">{r.countLabel ?? (r.count && r.count > 1 ? `全${r.count}回` : '連載')}</strong>
                        <span className="se-p">
                          {r.from.slice(0, 7)}〜{r.to && !(r.countLabel ?? '').includes('連載中') ? r.to.slice(0, 7) : ''}
                        </span>
                      </em>
                      <b>{r.media}</b>
                      {r.latest.url && r.latest.title && <small>{r.latest.title.startsWith("Vol") ? "" : "最新回："}{r.latest.title}</small>}
                    </span>
                  </>
                );
                return <li key={r.media}>{r.latest.url ? <a href={r.latest.url}>{inner}</a> : <div>{inner}</div>}</li>;
              })}
            </ul>
            <details className="more">
              <summary>連載の各回を見る（{act.episodes.reduce((n, e) => n + e.items.length, 0)} 本）</summary>
              {act.episodes.map((e) => (
                <div key={e.series} className="bk-list">
                  <h4>
                    {e.series}（{e.items.length}）
                  </h4>
                  <ol className="press-list">
                    {e.items.map((x) => (
                      <li key={x.url}>
                        <time>{x.date}</time>
                        <span>
                          <a href={x.url}>{x.title}</a>
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </details>
            <h3 className="sub-h">テレビ・動画・ラジオ</h3>
            <More items={act.video} n={8} sm />
            <h3 className="sub-h">Web・新聞</h3>
            <More items={act.web} n={8} sm />
            <h3 className="sub-h">
              雑誌（執筆・インタビュー）<small>{act.articles.length} 件</small>
            </h3>
            <ul className="mags">
              {act.articles.map((m) => (
                <li key={m.media + m.date}>
                  {m.img ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={img(m.img)!} alt={m.media} decoding="async" fetchPriority="low" className={m.logo ? 'mag-logo' : undefined} />
                  ) : (
                    <span className="mag-text" aria-hidden>
                      {m.media.replace(/\s?\d{4}年.*$|\s?(Vol\.|\d+巻).*$/, '')}
                    </span>
                  )}
                  <time>{m.date}</time>
                  <b>{m.media}</b>
                  {m.title && <small>{m.title}</small>}
                </li>
              ))}
            </ul>
            <h3 className="sub-h">
              医学論文・学会発表<small>医中誌 {ichushi.length} 件</small>
            </h3>
            <details className="more">
              <summary>
                論文・解説（{ichushi.filter((x) => x.kind !== '会議録').length}）と学会発表（{ichushi.filter((x) => x.kind === '会議録').length}）を見る
              </summary>
              {[
                ['論文・解説', ichushi.filter((x) => x.kind !== '会議録')],
                ['学会発表', ichushi.filter((x) => x.kind === '会議録')],
              ].map(([label, list]) => (
                <div key={label as string} className="bk-list">
                  <h4>
                    {label as string}（{(list as Ichu[]).length}）
                  </h4>
                  <ol className="press-list">
                    {(list as Ichu[]).map((x) => (
                      <li key={x.no}>
                        <time>{x.date}</time>
                        <span>
                          {x.title.replace(/\((解説|会議録|Q&A|座談会|図説)\)$/, '')}
                          <small>
                            {x.source}
                            {x.authors && x.authors !== '加藤浩晃' ? `（${x.authors}）` : ''}
                          </small>
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </details>
            <details className="more">
              <summary>学術誌・雑誌・Web への執筆と掲載（{press.length} 件・2010〜2024年）を見る</summary>
              <ol className="press-list">
                {[...press].reverse().map((x) => (
                  <li key={x.no}>
                    <time>{x.year}</time>
                    <span>
                      {x.url ? <a href={x.url}>{x.title}</a> : x.title}
                      <small>
                        {[x.source, x.vol].filter(Boolean).join('　')}
                        {x.authors && x.authors !== '加藤浩晃' ? `（${x.authors}）` : ''}
                      </small>
                    </span>
                  </li>
                ))}
              </ol>
            </details>
          </div>
        </section>

        {/* ヘルスケアビジネス研究会とメルマガ（くわしい説明は入会ページにまかせ、ここは短く） */}
        <section className="sec salon" id="salon">
          <div className="wrap">
            <div className="sl-box">
              <a className="sl-img" href={LINKS.salon}>
                <img src={`${base}/img/salon/salon.webp`} alt="ヘルスケアビジネス研究会（Since 2017）" width={960} height={541} loading="lazy" decoding="async" />
              </a>
              <div className="sl-main">
              <div>
                <p className="sl-kicker">主宰する会員制の研究会 ── {salon.since}</p>
                <h2>{salon.name}</h2>
                <p className="sl-lead">{salon.short}</p>
              </div>
              <div className="sl-side">
                {salon.facts.map(([n, t]) => (
                  <p key={n} className="sl-fact">
                    <b>{n}</b>
                    <span>{t}</span>
                  </p>
                ))}
                <a className="sl-btn" href={LINKS.salon}>
                  入会のご案内を見る →
                </a>
              </div>
              </div>
            </div>
            <div className="nl-box">
              <p>
                <b>メルマガ「加藤浩晃のヘルスケアイノベーション通信」</b>
                <span>毎朝、海外と国内の医療DXをひとつ読み解いてお届けします。無料で登録できます。</span>
              </p>
              <a href={LINKS.newsletter}>メルマガに登録する →</a>
            </div>
          </div>
        </section>

        {/* 発信 */}
        <section className="sec c-orange" id="channels">
          <div className="wrap">
            <Chapter en="CHANNELS" title="発信" lead="毎朝のメルマガ、毎日のnote、YouTube。医療とヘルスケアビジネスの「いま」を届けています。" />
            <div className="channels">
              <a href={LINKS.newsletter} className="ch ch-mail">
                <b>メルマガ</b>
                <span>加藤浩晃のヘルスケアイノベーション通信。毎朝、海外と国内の医療DXをひとつ読み解く。</span>
              </a>
              <a href={LINKS.note} className="ch ch-note">
                <b>note</b>
                <span>医療とヘルスケアビジネスのしくみを、毎日ひとつ解説。</span>
              </a>
              <a href={LINKS.youtube} className="ch ch-yt">
                <b>YouTube</b>
                <span>医療ビジネスチャンネル。#月刊ヘルステック、対談、日々の考え。</span>
              </a>
              <a href={LINKS.x} className="ch ch-x">
                <b>X</b>
                <span>最新のお知らせと活動。</span>
              </a>
            </div>
            <ul className="ch-more">
              {CHANNELS.filter((c) => ['voicy', 'hatena', 'facebook'].includes(c.k)).map((c) => (
                <li key={c.k}>
                  <a href={LINKS[c.k]}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img(c.logo!)!} alt="" loading="lazy" />
                    <span>
                      {c.name}
                      <small>{c.sub}</small>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            {f.note.length > 0 && (
              <ul className="notes">
                {f.note.map((n) => (
                  <li key={n.key}>
                    <a href={n.url}>
                      {n.image && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={n.image} alt="" loading="lazy" />
                      )}
                      <time>note・{n.date.replace(/-/g, '.')}</time>
                      <b>{n.title}</b>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        {/* 公職 */}
        <section className="sec c-red" id="public">
          <div className="wrap">
            <Chapter en="POLICY" title="政策提言・公職" lead="政策提言をまとめ、国の会議で制度の課題を伝えてきました。国の研究班や学会、業界団体で、制度づくりにも関わっています。" />
            <h3 className="sub-h">制度づくりに関わったこと</h3>
            <ol className="outcomes">
              {policy.outcomes.map((x) => (
                <li key={x.title}>
                  <time>{x.year}</time>
                  <b>{x.title}</b>
                  <p>{x.text}</p>
                </li>
              ))}
            </ol>
            <h3 className="sub-h">政策提言</h3>
            <ul className="policy">
              {policy.proposals.map((x) => {
                const inner = (
                  <>
                    <span className={x.img ? 'pl-img' : 'pl-img pl-text'}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {x.img ? <img src={img(x.img)!} alt="" loading="lazy" /> : <b>{x.title}</b>}
                    </span>
                    <span className="pl-body">
                      <time>{x.date}</time>
                      <b>{x.title}</b>
                      <small>{x.org}</small>
                      <em>{x.role}</em>
                    </span>
                  </>
                );
                return <li key={x.title}>{x.url ? <a href={x.url}>{inner}</a> : <div>{inner}</div>}</li>;
              })}
            </ul>
            <ul className="policy-reports">
              {policy.reports.map((x) => (
                <li key={x.title}>
                  <time>{x.date}</time>
                  <span>
                    {x.url ? <a href={x.url}>{x.title}</a> : x.title}
                    <small>{x.role}</small>
                  </span>
                </li>
              ))}
            </ul>
            <h3 className="sub-h">公職・委員</h3>
            <div className="gy-cards">
              {s.gyosei.map((g) => (
                <div key={g.text}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img(g.img)!} alt="" loading="lazy" />
                  <p>{g.text}</p>
                </div>
              ))}
            </div>
            <ul className="gyosei">
              {s.gyosei_list.slice(0, 12).map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
            {s.gyosei_list.length > 12 && (
              <details className="more">
                <summary>ほか {s.gyosei_list.length - 12} 件を見る</summary>
                <ul className="gyosei">
                  {s.gyosei_list.slice(12).map((g) => (
                    <li key={g}>{g}</li>
                  ))}
                </ul>
              </details>
            )}
          </div>
        </section>

        {/* プロフィール */}
        <section className="sec" id="profile">
          <div className="wrap prof">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${base}/img/kato-2026.webp`} alt="" className="prof-img" />
            <div>
              <span className="chap-en">PROFILE</span>
              <h2>
                加藤浩晃<small>{PROFILE_TITLE}</small>
              </h2>
              {PROFILE_600.slice(0, 2).map((p) => (
                <p key={p}>{p}</p>
              ))}
              <Link className="btn" href="/profile/">
                プロフィール・略歴をすべて見る →
              </Link>
            </div>
          </div>
        </section>

        {/* お問い合わせ */}
        <section className="sec contact" id="contact">
          <div className="wrap">
            <div className="ct">
              <div>
                <span className="chap-en">CONTACT</span>
                <h2>お問い合わせ</h2>
                <p>講演・取材・執筆・顧問など、お仕事のご相談をお受けしています。</p>
              </div>
              <div className="ct-kinds">
                {['講演', '取材', '執筆', '顧問', 'その他'].map((k) => (
                  <a key={k} href={`${base}/contact/?type=${encodeURIComponent(k)}`}>
                    {k}
                  </a>
                ))}
                <a className="ct-go" href={`${base}/contact/`}>
                  お問い合わせフォームへ →
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
