'use client';

import { useEffect, useState } from 'react';

const C5 = ['#f06ba8', '#ffc400', '#00a8e8', '#9bd94a', '#f5a000'];

/**
 * CREATIVE 試作（/play2/）の動き：
 * 左下のゲーム画面風の表示（いま見ている欄の名前と、ページのどこまで来たかの5色ゲージ）と、
 * スクロールではねるように現れる作品。
 */
export function PopFx({ labels }: { labels: { id: string; en: string }[] }) {
  const [now, setNow] = useState(labels[0]?.en ?? '');
  const [prog, setProg] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      setProg(h > 0 ? Math.min(1, scrollY / h) : 0);
      let cur = labels[0]?.en ?? '';
      for (const l of labels) {
        const el = document.getElementById(l.id);
        if (el && el.getBoundingClientRect().top < innerHeight * 0.45) cur = l.en;
      }
      setNow(cur);
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, [labels]);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>('.pp-rv'));
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          const t = e.target as HTMLElement;
          t.classList.add('is-in');
          io.unobserve(t);
        }),
      { rootMargin: '0px 0px -10% 0px' },
    );
    els.forEach((el) => {
      el.classList.add('is-wait');
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const cells = 15;
  const on = Math.round(prog * cells);
  return (
    <div className="pp-hud" aria-hidden>
      <span className="pp-hud-now">
        <i>▶</i>
        {now}
      </span>
      <span className="pp-hud-bar">
        {Array.from({ length: cells }, (_, i) => (
          <b key={i} style={{ background: i < on ? C5[Math.floor((i / cells) * 5)] : undefined }} />
        ))}
      </span>
    </div>
  );
}
