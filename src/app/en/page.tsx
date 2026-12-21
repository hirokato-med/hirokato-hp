import type { Metadata } from 'next';
import Link from 'next/link';
import { Chapter, Footer, Header } from '@/components/Chrome';
import { EN_BOOKS, EN_HERO, EN_HIGHLIGHTS, EN_NUMBERS, EN_PATHS, EN_PROFILE, EN_SPEAKING, EN_TIMELINE, EN_TITLE } from '@/content/en';
import { base } from '@/lib';

/** 英語版のトップ（本人の希望 2026-12。文は Claude の下書きで、本人の確認を受けてから公開） */
export const metadata: Metadata = {
  title: { absolute: `Hiroaki Kato, MD, MBA | Official Website` },
  description: 'Official website of Hiroaki Kato, MD, MBA — physician entrepreneur and proponent of “Healthcare 4.0.”',
};

/** ページの言語を英語にする（日本語のページと同じ html を使っているため） */
const SET_LANG = "document.documentElement.lang='en'";

export default function EnHome() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SET_LANG }} />
      <Header lang="en" alt="/" />
      <main className="en">
        <section className="wrap hero-wrap">
          <div className="hero">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="hero-motif" src={`${base}/img/motif/hero.webp`} srcSet={`${base}/img/motif/hero-sp.webp 900w, ${base}/img/motif/hero.webp 1600w`} sizes="(max-width: 860px) 100vw, 1120px" alt="" fetchPriority="high" />
            <div className="hero-copy">
              <p className="kicker">{EN_HERO.kicker}</p>
              <h1 className="en-h1">
                {EN_HERO.h1a}
                <br />
                <em>{EN_HERO.h1b}</em>
              </h1>
              <p className="hero-lead">{EN_HERO.lead}</p>
              <a className="omoi" href="#profile">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${base}/img/kato-2026.webp`} alt="" />
                <span>
                  <b>Profile of Hiroaki Kato</b>
                  <small>Connecting clinical practice, policy and business — {EN_TITLE}</small>
                </span>
                <i>Read →</i>
              </a>
              <p className="hero-cta">
                <Link href="/en/contact/">Contact →</Link>
                <a href="#speaking">Speaking topics →</a>
              </p>
            </div>
          </div>
        </section>

        <section className="wrap numbers en-numbers" aria-label="Hiroaki Kato in numbers">
          {EN_NUMBERS.map((x) => (
            <div key={x.t} style={{ '--nc': x.c } as React.CSSProperties}>
              <b>{x.n}</b>
              <span>{x.t}</span>
            </div>
          ))}
        </section>

        <section className="sec c-blue" id="works">
          <div className="wrap">
            <Chapter en="ACHIEVEMENTS" title="Achievements" lead="Not only finding problems in healthcare, but designing businesses that can last within the system. From the three perspectives of clinical practice, policy and business, he has turned ideas into Japan’s firsts." />
            <ol className="hl en-hl">
              {EN_HIGHLIGHTS.map((h) => (
                <li key={h.t}>
                  <span>{h.y}</span>
                  <b>{h.t}</b>
                  <small>{h.s}</small>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="sec c-teal" id="paths">
          <div className="wrap">
            <Chapter en="WHAT I DO" title="Five paths of business creation" lead="Envisioning new value for society and customers, and making it real as a sustainable business." />
            <ol className="en-paths">
              {EN_PATHS.map((r) => (
                <li key={r.k} style={{ '--rc': r.c } as React.CSSProperties}>
                  <b>{r.k}</b>
                  <span>{r.t}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="sec c-green" id="speaking">
          <div className="wrap">
            <Chapter en="SPEAKING" title="Speaking topics" lead={EN_SPEAKING.intro} more={{ href: `${base}/en/contact/`, label: 'Request a talk' }} />
            <ul className="en-topics">
              {EN_SPEAKING.groups.map((g, i) => (
                <li key={g.t}>
                  <em>{String(i + 1).padStart(2, '0')}</em>
                  <b>{g.t}</b>
                  <p>{g.d}</p>
                  <span>
                    {g.tags.map((t) => (
                      <i key={t}>{t}</i>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="sec c-orange" id="books">
          <div className="wrap">
            <Chapter en="BOOKS" title="Books" lead="Author of more than 50 books, including co-authored works. Main titles (in Japanese):" />
            <ul className="en-books">
              {EN_BOOKS.map((b) => (
                <li key={b.ja}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`${base}${b.img}`} alt={`${b.t}（${b.ja}）`} loading="lazy" />
                  <b>{b.t}</b>
                  <small>
                    『{b.ja}』 {b.p}, {b.y}
                  </small>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="sec c-red" id="profile">
          <div className="wrap">
            <Chapter en="PROFILE" title="Hiroaki Kato" lead={EN_TITLE} />
            <div className="en-prof">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${base}/img/kato-2026.webp`} alt="Hiroaki Kato" loading="lazy" />
              <div>
                {EN_PROFILE.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
            <h3 className="en-h3">Career</h3>
            <ol className="tl">
              {EN_TIMELINE.map(([y, t]) => (
                <li key={y + t}>
                  <span>{y}</span>
                  <p>{t}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="wrap en-cta">
          <b>Work with Hiroaki Kato</b>
          <p>New business development, speaking, media interviews, writing and advisory roles.</p>
          <Link href="/en/contact/">Contact →</Link>
        </section>
      </main>
      <Footer lang="en" />
    </>
  );
}
