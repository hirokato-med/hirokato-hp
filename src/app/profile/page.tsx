import type { Metadata } from 'next';
import { Footer, Header } from '@/components/Chrome';
import { PROFILE_600, PROFILE_SECTIONS, PROFILE_TIMELINE, PROFILE_TITLE } from '@/content/profile';
import { base, site } from '@/lib';

export const metadata: Metadata = { title: 'プロフィール' };

/** 「政策」と「政府アドバイザー」は一つにまとめて見せる（本人の指示 2026-11-28。中身は確定版のまま） */
const SECTIONS = PROFILE_SECTIONS.reduce<{ label: string; items: string[] }[]>((acc, s) => {
  if (s.label === '政策' || s.label === '政府アドバイザー') {
    const m = acc.find((x) => x.label === '政策・政府アドバイザー');
    if (m) m.items.push(...s.items);
    else acc.push({ label: '政策・政府アドバイザー', items: [...s.items] });
  } else acc.push(s);
  return acc;
}, []);

/**
 * 事業創造（本人と相談して決定 2026-12-14）。
 * 流れの5段は本人の図の言葉のまま。5つの道は「事業創出・事業共創・起業家育成・投資・制度設計」（本人の案 2026-12-22。前は「つくる・支える・育てる・投資する・ルールをつくる」）。
 * 出資は一般的な言い方だけにして、会社名は出さない（本人）。
 */
const FLOW = ['社会課題・技術・未来構想', '新しい価値の発見', '事業構想・ビジネスモデル', '事業化・実装', '事業成長・社会への普及'];
const PATHS: { v: string; t: string; d: string }[] = [
  { v: '事業創出', t: '自ら事業をつくる', d: '眼科手術器具の開発、眼科遠隔医療の事業化と事業譲渡、アイリス株式会社の共同創業と、日本初のAI新医療機器「nodoca」の実用化' },
  { v: '事業共創', t: '企業と新規事業をともにつくる', d: '大企業・自治体・スタートアップ100社以上、200以上の新規事業に伴走' },
  { v: '起業家育成', t: '起業家を育てる', d: 'ヘルスケアビジネス研究会（2017年〜）、デジタルハリウッド大学大学院、東京科学大学医学部の講義、著書『医療×起業』' },
  { v: '投資', t: '有望な事業に出資する', d: 'ヘルスケア領域のスタートアップへの出資を通じて、事業の成長を後押しする' },
  { v: '制度設計', t: '新しい産業が生まれる制度づくりに関わる', d: 'オンライン診療の保険点数化の提言、医療ベンチャー支援（MEDISO）や医療技術実用化総合促進事業につながる議論、政策提言' },
];

export default function ProfilePage() {
  const roles = site().gyosei_list;
  return (
    <>
      <Header alt="/en/#profile" />
      <main className="wrap page">
        <div className="prof-head">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${base}/img/kato-2026.webp`} alt="加藤浩晃" />
          <div>
            <span className="chap-en">PROFILE</span>
            <h1>
              加藤浩晃<small>Hiroaki Kato</small>
            </h1>
            <p className="ph-title">{PROFILE_TITLE}</p>
          </div>
        </div>
        <div className="prof-body">
          {PROFILE_600.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <section className="bc" aria-labelledby="bc-h">
          <h2 className="ph2" id="bc-h">
            事業創造<small>Business Creation</small>
          </h2>
          <p className="bc-lead">社会や顧客にとっての新しい価値を構想し、持続可能な事業として実現する。</p>
          <ol className="bc-flow">
            {FLOW.map((f, i) => (
              <li key={f} className={i === FLOW.length - 1 ? 'is-goal' : undefined}>
                {f}
              </li>
            ))}
          </ol>
          <h3 className="bc-h3">事業創造の5つの道</h3>
          <ol className="bc-paths">
            {PATHS.map((x, i) => (
              <li key={x.v}>
                <span className={`bc-v c${i}`}>{x.v}</span>
                <div>
                  <b>{x.t}</b>
                  <p>{x.d}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="bc-base">
            その土台にあるのは、医師としての20年の臨床、イノベーション研究、そして共著を含め50冊以上の著書です。
          </p>
        </section>

        <h2 className="ph2">主な役職・活動</h2>
        <div className="psec">
          {SECTIONS.map((s) => (
            <div key={s.label}>
              <b>{s.label}</b>
              <ul>
                {s.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <h2 className="ph2">公職・委員</h2>
        <ul className="roles">
          {roles.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>

        <h2 className="ph2">略歴</h2>
        <ol className="tl">
          {PROFILE_TIMELINE.map(([y, t]) => (
            <li key={y + t}>
              <span>{y}</span>
              <p>{t}</p>
            </li>
          ))}
        </ol>
      </main>
      <Footer />
    </>
  );
}
