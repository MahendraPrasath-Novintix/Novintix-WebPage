import type { ReactNode } from "react";
import { AutoVideo } from "./AutoVideo";

const HERO_PHOTO =
  "https://images.pexels.com/photos/37650270/pexels-photo-37650270/free-photo-of-pharmaceutical-production-line-in-action.jpeg?auto=compress&cs=tinysrgb&w=2200";
const HERO_VIDEO = "https://videos.pexels.com/video-files/39015743/16602436_1280_720_25fps.mp4";

const Chevrons = () => (
  <svg aria-hidden viewBox="0 0 240 230" className="chevrons">
    <defs>
      <linearGradient id="chev-g" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#7a4f00" />
        <stop offset="1" stopColor="#f5a302" />
      </linearGradient>
    </defs>
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${i * 56} 0)`}>
        <path className="hero-chevron" style={{ animationDelay: `${i * 0.25}s` }} d="M0 0h50l70 115-70 115H0l70-115z" fill="url(#chev-g)" />
      </g>
    ))}
  </svg>
);

export default function Hero({
  eyebrow,
  lines,
  text,
  actions,
  tall = false,
  media = false,
}: {
  eyebrow?: string;
  lines: ReactNode[];
  text?: string;
  actions?: ReactNode;
  tall?: boolean;
  /** Photo + video background and the chevron device (home). */
  media?: boolean;
}) {
  return (
    <section data-hero className={`hero${tall ? " tall" : ""}`}>
      <div data-hero-frame className="hero-frame">
        <div data-hero-img className="hero-img">
          {media && (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={HERO_PHOTO} alt="Ampoules being filled and sealed on a pharmaceutical production line" className="hero-photo" fetchPriority="high" />
              <AutoVideo src={HERO_VIDEO} className="hero-photo hero-video" />
            </>
          )}
        </div>
        <div className="hero-glow" />
        <div data-hero-shade className="hero-shade" />
      </div>
      <div data-hero-type className="hero-type">
        {eyebrow && <p data-hero-fade className="label amber">{eyebrow}</p>}
        <div className="hero-main">
          <h1>
            {lines.map((l, i) => (
              <span key={i} className="mask">
                <span data-hero-line className="block">{l}</span>
              </span>
            ))}
          </h1>
          {media && <Chevrons />}
        </div>
        <div className="hero-foot">
          {text && <p data-hero-fade className="hero-text">{text}</p>}
          {actions && <div data-hero-fade className="hero-actions">{actions}</div>}
        </div>
      </div>
    </section>
  );
}
