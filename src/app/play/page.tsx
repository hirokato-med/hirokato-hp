import type { Metadata } from 'next';
import { ModeSwitchFixed, RightGhost } from '@/components/Chrome';
import { Gallery } from '@/components/Gallery';
import { PlayFx } from '@/components/PlayFx';
import { Cosmos, type CosmosGroup, type CosmosItem } from '@/components/Cosmos';
import { base } from '@/lib';
import { C5, DOT_ART, DotMark, GAMES, GOODS, MUSIC, PixelWord, STATEMENT } from '@/content/creative';

export const metadata: Metadata = { title: 'CREATIVE' };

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
