import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: { default: '加藤浩晃 オフィシャルサイト｜医師・医療戦略家', template: '%s｜加藤浩晃 オフィシャルサイト' },
  description: '医師・医療戦略家 加藤浩晃のオフィシャルサイト。医療4.0の提唱者。実績・著書・講演・メディア出演・プロフィール。',
  // 試作のあいだは検索エンジンに載せない
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* 本文は先に出してから差し替え（swap）。見出しの太字（900）は、別の字が一瞬見えないよう届くまで待つ（block） */}
        <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;700&family=Outfit:wght@500;600;700&display=swap" rel="stylesheet" />
        <link id="f900" href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@900&display=block" rel="stylesheet" />
        {/* トップの見出しは、太字の字がそろってから出す（別の字が一瞬見えないように。長くても2.5秒） */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var d=document.documentElement;d.classList.add('fl');var show=function(){d.classList.remove('fl')};setTimeout(show,2500);var go=function(){if(!document.fonts){show();return}document.fonts.load('900 58px "Noto Sans JP"','どんな未来を、つくるのか。').then(show,show)};var l=document.getElementById('f900');if(l&&l.sheet){go()}else if(l){l.addEventListener('load',go);l.addEventListener('error',show)}else{show()}})();`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
