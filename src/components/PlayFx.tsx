'use client';

import { useEffect, useRef, useState } from 'react';

/** CREATIVE の遊び心：押すとはじける5色のドットと、作品ガチャ */
const C5 = ['#f06ba8', '#ffc400', '#00a8e8', '#9bd94a', '#f5a000'];

/** ガチャ：作品をひとつ選んで、大きく開く */
export function Gacha() {
  const [spin, setSpin] = useState(false);
  const go = () => {
    if (spin) return;
    const cards = Array.from(document.querySelectorAll<HTMLElement>('.gl-card, .songs a'));
    if (!cards.length) return;
    setSpin(true);
    const pick = cards[Math.floor(Math.random() * cards.length)];
    setTimeout(() => {
      pick.scrollIntoView({ behavior: 'smooth', block: 'center' });
      pick.classList.add('picked');
      setTimeout(() => {
        pick.classList.remove('picked');
        if (pick.tagName === 'BUTTON') pick.click();
        setSpin(false);
      }, 900);
    }, 700);
  };
  return (
    <button type="button" className={`gacha${spin ? ' is-spin' : ''}`} onClick={go}>
      <span className="g-ball" aria-hidden />
      {spin ? 'ガラガラ…' : '作品ガチャをまわす'}
    </button>
  );
}

export function PlayFx() {
  const layer = useRef<HTMLDivElement>(null);

  // どこを押しても、5色のドットがはじける
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const on = (e: PointerEvent) => {
      const el = layer.current;
      if (!el) return;
      for (let i = 0; i < 12; i++) {
        const d = document.createElement('i');
        const a = (Math.PI * 2 * i) / 12 + Math.random() * 0.4;
        const r = 40 + Math.random() * 50;
        d.style.left = `${e.clientX}px`;
        d.style.top = `${e.clientY}px`;
        d.style.background = C5[i % 5];
        d.style.setProperty('--dx', `${Math.cos(a) * r}px`);
        d.style.setProperty('--dy', `${Math.sin(a) * r}px`);
        el.appendChild(d);
        setTimeout(() => d.remove(), 700);
      }
    };
    addEventListener('pointerdown', on);
    return () => removeEventListener('pointerdown', on);
  }, []);

  // 宇宙の下の作品は、スクロールで次々に現れる
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>('.cv-space .cv-sec :is(.cv-head, .gl-card, .songs li, .st-card, .c-note)'));
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          const t = e.target as HTMLElement;
          t.classList.add('rv-in');
          io.unobserve(t);
          // 出おわったら外して、もとのホバーの動きにもどす
          setTimeout(() => t.classList.remove('rv', 'rv-in'), 1500);
        }),
      { rootMargin: '0px 0px -8% 0px' },
    );
    els.forEach((el) => {
      const sib = el.parentElement ? Array.from(el.parentElement.children).indexOf(el) : 0;
      el.style.setProperty('--rd', `${Math.min(sib % 6, 5) * 0.08}s`);
      el.classList.add('rv');
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return <div className="fx-layer" ref={layer} aria-hidden />;
}
