import Link from "next/link";
import Split from "./Split";

export default function CtaBanner({
  eyebrow,
  lines,
  text,
  label,
  href,
}: {
  eyebrow: string;
  lines: React.ReactNode[];
  text: string;
  label: string;
  href: string;
}) {
  return (
    <section className="section cta">
      <p data-reveal className="label amber">{eyebrow}</p>
      <Split lines={lines} className="big" />
      <p data-reveal className="muted cta-text">{text}</p>
      <Link data-reveal data-magnetic href={href} className="label btn">{label} →</Link>
    </section>
  );
}
