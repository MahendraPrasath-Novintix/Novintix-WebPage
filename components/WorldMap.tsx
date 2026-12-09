/** Dotted world map: dot grid clipped to rough continent outlines, with three office pins and routes. */
const W = 1000;
const H = 420;
const px = (lon: number, lat: number) => [((lon + 180) / 360) * W, ((78 - lat) / 136) * H] as const;
const poly = (pts: [number, number][]) => pts.map(([lo, la]) => px(lo, la).map((n) => n.toFixed(1)).join(",")).join(" ");

const continents: [number, number][][] = [
  // North America
  [[-168, 66], [-140, 70], [-120, 72], [-95, 72], [-80, 68], [-62, 60], [-55, 50], [-66, 44], [-76, 38], [-81, 30], [-80, 25], [-90, 29], [-97, 26], [-105, 22], [-95, 16], [-85, 10], [-78, 8], [-83, 16], [-92, 15], [-105, 20], [-114, 30], [-118, 34], [-124, 40], [-124, 48], [-135, 58], [-150, 60], [-165, 60]],
  // Greenland
  [[-55, 60], [-45, 60], [-20, 70], [-20, 78], [-60, 78], [-72, 77]],
  // South America
  [[-78, 8], [-60, 10], [-50, 0], [-35, -6], [-39, -15], [-48, -26], [-58, -38], [-66, -46], [-70, -55], [-74, -50], [-72, -30], [-70, -18], [-80, -5], [-80, 0]],
  // Eurasia
  [[-10, 36], [-9, 43], [-1, 47], [-4, 48], [2, 51], [8, 54], [10, 58], [5, 62], [15, 69], [28, 71], [40, 67], [60, 69], [80, 73], [105, 77], [140, 72], [170, 70], [180, 66], [165, 60], [158, 52], [142, 52], [140, 45], [130, 42], [125, 38], [122, 30], [120, 24], [108, 20], [105, 10], [100, 2], [98, 10], [94, 16], [88, 22], [80, 15], [77, 8], [73, 17], [67, 25], [57, 25], [52, 29], [40, 36], [30, 37], [26, 40], [20, 40], [14, 42], [8, 44], [3, 43]],
  // Arabia
  [[35, 29], [43, 30], [48, 30], [56, 26], [59, 22], [52, 16], [43, 13], [38, 20]],
  // Africa
  [[-17, 21], [-10, 30], [-6, 36], [10, 37], [20, 33], [32, 31], [35, 28], [43, 12], [51, 12], [40, -2], [40, -15], [33, -26], [20, -35], [18, -33], [12, -18], [9, -1], [8, 4], [-8, 4], [-17, 14]],
  // Australia
  [[114, -22], [122, -18], [130, -12], [142, -11], [146, -19], [153, -26], [150, -37], [140, -38], [130, -32], [115, -34]],
  // UK + Ireland
  [[-6, 50], [2, 51], [0, 58], [-5, 58]],
  [[-10, 52], [-6, 52], [-6, 55], [-10, 54]],
  // Japan
  [[130, 31], [136, 34], [141, 41], [142, 45], [138, 38]],
];

const pins = [
  { name: "USA", lon: -75.5, lat: 39.2 },
  { name: "Europe", lon: -6.3, lat: 53.3 },
  { name: "India", lon: 76.9, lat: 11.0 },
].map((p) => ({ ...p, pos: px(p.lon, p.lat) }));

const arc = (a: readonly [number, number], b: readonly [number, number]) => {
  const mx = (a[0] + b[0]) / 2;
  const my = Math.min(a[1], b[1]) - 70;
  return `M${a[0]} ${a[1]} Q${mx} ${my} ${b[0]} ${b[1]}`;
};

export default function WorldMap() {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="ab-map" role="img" aria-label="Offices in the USA, Europe and India">
      <defs>
        <pattern id="dots" width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="2.4" fill="#3d7390" />
        </pattern>
        <clipPath id="land">
          {continents.map((c, i) => (
            <polygon key={i} points={poly(c)} />
          ))}
        </clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#dots)" clipPath="url(#land)" opacity=".75" />

      <path d={arc(pins[0].pos, pins[1].pos)} className="ab-route" />
      <path d={arc(pins[1].pos, pins[2].pos)} className="ab-route" />

      {pins.map((p) => (
        <g key={p.name} transform={`translate(${p.pos[0]} ${p.pos[1]})`}>
          <circle r="22" fill="rgba(245,163,2,.22)" className="ab-pulse" />
          <circle r="13" fill="none" stroke="#f5a302" strokeWidth="4" />
          <circle r="4.5" fill="#f5a302" />
          <rect x="-36" y="22" width="72" height="22" rx="11" fill="#f5a302" />
          <text y="37.5" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#022f46" fontFamily="var(--font-inter-tight)">
            {p.name}
          </text>
        </g>
      ))}
    </svg>
  );
}
