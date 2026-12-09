import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import Split from "@/components/Split";
import WorldMap from "@/components/WorldMap";

export const metadata: Metadata = { title: "About Us" };

/* ---------- small inline icons (stroke = currentColor) ---------- */
const I = ({ children, size = 26 }: { children: ReactNode; size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {children}
  </svg>
);
const icons = {
  cubes: <I><path d="M12 3 7 6v5l5 3 5-3V6zM7 11l-4 2.5V18l5 3 4-2.5M17 11l4 2.5V18l-5 3-4-2.5M12 14v5" /></I>,
  team: <I><circle cx="12" cy="8" r="3" /><circle cx="5.5" cy="10" r="2" /><circle cx="18.5" cy="10" r="2" /><path d="M6.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5M2 17c0-2 1.5-3.5 3.5-3.5M22 17c0-2-1.5-3.5-3.5-3.5" /></I>,
  office: <I><path d="M5 21V4h9v17M14 9h5v12M3 21h18M8 8h3M8 12h3M8 16h3" /></I>,
  rocket: <I><path d="M14 4c3-1 6-1 6-1s0 3-1 6l-6 6-4-4zM9 14l-4 1 1 4 3-1M7 12l-3 1M12 17l-1 3M15 9a1 1 0 1 0 0 .01" /></I>,
  group: <I><circle cx="12" cy="7" r="2.5" /><circle cx="5" cy="9" r="2" /><circle cx="19" cy="9" r="2" /><path d="M7 20c0-3 2.2-5 5-5s5 2 5 5M1.5 17c0-2 1.5-3 3.5-3M22.5 17c0-2-1.5-3-3.5-3" /></I>,
  board: <I><path d="m12 3 2.5 5 5.5.8-4 3.9 1 5.5-5-2.7-5 2.7 1-5.5-4-3.9 5.5-.8z" /></I>,
  towers: <I><path d="M4 21V9l6-3v15M10 21V4l9 3v14M3 21h18M13 10h3M13 14h3M7 11v2M7 15v2" /></I>,
};

const milestones = [
  { year: "2023", title: "Founded", text: "Product and digital team", icon: icons.cubes },
  { year: "2023", title: "First 10", text: "Ten founding members", icon: icons.team },
  { year: "2024", title: "Second office", text: "Second city, new office", icon: icons.office },
  { year: "2024", title: "NEO launches", text: "CRX, HRX and FinX live", icon: icons.rocket, hot: true },
  { year: "2025", title: "100 members", text: "Team triples in 2 years", icon: icons.group },
  { year: "2025", title: "Advisory board", text: "10+ advisors join us", icon: icons.board },
  { year: "2026", title: "Today", text: "150+ across 5 offices", icon: icons.towers, hot: true, today: true },
];

const starPts = Array.from({ length: 10 }, (_, i) => {
  const a = ((-90 + i * 36) * Math.PI) / 180;
  const r = i % 2 === 0 ? 48 : 19.5;
  return `${(50 + r * Math.cos(a)).toFixed(1)},${(54 + r * Math.sin(a)).toFixed(1)}`;
}).join(" ");

const achievements = [
  { tag: "Recognition", title: "Great Place To Work Certified®", text: "Recognition of the workplace we build.", vb: "1 3 98 93", art: <polygon points={starPts} /> },
  { tag: "Certification", title: "ISO 13485:2016", text: "Quality management for medical devices, including design controls.", vb: "5 1 90 100", art: <><path d="M50 4 92 19v33c0 22-17 39-42 46C25 91 8 74 8 52V19Z" /><path d="m30 52 14 14 26-30" /></> },
  { tag: "Certification", title: "ISO/IEC 27001", text: "Information security management that protects client IP, patient data and systems.", vb: "7 4 86 95", art: <><rect x="10" y="44" width="80" height="52" rx="12" /><path d="M27 44V30a23 23 0 0 1 46 0v14" /></> },
  { tag: "Certification", title: "SOC 2 Type II", text: "Independently audited controls for security and availability.", vb: "21 2 58 97", art: <><circle cx="50" cy="30" r="25" /><path d="M35 53 24 96l26-15 26 15-11-43" /></> },
];
const offices = [
  { n: "01 · USA", city: "Dover, Delaware" },
  { n: "02 · EUROPE", city: "Dublin, Ireland" },
  { n: "03 · INDIA", city: "Coimbatore" },
];

const Arrow = () => <span aria-hidden>→</span>;

export default function About() {
  return (
    <>
      {/* ================= HERO ================= */}
      <section data-hero className="ab-hero">
        <div data-hero-frame className="hero-frame">
          <div data-hero-img className="ab-hero-bg hexbg" />
          <div data-hero-shade className="hero-shade" />
        </div>
        <svg aria-hidden viewBox="0 0 490 386" preserveAspectRatio="xMaxYMid meet" className="ab-x" fill="none" stroke="#f5a302" strokeWidth="5" strokeLinejoin="miter">
          <path vectorEffect="non-scaling-stroke" d="M14 395 354 -20" />
          <path vectorEffect="non-scaling-stroke" d="M152 395 486 -20" />
          <path vectorEffect="non-scaling-stroke" d="M186 178 101 62H238L262 92" />
          <path vectorEffect="non-scaling-stroke" d="M328 188 421 304H283L258 273" />
        </svg>
        <div data-hero-type className="ab-hero-type">
          <p data-hero-fade className="label amber">About us</p>
          <h1>
            <span className="mask"><span data-hero-line className="block">The NovintiX <span className="amber">story.</span></span></span>
          </h1>
          <p data-hero-fade className="ab-hero-text">
            NovintiX brings engineering, digital and AI together for regulated industries. We own the programme,
            build the solution and run the operation, so what you plan is what reaches production.
          </p>
        </div>
      </section>

      {/* ================= JOURNEY ================= */}
      <section className="ab-journey">
        <div className="ab-journey-intro" data-reveal>
          <p className="label amber">Our journey</p>
          <h2>A Milestone Journey of <span className="amber">Growth</span></h2>
          <p>Key milestones that have shaped NovintiX from a focused team to a growing global organisation.</p>
        </div>
        <div className="ab-timeline-scroll">
          <ol className="ab-timeline">
            {milestones.map((m, i) => (
              <li key={i} data-reveal={i} className={m.hot ? "hot" : ""}>
                <span className={`ab-hex${m.today ? " today" : ""}`}>{m.icon}</span>
                <span className="ab-dot" />
                <strong className="ab-year">{m.year}</strong>
                <span className="ab-mtitle">{m.title}</span>
                <span className="ab-mtext">{m.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ================= PURPOSE & PRINCIPLES ================= */}
      <section data-curtain className="ab-cream ab-pad">
        <p data-reveal className="label ab-kicker">Purpose &amp; principles</p>
        <Split lines={["The ideas behind everything we build."]} className="ab-h2" />
        <div className="ab-vm">
          <article data-reveal="0" className="ab-vm-card navy">
            <div className="ab-vm-head">
              <svg viewBox="0 0 48 32" width="48" height="32" fill="none" stroke="#f5a302" strokeWidth="2.5" aria-hidden><path d="M2 16C9 6 17 2 24 2s15 4 22 14c-7 10-15 14-22 14S9 26 2 16Z" /><circle cx="24" cy="16" r="6.5" /></svg>
              <div><p className="label">Where we are headed</p><h3>Vision</h3></div>
            </div>
            <p className="ab-vm-lead">[Vision statement: one sentence that says where NovintiX is going.]</p>
            <p className="ab-vm-sub">[Two lines that explain the vision and what it means for clients and for the industries we serve.]</p>
            <svg aria-hidden className="ab-vm-hex" viewBox="0 0 160 160" fill="none" stroke="currentColor"><path d="M80 10 140 45v70L80 150 20 115V45Z" /><path d="M80 40 114 60v40L80 120 46 100V60Z" /></svg>
          </article>
          <article data-reveal="1" className="ab-vm-card amber">
            <div className="ab-vm-head">
              <svg viewBox="0 0 40 40" width="40" height="40" fill="none" stroke="#022f46" strokeWidth="2.5" aria-hidden><circle cx="18" cy="22" r="14" /><circle cx="18" cy="22" r="8" /><circle cx="18" cy="22" r="2.5" fill="#022f46" /><path d="M20 20 35 5M28 4h8v8" /></svg>
              <div><p className="label">What we do every day</p><h3>Mission</h3></div>
            </div>
            <p className="ab-vm-lead">[Mission statement: one sentence that says what NovintiX does, and for whom.]</p>
            <p className="ab-vm-sub">[Two lines that explain the mission and how the work shows up in programmes.]</p>
            <svg aria-hidden className="ab-vm-hex" viewBox="0 0 160 160" fill="none" stroke="currentColor"><path d="M80 10 140 45v70L80 150 20 115V45Z" /><path d="M80 40 114 60v40L80 120 46 100V60Z" /></svg>
          </article>
        </div>
      </section>

      {/* ================= OWN / BUILD / RUN ================= */}
      <section id="practice" className="ab-practice hexbg ab-pad">
        <div className="ab-practice-head">
          <div>
            <p data-reveal className="label amber">How we contribute</p>
            <Split lines={["The mission, in practice."]} className="ab-h2 light-text" />
          </div>
          <Link href="/#industries" data-magnetic className="ab-textlink amber">See how we work <Arrow /></Link>
        </div>
        <div className="ab-obr">
          {[
            { w: "Own", c: "#fff", t: "We own the programme", d: "Start to finish, with one accountable partner." },
            { w: "Build", c: "#8fb4c9", t: "We build the solution", d: "Engineered, validated and handed over working." },
            { w: "Run", c: "#f5a302", t: "We run the operation", d: "Every day, as a service you can count on." },
          ].map((x, i) => (
            <div key={x.w} data-reveal={i} className="ab-obr-item">
              <p className="ab-obr-word" style={{ color: x.c }}>{x.w}</p>
              <span className="ab-rule" />
              <h3>{x.t}</h3>
              <p>{x.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= ACHIEVEMENTS ================= */}
      <section className="ab-cream ab-achv">
        <div className="ab-pad-x">
          <p data-reveal className="label ab-kicker">Achievements</p>
          <Split lines={["Recognised for how we work and what we deliver."]} className="ab-h2" />
        </div>
        <div className="ab-achv-grid">
          {achievements.map((a, i) => (
            <article key={a.title} data-reveal={i} className="ab-achv-card">
              <span className="ab-tag">{a.tag}</span>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
              <svg aria-hidden viewBox={a.vb} preserveAspectRatio="xMaxYMax meet" className="ab-achv-art" fill="none" stroke="#d4900a" strokeWidth="9" strokeLinejoin="miter" strokeLinecap="round">{a.art}</svg>
            </article>
          ))}
        </div>
        <div className="ab-achv-bar" />
      </section>

      {/* ================= GLOBAL PRESENCE ================= */}
      <section className="ab-presence ab-pad">
        <p data-reveal className="label amber">Global presence</p>
        <Split lines={["Three countries. One team."]} className="ab-h2 light-text" />
        <p data-reveal className="ab-presence-text">Present in the USA, Europe and India, so clients always have a team in their time zone.</p>
        <div className="ab-map-wrap" data-reveal>
          <WorldMap />
        </div>
        <div className="ab-offices">
          {offices.map((o, i) => (
            <article key={o.city} data-reveal={i} className="ab-office">
              <p className="label amber">{o.n}</p>
              <h3>{o.city}</h3>
              <p>[One line on what this office does]</p>
            </article>
          ))}
        </div>
      </section>

      {/* ================= WANT PROOF ================= */}
      <section className="ab-proof ab-pad">
        <div>
          <p data-reveal className="label navy">Want proof?</p>
          <Split lines={["The story is better with the", "evidence."]} className="ab-h2 navy" />
        </div>
        <div className="ab-proof-list">
          {[
            { t: "Client stories", s: "Read client stories", href: "/contact/", ico: <><rect x="3" y="4" width="18" height="12" rx="1.5" /><path d="M8 20h8M12 16v4" /></> },
            { t: "Capabilities by industry", s: "Explore capabilities", href: "/#industries", ico: <><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9Z" /><path d="m4 7.5 8 4.5 8-4.5M12 12v9" /></> },
            { t: "Insights", s: "Browse Insights", href: "/insights/", ico: <><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 8h8M8 12h8M8 16h5" /></> },
          ].map((x, i) => (
            <Link key={x.t} href={x.href} data-reveal={i} data-magnetic="0.15" className="ab-proof-pill">
              <span className="ab-proof-ico" aria-hidden><I>{x.ico}</I></span>
              <span><strong>{x.t}</strong><small>{x.s} <Arrow /></small></span>
              <span className="ab-proof-go" aria-hidden>→</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ================= JOIN US ================= */}
      <section className="ab-join hexbg ab-pad">
        <div>
          <p data-reveal className="label amber">We are always looking for great talent</p>
          <Split lines={["Want to join us?"]} className="ab-h2 light-text" />
          <p data-reveal className="ab-join-text">Build regulated engineering that matters, with a team that owns the outcome from first sketch to the field.</p>
        </div>
        <div data-reveal className="ab-join-cta">
          <Link href="/careers/" data-magnetic className="ab-btn">Explore careers <Arrow /></Link>
          <Link href="/contact/" className="ab-textlink light">Or talk to us first <Arrow /></Link>
        </div>
      </section>
    </>
  );
}
