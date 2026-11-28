import Link from 'next/link';
import { LINKS, NAV } from '@/lib';
import { PROFILE_TITLE } from '@/content/profile';

/** 医療4.0 と同じ、講演スライドの6色の輪 */
const PETALS: [string, number][] = [
  ['#ff1a1a', -105],
  ['#35b4f4', -45],
  ['#00d6c9', 15],
  ['#5ccc78', 75],
  ['#f7ee00', 135],
  ['#ffbe00', 195],
];
export function Mark({ size = 44 }: { size?: number }) {
  return (
    <svg className="mark" width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      {PETALS.map(([c, a]) => {
        const r = (a * Math.PI) / 180;
        const cx = 20 + 7.6 * Math.cos(r);
        const cy = 20 + 7.6 * Math.sin(r);
        return <ellipse key={c} cx={cx.toFixed(2)} cy={cy.toFixed(2)} rx="9.6" ry="5.4" fill="none" stroke={c} strokeWidth="2.2" transform={`rotate(${a} ${cx.toFixed(2)} ${cy.toFixed(2)})`} />;
      })}
    </svg>
  );
}

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="加藤浩晃 オフィシャルサイト トップへ">
      <Mark size={40} />
      <span className="logo-t">
      <span className="lname">
        加藤浩晃<small>HIROAKI KATO</small>
      </span>
      <span className="lsub">{PROFILE_TITLE}</span>
      </span>
    </Link>
  );
}

export function Header() {
  return (
    <header className="site-header">
      <div className="wrap bar">
        <Logo />
        <nav className="gnav" aria-label="メインメニュー">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
        </nav>
        <ModeSwitch side="official" />
        <a className="mail-btn" href={LINKS.newsletter}>
          メルマガ
        </a>
        <details className="menu">
          <summary aria-label="メニュー">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </summary>
          <nav className="menu-panel" aria-label="メニュー">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href}>
                {n.label}
              </Link>
            ))}
            <a href={LINKS.newsletter}>メルマガ</a>
          </nav>
        </details>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap fgrid">
        <div>
          <Logo />
          <p className="ftext">医師・医療戦略家。医療現場・制度・ビジネスをつなぎ、医療の未来を構想し、実装する。</p>
        </div>
        <div>
          <h3>このサイト</h3>
          <ul>
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>発信</h3>
          <ul>
            <li><a href={LINKS.iryo4}>医療4.0（主宰メディア）</a></li>
            <li><a href={LINKS.newsletter}>メルマガ</a></li>
            <li><a href={LINKS.note}>note</a></li>
            <li><a href={LINKS.youtube}>YouTube 医療ビジネスチャンネル</a></li>
            <li><a href={LINKS.x}>X</a></li>
          </ul>
        </div>
      </div>
      <p className="wrap fb">© 2026 Hiroaki Kato（試作版）</p>
    </footer>
  );
}

/**
 * 「OFFICIAL」（医師・医療戦略家としての顔）と「CREATIVE」（つくるのが好きな、人としての顔）を切り替えるスイッチ。
 * いまいる側が点いている。押すと反対側へ。
 */
export function ModeSwitch({ side }: { side: 'official' | 'play' }) {
  const toPlay = side === 'official';
  return (
    <Link
      href={toPlay ? '/play/' : '/'}
      className={`mode-switch is-${side}`}
      aria-label={toPlay ? 'CREATIVE（つくっているもの）のページに切り替える' : 'OFFICIAL（オフィシャル）のページに戻る'}
      title={toPlay ? 'CREATIVE へ' : 'OFFICIAL へ'}
    >
      <span className="ms-o">OFFICIAL</span>
      <span className="ms-p">CREATIVE</span>
      <i aria-hidden />
    </Link>
  );
}

/** 章の見出し：英字＋日本語＋説明（医療4.0 の章と同じ形） */
export function Chapter({ en, title, lead, more }: { en: string; title: string; lead?: string; more?: { href: string; label: string } }) {
  return (
    <div className="chap">
      <div>
        <span className="chap-en">{en}</span>
        <h2>{title}</h2>
        {lead && <p>{lead}</p>}
      </div>
      {more && (
        <a href={more.href} className="chap-more">
          {more.label}
        </a>
      )}
    </div>
  );
}
