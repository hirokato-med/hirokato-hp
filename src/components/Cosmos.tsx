'use client';

/**
 * CREATIVE の宇宙（2026-12。本人が「kuruma.space のような宇宙にしたい」と希望）。
 * 考え方だけを借りて、見た目はオリジナル：本人の5色のすき間ドットで描いた星と惑星、真ん中は6輪のドット。
 * ドラッグで宇宙を動かし、星を押すと作品が開く。作品の文は本人の文のまま（手を入れない）。
 */
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

export type CosmosItem = {
  id: string;
  cat: string;
  t: string;
  src?: string;
  w?: number;
  h?: number;
  d?: string | string[];
  meta?: string;
  href?: string;
  hrefLabel?: string;
  contain?: boolean;
};
export type CosmosGroup = { cat: string; name: string; color: string; at: [number, number]; offsets: [number, number][] };

const W = 2600;
const H = 1700;
const SUN: [number, number] = [W / 2, H / 2];

/** 決まった並びの乱数（毎回同じ星空にする） */
function rand(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}
const C5 = ['#f06ba8', '#ffc400', '#00a8e8', '#9bd94a', '#f5a000'];

/** 星（7×7マスのドット） */
const STAR = ['...#...', '...#...', '..###..', '#######', '..###..', '...#...', '...#...'];
function PixStar({ color, size = 28 }: { color: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 7 7" shapeRendering="crispEdges" aria-hidden>
      {STAR.flatMap((r, y) => r.split('').map((c, x) => (c === '#' ? <rect key={`${x}-${y}`} x={x + 0.08} y={y + 0.08} width="0.84" height="0.84" fill={x === 3 && y === 3 ? '#fff' : color} /> : null)))}
    </svg>
  );
}

/** すき間ドットの惑星（しま模様は5色） */
function PixPlanet({ r = 22, ring = false, palette = C5 }: { r?: number; ring?: boolean; palette?: string[] }) {
  const cells: ReactNode[] = [];
  const n = r * 2 + 1;
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const dx = x - r;
      const dy = y - r;
      if (dx * dx + dy * dy > r * r) continue;
      const band = Math.floor(((y + x * 0.25) / n) * palette.length * 1.6) % palette.length;
      const shade = dx + dy > r * 0.6 ? 0.55 : 1;
      cells.push(<rect key={`${x}-${y}`} x={x + 0.1} y={y + 0.1} width="0.8" height="0.8" fill={palette[band]} opacity={shade} />);
    }
  const ringCells: ReactNode[] = [];
  if (ring)
    for (let a = 0; a < 360; a += 3) {
      const rx = r * 1.75;
      const ry = r * 0.45;
      const x = Math.round(r + Math.cos((a * Math.PI) / 180) * rx);
      const y = Math.round(r + Math.sin((a * Math.PI) / 180) * ry - Math.cos((a * Math.PI) / 180) * r * 0.25);
      const behind = Math.sin((a * Math.PI) / 180) < 0 && Math.abs(x - r) < r;
      if (!behind) ringCells.push(<rect key={`r${a}`} x={x + 0.1} y={y + 0.1} width="0.8" height="0.8" fill="#ffffff" opacity="0.85" />);
    }
  const pad = ring ? Math.ceil(r * 0.8) : 0;
  return (
    <svg viewBox={`${-pad} ${-pad} ${n + pad * 2} ${n + pad * 2}`} width="100%" height="100%" shapeRendering="crispEdges" aria-hidden>
      {cells}
      {ringCells}
    </svg>
  );
}

export function Cosmos({ items, groups, center, children }: { items: CosmosItem[]; groups: CosmosGroup[]; center: ReactNode; children?: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [seen, setSeen] = useState<Set<string>>(new Set());
  const [toast, setToast] = useState<string | null>(null);
  const drag = useRef<{ sx: number; sy: number; ox: number; oy: number; moved: boolean } | null>(null);

  // 作品ごとの位置（星座の中心＋ずらし）
  const placed = useMemo(() => {
    const out: { item: CosmosItem; x: number; y: number; g: CosmosGroup }[] = [];
    for (const g of groups) {
      const list = items.filter((i) => i.cat === g.cat);
      list.forEach((item, k) => {
        const [ox, oy] = g.offsets[k % g.offsets.length];
        out.push({ item, x: g.at[0] + ox, y: g.at[1] + oy, g });
      });
    }
    return out;
  }, [items, groups]);

  // 背景の星（2層。遠い層はゆっくり動く）
  const far = useMemo(() => {
    const r = rand(7);
    return Array.from({ length: 160 }, () => ({ x: r() * 100, y: r() * 100, s: r() < 0.85 ? 2 : 3, c: r() < 0.75 ? '#ffffff' : C5[Math.floor(r() * 5)], o: 0.35 + r() * 0.5, d: r() * 4 }));
  }, []);
  const near = useMemo(() => {
    const r = rand(42);
    return Array.from({ length: 220 }, () => ({ x: r() * W, y: r() * H, s: r() < 0.7 ? 3 : 5, c: r() < 0.6 ? '#ffffff' : C5[Math.floor(r() * 5)], o: 0.4 + r() * 0.6, d: r() * 5 }));
  }, []);

  const clamp = useCallback((x: number, y: number) => {
    const el = box.current;
    if (!el) return { x, y };
    const vw = el.clientWidth;
    const vh = el.clientHeight;
    return { x: Math.min(0, Math.max(vw - W, x)), y: Math.min(0, Math.max(vh - H, y)) };
  }, []);

  // はじめは太陽を真ん中に
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const center0 = () => {
      const wide = el.clientWidth > 900;
      setPos(clamp(el.clientWidth * (wide ? 0.6 : 0.5) - SUN[0], el.clientHeight * (wide ? 0.56 : 0.58) - SUN[1]));
    };
    center0();
    try {
      const v = JSON.parse(localStorage.getItem('cosmos-seen') || '[]');
      if (Array.isArray(v)) setSeen(new Set(v));
    } catch {}
    const onR = () => setPos((p) => (p ? clamp(p.x, p.y) : p));
    addEventListener('resize', onR);
    return () => removeEventListener('resize', onR);
  }, [clamp]);

  const flyTo = useCallback(
    (x: number, y: number) => {
      const el = box.current;
      if (!el) return;
      setPos(clamp(el.clientWidth / 2 - x, el.clientHeight / 2 - y));
    },
    [clamp],
  );

  const visit = useCallback(
    (i: number) => {
      const p = placed[i];
      setOpen(i);
      setSeen((s) => {
        if (s.has(p.item.id)) return s;
        const n = new Set(s);
        n.add(p.item.id);
        try {
          localStorage.setItem('cosmos-seen', JSON.stringify([...n]));
        } catch {}
        setToast(`「${p.item.t.replace(/[≪≫]/g, '')}」の星を訪れました！`);
        setTimeout(() => setToast(null), 2600);
        return n;
      });
    },
    [placed],
  );

  // キーボード：開いているときは ← → Esc、閉じているときは矢印で宇宙を動かす
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (open !== null) {
        if (e.key === 'Escape') setOpen(null);
        if (e.key === 'ArrowRight') visit((open + 1) % placed.length);
        if (e.key === 'ArrowLeft') visit((open + placed.length - 1) % placed.length);
      }
    };
    addEventListener('keydown', onKey);
    if (open !== null) document.body.style.overflow = 'hidden';
    return () => {
      removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, placed.length, visit]);

  const onDown = (e: React.PointerEvent) => {
    if (!pos) return;
    drag.current = { sx: e.clientX, sy: e.clientY, ox: pos.x, oy: pos.y, moved: false };
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.sx;
    const dy = e.clientY - d.sy;
    if (!d.moved && Math.hypot(dx, dy) > 6) {
      d.moved = true;
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    }
    if (d.moved) setPos(clamp(d.ox + dx, d.oy + dy));
  };
  const onUp = () => {
    setTimeout(() => (drag.current = null), 0);
  };
  const onBoxKey = (e: React.KeyboardEvent) => {
    if (!pos) return;
    const step = 80;
    const m: Record<string, [number, number]> = { ArrowLeft: [step, 0], ArrowRight: [-step, 0], ArrowUp: [0, step], ArrowDown: [0, -step] };
    const v = m[e.key];
    if (v && e.target === e.currentTarget) {
      e.preventDefault();
      setPos(clamp(pos.x + v[0], pos.y + v[1]));
    }
  };
  const lucky = () => {
    const i = Math.floor(Math.random() * placed.length);
    flyTo(placed[i].x, placed[i].y);
    setTimeout(() => visit(i), 650);
  };

  const cur = open !== null ? placed[open] : null;
  const total = placed.length;
  const got = placed.filter((p) => seen.has(p.item.id)).length;

  return (
    <section className="cos" aria-label="CREATIVE の宇宙">
      <div
        ref={box}
        className={`cos-view${drag.current?.moved ? ' is-drag' : ''}`}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onKeyDown={onBoxKey}
        tabIndex={0}
        aria-label="宇宙の地図。矢印キーで動かせます"
      >
        <div className="cos-far" style={pos ? { transform: `translate3d(${pos.x * 0.25}px, ${pos.y * 0.25}px, 0)` } : undefined} aria-hidden>
          {far.map((s, i) => (
            <i key={i} style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s, background: s.c, opacity: s.o, animationDelay: `${s.d}s` }} />
          ))}
        </div>
        <div className={`cos-world${pos ? '' : ' is-hidden'}`} style={pos ? { transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`, width: W, height: H } : { width: W, height: H }}>
          <div className="cos-neb" aria-hidden />
          {near.map((s, i) => (
            <i key={i} className="cos-dot" style={{ left: s.x, top: s.y, width: s.s, height: s.s, background: s.c, opacity: s.o, animationDelay: `${s.d}s` }} aria-hidden />
          ))}
          <svg className="cos-lines" width={W} height={H} aria-hidden>
            {groups.map((g) => {
              const pts = placed.filter((p) => p.g.cat === g.cat);
              return (
                <g key={g.cat} stroke={g.color} strokeWidth="2" strokeDasharray="2 8" opacity="0.7">
                  <line x1={SUN[0]} y1={SUN[1]} x2={pts[0]?.x} y2={pts[0]?.y} stroke="#ffffff" opacity="0.18" />
                  {pts.slice(1).map((p, k) => (
                    <line key={k} x1={pts[k].x} y1={pts[k].y} x2={p.x} y2={p.y} />
                  ))}
                </g>
              );
            })}
          </svg>
          <div className="cos-planet p1" aria-hidden>
            <PixPlanet r={26} ring palette={['#00a8e8', '#9bd94a', '#00a8e8', '#5f7cff']} />
          </div>
          <div className="cos-planet p2" aria-hidden>
            <PixPlanet r={14} palette={['#f06ba8', '#f5a000', '#ffc400']} />
          </div>
          <div className="cos-planet p3" aria-hidden>
            <PixPlanet r={9} palette={['#9bd94a', '#ffc400']} />
          </div>
          <div className="cos-sun" style={{ left: SUN[0], top: SUN[1] }}>
            <div className="cos-sun-glow" aria-hidden />
            {center}
            <span>加藤浩晃</span>
          </div>
          {groups.map((g) => (
            <span key={g.cat} className="cos-gname" style={{ left: g.at[0] + (g.offsets.length > 1 ? 0 : 0), top: g.at[1] - (g.offsets.some(([, y]) => y < -60) ? 160 : 70), color: g.color }}>
              {g.name}
            </span>
          ))}
          {placed.map((p, i) => (
            <button
              key={p.item.id}
              type="button"
              className={`cos-star${seen.has(p.item.id) ? ' is-seen' : ''}`}
              style={{ left: p.x, top: p.y, '--sc': p.g.color, animationDelay: `${(i % 5) * 0.6}s` } as React.CSSProperties}
              onClick={() => {
                if (drag.current?.moved) return;
                visit(i);
              }}
            >
              <PixStar color={p.g.color} />
              <span>{p.item.t}</span>
            </button>
          ))}
        </div>

        {/* 画面に重ねる文字とボタン */}
        <div className="cos-ui">{children}</div>
        <div className="cos-count" aria-live="polite">
          訪れた星 <b>{got}</b> / {total}
        </div>
        <div className="cos-tools">
          <button type="button" onClick={() => flyTo(SUN[0], SUN[1])}>
            太陽へもどる
          </button>
          <button type="button" onClick={lucky}>
            ランダムな星へ
          </button>
        </div>
        <p className="cos-hint">ドラッグで宇宙を動かせます。星を押すと、作品が見られます。</p>
        <p className="cos-hint-sp">指で宇宙を動かして、星をさがしてみてください。</p>
        <a className="cos-down" href="#dotart">
          作品の一覧へ ↓
        </a>
        {toast && <div className="cos-toast">{toast}</div>}
      </div>

      {cur && (
        <div className="cos-modal" role="dialog" aria-modal="true" aria-label={cur.item.t} onClick={() => setOpen(null)}>
          <div className="cos-card" onClick={(e) => e.stopPropagation()} style={{ '--sc': cur.g.color } as React.CSSProperties}>
            <button type="button" className="cos-x" onClick={() => setOpen(null)} aria-label="とじる">
              ×
            </button>
            <span className="cos-cat">{cur.g.name}</span>
            {cur.item.src && (
              <div className={`cos-img${cur.item.contain ? ' contain' : ''}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={cur.item.src} alt={cur.item.t} width={cur.item.w} height={cur.item.h} />
              </div>
            )}
            <h3>{cur.item.t}</h3>
            {cur.item.meta && <p className="cos-meta">{cur.item.meta}</p>}
            {(Array.isArray(cur.item.d) ? cur.item.d : cur.item.d ? [cur.item.d] : []).map((t) => (
              <p key={t}>{t}</p>
            ))}
            {cur.item.href && (
              <a className="cos-link" href={cur.item.href}>
                {cur.item.hrefLabel ?? '見る'} →
              </a>
            )}
            <div className="cos-nav">
              <button type="button" onClick={() => visit((open! + total - 1) % total)}>
                ← 前の星
              </button>
              <button type="button" onClick={() => visit((open! + 1) % total)}>
                次の星 →
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
