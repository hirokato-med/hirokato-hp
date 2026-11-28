import type { Metadata } from 'next';
import { Mark, ModeSwitch } from '@/components/Chrome';

export const metadata: Metadata = { title: 'PLAY（裏面）' };

/** 裏面（趣味）の4つの棚。中身はまだ無いので、置き場所と雰囲気だけ（言葉は下書き） */
const SHELVES = [
  {
    id: 'music',
    en: 'MUSIC',
    jp: '音楽',
    c: '#35b4f4',
    text: 'つくった曲を、ここで聴けるように。',
    status: '準備中',
    art: 'eq',
  },
  {
    id: 'games',
    en: 'GAMES',
    jp: 'ゲーム',
    c: '#5ccc78',
    text: 'つくったゲームを、ここで遊べるように。',
    status: '準備中',
    art: 'pixel',
  },
  {
    id: 'handkerchief',
    en: 'HANDKERCHIEF',
    jp: 'ハンカチ',
    c: '#ffbe00',
    text: 'これからつくるハンカチの、柄と制作の記録。',
    status: 'これから',
    art: 'cloth',
  },
  {
    id: 'apparel',
    en: 'APPAREL',
    jp: 'アパレル',
    c: '#ff1a1a',
    text: 'これからつくる服。最初の一着ができるまで。',
    status: 'これから',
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
  if (kind === 'cloth')
    return (
      <div className="art cloth" aria-hidden>
        <div className="kerchief">
          <Mark size={70} />
        </div>
      </div>
    );
  return (
    <div className="art tee" aria-hidden>
      <svg viewBox="0 0 120 110" width="150">
        <path d="M38 6 L18 14 L2 36 L20 46 L28 38 L28 104 L92 104 L92 38 L100 46 L118 36 L102 14 L82 6 Q60 22 38 6 Z" fill="none" stroke={c} strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
      <span className="tee-mark">
        <Mark size={34} />
      </span>
    </div>
  );
}

export default function PlayPage() {
  return (
    <div className="play">
      <header className="p-header">
        <div className="wrap p-bar">
          <a href="#top" className="p-logo">
            HIRO KATO<small>PLAY</small>
          </a>
          <nav className="p-nav" aria-label="裏面のメニュー">
            {SHELVES.map((s) => (
              <a key={s.id} href={`#${s.id}`}>
                {s.en}
              </a>
            ))}
          </nav>
          <ModeSwitch side="play" />
        </div>
      </header>

      <main id="top">
        <section className="p-hero wrap">
          <p className="p-kicker">
            <span>B-SIDE</span>　加藤浩晃のもうひとつの顔
          </p>
          <h1>
            表では、医療の未来を。
            <br />
            <em>裏では、好きなものを。</em>
          </h1>
          <p className="p-lead">音をつくる。ゲームをつくる。これから、ハンカチや服もつくる。仕事とは別の「つくる」を置いておく場所です。</p>
          <div className="p-six" aria-hidden>
            {SIX.map((c) => (
              <i key={c} style={{ background: c, color: c }} />
            ))}
          </div>
        </section>

        <section className="wrap shelves">
          {SHELVES.map((s, i) => (
            <article key={s.id} id={s.id} className="shelf" style={{ '--sc': s.c } as React.CSSProperties}>
              <Art kind={s.art} c={s.c} />
              <div className="sh-body">
                <span className="sh-no">0{i + 1}</span>
                <h2>
                  {s.en}
                  <small>{s.jp}</small>
                </h2>
                <p>{s.text}</p>
                <span className="sh-status">{s.status}</span>
              </div>
            </article>
          ))}
        </section>

        <section className="wrap p-back">
          <p>表の顔（医師・医療戦略家）のページへ戻るときは、右上のスイッチを「表」に。</p>
        </section>
      </main>

      <footer className="wrap p-foot">
        <span>© 2026 HIRO KATO — PLAY（試作版）</span>
      </footer>
    </div>
  );
}
