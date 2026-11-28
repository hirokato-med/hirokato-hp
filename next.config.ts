import type { NextConfig } from 'next';

/** 静的書き出し（`next build` → `out/`）。独自ドメイン（iryo4.jp 等）でも GitHub Pages でも置ける */
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
};

export default nextConfig;
