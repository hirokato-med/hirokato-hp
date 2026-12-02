'use client';

import { useEffect, useRef, useState } from 'react';

/** CREATIVE の遊び心：押すとはじける5色のドット、スクロールでたまる EXP、地面の「？」ブロック、歩くドットのロボット */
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
  const [exp, setExp] = useState(0);
  const [coins, setCoins] = useState(0);
  const [pop, setPop] = useState<number[]>([]);
  const layer = useRef<HTMLDivElement>(null);

  // スクロールで EXP がたまる
  useEffect(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      setExp(h > 0 ? Math.min(1, scrollY / h) : 0);
    };
    on();
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);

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

  const hit = () => {
    setCoins((c) => c + 1);
    const id = Date.now();
    setPop((p) => [...p, id]);
    setTimeout(() => setPop((p) => p.filter((x) => x !== id)), 800);
  };

  return (
    <>
      <div className="fx-layer" ref={layer} aria-hidden />
      <div className="exp" aria-hidden>
        <b>EXP</b>
        <span>
          <i style={{ width: `${Math.round(exp * 100)}%` }} />
        </span>
        <em>{exp >= 0.99 ? 'LEVEL UP!' : `${Math.round(exp * 100)}%`}</em>
      </div>
      <div className="qblock-wrap">
        <button type="button" className="qblock" onClick={hit} aria-label="？ブロックをたたく">
          ?
          {pop.map((id) => (
            <span key={id} className="qpop" aria-hidden>
              ★
            </span>
          ))}
        </button>
        {coins > 0 && <span className="qcount">★ × {coins}</span>}
      </div>
    </>
  );
}
