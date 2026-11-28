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
        <link href="https://fonts.googleapis.com/css2?family=DotGothic16&family=Noto+Sans+JP:wght@400;500;700;800;900&family=Outfit:wght@300;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
