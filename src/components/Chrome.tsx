import Link from "next/link";
import { LINKS, NAV } from "@/lib";
import { PROFILE_TITLE } from "@/content/profile";

export type Lang = "ja" | "en";
/** 英語版のメニュー（/en/ の中の欄へ） */
const NAV_EN = [
  { href: "/en/#works", label: "Achievements" },
  { href: "/en/#paths", label: "What I do" },
  { href: "/en/#speaking", label: "Speaking" },
  { href: "/en/#books", label: "Books" },
  { href: "/en/#profile", label: "Profile" },
];

/** 日本語｜English の切り替え（いまいる側が点く。押すと反対側の同じページへ） */
export function LangSwitch({ lang, alt }: { lang: Lang; alt: string }) {
  return (
    <Link href={alt} className={`lang-switch is-${lang}`} hrefLang={lang === "ja" ? "en" : "ja"} aria-label={lang === "ja" ? "English version" : "日本語のページへ"}>
      <span className="ls-ja">日本語</span>
      <span className="ls-en">EN</span>
    </Link>
  );
}

/** 医療4.0 と同じ、講演スライドの6色の輪 */
/** 6色の輪：講演スライドのロゴと同じ形（医療4.0・iEducation と共通）。描く順＝重なり順（空色がいちばん上） */
const RINGS: [string, number, number, number][] = [
  ["#FF0000", 18.552, 14.199, 331.814],
  ["#5BD078", 26.342, 29.269, 331.814],
  ["#05E0DB", 31.212, 21.739, 266.5851],
  ["#FFC000", 14.192, 21.989, 266.5851],
  ["#FFFF00", 18.482, 29.809, 210.4079],
  ["#31B6FD", 26.672, 14.679, 210.4079],
];
export function Mark({ size = 44 }: { size?: number }) {
  return (
    <svg
      className="mark"
      width={size}
      height={size}
      viewBox="0 0 45.4 44"
      aria-hidden
    >
      {RINGS.map(([c, cx, cy, r]) => (
        <ellipse
          key={c}
          cx={cx}
          cy={cy}
          rx="8.14"
          ry="12.195"
          fill="none"
          stroke={c}
          strokeWidth="2.5"
          transform={`rotate(${r} ${cx} ${cy})`}
        />
      ))}
    </svg>
  );
}

export function Logo({ lang = "ja" }: { lang?: Lang }) {
  if (lang === "en")
    return (
      <Link href="/en/" className="logo logo-en" aria-label="Hiroaki Kato official website, home">
        <Mark size={40} />
        <span className="logo-t">
          <span className="lname">Hiroaki Kato</span>
          <span className="lsub">Physician Entrepreneur, MD, MBA</span>
        </span>
      </Link>
    );
  return (
    <Link
      href="/"
      className="logo"
      aria-label="加藤浩晃 オフィシャルサイト トップへ"
    >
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

export function Header({ lang = "ja", alt }: { lang?: Lang; alt?: string }) {
  const nav = lang === "en" ? NAV_EN : NAV;
  const other = alt ?? (lang === "en" ? "/" : "/en/");
  return (
    <header className="site-header">
      <div className="wrap bar">
        <Logo lang={lang} />
        <nav className="gnav" aria-label={lang === "en" ? "Main menu" : "メインメニュー"}>
          {nav.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
        </nav>
        <RightGroup side="official" ghost lang={lang} alt={other} />
        <details className="menu">
          <summary aria-label={lang === "en" ? "Menu" : "メニュー"}>
            <svg
              viewBox="0 0 24 24"
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </summary>
          <nav className="menu-panel" aria-label={lang === "en" ? "Menu" : "メニュー"}>
            {nav.map((n) => (
              <Link key={n.href} href={n.href}>
                {n.label}
              </Link>
            ))}
            {lang === "en" ? (
              <>
                <Link href="/en/contact/">Contact</Link>
                <Link href={other}>日本語</Link>
              </>
            ) : (
              <>
                <Link href="/contact/">お問い合わせ</Link>
                <a href={LINKS.newsletter}>メルマガ</a>
                <Link href={other}>English</Link>
              </>
            )}
          </nav>
        </details>
      </div>
      <ModeSwitchFixed side="official" lang={lang} alt={other} />
    </header>
  );
}

export function Footer({ lang = "ja" }: { lang?: Lang }) {
  if (lang === "en")
    return (
      <>
        <div className="sp-cta sp-cta-en">
          <Link href="/en/contact/">Contact</Link>
          <Link href="/">日本語</Link>
        </div>
        <footer className="site-footer">
          <div className="wrap fgrid">
            <div>
              <Logo lang="en" />
              <p className="ftext">Physician entrepreneur, MD, MBA. Connecting clinical practice, policy and business to design and build the future of healthcare.</p>
            </div>
            <div>
              <h3>This site</h3>
              <ul>
                {NAV_EN.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href}>{n.label}</Link>
                  </li>
                ))}
                <li>
                  <Link href="/en/contact/">Contact</Link>
                </li>
              </ul>
            </div>
            <div>
              <h3>Channels (in Japanese)</h3>
              <ul>
                <li>
                  <a href={LINKS.x}>X</a>
                </li>
                <li>
                  <a href={LINKS.youtube}>YouTube</a>
                </li>
                <li>
                  <a href={LINKS.note}>note</a>
                </li>
                <li>
                  <a href={LINKS.facebook}>Facebook</a>
                </li>
              </ul>
            </div>
          </div>
          <p className="wrap fb">© 2026 Hiroaki Kato</p>
        </footer>
      </>
    );
  return (
    <>
      {/* スマホ：下に固定する2つのボタン（問い合わせと研究会） */}
      <div className="sp-cta">
        <Link href="/contact/">お問い合わせ</Link>
        <a href={LINKS.salon}>研究会</a>
        <a href={LINKS.newsletter}>メルマガ</a>
      </div>
      <footer className="site-footer">
        <div className="wrap fgrid">
          <div>
            <Logo />
            <p className="ftext">
              医師事業家・MBA。医療現場・制度・ビジネスをつなぎ、医療の未来を構想し、実装する。
            </p>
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
              <li>
                <a href={LINKS.iryo4}>医療4.0（主宰メディア）</a>
              </li>
              <li>
                <a href={LINKS.newsletter}>メルマガ</a>
              </li>
              <li>
                <a href={LINKS.note}>note</a>
              </li>
              <li>
                <a href={LINKS.youtube}>YouTube 医療ビジネスチャンネル</a>
              </li>
              <li>
                <a href={LINKS.x}>X</a>
              </li>
              <li>
                <a href={LINKS.voicy}>Voicy</a>
              </li>
              <li>
                <a href={LINKS.hatena}>はてなブログ</a>
              </li>
              <li>
                <a href={LINKS.facebook}>Facebook</a>
              </li>
            </ul>
          </div>
        </div>
        <p className="wrap fb">© 2026 Hiroaki Kato（試作版）</p>
      </footer>
    </>
  );
}

/**
 * 「OFFICIAL」（医師事業家としての顔）と「CREATIVE」（つくるのが好きな、人としての顔）を切り替えるスイッチ。
 * いまいる側が点いている。押すと反対側へ。
 */
/**
 * 右上の並び「切り替え → メルマガ → お問い合わせ」（本人：この並び）。
 * 切り替えボタンは OFFICIAL と CREATIVE のどちらでも画面の同じ位置に出るように、画面に固定した層に置く。
 * ヘッダーの中には、同じ幅の見えない写し（ghost）を置いて場所をあける。
 */
function RightGroup({ side, ghost = false, lang = "ja", alt }: { side: "official" | "play"; ghost?: boolean; lang?: Lang; alt?: string }) {
  return (
    <div className={`ms-group${ghost ? " ms-ghost" : ""}`} aria-hidden={ghost || undefined} inert={ghost || undefined}>
      {/* OFFICIAL 側の切り替えは、本人の指示でいったん外している（2026年12月） */}
      {side === "play" && <ModeSwitch side={side} />}
      {/* OFFICIAL 側は「日本語｜EN」の切り替え（本人の希望 2026-12） */}
      {side === "official" && <LangSwitch lang={lang} alt={alt ?? (lang === "en" ? "/" : "/en/")} />}
      {lang === "en" ? (
        <Link className="hd-contact" href="/en/contact/">
          Contact
        </Link>
      ) : (
        <>
          <a className="hd-mail" href={LINKS.newsletter}>
            メルマガ
          </a>
          <Link className="hd-contact" href="/contact/">
            お問い合わせ
          </Link>
        </>
      )}
      {!ghost && <span className="ms-menu" aria-hidden />}
    </div>
  );
}

export function ModeSwitchFixed({ side, lang = "ja", alt }: { side: "official" | "play"; lang?: Lang; alt?: string }) {
  return (
    <>
      <div className="ms-fixed">
        <div className="wrap">
          <RightGroup side={side} lang={lang} alt={alt} />
        </div>
      </div>
    </>
  );
}

/** ヘッダーの中に置く、見えない写し（CREATIVE 用） */
export function RightGhost({ side }: { side: "official" | "play" }) {
  return <RightGroup side={side} ghost />;
}

export function ModeSwitch({ side }: { side: "official" | "play" }) {
  const toPlay = side === "official";
  return (
    <Link
      href={toPlay ? "/play/" : "/"}
      className={`mode-switch is-${side}`}
      aria-label={
        toPlay
          ? "CREATIVE（つくっているもの）のページに切り替える"
          : "OFFICIAL（オフィシャル）のページに戻る"
      }
      title={toPlay ? "CREATIVE へ" : "OFFICIAL へ"}
    >
      <span className="ms-o">OFFICIAL</span>
      <span className="ms-p">CREATIVE</span>
      <i aria-hidden />
    </Link>
  );
}

/** 章の見出し：英字＋日本語＋説明（医療4.0 の章と同じ形） */
export function Chapter({
  en,
  title,
  lead,
  more,
}: {
  en: string;
  title: string;
  lead?: string;
  more?: { href: string; label: string };
}) {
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
