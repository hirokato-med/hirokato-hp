import type { Metadata } from 'next';
import { ModeSwitchFixed } from '@/components/Chrome';
import { Gallery, type Work } from '@/components/Gallery';
import { Island } from '@/components/Island';
import { Gacha, PlayFx } from '@/components/PlayFx';
import { base } from '@/lib';

export const metadata: Metadata = { title: 'CREATIVE' };

/** ドットの6輪（講演スライドのロゴと同じ6輪を、19×19マスのドットに置き換えたもの） */
const DOT_RINGS = [
  '...................',
  '.....0000..555.....',
  '....00..0555.55....',
  '...00...550...55...',
  '...00...5.0...55...',
  '...003355.022255...',
  '..333335332222552..',
  '.33.0..54431..5.22.',
  '33..00454443155..22',
  '33...4452.4455...22',
  '33..44155555511..22',
  '.33.4.115555.11.22.',
  '..344333332422222..',
  '...443311.442211...',
  '...44..11.4...11...',
  '...44...144...1....',
  '....4..44411.11....',
  '....44444.1111.....',
  '...................',
];
const RING_C = ['#FF0000', '#5BD078', '#05E0DB', '#FFC000', '#FFFF00', '#31B6FD'];
function DotMark({ size = 34 }: { size?: number }) {
  return (
    <svg className="dotmark" width={size} height={size} viewBox="0 0 19 19" shapeRendering="crispEdges" aria-hidden>
      {DOT_RINGS.flatMap((row, y) =>
        row.split('').map((ch, x) => (ch === '.' ? null : <rect key={`${x}-${y}`} x={x + 0.08} y={y + 0.08} width="0.84" height="0.84" fill={RING_C[+ch]} />)),
      )}
    </svg>
  );
}

/** ドット絵（本人の作品。説明は本人の文。手を入れない。「大波の向こうの未来」の説明だけ Claude の下書き） */
const DOT_ART: Work[] = [
  {
    src: '/img/creative/sakura-supper.webp',
    w: 1672,
    h: 941,
    t: '≪桜の下の晩餐≫',
    d: [
      'レオナルド・ダ・ヴィンチ《最後の晩餐》の構図を、青空と桜のもとへ移した。食卓の向こうには、現実にはこのように並ばない富士山と金閣寺が現れる。',
      '別れを予感させる場面と、再び咲く桜。その二つを同じ風景に置くことで、不確かさの中でも、人々が共に過ごす明日を想像する。',
      'ドットは、時代や場所を越えたイメージを組み替えるための共通の単位となっている。',
    ],
  },
  {
    src: '/img/creative/kato-wave-future.webp',
    w: 1536,
    h: 1024,
    t: '大波の向こうの未来',
    d: '北斎の大波の向こうに、青空と富士山、桜の咲く未来の街。',
  },
];

/** 音楽（配信中の曲） */
const MUSIC = [
  {
    src: '/img/creative/song-tanjoubi.webp',
    t: '誕生日なんていらない',
    meta: 'シングル　2026.10.31 配信　Hiroaki Kato',
    href: 'https://music.apple.com/jp/album/%E8%AA%95%E7%94%9F%E6%97%A5%E3%81%AA%E3%82%93%E3%81%A6%E3%81%84%E3%82%89%E3%81%AA%E3%81%84/6829192055?i=6829192056',
  },
];

/** グッズ（YouTube番組『スナック加藤』のドット絵） */
const GOODS: Work[] = [
  { src: '/img/creative/coaster.webp', w: 535, h: 520, t: 'コースター', d: 'グラスのマークと「SNACK KATO」を5色のドットで。', contain: true },
  { src: '/img/creative/tshirt.webp', w: 1400, h: 723, t: 'Tシャツ', d: '5色のドットで「SNACKKATO」。', contain: true },
  { src: '/img/creative/phonecase-iphone.webp', w: 844, h: 1125, t: 'スマホケース', d: '「SNACK KATO」とグラスを、金色のドットで。' },
  { src: '/img/creative/phonecase-hand.webp', w: 900, h: 1318, t: 'スマホケース（できあがり）', d: '透明なケースに、ドットだけが浮かぶように。' },
];

/** ゲーム（YouTube『医療ビジネスチャンネル』で紹介） */
const GAMES: Work[] = [
  {
    src: '/img/creative/clinic-game-play.webp',
    w: 1280,
    h: 720,
    t: 'クリニックをつくろう',
    meta: 'クリニック経営シミュレーション',
    d: '開業の資金を借り、場所と専門を選び、患者さんがなかなか来ない時期を乗り越えながら、クリニックの経営を続けていくゲーム。',
    href: 'https://www.youtube.com/watch?v=Gd2lPEl2BVU',
    hrefLabel: 'YouTube でプレイ動画を見る',
    blur: true,
  },
  {
    src: '/img/creative/clinic-game-guide.webp',
    w: 1280,
    h: 720,
    t: 'クリニックをつくろう（遊び方）',
    meta: '遊び方ガイド',
    href: 'https://www.youtube.com/watch?v=mlvyMO4q-8s',
    hrefLabel: 'YouTube で遊び方を見る',
    blur: true,
  },
  {
    src: '/img/creative/sengoku-chiryaku.webp',
    w: 793,
    h: 1910,
    t: '戦国知略',
    meta: '歴史合戦シミュレーション',
    d: '戦国から明治・昭和まで、日本の合戦を知略で戦う歴史シミュレーション。スマホで遊べます。ヘルスケアビジネス研究会の講演にあわせてつくりました。',
    href: 'https://claude.ai/artifact/Rk3sFaN5PZoaVVtn9Xtj8R',
    hrefLabel: '遊んでみる',
    blur: true,
  },
];

const NAV = [
  { id: 'dotart', jp: 'ドット絵' },
  { id: 'music', jp: '音楽' },
  { id: 'goods', jp: 'グッズ' },
  { id: 'game', jp: 'ゲーム' },
  { id: 'statement', jp: 'STATEMENT' },
];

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

function SecHead({ en, jp, c, n }: { en: string; jp: string; c: string; n: number }) {
  return (
    <div className="c-head" style={{ '--hc': c } as React.CSSProperties}>
      <span className="c-stage">STAGE {n}</span>
      <span>{en}</span>
      <h2>{jp}</h2>
      <i className="c-gem" aria-hidden />
    </div>
  );
}

/** ドットの雲（すき間のある四角で描く） */
const CLOUD = ['..XXX....', '.XXXXX.XX', 'XXXXXXXXX', '.XXXXXXX.'];
function Cloud({ x, y, s, d }: { x: string; y: number; s: number; d: number }) {
  return (
    <svg className="px-cloud" style={{ left: x, top: y, width: s * 9, animationDuration: `${d}s` } as React.CSSProperties} viewBox="0 0 9 4" shapeRendering="crispEdges" aria-hidden>
      {CLOUD.flatMap((r, yy) => r.split('').map((ch, xx) => (ch === 'X' ? <rect key={`${xx}-${yy}`} x={xx + 0.06} y={yy + 0.06} width="0.88" height="0.88" fill="#fff" /> : null)))}
    </svg>
  );
}

/** 空に浮かぶ5色の小さな四角（位置は決めうち） */
const BITS = Array.from({ length: 26 }, (_, i) => ({
  l: (i * 37 + 11) % 97,
  t: (i * 53 + 7) % 100,
  c: ['#f06ba8', '#ffc400', '#00a8e8', '#9bd94a', '#f5a000'][i % 5],
  s: 8 + ((i * 7) % 4) * 4,
  d: 3 + (i % 5) * 0.7,
}));

/** 地面を歩くドットのロボット */
const BOT = ['..XXXX..', '.XWXXWX.', '.XXXXXX.', '..XXXX..', '.PPPPPP.', 'PPPPPPPP', '.P.PP.P.', '.K....K.'];
function Bot() {
  const col: Record<string, string> = { X: '#35b4f4', W: '#fff', P: '#f06ba8', K: '#23324a' };
  return (
    <svg className="bot" viewBox="0 0 8 8" shapeRendering="crispEdges" aria-hidden>
      {BOT.flatMap((r, y) => r.split('').map((ch, x) => (col[ch] ? <rect key={`${x}-${y}`} x={x + 0.05} y={y + 0.05} width="0.9" height="0.9" fill={col[ch]} /> : null)))}
    </svg>
  );
}

export default function PlayPage() {
  return (
    <div className="play">
      {/* ドットのフォントは CREATIVE だけで読み込む */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DotGothic16&display=swap" precedence="default" />
      <header className="p-header">
        <div className="wrap">
          <div className="p-bar">
            <a href="#top" className="p-logo" aria-label="加藤浩晃 CREATIVE トップへ">
              <DotMark size={34} />
              <span className="p-logo-t">
                加藤浩晃<small>HIROAKI KATO ─ CREATIVE</small>
              </span>
            </a>
            <nav className="p-nav" aria-label="CREATIVE のメニュー">
              {NAV.map((s) => (
                <a key={s.id} href={`#${s.id}`}>
                  {s.jp}
                </a>
              ))}
            </nav>
            <span className="ms-slot" aria-hidden />
          </div>
        </div>
        <ModeSwitchFixed side="play" />
      </header>

      <div className="sky" aria-hidden>
        <svg className="px-sun" viewBox="0 0 7 7" shapeRendering="crispEdges">
          {['..XXX..', '.XXXXX.', 'XXXXXXX', 'XXXXXXX', 'XXXXXXX', '.XXXXX.', '..XXX..'].flatMap((r, y) =>
            r.split('').map((ch, x) => (ch === 'X' ? <rect key={`${x}-${y}`} x={x + 0.06} y={y + 0.06} width="0.88" height="0.88" fill="#ffd23f" /> : null)),
          )}
        </svg>
        <Cloud x="4%" y={120} s={14} d={60} />
        <Cloud x="38%" y={70} s={10} d={80} />
        <Cloud x="70%" y={150} s={16} d={70} />
        <Cloud x="18%" y={420} s={9} d={90} />
        {BITS.map((b, i) => (
          <i key={i} className="bit" style={{ left: `${b.l}%`, top: `${b.t}%`, width: b.s, height: b.s, background: b.c, animationDuration: `${b.d}s` }} />
        ))}
      </div>
      <PlayFx />
      <main id="top">
        {/* 最初の画面：左にタイトル、右に地図（スクロールしなくても地図が見える） */}
        <section className="wrap p-top">
          <div className="p-hero">
            <h1 className="tiles" aria-label="クリエイティブ">
              {TITLE.map(([ch, c], i) => (
                <span key={i} style={{ '--tc': c, '--d': `${i * 0.12}s` } as React.CSSProperties} aria-hidden>
                  {ch}
                </span>
              ))}
            </h1>
            <p className="p-lead">医師・医療戦略家の加藤浩晃は、つくるのが好きです。ドット絵を描き、曲をつくり、グッズやゲームもつくってきました。仕事のページでは見えない、もうひとつの顔です。</p>
            <Gacha />
            <p className="map-hint">
              <span className="blink">▶</span> 建物をおすと、その欄へ。どこを押しても、ドットがはじけます。
            </p>
          </div>
          <div className="map" aria-label="地図">
            <div className="island-wrap">
              <Island />
            </div>
          </div>
        </section>

        <div className="marquee" aria-hidden>
          <div>
            {[0, 1].map((k) => (
              <span key={k}>
                ★ NOW PLAYING ♪「誕生日なんていらない」 ◆ NEW ART《桜の下の晩餐》 ▶ GAME「戦国知略」スマホで遊べます ★ GOODS「SNACK KATO」コースター・Tシャツ・スマホケース&nbsp;&nbsp;
              </span>
            ))}
          </div>
        </div>

        <section className="wrap c-sec" id="dotart">
          <SecHead n={1} en="DOT ART" jp="ドット絵" c="#f06ba8" />
          <Gallery works={DOT_ART} base={base} cols={3} />
        </section>

        <section className="wrap c-sec" id="music">
          <SecHead n={2} en="MUSIC" jp="音楽" c="#35b4f4" />
          <ul className="songs">
            {MUSIC.map((m) => (
              <li key={m.t}>
                <a href={m.href}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`${base}${m.src}`} alt={`「${m.t}」のジャケット`} width={600} height={600} loading="lazy" />
                  <span>
                    <b>{m.t}</b>
                    <small>{m.meta}</small>
                    <i>Apple Music で聴く →</i>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap c-sec" id="goods">
          <SecHead n={3} en="GOODS" jp="グッズ" c="#ffbe00" />
          <p className="c-note">YouTube番組『スナック加藤』のロゴを、ドット絵で描いてグッズにしました。</p>
          <Gallery works={GOODS} base={base} cols={4} />
          <p className="c-note">ハンカチや服も、これからつくります。</p>
        </section>

        <section className="wrap c-sec" id="game">
          <SecHead n={4} en="GAME" jp="ゲーム" c="#5ccc78" />
          <Gallery works={GAMES} base={base} cols={3} />
        </section>

        {/* 作家ステートメント（本人の文。手を入れない） */}
        <section className="wrap statement" id="statement" aria-label="STATEMENT">
          <div className="st-card">
            <span className="st-name">加藤浩晃</span>
            <h2>STATEMENT</h2>
            <p>自分は、受け継いできた世界のイメージを、これから生きたい風景へと組み替えています。</p>
            <p>名画や都市の風景をドットへと置き換え、明るい空と桜のもとに描き直す。異なる時代や場所の記憶を、同じ画面の中で出会わせるためです。</p>
            <p>桜は、限りある時間の美しさと、再び咲くことへの期待を重ねる、自分の作品に共通するモチーフです。青空は、その下にいる人々に開かれた場所として描いています。</p>
            <p>医師として、医療の未来を考える立場として、自分は、人がどのような環境で生きていくのかを問い続けてきました。絵の中でも、その問いを続けています。</p>
            <p className="st-sign">加藤浩晃（かとう・ひろあき）</p>
            <span className="st-next blink" aria-hidden>▼</span>
          </div>
        </section>
      </main>

      <footer className="ground">
        <Bot />
        <p className="p-foot">© 2026 HIROAKI KATO ─ CREATIVE</p>
      </footer>
    </div>
  );
}
