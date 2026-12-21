/** CREATIVE の作品と部品（/play/ と試作 /play2/ で共通に使う。作品の文は本人の文。手を入れない） */
import type { Work } from '@/components/Gallery';

/** ドットの6輪（講演スライドのロゴと同じ6輪を、19×19マスのドットに置き換えたもの） */
export const DOT_RINGS = [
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
export const RING_C = ['#FF0000', '#5BD078', '#05E0DB', '#FFC000', '#FFFF00', '#31B6FD'];
export function DotMark({ size = 34 }: { size?: number }) {
  return (
    <svg className="dotmark" width={size} height={size} viewBox="0 0 19 19" shapeRendering="crispEdges" aria-hidden>
      {DOT_RINGS.flatMap((row, y) =>
        row.split('').map((ch, x) => (ch === '.' ? null : <rect key={`${x}-${y}`} x={x + 0.08} y={y + 0.08} width="0.84" height="0.84" fill={RING_C[+ch]} />)),
      )}
    </svg>
  );
}

/** ドット絵（本人の作品。説明は本人の文。手を入れない。「大波の向こうの未来」の説明だけ Claude の下書き。2026-12 に加えた3枚の題名は仮） */
export const DOT_ART: Work[] = [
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
export const MUSIC = [
  {
    src: '/img/creative/song-tanjoubi.webp',
    t: '誕生日なんていらない',
    meta: 'シングル　2026.10.31 配信　Hiroaki Kato',
    href: 'https://music.apple.com/jp/album/%E8%AA%95%E7%94%9F%E6%97%A5%E3%81%AA%E3%82%93%E3%81%A6%E3%81%84%E3%82%89%E3%81%AA%E3%81%84/6829192055?i=6829192056',
  },
];

/** グッズ（YouTube番組『スナック加藤』のドット絵） */
export const GOODS: Work[] = [
  { src: '/img/creative/coaster.webp', w: 535, h: 520, t: 'コースター', d: 'グラスのマークと「SNACK KATO」を5色のドットで。', contain: true },
  { src: '/img/creative/tshirt.webp', w: 1400, h: 723, t: 'Tシャツ', d: '5色のドットで「SNACKKATO」。', contain: true },
  { src: '/img/creative/phonecase-iphone.webp', w: 844, h: 1125, t: 'スマホケース', d: '「SNACK KATO」とグラスを、金色のドットで。' },
  { src: '/img/creative/phonecase-hand.webp', w: 900, h: 1318, t: 'スマホケース（できあがり）', d: '透明なケースに、ドットだけが浮かぶように。' },
];

/** ゲーム（YouTube『医療ビジネスチャンネル』で紹介） */
export const GAMES: Work[] = [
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
export const STATEMENT = [
  '自分は、受け継いできた世界のイメージを、これから生きたい風景へと組み替えています。',
  '名画や都市の風景をドットへと置き換え、明るい空と桜のもとに描き直す。異なる時代や場所の記憶を、同じ画面の中で出会わせるためです。',
  '桜は、限りある時間の美しさと、再び咲くことへの期待を重ねる、自分の作品に共通するモチーフです。青空は、その下にいる人々に開かれた場所として描いています。',
  '医師として、医療の未来を考える立場として、自分は、人がどのような環境で生きていくのかを問い続けてきました。絵の中でも、その問いを続けています。',
];


/** 5色（スナック加藤のドット絵と同じ） */
export const C5 = ['#f06ba8', '#ffc400', '#00a8e8', '#9bd94a', '#f5a000'];

/** 「CREATIVE」を、すき間のある小さな四角で描く（5×5のドット文字） */
export const FONT: Record<string, string[]> = {
  C: ['01111', '10000', '10000', '10000', '01111'],
  R: ['11110', '10001', '11110', '10010', '10001'],
  E: ['11111', '10000', '11110', '10000', '11111'],
  A: ['01110', '10001', '11111', '10001', '10001'],
  T: ['11111', '00100', '00100', '00100', '00100'],
  I: ['111', '010', '010', '010', '111'],
  V: ['10001', '10001', '01010', '01010', '00100'],
};
export function PixelWord({ word }: { word: string }) {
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

