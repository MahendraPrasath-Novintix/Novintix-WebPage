import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import ContactForm, { CONTACT_EMAIL } from "@/components/ContactForm";
import Split from "@/components/Split";

export const metadata: Metadata = { title: "Contact" };

const Ico = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#f5a302" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {children}
  </svg>
);

const channels = [
  { label: "Email us", value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}`, icon: <Ico><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.500 7 8.500 6 8.500-6" /></Ico> },
  { label: "Call us", value: "+1 (302) 306-1115", href: "tel:+13023061115", icon: <Ico><path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" /></Ico> },
  { label: "Join our team", value: "View open positions", href: "/careers/#openings", icon: <Ico><circle cx="9" cy="8" r="3" /><path d="M3.500 19c0-3 2.500-5 5.500-5s5.500 2 5.500 5" /><circle cx="17" cy="9" r="2.300" /><path d="M16 14.200c2.800-.4 5 1.500 5 4.300" /></Ico> },
];

export default function Contact() {
  return (
    <>
      <section className="ct-hero hexbg">
        <p data-reveal className="ct-pill label">Get in touch</p>
        <Split lines={["Let’s Start a Conversation"]} className="ct-h1" />
        <p data-reveal className="ct-lead">
          Whether you&rsquo;re exploring a new project, looking to improve existing processes, or seeking expert
          guidance on regulatory compliance, we&rsquo;re here to help you succeed.
        </p>
      </section>

      <section className="ct-body">
        <div className="ct-grid">
          <aside data-reveal>
            <h2>Direct Contact</h2>
            <p className="ct-sub">Reach out to us directly through any of these channels.</p>
            <ul className="ct-channels">
              {channels.map((c) => (
                <li key={c.label}>
                  {c.href.startsWith("/") ? (
                    <Link href={c.href} className="ct-channel">
                      <span className="ct-ch-ico">{c.icon}</span>
                      <span><small className="label">{c.label}</small><strong>{c.value}</strong></span>
                    </Link>
                  ) : (
                    <a href={c.href} className="ct-channel">
                      <span className="ct-ch-ico">{c.icon}</span>
                      <span><small className="label">{c.label}</small><strong>{c.value}</strong></span>
                    </a>
                  )}
                </li>
              ))}
            </ul>
            <p className="ct-respond">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#e69a00" strokeWidth="1.6" strokeLinecap="round" aria-hidden><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
              We typically respond within 24 hours
            </p>
          </aside>
          <div data-reveal="1">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
