import type { Metadata } from 'next';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { Mark, ModeSwitch } from '@/components/Chrome';
import { Island } from '@/components/Island';
import { base } from '@/lib';

export const metadata: Metadata = { title: 'CREATIVE' };

/** CREATIVE の4つのステージ。言葉は下書き（本人に確認する） */
const SHELVES = [
  {
    id: 'dotart',
    en: 'DOT ART & GOODS',
    jp: 'ドット絵とグッズ',
    c: '#ffbe00',
    sb: '#fff6dc',
    prog: 4,
    text: 'ドット絵を描いて、Tシャツやスマホケースに。YouTube番組『スナック加藤』のグッズもつくりました。',
    status: 'つくったよ',
    art: 'phone',
  },
  {
    id: 'music',
    en: 'MUSIC',
    jp: '音楽',
    c: '#35b4f4',
    sb: '#e4f5ff',
    prog: 2,
    text: 'つくった曲を、ここで聴けるように。',
    status: 'つくり中',
    art: 'eq',
  },
  {
    id: 'games',
    en: 'GAMES',
    jp: 'ゲーム',
    c: '#5ccc78',
    sb: '#e7f8ec',
    prog: 2,
    text: 'つくったゲームを、ここで遊べるように。',
    status: 'つくり中',
    art: 'pixel',
  },
  {
    id: 'apparel',
    en: 'HANDKERCHIEF & APPAREL',
    jp: 'ハンカチと服',
    c: '#ff1a1a',
    sb: '#ffe9e6',
    prog: 1,
    text: 'これからつくるハンカチと服。最初の一枚ができるまでの記録。',
    status: 'じゅんび中',
    art: 'tee',
  },
] as const;

const SIX = ['#35b4f4', '#00d6c9', '#5ccc78', '#f7ee00', '#ffbe00', '#ff1a1a'];

/** ゲームの棚の絵：6色のドット絵（小さなマーク） */
const PIXELS = [
  '..aabb..',
  '.a....b.',
  'f..cc..c',
  'f.c..c.c',
  'e.d..d.d',
  'e..dd..d',
  '.e....d.',
  '..eedd..',
];
const PX: Record<string, string> = { a: SIX[0], b: SIX[1], c: SIX[2], d: SIX[3], e: SIX[4], f: SIX[5] };

function Art({ kind, c }: { kind: string; c: string }) {
  if (kind === 'eq')
    return (
      <div className="art eq" aria-hidden>
        {Array.from({ length: 18 }).map((_, i) => (
          <i key={i} style={{ background: SIX[i % 6], animationDelay: `${(i * 0.13) % 1.2}s` }} />
        ))}
      </div>
    );
  if (kind === 'pixel')
    return (
      <div className="art pixel" aria-hidden>
        {PIXELS.join('').split('').map((ch, i) => (
          <i key={i} style={{ background: PX[ch] ?? 'transparent' }} />
        ))}
      </div>
    );
  if (kind === 'phone')
    return (
      <div className="art phone" aria-hidden>
        <div className="case">
          <i className="cam" />
          <div className="pixel mini">
            {PIXELS.join('').split('').map((ch, i) => (
              <i key={i} style={{ background: PX[ch] ?? 'transparent' }} />
            ))}
          </div>
          <b>SNACK KATO</b>
        </div>
      </div>
    );
  if (kind === 'cloth')
    return (
      <div className="art cloth" aria-hidden>
        <div className="kerchief">
          <Mark size={64} />
        </div>
      </div>
    );
  return (
    <div className="art tee" aria-hidden>
      <svg viewBox="0 0 120 110" width="150">
        <path d="M38 6 L18 14 L2 36 L20 46 L28 38 L28 104 L92 104 L92 38 L100 46 L118 36 L102 14 L82 6 Q60 22 38 6 Z" fill="#fff" stroke="#23324a" strokeWidth="3.5" strokeLinejoin="round" />
      </svg>
      <span className="tee-mark">
        <Mark size={34} />
      </span>
    </div>
  );
}

/** ドット絵の雲 */
function Cloud({ x, y, s }: { x: string; y: number; s: number }) {
  return (
    <svg viewBox="0 0 16 8" width={16 * s} height={8 * s} style={{ left: x, top: y }} shapeRendering="crispEdges" aria-hidden>
      <path d="M5 1h3v1h1V1h2v1h1v1h1v1h1v3H1V5h1V4h1V3h1V2h1z" fill="#fff" />
    </svg>
  );
}

/** 見出しのブロック。色はスナック加藤のドット絵（本人作）と同じ5色 */
const TITLE = [
  ['ク', '#f06ba8'],
  ['リ', '#ffc400'],
  ['エ', '#00a8e8'],
  ['イ', '#9bd94a'],
  ['テ', '#f5a000'],
  ['ィ', '#f06ba8'],
  ['ブ', '#00a8e8'],
];

/** ドット絵の作品。カラフルなもの（コースター・Tシャツ）を真ん中に。説明は下書き */
/** 本人の作品《桜の下の晩餐》（説明は本人の文。手を入れない）。WORKS の一番前。画像 public/img/creative/sakura-supper.webp があるときだけ出す */
const SAKURA_SUPPER = {
  src: '/img/creative/sakura-supper.webp',
  t: '≪桜の下の晩餐≫',
  d: [
    'レオナルド・ダ・ヴィンチ《最後の晩餐》の構図を、青空と桜のもとへ移した。食卓の向こうには、現実にはこのように並ばない富士山と金閣寺が現れる。',
    '別れを予感させる場面と、再び咲く桜。その二つを同じ風景に置くことで、不確かさの中でも、人々が共に過ごす明日を想像する。',
    'ドットは、時代や場所を越えたイメージを組み替えるための共通の単位となっている。',
  ],
  w: 1672,
  h: 941,
  cls: 'feature hero4',
};

const WORKS: { src: string; w: number; h: number; t: string; d: string | string[]; cls: string }[] = [
  { src: '/img/creative/kato-wave-future.webp', w: 1536, h: 1024, t: '大波の向こうの未来', d: '北斎の大波の向こうに、青空と富士山、桜の咲く未来の街。加藤浩晃が描いたドット絵。', cls: 'feature hero4' },
  { src: '/img/creative/coaster.webp', w: 535, h: 520, t: 'コースター', d: 'グラスのマークと「SNACK KATO」を5色のドットで。', cls: 'contain big2' },
  { src: '/img/creative/tshirt.webp', w: 1200, h: 495, t: 'Tシャツ', d: '5色のドットで「SNACKKATO」。', cls: 'contain big2' },
  { src: '/img/creative/phonecase-iphone.webp', w: 844, h: 1125, t: 'スマホケース', d: '「SNACK KATO」とグラスを、金色のドットで。', cls: 'half' },
  { src: '/img/creative/phonecase-hand.webp', w: 900, h: 1318, t: 'スマホケース（できあがり）', d: '透明なケースに、ドットだけが浮かぶように。', cls: 'half' },
];

const HAS_SUPPER = existsSync(join(process.cwd(), 'public', SAKURA_SUPPER.src));
const ALL_WORKS = HAS_SUPPER ? [SAKURA_SUPPER, ...WORKS] : WORKS;

export default function PlayPage() {
  return (
    <div className="play">
      <div className="clouds" aria-hidden>
        <Cloud x="6%" y={130} s={9} />
        <Cloud x="78%" y={110} s={7} />
        <Cloud x="84%" y={420} s={5} />
        <Cloud x="16%" y={520} s={6} />
      </div>
      <header className="p-header">
        <div className="wrap">
          <div className="p-bar">
            <a href="#top" className="p-logo">
              <Mark size={30} />
              HIRO KATO<small>CREATIVE</small>
            </a>
            <nav className="p-nav" aria-label="CREATIVE のメニュー">
              {SHELVES.map((s) => (
                <a key={s.id} href={`#${s.id}`}>
                  {s.jp}
                </a>
              ))}
            </nav>
            <ModeSwitch side="play" />
          </div>
        </div>
      </header>

      <main id="top">
        <section className="p-hero wrap">
          <p className="p-kicker">HIRO KATO ─ CREATIVE</p>
          <h1 className="tiles" aria-label="クリエイティブ">
            {TITLE.map(([ch, c], i) => (
              <span key={ch} style={{ '--tc': c, '--d': `${i * 0.15}s` } as React.CSSProperties} aria-hidden>
                {ch}
              </span>
            ))}
          </h1>
          <p className="p-lead">医師・医療戦略家の加藤浩晃は、つくるのが好きです。ドット絵を描き、曲やゲームをつくり、これからハンカチや服もつくります。仕事のページでは見えない、もうひとつの顔です。</p>
        </section>

        <section className="wrap gallery" id="dotart-works" aria-label="WORKS">
          <div className="g-head">
            <h2>WORKS</h2>
          </div>
          <div className="g-grid">
            {ALL_WORKS.map((w) => (
              <figure key={w.src} className={`g-item ${w.cls}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${base}${w.src}`} alt={`ドット絵の${w.t}`} width={w.w} height={w.h} loading="lazy" />
                <figcaption>
                  <b>{w.t}</b>
                  {(Array.isArray(w.d) ? w.d : [w.d]).map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* 作家ステートメント（本人の文。手を入れない） */}
        <section className="wrap statement" id="statement" aria-label="STATEMENT">
          <div className="st-card">
            <h2>STATEMENT</h2>
            <p>自分は、受け継いできた世界のイメージを、これから生きたい風景へと組み替えています。</p>
            <p>名画や都市の風景をドットへと置き換え、明るい空と桜のもとに描き直す。異なる時代や場所の記憶を、同じ画面の中で出会わせるためです。</p>
            <p>桜は、限りある時間の美しさと、再び咲くことへの期待を重ねる、自分の作品に共通するモチーフです。青空は、その下にいる人々に開かれた場所として描いています。</p>
            <p>医師として、医療の未来を考える立場として、自分は、人がどのような環境で生きていくのかを問い続けてきました。絵の中でも、その問いを続けています。</p>
            <p className="st-sign">加藤浩晃（かとう・ひろあき）</p>
          </div>
        </section>

        <section className="p-hero wrap island-sec">
          <div className="island-wrap">
            <Island />
          </div>
          <p className="bubble">建物をおすと、そのステージへ。どれから見る？</p>
        </section>

        <section className="wrap shelves">
          {SHELVES.map((s, i) => (
            <article key={s.id} id={s.id} className="shelf" style={{ '--sc': s.c, '--sb': s.sb } as React.CSSProperties}>
              <div className="sh-top">
                <span>STAGE {i + 1}</span>
                <span>{s.status}</span>
              </div>
              <Art kind={s.art} c={s.c} />
              <div className="sh-body">
                <h2>
                  {s.jp}
                  <small>{s.en}</small>
                </h2>
                <p>{s.text}</p>
                <div className="meter">
                  <span>できぐあい</span>
                  <b>
                    {[0, 1, 2, 3, 4].map((k) => (
                      <i key={k} className={k < s.prog ? 'on' : ''} />
                    ))}
                  </b>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>

      <footer className="ground">
        <p className="p-foot">© 2026 HIRO KATO ─ CREATIVE（試作版）</p>
      </footer>
    </div>
  );
}
