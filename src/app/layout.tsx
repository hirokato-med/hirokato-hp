import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: { default: '加藤浩晃 オフィシャルサイト｜医師事業家・MBA', template: '%s｜加藤浩晃 オフィシャルサイト' },
  description: '医師事業家・MBA 加藤浩晃のオフィシャルサイト。医療4.0の提唱者。実績・著書・講演・メディア出演・プロフィール。',
  // 試作のあいだは検索エンジンに載せない
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* フォントの読み込みを待たずに画面を先に描く（届いたら差し替わる）。見出しは globals.css に埋め込んだ字で最初から出る */}
        <link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;700;900&family=Outfit:wght@500;600;700&display=swap" />
        <script dangerouslySetInnerHTML={{ __html: "(function(){var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;700;900&family=Outfit:wght@500;600;700&display=swap';document.head.appendChild(l)})();" }} />
        <noscript>
          <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;700;900&family=Outfit:wght@500;600;700&display=swap" rel="stylesheet" />
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
