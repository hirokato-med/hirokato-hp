'use client';

import { useEffect, useState } from 'react';

export type Work = {
  src: string;
  w: number;
  h: number;
  t: string;
  /** 説明。段落ごとの配列でもよい（本人の文は手を入れない） */
  d?: string | string[];
  /** 小さな添え書き（年・素材など） */
  meta?: string;
  /** 外へのリンク（配信ページなど） */
  href?: string;
  hrefLabel?: string;
  /** 写真の中身を切らずに見せる（グッズの写真など） */
  contain?: boolean;
  /** 切らずに全体を見せ、余白は同じ画像をぼかして埋める（ゲームの画面など） */
  blur?: boolean;
};

/** 作品を小さめのカードで並べ、押すと大きく見られる */
/** justify：どの作品も切らずに、同じ行では同じ高さにそろえて並べる */
export function Gallery({ works, base, cols = 3, justify = false, num = false }: { works: Work[]; base: string; cols?: number; justify?: boolean; num?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen((i) => (i === null ? i : (i + 1) % works.length));
      if (e.key === 'ArrowLeft') setOpen((i) => (i === null ? i : (i + works.length - 1) % works.length));
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, works.length]);

  const w = open === null ? null : works[open];
  const paras = (d?: string | string[]) => (d ? (Array.isArray(d) ? d : [d]) : []);

  return (
    <>
      <ul className={`gl${justify ? ' gl-justify' : ''}`} style={{ '--cols': cols } as React.CSSProperties}>
        {works.map((x, i) => (
          <li key={x.src} style={justify ? ({ '--ar': x.w / x.h } as React.CSSProperties) : undefined}>
            <button type="button" className="gl-card" onClick={() => setOpen(i)} aria-label={`${x.t} を大きく見る`}>
              <span
                className={`gl-img${x.contain ? ' contain' : ''}${x.blur ? ' blur' : ''}`}
                style={x.blur ? ({ '--bg': `url("${base}${x.src}")` } as React.CSSProperties) : undefined}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${base}${x.src}`} alt="" width={x.w} height={x.h} loading="lazy" />
              </span>
              {num && <em className="gl-n">{String(i + 1).padStart(2, '0')}</em>}
              <b>{x.t}</b>
              {x.meta && <small>{x.meta}</small>}
            </button>
          </li>
        ))}
      </ul>
      {w && (
        <div className="lb" role="dialog" aria-modal="true" aria-label={w.t} onClick={() => setOpen(null)}>
          <figure onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${base}${w.src}`} alt={w.t} width={w.w} height={w.h} />
            <figcaption>
              <b>{w.t}</b>
              {w.meta && <small>{w.meta}</small>}
              {paras(w.d).map((p) => (
                <span key={p}>{p}</span>
              ))}
              {w.href && (
                <a href={w.href} className="lb-link">
                  {w.hrefLabel ?? '見る'} →
                </a>
              )}
            </figcaption>
            <button type="button" className="lb-x" onClick={() => setOpen(null)} aria-label="閉じる">
              ×
            </button>
            {works.length > 1 && (
              <div className="lb-nav">
                <button type="button" onClick={() => setOpen((open! + works.length - 1) % works.length)} aria-label="前の作品">
                  ◀
                </button>
                <button type="button" onClick={() => setOpen((open! + 1) % works.length)} aria-label="次の作品">
                  ▶
                </button>
              </div>
            )}
          </figure>
        </div>
      )}
    </>
  );
}
