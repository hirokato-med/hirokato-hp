/**
 * CREATIVE の島：ブロック（ボクセル）を斜め上から見た絵。ビルドのときに SVG を組み立てる。
 * 4つの建物が4つのステージ（音楽・ゲーム・ドット絵とグッズ・ハンカチと服）。押すとそのステージへ。
 */
type V = { x: number; y: number; z: number; c: string };

const S = 20; // ブロックの大きさ
const CX = 0.866 * S;
const CY = 0.5 * S;
const P = (x: number, y: number, z: number) => `${((x - y) * CX).toFixed(1)},${((x + y) * CY - z * S).toFixed(1)}`;

function shade(hex: string, k: number) {
  const n = parseInt(hex.slice(1), 16);
  const f = (v: number) => Math.max(0, Math.min(255, Math.round(v * k)));
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
}

const N = 18; // 島の広さ
const GRASS = ['#6fd38a', '#62c97e'];
const DIRT = '#c98a4b';
const PATH = '#efe3c6';
const WATER = '#6cc8f5';

export const BUILDINGS = [
  { id: 'music', label: '♪ 音楽', c: '#35b4f4', x: 1, y: 1, h: 5 },
  { id: 'games', label: '▶ ゲーム', c: '#5ccc78', x: 12, y: 1, h: 4 },
  { id: 'dotart', label: '◆ ドット絵', c: '#ffbe00', x: 1, y: 12, h: 3 },
  { id: 'apparel', label: '★ ハンカチと服', c: '#ff1a1a', x: 12, y: 12, h: 4 },
];

function build(): V[] {
  const v: V[] = [];
  const add = (x: number, y: number, z: number, c: string) => v.push({ x, y, z, c });
  const isPath = (x: number, y: number) => x === 8 || x === 9 || y === 8 || y === 9;
  const isWater = (x: number, y: number) => (x - 14.5) ** 2 + (y - 8.5) ** 2 < 4.5;
  for (let x = 0; x < N; x++)
    for (let y = 0; y < N; y++) {
      // 見える縁だけ土を重ねる
      if (x === N - 1 || y === N - 1) {
        add(x, y, -2, DIRT);
        add(x, y, -1, DIRT);
      }
      add(x, y, 0, isWater(x, y) ? WATER : isPath(x, y) ? PATH : GRASS[(x + y) % 2]);
    }
  // 建物：壁は色、屋根は白、入口は濃い色
  for (const b of BUILDINGS) {
    for (let x = b.x; x < b.x + 4; x++)
      for (let y = b.y; y < b.y + 4; y++)
        for (let z = 1; z <= b.h; z++) {
          const door = z <= 2 && ((y === b.y + 3 && x === b.x + 1) || (x === b.x + 3 && y === b.y + 1));
          const win = z === b.h - 1 && (x === b.x + 3 || y === b.y + 3) && (x + y) % 2 === 0;
          add(x, y, z, door ? '#23324a' : win ? '#fff7c2' : b.c);
        }
    for (let x = b.x; x < b.x + 4; x++) for (let y = b.y; y < b.y + 4; y++) add(x, y, b.h + 1, '#ffffff');
    add(b.x + 1, b.y + 1, b.h + 2, b.c);
    add(b.x + 2, b.y + 2, b.h + 2, b.c);
  }
  // 木
  for (const [x, y] of [
    [7, 1],
    [1, 7],
    [16, 9],
    [9, 16],
  ]) {
    add(x, y, 1, '#8a5a2b');
    add(x, y, 2, '#8a5a2b');
    for (const [dx, dy] of [
      [0, 0],
      [-1, 0],
      [1, 0],
      [0, -1],
      [0, 1],
    ])
      add(x + dx, y + dy, 3, '#3fae5c');
    add(x, y, 4, '#4cc06a');
  }
  // 人（足・服・顔）
  for (const [x, y, shirt] of [
    [8, 4, '#ff1a1a'],
    [9, 12, '#35b4f4'],
    [4, 9, '#ffbe00'],
    [13, 8, '#00d6c9'],
  ] as [number, number, string][]) {
    add(x, y, 1, '#23324a');
    add(x, y, 2, shirt);
    add(x, y, 3, '#f6d2b0');
  }
  return v.sort((a, b) => a.x + a.y - (b.x + b.y) || a.z - b.z || a.x - b.x);
}

function Cube({ x, y, z, c }: V) {
  const top = `${P(x, y, z + 1)} ${P(x + 1, y, z + 1)} ${P(x + 1, y + 1, z + 1)} ${P(x, y + 1, z + 1)}`;
  const rx = `${P(x + 1, y, z)} ${P(x + 1, y + 1, z)} ${P(x + 1, y + 1, z + 1)} ${P(x + 1, y, z + 1)}`;
  const ry = `${P(x, y + 1, z)} ${P(x + 1, y + 1, z)} ${P(x + 1, y + 1, z + 1)} ${P(x, y + 1, z + 1)}`;
  return (
    <g>
      <polygon points={rx} fill={shade(c, 0.82)} />
      <polygon points={ry} fill={shade(c, 0.66)} />
      <polygon points={top} fill={c} />
    </g>
  );
}

export function Island() {
  const vox = build();
  const minX = -N * CX - 10;
  const w = 2 * N * CX + 20;
  const minY = -12 * S;
  const h = 2 * N * CY + 2 * S + 12 * S;
  return (
    <svg className="island" viewBox={`${minX} ${minY} ${w} ${h}`} role="img" aria-label="CREATIVE の島：音楽・ゲーム・ドット絵とグッズ・ハンカチと服の4つの建物">
      <g stroke="rgba(35,50,74,0.18)" strokeWidth="0.6" strokeLinejoin="round">
        {vox.map((v, i) => (
          <Cube key={i} {...v} />
        ))}
      </g>
      {/* 浮かぶ6色のブロック */}
      {['#35b4f4', '#00d6c9', '#5ccc78', '#f7ee00', '#ffbe00', '#ff1a1a'].map((c, i) => (
        <g key={c} className="float" style={{ animationDelay: `${i * 0.4}s` }}>
          <Cube x={[3, 15, 7, 17, 0, 10][i]} y={[9, 2, 16, 11, 15, 6][i]} z={[8, 9, 7, 6, 6, 10][i]} c={c} />
        </g>
      ))}
      {/* 建物の看板（押すとステージへ） */}
      {BUILDINGS.map((b) => {
        const [px, py] = P(b.x + 2, b.y + 2, b.h + 5).split(',').map(Number);
        return (
          <a key={b.id} href={`#${b.id}`} className="pin">
            <rect x={px - 60} y={py - 20} width="120" height="30" rx="8" fill="#fff" stroke="#23324a" strokeWidth="3" />
            <path d={`M${px - 7} ${py + 10} L${px} ${py + 19} L${px + 7} ${py + 10}`} fill="#fff" stroke="#23324a" strokeWidth="3" strokeLinejoin="round" />
            <text x={px} y={py + 1} textAnchor="middle" fontSize="15" fill="#23324a">
              {b.label}
            </text>
          </a>
        );
      })}
    </svg>
  );
}
