import Link from "next/link";
import Logo from "./Logo";

const explore = [
  { label: "How We Partner", href: "/about/#practice" },
  { label: "AI Accelerators", href: "/#pheenix" },
  { label: "Client Stories", href: "/contact/" },
  { label: "Insights", href: "/insights/" },
  { label: "About us", href: "/about/" },
];
const industries = [
  { label: "MedTech", href: "/#industries" },
  { label: "Pharma", href: "/#industries" },
  { label: "Healthcare", href: "/#industries" },
];

// Add the real profile URLs here; an icon only shows once its URL is filled in.
const SOCIAL_URLS: Record<string, string> = { LinkedIn: "", Instagram: "", X: "" };

const Social = ({ label, children }: { label: string; children: React.ReactNode }) => {
  const href = SOCIAL_URLS[label];
  if (!href) return null;
  return (
    <a href={href} aria-label={label} className="foot-social" target="_blank" rel="noopener noreferrer">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        {children}
      </svg>
    </a>
  );
};
export default function Footer() {
  return (
    <footer data-footer className="footer">
      <div className="foot-inner">
        <div className="foot-cols">
          <div>
            <Link href="/" aria-label="NovintiX home" className="foot-logo"><Logo height={34} /></Link>
            <p className="foot-blurb">Engineering Intelligence Partner for MedTech, Pharma, Life Sciences and Healthcare.</p>
            <div className="foot-socials">
              <Social label="LinkedIn"><path d="M5 9v10M5 5.5v.01M10 19V9m0 4c0-2 1.5-4 4-4s3 1.7 3 4v6" /></Social>
              <Social label="Instagram"><rect x="4" y="4" width="16" height="16" rx="4.5" /><circle cx="12" cy="12" r="3.6" /><path d="M16.8 7.2v.01" /></Social>
              <Social label="X"><path d="M21 6c-.7.4-1.5.6-2.300.7.8-.5 1.500-1.300 1.800-2.200-.8.5-1.700.8-2.600 1a4.100 4.100 0 0 0-7 3.700A11.600 11.600 0 0 1 3.500 5a4.100 4.100 0 0 0 1.300 5.500c-.7 0-1.300-.2-1.900-.5 0 2 1.400 3.700 3.300 4.100-.6.2-1.200.2-1.800.1.500 1.600 2 2.800 3.800 2.800A8.300 8.300 0 0 1 3 18.700 11.700 11.700 0 0 0 9.300 20.500c7.500 0 11.700-6.400 11.500-12.200.8-.6 1.500-1.300 2.200-2.300Z" /></Social>
            </div>
          </div>
          <div>
            <h4 className="label amber">Explore</h4>
            <ul>
              {explore.map((l) => (
                <li key={l.label}><Link href={l.href}>{l.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="label amber">Industries</h4>
            <ul>
              {industries.map((l) => (
                <li key={l.label}><Link href={l.href}>{l.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="label amber">Contact</h4>
            <Link data-magnetic href="/contact/" className="foot-btn">Let&rsquo;s Talk <span aria-hidden>→</span></Link>
          </div>
        </div>
        <p className="copy">© 2026 NovintiX. All rights reserved.</p>
      </div>
    </footer>
  );
}
