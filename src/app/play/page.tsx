import type { Metadata } from 'next';
import { ModeSwitchFixed, RightGhost } from '@/components/Chrome';
import { Gallery, type Work } from '@/components/Gallery';
import { PlayFx } from '@/components/PlayFx';
import { Cosmos, type CosmosGroup, type CosmosItem } from '@/components/Cosmos';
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

/** ドット絵（本人の作品。説明は本人の文。手を入れない。「大波の向こうの未来」の説明だけ Claude の下書き。2026-12 に加えた3枚の題名は仮） */
const DOT_ART: Work[] = [
  { src: '/img/creative/tokyo-night.webp', w: 1122, h: 1402, t: '桜の街の東京タワー（仮題）' },
  { src: '/img/creative/tokyo-tower.webp', w: 1122, h: 1402, t: '夜桜と東京タワー（仮題）' },
  { src: '/img/creative/sunset-plaza.webp', w: 1400, h: 1050, t: '夕焼けの広場（仮題）' },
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

/** 作家ステートメント（本人の文。手を入れない） */
const STATEMENT = [
  '自分は、受け継いできた世界のイメージを、これから生きたい風景へと組み替えています。',
  '名画や都市の風景をドットへと置き換え、明るい空と桜のもとに描き直す。異なる時代や場所の記憶を、同じ画面の中で出会わせるためです。',
  '桜は、限りある時間の美しさと、再び咲くことへの期待を重ねる、自分の作品に共通するモチーフです。青空は、その下にいる人々に開かれた場所として描いています。',
  '医師として、医療の未来を考える立場として、自分は、人がどのような環境で生きていくのかを問い続けてきました。絵の中でも、その問いを続けています。',
];

/** 宇宙の星座（色は5色。ドット絵＝ピンク、音楽＝水色、グッズ＝黄、ゲーム＝黄緑、ことば＝オレンジ） */
const GROUPS: CosmosGroup[] = [
  { cat: 'dotart', name: 'ドット絵座', color: '#f06ba8', at: [1560, 620], offsets: [[0, 0], [-160, -50], [120, -90], [-70, 110], [150, 90]] },
  { cat: 'music', name: '音楽座', color: '#00a8e8', at: [700, 830], offsets: [[0, 0]] },
  { cat: 'goods', name: 'グッズ座', color: '#ffc400', at: [800, 970], offsets: [[0, 0], [150, -60], [-150, -40], [60, 90]] },
  { cat: 'game', name: 'ゲーム座', color: '#9bd94a', at: [1720, 1010], offsets: [[0, 0], [-170, 40], [-70, -100]] },
  { cat: 'words', name: 'ことばの星', color: '#f5a000', at: [1180, 1020], offsets: [[0, 0]] },
];
const ITEMS: CosmosItem[] = [
  ...DOT_ART.map((w, i) => ({ id: `dot${i}`, cat: 'dotart', t: w.t, src: `${base}${w.src}`, w: w.w, h: w.h, d: w.d })),
  ...MUSIC.map((m, i) => ({ id: `music${i}`, cat: 'music', t: m.t, src: `${base}${m.src}`, w: 600, h: 600, meta: m.meta, href: m.href, hrefLabel: '▶ Apple Music で聴く' })),
  ...GOODS.map((w, i) => ({ id: `goods${i}`, cat: 'goods', t: w.t, src: `${base}${w.src}`, w: w.w, h: w.h, d: w.d, contain: w.contain })),
  ...GAMES.map((w, i) => ({ id: `game${i}`, cat: 'game', t: w.t, src: `${base}${w.src}`, w: w.w, h: w.h, d: w.d, meta: w.meta, href: w.href, hrefLabel: w.hrefLabel, contain: true })),
  { id: 'statement', cat: 'words', t: 'STATEMENT', d: STATEMENT, meta: '加藤浩晃（かとう・ひろあき）' },
];

const NAV = [
  { id: 'dotart', jp: 'ドット絵' },
  { id: 'music', jp: '音楽' },
  { id: 'goods', jp: 'グッズ' },
  { id: 'game', jp: 'ゲーム' },
  { id: 'statement', jp: 'STATEMENT' },
];

/** 5色（スナック加藤のドット絵と同じ） */
const C5 = ['#f06ba8', '#ffc400', '#00a8e8', '#9bd94a', '#f5a000'];

/** 「CREATIVE」を、すき間のある小さな四角で描く（5×5のドット文字） */
const FONT: Record<string, string[]> = {
  C: ['01111', '10000', '10000', '10000', '01111'],
  R: ['11110', '10001', '11110', '10010', '10001'],
  E: ['11111', '10000', '11110', '10000', '11111'],
  A: ['01110', '10001', '11111', '10001', '10001'],
  T: ['11111', '00100', '00100', '00100', '00100'],
  I: ['111', '010', '010', '010', '111'],
  V: ['10001', '10001', '01010', '01010', '00100'],
};
function PixelWord({ word }: { word: string }) {
  const cells: { x: number; y: number; c: string }[] = [];
  let x = 0;
  let k = 0;
  for (const ch of word) {
    const g = FONT[ch];
    g.forEach((row, y) => row.split('').forEach((b, i) => b === '1' && cells.push({ x: x + i, y, c: C5[k++ % 5] })));
    x += g[0].length + 1;
  }
  return (
    <svg className="cv-word" viewBox={`0 0 ${x - 1} 5`} shapeRendering="crispEdges" aria-hidden>
      {cells.map((d, i) => (
        <rect key={i} className="px" style={{ animationDelay: `${(i % 17) * 0.09}s` }} x={d.x + 0.13} y={d.y + 0.13} width="0.74" height="0.74" fill={d.c} />
      ))}
    </svg>
  );
}

function SecHead({ n, en, jp, c }: { n: string; en: string; jp: string; c: string }) {
  return (
    <div className="cv-head" style={{ '--hc': c } as React.CSSProperties}>
      <span className="cv-num">{n}</span>
      <h2>
        {jp}
        <small>{en}</small>
      </h2>
      <i aria-hidden>
        {C5.map((col) => (
          <b key={col} style={{ background: col }} />
        ))}
      </i>
    </div>
  );
}

function Bar() {
  return (
    <div className="cv-bar" aria-hidden>
      {C5.map((c) => (
        <i key={c} style={{ background: c }} />
      ))}
    </div>
  );
}

export default function PlayPage() {
  return (
    <div className="cv cv-space">
      {/* ドットのフォントは CREATIVE だけで読み込む */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DotGothic16&display=swap" precedence="default" />
      <PlayFx />
      <header className="cv-header">
        <div className="wrap cv-hbar">
          <a href="#top" className="cv-logo" aria-label="加藤浩晃 CREATIVE トップへ">
            <DotMark size={28} />
            <span>
              加藤浩晃<small>CREATIVE</small>
            </span>
          </a>
          <nav className="cv-nav" aria-label="CREATIVE のメニュー">
            {NAV.map((s) => (
              <a key={s.id} href={`#${s.id}`}>
                {s.jp}
              </a>
            ))}
          </nav>
          <RightGhost side="play" />
        </div>
        <ModeSwitchFixed side="play" />
      </header>

      <main id="top">
        <Cosmos items={ITEMS} groups={GROUPS} center={<DotMark size={150} />}>
          <h1 aria-label="クリエイティブ">
            <PixelWord word="CREATIVE" />
            <span className="cv-h1">クリエイティブ</span>
          </h1>
          <p className="cv-catch">つくるのが好きです。</p>
          <p className="cv-lead">医師事業家の加藤浩晃が描くドット絵と、曲と、グッズとゲーム。仕事のページでは見えない、もうひとつの顔です。</p>
        </Cosmos>

        <section className="wrap cv-sec" id="dotart">
          <SecHead n="01" en="DOT ART" jp="ドット絵" c="#f06ba8" />
          <Gallery works={DOT_ART} base={base} justify num />
        </section>

        <section className="wrap cv-sec" id="music">
          <SecHead n="02" en="MUSIC" jp="音楽" c="#00a8e8" />
          <ul className="songs">
            {MUSIC.map((m) => (
              <li key={m.t}>
                <a href={m.href}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`${base}${m.src}`} alt={`「${m.t}」のジャケット`} width={600} height={600} loading="lazy" />
                  <span>
                    <b>{m.t}</b>
                    <small>{m.meta}</small>
                    <i>▶ Apple Music で聴く</i>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap cv-sec" id="goods">
          <SecHead n="03" en="GOODS" jp="グッズ" c="#ffc400" />
          <p className="c-note">YouTube番組『スナック加藤』のロゴを、ドット絵で描いてグッズにしました。</p>
          <Gallery works={GOODS} base={base} cols={4} />
          <p className="c-note">ハンカチや服も、これからつくります。</p>
        </section>

        <section className="wrap cv-sec" id="game">
          <SecHead n="04" en="GAME" jp="ゲーム" c="#9bd94a" />
          <Gallery works={GAMES} base={base} cols={3} />
        </section>

        {/* 作家ステートメント（本人の文。手を入れない） */}
        <section className="wrap cv-sec statement" id="statement" aria-label="STATEMENT">
          <SecHead n="05" en="STATEMENT" jp="ステートメント" c="#f5a000" />
          <div className="st-card">
            {STATEMENT.map((t) => (
              <p key={t}>{t}</p>
            ))}
            <p className="st-sign">加藤浩晃（かとう・ひろあき）</p>
          </div>
        </section>
      </main>

      <footer className="cv-foot">
        <div className="wrap">
          <Bar />
          <p>© 2026 HIROAKI KATO ─ CREATIVE</p>
        </div>
      </footer>
    </div>
  );
}
