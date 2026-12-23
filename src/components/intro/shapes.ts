// Pixel shapes for the intro. Each shape is a list of [col, row] grid cells.

export type Pt = [number, number];

function fromRows(rows: string[]): Pt[] {
  const pts: Pt[] = [];
  rows.forEach((row, y) => [...row].forEach((ch, x) => ch === "#" && pts.push([x, y])));
  return pts;
}

function line(x0: number, y0: number, x1: number, y1: number): Pt[] {
  const pts: Pt[] = [];
  const dx = Math.abs(x1 - x0);
  const dy = -Math.abs(y1 - y0);
  const sx = x0 < x1 ? 1 : -1;
  const sy = y0 < y1 ? 1 : -1;
  let err = dx + dy;
  let x = x0;
  let y = y0;
  for (;;) {
    pts.push([x, y]);
    if (x === x1 && y === y1) break;
    const e2 = 2 * err;
    if (e2 >= dy) {
      err += dy;
      x += sx;
    }
    if (e2 <= dx) {
      err += dx;
      y += sy;
    }
  }
  return pts;
}

function block(cx: number, cy: number, r = 1): Pt[] {
  const pts: Pt[] = [];
  for (let x = cx - r; x <= cx + r; x++) for (let y = cy - r; y <= cy + r; y++) pts.push([x, y]);
  return pts;
}

function unique(pts: Pt[]): Pt[] {
  const seen = new Set<string>();
  return pts.filter(([x, y]) => {
    const k = `${x},${y}`;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}


/** Embedded systems: a microcontroller package with pins. */
const chip = fromRows([
  "....#.#.#.#.#....",
  "...###########...",
  "...#.........#...",
  "####.........####",
  "...#..#####..#...",
  "####..#...#..####",
  "...#..#...#..#...",
  "####..#...#..####",
  "...#..#####..#...",
  "####.........####",
  "...#.........#...",
  "...###########...",
  "....#.#.#.#.#....",
]);

/** Robotics: a robot head with antenna. */
const robot = fromRows([
  "........#........",
  ".......###.......",
  "........#........",
  "...###########...",
  "...#.........#...",
  ".###.##...##.###.",
  ".###.##...##.###.",
  "...#.........#...",
  "...#..#####..#...",
  "...#.........#...",
  "...###########...",
  ".....#.....#.....",
  "...###.....###...",
]);

/** IoT: a wireless signal. */
const wifi = (() => {
  const pts: Pt[] = [];
  const cx = 12;
  const cy = 13;
  for (let x = 0; x <= 24; x++) {
    for (let y = 0; y <= 13; y++) {
      const d = Math.hypot(x - cx, y - cy);
      const a = (Math.atan2(cy - y, x - cx) * 180) / Math.PI;
      if (a < 38 || a > 142) continue;
      if ([4, 8, 12].some((r) => Math.abs(d - r) < 0.6)) pts.push([x, y]);
    }
  }
  return unique([...pts, ...block(cx, cy - 1, 1)]);
})();

/** Machine learning: a small neural network (3 → 2 → 1). */
const network = (() => {
  const inputs: Pt[] = [[1, 1], [1, 8], [1, 15]];
  const hidden: Pt[] = [[12, 4], [12, 12]];
  const out: Pt = [23, 8];
  const links = [
    ...inputs.flatMap((a) => hidden.flatMap((b) => line(a[0], a[1], b[0], b[1]))),
    ...hidden.flatMap((h) => line(h[0], h[1], out[0], out[1])),
  ];
  const nodes = [...inputs, ...hidden, out].flatMap(([x, y]) => block(x, y, 1));
  return unique([...links, ...nodes]);
})();

// 5×7 pixel font, only the letters the name needs.
const GLYPHS: Record<string, string[]> = {
  S: [".####", "#....", "#....", ".###.", "....#", "....#", "####."],
  A: [".###.", "#...#", "#...#", "#####", "#...#", "#...#", "#...#"],
  N: ["#...#", "##..#", "##..#", "#.#.#", "#..##", "#..##", "#...#"],
  J: ["..###", "...#.", "...#.", "...#.", "...#.", "#..#.", ".##.."],
  Y: ["#...#", "#...#", ".#.#.", "..#..", "..#..", "..#..", "..#.."],
  O: [".###.", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."],
  T: ["#####", "..#..", "..#..", "..#..", "..#..", "..#..", "..#.."],
  D: ["####.", "#...#", "#...#", "#...#", "#...#", "#...#", "####."],
  E: ["#####", "#....", "#....", "####.", "#....", "#....", "#####"],
  H: ["#...#", "#...#", "#...#", "#####", "#...#", "#...#", "#...#"],
  P: ["####.", "#...#", "#...#", "####.", "#....", "#....", "#...."],
  " ": [".....", ".....", ".....", ".....", ".....", ".....", "....."],
};

function text(word: string, ox = 0, oy = 0): Pt[] {
  return [...word].flatMap((ch, i) =>
    fromRows(GLYPHS[ch] ?? GLYPHS[" "]).map(([x, y]) => [ox + i * 6 + x, oy + y] as Pt)
  );
}

export const nameOneLine = text("SANJYOT DESHPANDE");
export const nameTwoLines = [...text("SANJYOT", 6, 0), ...text("DESHPANDE", 0, 10)];

export interface Stage {
  pts: Pt[];
  label: string;
  color: [number, number, number];
}

const GREEN: [number, number, number] = [31, 90, 68];
const BLUE: [number, number, number] = [45, 79, 214];
export const INK: [number, number, number] = [17, 17, 17];

// Hardware first, then machine learning, then the name.
export const iconStages: Stage[] = [
  { pts: chip, label: "Embedded systems", color: GREEN },
  { pts: robot, label: "Robotics", color: GREEN },
  { pts: wifi, label: "IoT", color: GREEN },
  { pts: network, label: "Machine learning", color: BLUE },
];
