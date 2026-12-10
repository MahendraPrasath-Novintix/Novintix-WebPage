import Link from "next/link";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Industries from "@/components/Industries";
import { PheenixSection } from "@/components/PheenixSection";
import OwnBuildRun from "@/components/OwnBuildRun";
import FinalCta from "@/components/FinalCta";
import LatestNews from "@/components/LatestNews";

export default function Home() {
  return (
    <>
      <Hero
        tall
        media
        lines={[
          <>Engineering</>,
          <span key="i" className="amber">
            <span className="sr-only">Intelligence</span>
            <span aria-hidden>
              Intell<span className="dotless">&#305;<svg viewBox="0 0 24 24" className="spark"><path d="M12 0c.6 7 5 11.400 12 12-7 .6-11.400 5-12 12-.6-7-5-11.400-12-12 7-.6 11.400-5 12-12Z" /></svg></span>gence
            </span>
          </span>,
          <>Partner</>,
        ]}
        text="NovintiX brings engineering, digital and AI together for regulated industries. We own the programme, build the solution and run the operation, so what you plan is what reaches production."
        actions={
          <>
            <a href="#industries" data-magnetic className="label btn">Explore Industries →</a>
            <Link href="/contact/" data-magnetic className="label btn ghost">Let&rsquo;s Talk</Link>
          </>
        }
      />

      <Marquee />

      <section aria-label="Headline results" data-curtain className="section light">
        <div className="stats">
          {[0, 1, 2].map((i) => (
            <div key={i} data-reveal={i} className="stat">
              <p className="label muted">Headline result metric</p>
              <strong>00+</strong>
              <span className="ph">Placeholder: add approved figure</span>
            </div>
          ))}
        </div>
      </section>

      <Industries />

      <OwnBuildRun />

      <PheenixSection />

      <LatestNews />

      <FinalCta />
    </>
  );
}

