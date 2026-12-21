import type { Metadata } from 'next';
import { ModeSwitchFixed, RightGhost } from '@/components/Chrome';
import { Gallery, type Work } from '@/components/Gallery';
import { PlayFx } from '@/components/PlayFx';
import { PopFx } from '@/components/PopFx';
import { base } from '@/lib';
import { C5, DOT_ART, DotMark, GAMES, GOODS, MUSIC, PixelWord, STATEMENT } from '@/content/creative';
import './pop.css';

/**
 * CREATIVE の試作（2026-12。本人が nob-sakuma.com のような「好きなものが渋滞している」ページを希望）。
 * 考え方だけを借り、見た目は本人の5色のすき間ドットでつくる。作品の文・STATEMENT は本人の文のまま。
 */
export const metadata: Metadata = { title: 'CREATIVE（試作）', robots: { index: false, follow: false } };

/** ドットのシール（# の所を塗る。数字は色の番号） */
function Pix({ rows, colors, size = 56, className }: { rows: string[]; colors: string[]; size?: number; className?: string }) {
  const w = rows[0].length;
  const h = rows.length;
  return (
    <svg className={className} width={size} height={(size * h) / w} viewBox={`0 0 ${w} ${h}`} shapeRendering="crispEdges" aria-hidden>
      {rows.flatMap((r, y) =>
        r.split('').map((c, x) => (c === '.' ? null : <rect key={`${x}-${y}`} x={x + 0.1} y={y + 0.1} width="0.8" height="0.8" fill={colors[c === '#' ? 0 : +c] ?? colors[0]} />)),
      )}
    </svg>
  );
}
const STAR = ['...0...', '...0...', '..000..', '0001000', '..000..', '...0...', '...0...'];
const HEART = ['.00.00.', '0110000', '0100000', '0000000', '.00000.', '..000..', '...0...'];
const NOTE = ['...0000', '...0..0', '...0..0', '...0..0', '.000.00', '0000000', '.00..00'];
const PAD = ['.000000000.', '00000000000', '0.0.000.110', '000.0000000', '0.0.000.220', '00000000000', '.000...000.'];
const SAKURA = ['...0...', '.0.0.0.', '..010..', '0011100', '..010..', '.0.0.0.', '...0...'];

/** 最初の画面で流れる作品（ドット絵・ゲーム・曲・グッズ） */
const TILES = [
  ...DOT_ART.map((w) => ({ src: w.src, t: w.t, tag: 'DOT ART' })),
  ...GAMES.map((w) => ({ src: w.src, t: w.t, tag: 'GAME' })),
  ...MUSIC.map((m) => ({ src: m.src, t: m.t, tag: 'MUSIC' })),
  ...GOODS.map((w) => ({ src: w.src, t: w.t, tag: 'GOODS' })),
];
const ROWS = [0, 1, 2].map((r) => {
  const list = TILES.filter((_, i) => i % 3 === r).concat(TILES.filter((_, i) => i % 3 !== r)).slice(0, 7);
  return [...list, ...list];
});

const LABELS = [
  { id: 'top', en: 'START' },
  { id: 'pickup', en: 'PICK UP' },
  { id: 'dotart', en: 'DOT ART' },
  { id: 'music', en: 'MUSIC' },
  { id: 'game', en: 'GAME' },
  { id: 'goods', en: 'GOODS' },
  { id: 'statement', en: 'STATEMENT' },
];

const NAV = [
  { id: 'dotart', jp: 'ドット絵' },
  { id: 'music', jp: '音楽' },
  { id: 'game', jp: 'ゲーム' },
  { id: 'goods', jp: 'グッズ' },
  { id: 'statement', jp: 'STATEMENT' },
];

/** 横に流れる帯 */
function Band({ words, color, ink = '#1b1d3a', tilt = -3, rev = false }: { words: string[]; color: string; ink?: string; tilt?: number; rev?: boolean }) {
  const one = words.map((w, i) => (
    <span key={i}>
      {w}
      <Pix rows={STAR} colors={['currentColor', '#fff']} size={22} />
    </span>
  ));
  return (
    <div className="pp-band" style={{ background: color, color: ink, rotate: `${tilt}deg` } as React.CSSProperties} aria-hidden>
      <div className={`pp-band-in${rev ? ' rev' : ''}`}>
        {one}
        {one}
        {one}
        {one}
      </div>
    </div>
  );
}

/** 欄の見出し：うしろに大きな英字が流れ、手前に日本語 */
function Head({ en, jp, color, dark = false }: { en: string; jp: string; color: string; dark?: boolean }) {
  return (
    <div className={`pp-head${dark ? ' dark' : ''}`} style={{ '--hc': color } as React.CSSProperties}>
      <div className="pp-head-flow" aria-hidden>
        <span>
          {`${en} `.repeat(6)}
          {`${en} `.repeat(6)}
        </span>
      </div>
      <h2>
        <small>{en}</small>
        {jp}
      </h2>
    </div>
  );
}

const featured = DOT_ART.find((w) => w.t === '大波の向こうの未来')!;
const others: Work[] = DOT_ART.filter((w) => w !== featured);

export default function PlayPop() {
  return (
    <div className="cv pp">
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DotGothic16&display=swap" precedence="default" />
      <PlayFx />
      <PopFx labels={LABELS} />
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
        {/* 最初の画面：作品を映したドットのモニターが、びっしり流れる */}
        <section className="pp-hero" aria-label="クリエイティブ">
          <div className="pp-wall" aria-hidden>
            {ROWS.map((row, r) => (
              <div key={r} className={`pp-row${r % 2 ? ' rev' : ''}`} style={{ '--dur': `${48 + r * 10}s` } as React.CSSProperties}>
                {row.map((x, i) => (
                  <figure key={i} className="pp-mon" style={{ '--mc': C5[(i + r * 2) % 5], rotate: `${((i * 7 + r * 3) % 5) - 2}deg` } as React.CSSProperties}>
                    <span className="pp-mon-scr">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`${base}${x.src}`} alt="" loading={r === 0 && i < 5 ? 'eager' : 'lazy'} />
                    </span>
                    <span className="pp-mon-bar">
                      <b>{x.tag}</b>
                      <i />
                      <i />
                      <i />
                    </span>
                  </figure>
                ))}
              </div>
            ))}
          </div>

          <div className="pp-plate">
            <Pix className="pp-stk s1" rows={HEART} colors={['#f06ba8', '#fff']} size={70} />
            <Pix className="pp-stk s2" rows={STAR} colors={['#ffc400', '#fff']} size={64} />
            <Pix className="pp-stk s3" rows={NOTE} colors={['#00a8e8']} size={58} />
            <Pix className="pp-stk s4" rows={PAD} colors={['#9bd94a', '#f06ba8', '#ffc400']} size={92} />
            <span className="pp-stk s5">
              <DotMark size={86} />
            </span>
            <Pix className="pp-stk s6" rows={SAKURA} colors={['#f9a8c9', '#fff']} size={54} />
            <h1 aria-label="クリエイティブ">
              <PixelWord word="CREATIVE" />
              <span>クリエイティブ</span>
            </h1>
            <p className="pp-catch">つくるのが好きです。</p>
            <p className="pp-lead">医師事業家の加藤浩晃が描くドット絵と、曲と、ゲームと、グッズ。</p>
          </div>
          <a className="pp-scroll" href="#pickup">
            SCROLL
            <Pix rows={['0000000', '.00000.', '..000..', '...0...']} colors={['currentColor']} size={20} />
          </a>
        </section>

        <div className="pp-bands">
          <Band words={['DOT ART', 'MUSIC', 'GAME', 'GOODS']} color="#ffc400" tilt={-3} />
          <Band words={['つくるのが好き', 'ドット絵', '曲', 'ゲーム']} color="#f06ba8" ink="#fff" tilt={2.5} rev />
        </div>

        {/* いちばん前に出すドット絵 */}
        <section className="pp-sec pp-pick" id="pickup">
          <div className="wrap">
            <Head en="PICK UP" jp="代表作" color="#00a8e8" />
            <figure className="pp-big pp-rv">
              <span className="pp-big-sign">
                <Pix rows={STAR} colors={['#ffc400', '#fff']} size={18} />
                NOW SHOWING
              </span>
              <span className="pp-big-scr">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${base}${featured.src}`} alt={featured.t} width={featured.w} height={featured.h} />
              </span>
              <figcaption>
                <b>{featured.t}</b>
                <span>{featured.d}</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="pp-sec pp-dot" id="dotart">
          <div className="wrap">
            <Head en="DOT ART" jp="ドット絵" color="#f06ba8" />
            <div className="pp-rv">
              <Gallery works={others} base={base} justify />
            </div>
          </div>
        </section>

        <Band words={['MUSIC', 'NEW SINGLE', 'Hiroaki Kato']} color="#1b1d3a" ink="#00a8e8" tilt={-2} />

        <section className="pp-sec pp-music" id="music">
          <div className="wrap">
            <Head en="MUSIC" jp="音楽" color="#fff" dark />
            {MUSIC.map((m) => (
              <a key={m.t} className="pp-rec pp-rv" href={m.href}>
                <span className="pp-rec-disc" aria-hidden>
                  <i />
                </span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${base}${m.src}`} alt={`「${m.t}」のジャケット`} width={600} height={600} loading="lazy" />
                <span className="pp-rec-txt">
                  <b>{m.t}</b>
                  <small>{m.meta}</small>
                  <em>▶ Apple Music で聴く</em>
                </span>
              </a>
            ))}
          </div>
        </section>

        <section className="pp-sec pp-game" id="game">
          <div className="wrap">
            <Head en="GAME" jp="ゲーム" color="#fff" />
            <div className="pp-rv">
              <Gallery works={GAMES} base={base} cols={3} />
            </div>
          </div>
        </section>

        <Band words={['GOODS', 'SNACK KATO', 'DOT ART']} color="#9bd94a" tilt={2} rev />

        <section className="pp-sec pp-goods" id="goods">
          <div className="wrap">
            <Head en="GOODS" jp="グッズ" color="#f5a000" />
            <p className="pp-note">YouTube番組『スナック加藤』のロゴを、ドット絵で描いてグッズにしました。</p>
            <div className="pp-rv">
              <Gallery works={GOODS} base={base} cols={4} />
            </div>
          </div>
        </section>

        {/* 作家ステートメント（本人の文。手を入れない） */}
        <section className="pp-sec pp-st" id="statement" aria-label="STATEMENT">
          <div className="wrap pp-st-grid">
            <p className="pp-st-v" aria-hidden>
              STATEMENT
            </p>
            <div className="pp-st-card pp-rv">
              {STATEMENT.map((t) => (
                <p key={t}>{t}</p>
              ))}
              <p className="pp-st-sign">加藤浩晃（かとう・ひろあき）</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="pp-foot">
        <Band words={['THANK YOU', 'SEE YOU AGAIN']} color="#ffc400" tilt={0} />
        <div className="wrap pp-foot-in">
          <DotMark size={40} />
          <p>© 2026 HIROAKI KATO ─ CREATIVE</p>
        </div>
      </footer>
    </div>
  );
}
