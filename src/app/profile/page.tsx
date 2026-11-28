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

export default function ProfilePage() {
  const roles = site().gyosei_list;
  return (
    <>
      <Header />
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
