import Link from 'next/link';
import { Chapter, Footer, Header, Mark } from '@/components/Chrome';
import { BOOKS, PROFILE_600, PROFILE_TITLE } from '@/content/profile';
import { base, feed, img, LINKS, site, type Item } from '@/lib';

/** 数字で見る加藤浩晃（確定版プロフィールにある数字だけを使う） */
const NUMBERS = [
  { n: '1,500', u: '件以上', t: '眼科手術の執刀', c: '#1f9ad9' },
  { n: '日本初', u: '', t: 'AI新医療機器「nodoca」の承認・保険適用', c: '#00a89c' },
  { n: '200', u: '社超', t: '事業戦略・新規事業の支援（相談含む）', c: '#2fa85a' },
  { n: '40', u: '冊以上', t: '著書（監修含む）', c: '#f29100' },
];

/** 医療・起業・政策・大学の4つの顔 */
const ROLES = [
  { k: '医療', t: '眼科専門医。抗加齢医学・メンズヘルス・健康経営の専門医', c: '#1f9ad9' },
  { k: '起業', t: 'アイリス株式会社 共同創業者・取締役副社長CSO', c: '#00a89c' },
  { k: '政策', t: '元厚生労働省 医系技官。経産省・厚労省のアドバイザー', c: '#2fa85a' },
  { k: '研究・教育', t: '東京科学大学医学部 臨床教授／デジタルハリウッド大学大学院 特任教授', c: '#f29100' },
];

function Cards({ items, n }: { items: Item[]; n: number }) {
  return (
    <ul className="mcards">
      {items.slice(0, n).map((x) => {
        const inner = (
          <>
            <span className="mc-img">
              {x.img ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={img(x.img)!} alt="" loading="lazy" />
              ) : (
                <Mark size={54} />
              )}
            </span>
            {x.date && <time>{x.date}</time>}
            <b>{x.title}</b>
          </>
        );
        return <li key={x.title}>{x.url ? <a href={x.url}>{inner}</a> : <div>{inner}</div>}</li>;
      })}
    </ul>
  );
}

export default function Home() {
  const s = site();
  const f = feed();
  return (
    <>
      <Header />
      <main>
        {/* ヒーロー */}
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="kicker">{PROFILE_TITLE}　加藤浩晃 オフィシャルサイト</p>
              <h1>
                どの未来を、
                <br />
                <em>つくるのか。</em>
              </h1>
              <p className="hero-lead">
                眼科医として現場に立ち、厚生労働省で制度をつくり、起業して日本初のAI医療機器を世に出した。医療現場・制度・ビジネスをつなぎ、「どの未来をつくるのか」から逆算して、いまの行動に落とす。
              </p>
              <div className="hero-roles">
                {ROLES.map((r) => (
                  <span key={r.k} style={{ '--rc': r.c } as React.CSSProperties}>
                    <b>{r.k}</b>
                    {r.t}
                  </span>
                ))}
              </div>
            </div>
            <div className="hero-photo">
              <span className="ring" aria-hidden />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${base}/img/site/1717662391.jpg`} alt="加藤浩晃" />
              <a className="badge b1" href={LINKS.iryo4}>
                <Mark size={26} />
                <span>
                  「医療4.0」提唱者
                  <small>2017年から・2027年に10周年</small>
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* 数字で見る */}
        <section className="wrap numbers" aria-label="数字で見る加藤浩晃">
          {NUMBERS.map((x) => (
            <div key={x.t} style={{ '--nc': x.c } as React.CSSProperties}>
              <b>
                {x.n}
                <small>{x.u}</small>
              </b>
              <span>{x.t}</span>
            </div>
          ))}
        </section>

        {/* 主宰メディア 医療4.0 */}
        <section className="sec" id="iryo4">
          <div className="wrap">
            <div className="iryo4">
              <div className="i4-l">
                <span className="i4-k">主宰メディア</span>
                <a className="i4-logo" href={LINKS.iryo4}>
                  <Mark size={58} />
                  <span>
                    医療<em>4.0</em>
                  </span>
                </a>
                <p className="i4-tag">医療の未来を読み解き、実装する。</p>
                <p>医療DXとヘルスケアビジネスの専門メディア。2017年から提唱してきた「医療4.0」を、多角化・個別化・主体化の3つの変化と、2040年の「0次予防」で読み解きます。</p>
                <div className="i4-links">
                  <a href={LINKS.iryo4}>医療4.0 を開く →</a>
                  <a href={LINKS.iryo4why}>なぜ医療4.0を提唱したのか →</a>
                </div>
              </div>
              <div className="i4-r">
                <p className="i4-h">医療DXの最前線　毎朝更新</p>
                <ul>
                  {f.dx.map((d) => (
                    <li key={d.slug}>
                      <a href={`${LINKS.iryo4dx}${d.slug}/`}>
                        <time>{d.date.replace(/-/g, '.')}</time>
                        <span className={`rg ${d.region === '海外' ? 'abroad' : 'domestic'}`}>{d.region}</span>
                        <b>{d.title}</b>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 実績 */}
        <section className="sec c-blue" id="works">
          <div className="wrap">
            <Chapter en="WORKS" title="実績・活動" lead="医療現場・制度・ビジネスの3つの視点から、日本初となる事業を形にしてきました。" />
            <div className="picks">
              {s.pick.map((p) => (
                <a key={p.title} className="pick" href={p.url ?? '#'}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img(p.img)!} alt="" loading="lazy" />
                  <span className="pk-k">{p.label}</span>
                  <b>{p.title}</b>
                  <p>{p.text.join('')}</p>
                </a>
              ))}
            </div>
            <ul className="results">
              {s.result.map((r) => (
                <li key={r.title}>
                  <a href={r.url ?? '#'}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img(r.img)!} alt="" loading="lazy" />
                    <span>
                      <b>{r.title}</b>
                      <small>{r.sub}</small>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 著書 */}
        <section className="sec c-teal" id="books">
          <div className="wrap">
            <Chapter en="BOOKS" title="著書" lead="『医療4.0』から『0次予防から始まる健康国家戦略』まで。監修を含め40冊以上。" more={{ href: `${LINKS.iryo4}library/`, label: '医療4.0 ライブラリで読む' }} />
            <ul className="books">
              {BOOKS.map((b) => {
                const inner = (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`${base}/img/books/${b.image}.jpg`} alt={`『${b.title}』`} loading="lazy" />
                    <span className="by">{b.year}</span>
                    <b>{b.title}</b>
                    <small>{b.publisher}</small>
                  </>
                );
                return <li key={b.title}>{b.url ? <a href={b.url}>{inner}</a> : <div>{inner}</div>}</li>;
              })}
            </ul>
          </div>
        </section>

        {/* 講演・メディア */}
        <section className="sec c-green" id="media">
          <div className="wrap">
            <Chapter en="LECTURE & MEDIA" title="講演・メディア" lead="講演、テレビ、Web・雑誌での発信。" />
            <h3 className="sub-h">講演</h3>
            <Cards items={s.lecture} n={6} />
            <h3 className="sub-h">テレビ・動画</h3>
            <Cards items={s.tv} n={3} />
            <h3 className="sub-h">Web・雑誌</h3>
            <Cards items={[...s.web, ...s.magazine]} n={6} />
          </div>
        </section>

        {/* 発信 */}
        <section className="sec c-orange" id="channels">
          <div className="wrap">
            <Chapter en="CHANNELS" title="発信" lead="毎朝のメルマガ、毎日のnote、YouTube。医療とヘルスケアビジネスの「いま」を届けています。" />
            <div className="channels">
              <a href={LINKS.newsletter} className="ch ch-mail">
                <b>メルマガ</b>
                <span>加藤浩晃のヘルスケアイノベーション通信。毎朝、海外と国内の医療DXをひとつ読み解く。</span>
              </a>
              <a href={LINKS.note} className="ch ch-note">
                <b>note</b>
                <span>医療とヘルスケアビジネスのしくみを、毎日ひとつ解説。</span>
              </a>
              <a href={LINKS.youtube} className="ch ch-yt">
                <b>YouTube</b>
                <span>医療ビジネスチャンネル。#月刊ヘルステック、対談、日々の考え。</span>
              </a>
              <a href={LINKS.x} className="ch ch-x">
                <b>X</b>
                <span>最新のお知らせと活動。</span>
              </a>
            </div>
            {f.note.length > 0 && (
              <ul className="notes">
                {f.note.map((n) => (
                  <li key={n.key}>
                    <a href={n.url}>
                      {n.image && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={n.image} alt="" loading="lazy" />
                      )}
                      <time>note・{n.date.replace(/-/g, '.')}</time>
                      <b>{n.title}</b>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        {/* 公職 */}
        <section className="sec c-red" id="public">
          <div className="wrap">
            <Chapter en="PUBLIC SERVICE" title="公職・委員" lead="国の研究班や学会、業界団体で、制度づくりと政策提案に関わっています。" />
            <ul className="gyosei">
              {s.gyosei_list.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* プロフィール */}
        <section className="sec" id="profile">
          <div className="wrap prof">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${base}/img/kato-avatar.jpg`} alt="" className="prof-img" />
            <div>
              <span className="chap-en">PROFILE</span>
              <h2>
                加藤浩晃<small>{PROFILE_TITLE}</small>
              </h2>
              {PROFILE_600.slice(0, 2).map((p) => (
                <p key={p}>{p}</p>
              ))}
              <Link className="btn" href="/profile/">
                プロフィール・略歴をすべて見る →
              </Link>
            </div>
          </div>
        </section>

        {/* お問い合わせ */}
        <section className="sec contact" id="contact">
          <div className="wrap">
            <div className="ct">
              <div>
                <span className="chap-en">CONTACT</span>
                <h2>お問い合わせ</h2>
                <p>講演・取材・執筆・顧問など、お仕事のご相談をお受けしています。</p>
              </div>
              <div className="ct-kinds">
                {['講演', '取材', '執筆', '顧問', 'その他'].map((k) => (
                  <span key={k}>{k}</span>
                ))}
                <p className="ct-note">お問い合わせフォームは準備中です（送信先の設定が必要です）。</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
