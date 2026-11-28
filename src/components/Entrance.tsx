'use client';

import { useEffect, useState } from 'react';

/** 入口の画面：ブロックでできた「HIRO」。ところどころのブロックが6色に光る。「あそぶ」で中へ */
const FONT: Record<string, string[]> = {
  H: ['1001', '1001', '1001', '1111', '1001', '1001', '1001'],
  I: ['111', '010', '010', '010', '010', '010', '111'],
  R: ['1110', '1001', '1001', '1110', '1010', '1001', '1001'],
  O: ['0110', '1001', '1001', '1001', '1001', '1001', '0110'],
};
const WORD = 'HIRO';
const SIX = ['#35b4f4', '#00d6c9', '#5ccc78', '#f7ee00', '#ffbe00', '#ff1a1a'];

// 文字をつなげて1枚の格子にする
const ROWS = Array.from({ length: 7 }, (_, r) => WORD.split('').map((ch) => FONT[ch][r]).join('0'));
const CELLS = ROWS.flatMap((row, r) => row.split('').map((v, c) => ({ r, c, on: v === '1' }))).filter((x) => x.on);
// 周りに散らばる小さな四角（位置は固定）
const SPARKS = Array.from({ length: 26 }, (_, i) => ({ l: (i * 37) % 100, t: (i * 53 + 11) % 100, c: SIX[i % 6], d: (i * 0.37) % 3 }));

export function Entrance() {
  const [open, setOpen] = useState(true);
  const [lit, setLit] = useState<Record<number, string>>({});

  useEffect(() => {
    try {
      if (sessionStorage.getItem('creative-entered')) setOpen(false);
    } catch {}
  }, []);

  useEffect(() => {
    if (!open) return;
    const t = setInterval(() => {
      const next: Record<number, string> = {};
      for (let k = 0; k < 5; k++) next[Math.floor(Math.random() * CELLS.length)] = SIX[Math.floor(Math.random() * 6)];
      setLit(next);
    }, 500);
    return () => clearInterval(t);
  }, [open]);

  if (!open) return null;
  const enter = () => {
    try {
      sessionStorage.setItem('creative-entered', '1');
    } catch {}
    setOpen(false);
  };
  return (
    <div className="entrance" role="dialog" aria-label="CREATIVE の入口">
      {SPARKS.map((s, i) => (
        <i key={i} className="spark" style={{ left: `${s.l}%`, top: `${s.t}%`, background: s.c, animationDelay: `${s.d}s` }} />
      ))}
      <div className="ent-box">
        <div className="ent-logo" style={{ gridTemplateColumns: `repeat(${ROWS[0].length}, 1fr)` }} aria-label="HIRO">
          {CELLS.map((x, i) => (
            <span key={i} style={{ gridRow: x.r + 1, gridColumn: x.c + 1, background: lit[i] }} />
          ))}
        </div>
        <div className="ent-foot">
          <p>
            つくるのが
            <br />
            好きです。
            <small>HIRO KATO ─ CREATIVE</small>
          </p>
          <button type="button" onClick={enter} autoFocus>
            のぞいてみる <span aria-hidden>▶</span>
          </button>
        </div>
      </div>
    </div>
  );
}
