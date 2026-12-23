import type { Pictogram as PictogramId } from "@/data/types";

/* Line-art pictograms drawn on the board chips and modules, in the style of
   PCB silkscreen: single-weight strokes, no fills. Each is drawn in a 48×48
   box and scaled to the size asked for. */

const DRAW: Record<PictogramId, React.ReactNode> = {
  // Four IR sensors in a row, the colour sensor in the middle, ultrasonic below.
  "sensor-array": (
    <>
      <rect x="4" y="8" width="7" height="10" rx="1" />
      <rect x="14" y="8" width="7" height="10" rx="1" />
      <rect x="27" y="8" width="7" height="10" rx="1" />
      <rect x="37" y="8" width="7" height="10" rx="1" />
      <circle cx="24" cy="13" r="2.5" />
      <circle cx="17" cy="29" r="5" />
      <circle cx="31" cy="29" r="5" />
      <path d="M12 41c3.5 3 20.5 3 24 0M15 45c2.5 2 15.5 2 18 0" />
    </>
  ),
  // Small vehicle backing up towards a wall, with ultrasonic arcs.
  vehicle: (
    <>
      <path d="M6 30h24v-7l-5-6H12l-4 6H6z" />
      <circle cx="12" cy="32" r="3.5" />
      <circle cx="25" cy="32" r="3.5" />
      <path d="M33 19c2 2 2 8 0 10M36.5 16c3.5 3.5 3.5 12.5 0 16" />
      <path d="M43 10v30" strokeWidth="2.6" />
      <path d="M3 38h38" strokeDasharray="2 3" />
    </>
  ),
  // Top view of a two-wheel robot riding a curved line.
  "line-robot": (
    <>
      <path d="M4 44c10-2 12-14 20-20s14-6 20-18" strokeWidth="3.2" />
      <rect x="15" y="16" width="18" height="16" rx="3" transform="rotate(-38 24 24)" />
      <circle cx="20" cy="20" r="1.4" />
      <circle cx="28" cy="27" r="1.4" />
      <path d="M13 26l-3 4M31 13l3-4" strokeWidth="2.6" />
    </>
  ),
  // Sensor node on the surface, mesh radio above, cracked ground below.
  "mine-node": (
    <>
      <path d="M3 30h42" />
      <rect x="18" y="18" width="12" height="12" rx="1.5" />
      <path d="M24 18V9M20 6c2.5-2.5 5.5-2.5 8 0M17 3c4-4 10-4 14 0" />
      <path d="M8 36l5 3-3 4 4 4M36 34l-3 4 4 3-2 5" />
      <path d="M22 34v4l3 2" />
    </>
  ),
  // Readiness trend with a dip below a dashed threshold.
  readiness: (
    <>
      <path d="M4 6v38h40" />
      <path d="M8 18l7 3 6-2 6 14 5-9 6 2 4-3" />
      <path d="M8 28h36" strokeDasharray="2 3" />
      <circle cx="27" cy="33" r="2.4" />
    </>
  ),
  // Database cylinder beside a table grid.
  database: (
    <>
      <ellipse cx="14" cy="10" rx="10" ry="4" />
      <path d="M4 10v26c0 2.2 4.5 4 10 4s10-1.8 10-4V10M4 18c0 2.2 4.5 4 10 4s10-1.8 10-4M4 27c0 2.2 4.5 4 10 4s10-1.8 10-4" />
      <rect x="28" y="14" width="17" height="22" rx="1" />
      <path d="M28 21h17M28 28h17M36 14v22" />
    </>
  ),
  // Card with contactless waves.
  "tap-card": (
    <>
      <rect x="4" y="12" width="30" height="20" rx="3" transform="rotate(-8 19 22)" />
      <rect x="9" y="18" width="7" height="5" rx="1" transform="rotate(-8 19 22)" />
      <path d="M36 16c2.5 3 2.5 9 0 12M40 13c4 4.5 4 13.5 0 18M44 10c5 6 5 18 0 24" />
    </>
  ),
  // Planner: calendar grid with a tick.
  planner: (
    <>
      <rect x="5" y="8" width="38" height="34" rx="3" />
      <path d="M5 17h38M14 4v8M34 4v8M17 17v25M31 17v25M5 30h38" />
      <path d="M33 34l3 3 6-7" strokeWidth="2.6" />
    </>
  ),
};

export function Pictogram({
  id,
  x,
  y,
  size,
  color,
  strokeWidth = 1.8,
}: {
  id: PictogramId;
  x: number;
  y: number;
  size: number;
  color: string;
  strokeWidth?: number;
}) {
  const s = size / 48;
  return (
    <g
      transform={`translate(${x} ${y}) scale(${s})`}
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {DRAW[id]}
    </g>
  );
}
