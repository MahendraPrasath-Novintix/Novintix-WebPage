import type { Metadata } from "next";
import type { ReactNode } from "react";
import Split from "@/components/Split";
import CtaBanner from "@/components/CtaBanner";
import { offers, openings, company } from "@/lib/site";

export const metadata: Metadata = { title: "Careers" };

const Icon = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {children}
  </svg>
);

const offerIcons = [
  <Icon key="g"><circle cx="12" cy="12" r="9" /><path d="m8 12.5 3 3 5.5-6.5" /></Icon>,
  <Icon key="c"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Icon>,
  <Icon key="p"><circle cx="9" cy="8" r="3" /><path d="M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5" /><circle cx="17" cy="9" r="2.3" /><path d="M16 14.2c2.800-.4 5 1.500 5 4.300" /></Icon>,
  <Icon key="s"><path d="m12 3.500 2.600 5.300 5.900.9-4.300 4.100 1 5.800-5.200-2.800-5.200 2.800 1-5.800-4.300-4.100 5.900-.9Z" /></Icon>,
];

export default function Careers() {
  return (
    <>
      {/* ================= HERO ================= */}
      <section data-hero className="cr-hero">
        <div data-hero-frame className="hero-frame">
          <div data-hero-img className="cr-hero-img" />
          <div className="cr-hero-tint" />
          <div data-hero-shade className="hero-shade" />
        </div>
        <div data-hero-type className="cr-hero-type">
          <h1>
            <span className="mask"><span data-hero-line className="block">Careers</span></span>
          </h1>
          <p data-hero-fade className="cr-hero-sub">Join Our Team of Innovators</p>
        </div>
      </section>

      {/* ================= BUILD YOUR CAREER ================= */}
      <section className="cr-light cr-intro">
        <Split lines={["Build Your Career at NovintiX"]} className="cr-h2" />
        <p data-reveal className="cr-lead">
          At NovintiX, we believe our people are our greatest asset. We&rsquo;re always looking for talented
          individuals who share our passion for innovation and excellence in the life sciences industry.
        </p>
      </section>

      {/* ================= WHAT WE OFFER ================= */}
      <section className="cr-light cr-offer">
        <p data-reveal className="label cr-kicker">Why join us</p>
        <Split lines={["What We Offer"]} className="cr-h2" />
        <div className="cr-cards">
          {offers.map((o, i) => (
            <article key={o.title} data-reveal={i} className="cr-card">
              <span className="cr-ico">{offerIcons[i]}</span>
              <h3>{o.title}</h3>
              <p>{o.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ================= OPENINGS ================= */}
      <section id="openings" className="cr-open hexbg">
        <p data-reveal className="label cr-kicker">Current openings</p>
        <Split lines={["Explore opportunities to join", "our team of innovators"]} className="cr-h2" />
        {openings.map((j) => (
          <div key={j.title} data-reveal className="cr-job">
            <h3>{j.title}</h3>
            <p className="cr-loc">{j.location}</p>
            <p>{j.summary}</p>
            <ul>
              {j.requirements.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <p className="cr-apply">
              Mail your resume to {company.name} Inc., {company.address}.
            </p>
          </div>
        ))}
      </section>

      <CtaBanner
        eyebrow="Interested in joining NovintiX?"
        lines={["Can't find a", "suitable position?"]}
        text="We'd still love to hear from you. Send us your resume and let's have a conversation."
        label="Send your resume"
        href="/contact/"
      />
    </>
  );
}
