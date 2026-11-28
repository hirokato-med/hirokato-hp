import type { Metadata } from 'next';
import { Footer, Header } from '@/components/Chrome';
import { PROFILE_600, PROFILE_SECTIONS, PROFILE_TIMELINE, PROFILE_TITLE } from '@/content/profile';
import { base } from '@/lib';

export const metadata: Metadata = { title: 'プロフィール' };

export default function ProfilePage() {
  return (
    <>
      <Header />
      <main className="wrap page">
        <div className="prof-head">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${base}/img/site/1717662391.jpg`} alt="加藤浩晃" />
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
          {PROFILE_SECTIONS.map((s) => (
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
