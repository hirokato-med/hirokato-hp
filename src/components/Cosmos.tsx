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

type Cam = { x: number; y: number; z: number };
type Spark = { x: number; y: number; vx: number; vy: number; life: number; max: number; c: string; s: number; g: number };
type Ring = { x: number; y: number; r: number; life: number; c: string };
type Shoot = { x: number; y: number; vx: number; vy: number; c: string };
type Streak = { a: number; r: number; v: number; c: string; w: number };

const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];

export function Cosmos({ items, groups, center, children }: { items: CosmosItem[]; groups: CosmosGroup[]; center: ReactNode; children?: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const worldEl = useRef<HTMLDivElement>(null);
  const farEl = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const [live, setLive] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const [seen, setSeen] = useState<Set<string>>(new Set());
  const [toast, setToast] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);

  // カメラ（今の位置 cam と、向かう先 tgt。毎フレーム近づける）
  const cam = useRef<Cam>({ x: 0, y: 0, z: 1 });
  const tgt = useRef<Cam>({ x: 0, y: 0, z: 1 });
  const vel = useRef({ x: 0, y: 0 });
  const ease = useRef(0.12);
  const mouse = useRef({ x: 0, y: 0, sx: 0, sy: 0 });
  const calm = useRef(false);
  const fx = useRef({ sparks: [] as Spark[], rings: [] as Ring[], shoots: [] as Shoot[], streaks: [] as Streak[], warp0: 0, warpDur: 0, nextShoot: 0 });
  const drag = useRef<{ sx: number; sy: number; ox: number; oy: number; moved: boolean; lx: number; ly: number; lt: number; vx: number; vy: number } | null>(null);
  const timers = useRef<number[]>([]);
  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));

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

  /** 宇宙が画面の外に出ないように（小さく見るときは真ん中に） */
  const fit = useCallback((x: number, y: number, z: number): Cam => {
    const el = box.current;
    if (!el) return { x, y, z };
    const vw = el.clientWidth;
    const vh = el.clientHeight;
    const ww = W * z;
    const hh = H * z;
    return {
      x: ww <= vw ? (vw - ww) / 2 : Math.min(0, Math.max(vw - ww, x)),
      y: hh <= vh ? (vh - hh) / 2 : Math.min(0, Math.max(vh - hh, y)),
      z,
    };
  }, []);
  /** 宇宙の点 (wx, wy) を、画面の (fx, fy) の割合の位置に、倍率 z で見る */
  const look = useCallback(
    (wx: number, wy: number, z: number, fxr = 0.5, fyr = 0.5): Cam => {
      const el = box.current;
      if (!el) return { x: 0, y: 0, z };
      return fit(el.clientWidth * fxr - wx * z, el.clientHeight * fyr - wy * z, z);
    },
    [fit],
  );
  const home = useCallback(() => {
    const wide = (box.current?.clientWidth ?? 0) > 900;
    return look(SUN[0], SUN[1], 1, wide ? 0.6 : 0.5, wide ? 0.56 : 0.58);
  }, [look]);
  const zoomIn = () => ((box.current?.clientWidth ?? 0) > 760 ? 1.7 : 1.35);

  /** ワープ（線が中心から飛び出す） */
  const warp = (ms: number, n: number) => {
    const f = fx.current;
    f.warp0 = performance.now();
    f.warpDur = ms;
    f.streaks = Array.from({ length: n }, () => ({ a: Math.random() * Math.PI * 2, r: Math.random() * 260, v: 0.6 + Math.random() * 1.6, c: Math.random() < 0.45 ? '#ffffff' : pick(C5), w: Math.random() < 0.8 ? 2 : 3 }));
  };
  /** 5色のドットがはじける */
  const burst = (x: number, y: number, n: number, color?: string, power = 1) => {
    if (calm.current) return;
    const f = fx.current;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = (1.5 + Math.random() * 5.5) * power;
      const max = 35 + Math.random() * 35;
      f.sparks.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: max, max, c: color && Math.random() < 0.5 ? color : pick(C5), s: Math.random() < 0.7 ? 4 : 6, g: 0.06 });
    }
    f.rings.push({ x, y, r: 8, life: 1, c: color ?? '#ffffff' });
  };
  const screenOf = (wx: number, wy: number) => ({ x: cam.current.x + wx * cam.current.z, y: cam.current.y + wy * cam.current.z });

  // はじまり：ワープ → 遠くから太陽へ近づく → 星が次々に灯る
  useEffect(() => {
    calm.current = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const h = home();
    if (calm.current) {
      cam.current = { ...h };
      tgt.current = { ...h };
      setReady(true);
      setLive(true);
    } else {
      const s = look(SUN[0], SUN[1], 0.32);
      cam.current = { ...s };
      tgt.current = { ...s };
      warp(1500, 360);
      later(() => {
        setReady(true);
        ease.current = 0.035;
        tgt.current = home();
      }, 950);
      later(() => setLive(true), 1500);
      later(() => (ease.current = 0.1), 3600);
    }
    try {
      const v = JSON.parse(localStorage.getItem('cosmos-seen') || '[]');
      if (Array.isArray(v)) setSeen(new Set(v));
    } catch {}
    const onR = () => {
      const t = tgt.current;
      tgt.current = fit(t.x, t.y, t.z);
      const c = cv.current;
      const el = box.current;
      if (c && el) {
        const dpr = Math.min(2, devicePixelRatio || 1);
        c.width = el.clientWidth * dpr;
        c.height = el.clientHeight * dpr;
      }
    };
    onR();
    addEventListener('resize', onR);
    const ts = timers.current;
    return () => {
      removeEventListener('resize', onR);
      ts.forEach(clearTimeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 毎フレームの動き（カメラ・視差・流れ星・きらめき）
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let raf = 0;
    let visible = true;
    let last = performance.now();
    const tick = (now: number) => {
      raf = 0;
      if (!visible) return;
      const dt = Math.min(3, (now - last) / 16.67);
      last = now;
      const c = cam.current;
      const t = tgt.current;
      const v = vel.current;
      const d = drag.current;
      // 手をはなした後の慣性
      if (!d?.moved && Math.abs(v.x) + Math.abs(v.y) > 0.15) {
        const n = fit(t.x + v.x * dt, t.y + v.y * dt, t.z);
        if (Math.abs(n.x - (t.x + v.x * dt)) > 0.5) v.x *= -0.35;
        if (Math.abs(n.y - (t.y + v.y * dt)) > 0.5) v.y *= -0.35;
        t.x = n.x;
        t.y = n.y;
        const fr = Math.pow(0.945, dt);
        v.x *= fr;
        v.y *= fr;
      }
      const k = d?.moved ? 1 : 1 - Math.pow(1 - ease.current, dt);
      c.x += (t.x - c.x) * k;
      c.y += (t.y - c.y) * k;
      c.z += (t.z - c.z) * k;
      const m = mouse.current;
      m.sx += (m.x - m.sx) * 0.06 * dt;
      m.sy += (m.y - m.sy) * 0.06 * dt;
      const px = calm.current ? 0 : m.sx;
      const py = calm.current ? 0 : m.sy;
      if (worldEl.current) worldEl.current.style.transform = `translate3d(${c.x - px * 22}px, ${c.y - py * 22}px, 0) scale(${c.z})`;
      if (farEl.current) farEl.current.style.transform = `translate3d(${c.x * 0.25 - px * 60}px, ${c.y * 0.25 - py * 60}px, 0) scale(${0.8 + c.z * 0.2})`;
      el.style.setProperty('--mx', px.toFixed(3));
      el.style.setProperty('--my', py.toFixed(3));
      draw(now, dt);
      raf = requestAnimationFrame(tick);
    };

    const draw = (now: number, dt: number) => {
      const cnv = cv.current;
      const ctx = cnv?.getContext('2d');
      if (!cnv || !ctx) return;
      const dpr = cnv.width / Math.max(1, el.clientWidth);
      const vw = el.clientWidth;
      const vh = el.clientHeight;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, vw, vh);
      if (calm.current) return;
      const f = fx.current;

      // ワープ
      const wp = (now - f.warp0) / (f.warpDur || 1);
      if (wp >= 0 && wp < 1) {
        const cx = vw / 2;
        const cy = vh / 2;
        const sp = Math.sin(Math.min(1, wp * 1.25) * Math.PI) * 34 + 2;
        const fade = wp > 0.75 ? 1 - (wp - 0.75) / 0.25 : 1;
        const maxR = Math.hypot(vw, vh) / 2 + 40;
        for (const s of f.streaks) {
          const r0 = s.r;
          s.r += s.v * sp * dt * (0.25 + s.r / 240);
          if (s.r > maxR) {
            s.r = Math.random() * 60;
            continue;
          }
          const ca = Math.cos(s.a);
          const sa = Math.sin(s.a);
          ctx.globalAlpha = Math.min(1, s.r / 160) * fade;
          ctx.strokeStyle = s.c;
          ctx.lineWidth = s.w;
          ctx.beginPath();
          ctx.moveTo(cx + ca * Math.max(0, r0 - sp * 3), cy + sa * Math.max(0, r0 - sp * 3));
          ctx.lineTo(cx + ca * s.r, cy + sa * s.r);
          ctx.stroke();
        }
        // 抜ける瞬間の光
        if (wp > 0.55 && wp < 0.9) {
          const a = 1 - Math.abs(wp - 0.68) / 0.22;
          const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(vw, vh) * 0.7);
          g.addColorStop(0, `rgba(255,255,255,${0.55 * a})`);
          g.addColorStop(0.4, `rgba(255,196,0,${0.12 * a})`);
          g.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.globalAlpha = 1;
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, vw, vh);
        }
      }

      // 流れ星（ドットの尾）
      if (now > f.nextShoot) {
        if (f.nextShoot) {
          const left = Math.random() < 0.5;
          f.shoots.push({ x: left ? Math.random() * vw * 0.6 : vw * 0.4 + Math.random() * vw * 0.7, y: -20 + Math.random() * vh * 0.3, vx: (left ? 1 : -1) * (7 + Math.random() * 5), vy: 3 + Math.random() * 3, c: pick(C5) });
        }
        f.nextShoot = now + 1400 + Math.random() * 2600;
      }
      f.shoots = f.shoots.filter((s) => s.x > -200 && s.x < vw + 200 && s.y < vh + 200);
      for (const s of f.shoots) {
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        for (let i = 0; i < 18; i++) {
          const q = 4;
          const x = Math.round((s.x - s.vx * i * 0.9) / q) * q;
          const y = Math.round((s.y - s.vy * i * 0.9) / q) * q;
          const sz = i === 0 ? 6 : Math.max(2, 5 - i * 0.2);
          ctx.globalAlpha = Math.max(0, 1 - i / 18);
          ctx.fillStyle = i < 2 ? '#ffffff' : s.c;
          ctx.fillRect(x - sz / 2, y - sz / 2, sz, sz);
        }
      }

      // はじけるドット
      f.sparks = f.sparks.filter((s) => s.life > 0);
      if (f.sparks.length > 500) f.sparks.splice(0, f.sparks.length - 500);
      for (const s of f.sparks) {
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.vx *= Math.pow(0.95, dt);
        s.vy = s.vy * Math.pow(0.95, dt) + s.g * dt;
        s.life -= dt;
        ctx.globalAlpha = Math.max(0, s.life / s.max);
        ctx.fillStyle = s.c;
        ctx.fillRect(Math.round(s.x) - s.s / 2, Math.round(s.y) - s.s / 2, s.s, s.s);
      }
      // 四角い波紋
      f.rings = f.rings.filter((r) => r.life > 0);
      for (const r of f.rings) {
        r.r += 4.5 * dt;
        r.life -= 0.035 * dt;
        ctx.globalAlpha = Math.max(0, r.life);
        ctx.strokeStyle = r.c;
        ctx.lineWidth = 3;
        ctx.setLineDash([6, 6]);
        ctx.strokeRect(r.x - r.r, r.y - r.r, r.r * 2, r.r * 2);
        ctx.setLineDash([]);
      }
      ctx.globalAlpha = 1;
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    });
    io.observe(el);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [fit]);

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
        window.setTimeout(() => setToast(null), 2600);
        return n;
      });
    },
    [placed],
  );

  /** 星へ飛んで、ぐっと近づいてから開く */
  const dive = (i: number, delay = 560) => {
    const p = placed[i];
    const s = screenOf(p.x, p.y);
    burst(s.x, s.y, 46, p.g.color, 1.2);
    vel.current = { x: 0, y: 0 };
    if (calm.current) {
      tgt.current = look(p.x, p.y, 1);
      visit(i);
      return;
    }
    ease.current = 0.09;
    tgt.current = look(p.x, p.y, zoomIn());
    later(() => visit(i), delay);
  };
  /** 開いたまま前後の星へ（うしろのカメラもついていく） */
  const step = (i: number) => {
    const p = placed[i];
    tgt.current = look(p.x, p.y, calm.current ? 1 : zoomIn());
    visit(i);
  };
  const close = () => {
    setOpen(null);
    const el = box.current;
    const t = tgt.current;
    if (!el) return;
    ease.current = 0.07;
    const wx = (el.clientWidth / 2 - t.x) / t.z;
    const wy = (el.clientHeight / 2 - t.y) / t.z;
    tgt.current = look(wx, wy, 1);
  };

  // キーボード：開いているときは ← → Esc
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (open !== null) {
        if (e.key === 'Escape') close();
        if (e.key === 'ArrowRight') step((open + 1) % placed.length);
        if (e.key === 'ArrowLeft') step((open + placed.length - 1) % placed.length);
      }
    };
    addEventListener('keydown', onKey);
    if (open !== null) document.body.style.overflow = 'hidden';
    return () => {
      removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, placed.length]);

  const onDown = (e: React.PointerEvent) => {
    const t = tgt.current;
    vel.current = { x: 0, y: 0 };
    drag.current = { sx: e.clientX, sy: e.clientY, ox: t.x, oy: t.y, moved: false, lx: e.clientX, ly: e.clientY, lt: performance.now(), vx: 0, vy: 0 };
  };
  const onMove = (e: React.PointerEvent) => {
    const el = box.current;
    if (el) {
      const r = el.getBoundingClientRect();
      mouse.current.x = (e.clientX - r.left) / r.width - 0.5;
      mouse.current.y = (e.clientY - r.top) / r.height - 0.5;
      // カーソルのあとに、5色のきらめき
      if (!calm.current && e.pointerType === 'mouse' && Math.random() < 0.55) {
        const max = 26 + Math.random() * 22;
        fx.current.sparks.push({ x: e.clientX - r.left, y: e.clientY - r.top, vx: (Math.random() - 0.5) * 1.6, vy: (Math.random() - 0.5) * 1.6 - 0.4, life: max, max, c: pick(C5), s: Math.random() < 0.6 ? 3 : 5, g: 0.03 });
      }
    }
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.sx;
    const dy = e.clientY - d.sy;
    if (!d.moved && Math.hypot(dx, dy) > 6) {
      d.moved = true;
      setDragging(true);
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    }
    if (d.moved) {
      const now = performance.now();
      const ms = Math.max(1, now - d.lt);
      d.vx = d.vx * 0.5 + (((e.clientX - d.lx) / ms) * 16.67) * 0.5;
      d.vy = d.vy * 0.5 + (((e.clientY - d.ly) / ms) * 16.67) * 0.5;
      d.lx = e.clientX;
      d.ly = e.clientY;
      d.lt = now;
      const n = fit(d.ox + dx, d.oy + dy, tgt.current.z);
      tgt.current = n;
    }
  };
  const onUp = () => {
    const d = drag.current;
    if (d?.moved && !calm.current && performance.now() - d.lt < 90) {
      const cap = (v: number) => Math.max(-70, Math.min(70, v));
      vel.current = { x: cap(d.vx), y: cap(d.vy) };
    }
    setDragging(false);
    window.setTimeout(() => (drag.current = null), 0);
  };
  const onBoxKey = (e: React.KeyboardEvent) => {
    const st = 120;
    const m: Record<string, [number, number]> = { ArrowLeft: [st, 0], ArrowRight: [-st, 0], ArrowUp: [0, st], ArrowDown: [0, -st] };
    const v = m[e.key];
    if (v && e.target === e.currentTarget) {
      e.preventDefault();
      const t = tgt.current;
      tgt.current = fit(t.x + v[0], t.y + v[1], t.z);
    }
  };
  /** ランダムな星へ：いったん引いて、ワープして、飛びこむ */
  const lucky = () => {
    const i = Math.floor(Math.random() * placed.length);
    if (calm.current) return dive(i);
    const p = placed[i];
    vel.current = { x: 0, y: 0 };
    warp(1100, 200);
    ease.current = 0.08;
    tgt.current = look(SUN[0], SUN[1], 0.45);
    later(() => {
      ease.current = 0.07;
      tgt.current = look(p.x, p.y, zoomIn());
    }, 420);
    later(() => {
      const s = screenOf(p.x, p.y);
      burst(s.x, s.y, 50, p.g.color, 1.3);
      visit(i);
    }, 1250);
  };
  const goHome = () => {
    vel.current = { x: 0, y: 0 };
    ease.current = 0.06;
    tgt.current = home();
    later(() => {
      const s = screenOf(SUN[0], SUN[1]);
      burst(s.x, s.y, 30, '#ffc400');
    }, 700);
  };

  const cur = open !== null ? placed[open] : null;
  const total = placed.length;
  const got = placed.filter((p) => seen.has(p.item.id)).length;

  return (
    <section className={`cos${ready ? ' is-ready' : ''}${live ? ' is-live' : ''}`} aria-label="CREATIVE の宇宙">
      <div
        ref={box}
        className={`cos-view${dragging ? ' is-drag' : ''}`}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onPointerLeave={() => {
          mouse.current.x = 0;
          mouse.current.y = 0;
        }}
        onKeyDown={onBoxKey}
        onScroll={(e) => {
          // 星にフォーカスが移ったときに、箱ごとずれないように（カメラで追いかける）
          const t = e.currentTarget;
          t.scrollLeft = 0;
          t.scrollTop = 0;
        }}
        tabIndex={0}
        aria-label="宇宙の地図。矢印キーで動かせます"
      >
        <div className="cos-far" ref={farEl} aria-hidden>
          {far.map((s, i) => (
            <i key={i} style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s, background: s.c, opacity: s.o, animationDelay: `${s.d}s` }} />
          ))}
        </div>
        <div className="cos-world" ref={worldEl} style={{ width: W, height: H }}>
          <div className="cos-neb" aria-hidden />
          {near.map((s, i) => (
            <i key={i} className="cos-dot" style={{ left: s.x, top: s.y, width: s.s, height: s.s, background: s.c, opacity: s.o, animationDelay: `${s.d}s` }} aria-hidden />
          ))}
          <svg className="cos-lines" width={W} height={H} aria-hidden>
            {groups.map((g) => {
              const pts = placed.filter((p) => p.g.cat === g.cat);
              return (
                <g key={g.cat} stroke={g.color} strokeWidth="2" strokeDasharray="2 8" opacity="0.7">
                  <line x1={SUN[0]} y1={SUN[1]} x2={pts[0]?.x} y2={pts[0]?.y} stroke="#ffffff" opacity="0.22" />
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
            <div className="cos-orbit o1" aria-hidden>
              {C5.map((c, k) => (
                <i key={c} style={{ background: c, '--k': k } as React.CSSProperties} />
              ))}
            </div>
            <div className="cos-orbit o2" aria-hidden>
              {C5.map((c, k) => (
                <i key={c} style={{ background: c, '--k': k } as React.CSSProperties} />
              ))}
            </div>
            {center}
            <span>加藤浩晃</span>
          </div>
          {groups.map((g, k) => (
            <span key={g.cat} className="cos-gname" style={{ left: g.at[0], top: g.at[1] - (g.offsets.some(([, y]) => y < -60) ? 160 : 70), color: g.color, '--dl': `${0.5 + k * 0.15}s` } as React.CSSProperties}>
              {g.name}
            </span>
          ))}
          {placed.map((p, i) => (
            <button
              key={p.item.id}
              type="button"
              className={`cos-star${seen.has(p.item.id) ? ' is-seen' : ''}`}
              style={{ left: p.x, top: p.y, '--sc': p.g.color, '--dl': `${i * 0.08}s`, animationDelay: `${(i % 5) * 0.6}s` } as React.CSSProperties}
              onPointerEnter={(e) => {
                if (e.pointerType !== 'mouse') return;
                const s = screenOf(p.x, p.y);
                burst(s.x, s.y, 10, p.g.color, 0.5);
              }}
              onFocus={() => {
                tgt.current = look(p.x, p.y, tgt.current.z);
              }}
              onClick={() => {
                if (drag.current?.moved) return;
                dive(i);
              }}
            >
              <PixStar color={p.g.color} />
              <span>{p.item.t}</span>
            </button>
          ))}
        </div>
        <canvas className="cos-fx" ref={cv} aria-hidden />

        {/* 画面に重ねる文字とボタン */}
        <div className="cos-ui">{children}</div>
        <div className="cos-count" aria-live="polite">
          訪れた星 <b key={got}>{got}</b> / {total}
        </div>
        <div className="cos-tools">
          <button type="button" onClick={goHome}>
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
        <div className="cos-modal" role="dialog" aria-modal="true" aria-label={cur.item.t} onClick={close}>
          <div key={open} className="cos-card" onClick={(e) => e.stopPropagation()} style={{ '--sc': cur.g.color } as React.CSSProperties}>
            <button type="button" className="cos-x" onClick={close} aria-label="とじる">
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
              <button type="button" onClick={() => step((open! + total - 1) % total)}>
                ← 前の星
              </button>
              <button type="button" onClick={() => step((open! + 1) % total)}>
                次の星 →
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
