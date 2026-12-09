import Link from "next/link";
import { pillars } from "@/lib/site";
import { PheenixGL } from "@/components/PheenixGL";

// Four floating tiles above the platform (SVG coordinates, viewBox 900x640).
const tiles = [
  { x: 110, y: 120 },
  { x: 285, y: 50 },
  { x: 495, y: 50 },
  { x: 670, y: 120 },
];

const icons = [
  // Connect: chain link
  "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1",
  // Reason: neural nodes
  "M12 4v4M12 16v4M4 12h4M16 12h4M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18",
  // Act: bolt
  "M13 2 4 14h7l-1 8 9-12h-7Z",
  // Govern: shield check
  "M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6ZM8.5 12l2.5 2.5 4.5-5",
];

export function PheenixSection() {
  return (
    <div>
      <section id="pheenix" data-pheenix data-curtain className="pheenix grain">
        <div data-pheenix-pin className="pheenix-pin">
          {/* ---------- atmosphere ---------- */}
          <div aria-hidden className="pheenix-atmos">
            <div className="pheenix-glow" />
            <div className="pheenix-floor-wrap">
              <div data-pheenix-floor className="pheenix-floor" />
            </div>
            <p aria-hidden className="pheenix-ghost">PheeniX</p>
          </div>

          <div className="pheenix-grid">
            {/* ---------- copy ---------- */}
            <div className="pheenix-copy">
              <h2 data-split>
                <span className="mask"><span data-split-line className="block">One Platform.</span></span>
                <span className="mask"><span data-split-line className="block amber nowrap">Multiple accelerators.</span></span>
              </h2>
              <div className="pheenix-sub">
                <div>
                  <p className="pheenix-ask">Your Next Challenge</p>
                  <p className="pheenix-solved amber">Solved by an accelerator built for it</p>
                </div>
                <svg aria-hidden viewBox="0 0 120 40" className="pheenix-chev">
                  {[0, 1, 2].map((i) => (
                    <path key={i} className="hero-chevron" style={{ animationDelay: `${i * 0.25}s` }} d={`M${i * 38} 2l16 18-16 18`} fill="none" stroke="#f5a302" strokeWidth="6" />
                  ))}
                </svg>
              </div>
              <Link href="/contact/" data-magnetic className="label pheenix-link">
                Explore AI Accelerators <span aria-hidden>→</span>
              </Link>
            </div>

            {/* ---------- hub: 3D scene on desktop, SVG everywhere else ---------- */}
            <div className="pheenix-stage">
              <PheenixGL />
              <svg
                viewBox="0 0 900 640"
                className="pheenix-svg"
                role="img"
                aria-label="PheeniX AI Accelerator Hub, with four layers: Connect, Reason, Act and Govern"
              >
                <defs>
                  <linearGradient id="plateTop" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#ffc548" />
                    <stop offset="0.55" stopColor="#f5a302" />
                    <stop offset="1" stopColor="#e07800" />
                  </linearGradient>
                  <linearGradient id="plateSide" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#a85a00" />
                    <stop offset="1" stopColor="#5a2f00" />
                  </linearGradient>
                  <linearGradient id="tileFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#16405c" />
                    <stop offset="1" stopColor="#0b2a3d" />
                  </linearGradient>
                  <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="14" />
                  </filter>
                </defs>

                {/* orbit rings on the floor */}
                <g fill="none">
                  <ellipse cx="450" cy="470" rx="430" ry="150" stroke="rgba(242,238,231,.10)" strokeDasharray="3 10" className="pheenix-spin-slow" />
                  <ellipse cx="450" cy="470" rx="340" ry="118" stroke="rgba(255,171,0,.35)" strokeDasharray="70 18" className="pheenix-spin" />
                  <ellipse cx="450" cy="470" rx="270" ry="94" stroke="rgba(242,238,231,.16)" />
                </g>

                <ellipse cx="450" cy="470" rx="230" ry="80" fill="#f5a302" opacity=".45" filter="url(#glow)" />

                {/* beams from tiles to platform */}
                {tiles.map((t, i) => {
                  const sx = t.x + 60;
                  const sy = t.y + 118;
                  const ex = 450 + (i - 1.5) * 70;
                  const d = `M${sx} ${sy} C ${sx} ${sy + 120}, ${ex} ${360}, ${ex} 430`;
                  return (
                    <g key={i} fill="none">
                      <path d={d} stroke="rgba(143,180,201,.25)" strokeWidth="2" />
                      <path d={d} stroke="#f5a302" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="10 120" className="pheenix-flow" style={{ animationDelay: `${i * -0.6}s` }} />
                    </g>
                  );
                })}

                {/* platform (side + top) */}
                <path d="M220 470 v34 a230 80 0 0 0 460 0 v-34" fill="url(#plateSide)" />
                <ellipse cx="450" cy="470" rx="230" ry="80" fill="url(#plateTop)" />
                <ellipse cx="450" cy="470" rx="190" ry="64" fill="none" stroke="rgba(6,18,27,.25)" />
                <ellipse cx="450" cy="470" rx="140" ry="47" fill="none" stroke="rgba(6,18,27,.18)" />
                <text x="450" y="478" textAnchor="middle" fill="#06121b" fontSize="58" fontWeight="700" letterSpacing="-2.5" fontFamily="var(--font-inter-tight)">
                  PheeniX
                </text>
                <text x="450" y="506" textAnchor="middle" fill="#06121b" fontSize="13" letterSpacing="3" fontFamily="var(--font-mono-jb)" opacity=".75">
                  AI ACCELERATOR HUB
                </text>

                {/* floating tiles */}
                {tiles.map((t, i) => (
                  <g key={pillars[i]} data-pillar-tile={i} className="pheenix-float" style={{ animationDelay: `${i * -1.2}s` }}>
                    <rect data-pillar-glow x={t.x - 8} y={t.y - 8} width="136" height="134" rx="26" fill="#f5a302" opacity=".55" filter="url(#glow)" />
                    <rect x={t.x} y={t.y} width="120" height="118" rx="20" fill="url(#tileFill)" stroke="rgba(143,180,201,.45)" />
                    <rect data-pillar-ring x={t.x} y={t.y} width="120" height="118" rx="20" fill="none" stroke="#f5a302" strokeWidth="2" />
                    <path d={icons[i]} transform={`translate(${t.x + 38} ${t.y + 20}) scale(1.85)`} fill="none" stroke="#f2eee7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <text x={t.x + 60} y={t.y + 96} textAnchor="middle" fill="#f2eee7" fontSize="15" fontWeight="600" fontFamily="var(--font-inter-tight)">
                      {pillars[i]}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
