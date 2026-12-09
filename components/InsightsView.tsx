"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Split from "./Split";

type Item = { type: string; tags: string[]; model?: string; title: string; desc: string; kpi?: boolean; cta: string };

const items: Item[] = [
  { type: "Case study", tags: ["MedTech"], model: "Run", title: "Labeling as a Service", desc: "[Client type.] [One-line result: volume, cycle time or error rate.]", kpi: true, cta: "Read case study" },
  { type: "Article", tags: ["MedTech"], title: "Design controls that survive an audit: what good looks like", desc: "Suggested topic. A practical view of design-control readiness.", cta: "Read article" },
  { type: "White paper", tags: ["Life Sciences", "AI & Digital"], title: "[White paper title]: AI in regulated engineering", desc: "[One-line summary of the research and what the reader gains.]", cta: "Download" },
  { type: "Case study", tags: ["Pharma"], model: "Run", title: "NC / CAPA as a Service", desc: "[Client type.] [One-line result: backlog cleared, closure time.]", kpi: true, cta: "Read case study" },
  { type: "Article", tags: ["Pharma"], title: "Technology transfer without the surprises", desc: "Suggested topic. Where programmes slip, and how to stay ahead.", cta: "Read article" },
  { type: "Brochure", tags: ["All industries"], title: "NovintiX capabilities overview", desc: "Corporate brochure. Preview online or download the PDF.", cta: "Preview · Download" },
  { type: "Case study", tags: ["Healthcare"], model: "Build", title: "AI product or validation", desc: "[Client type.] [One-line result: what was validated and what it unlocked.]", kpi: true, cta: "Read case study" },
  { type: "Webinar", tags: ["Healthcare"], title: "[Webinar title]: expert session", desc: "[One-line summary and key takeaways.]", cta: "Watch the session" },
  { type: "Newsletter", tags: ["All industries"], title: "NovintiX newsletter: [issue]", desc: "[One-line summary of what is in this issue.]", cta: "Read the issue" },
];

const featured: Item[] = [
  { type: "Article", tags: ["MedTech"], title: "Design controls that survive an audit: what good looks like", desc: "Suggested topic. A practical view of design-control readiness.", cta: "Read article" },
  { type: "White paper", tags: ["Life Sciences", "AI & Digital"], title: "[White paper title]: AI in regulated engineering", desc: "[One-line summary of the research and what the reader gains.]", cta: "Download" },
  { type: "Report", tags: ["MedTech", "Pharma"], title: "[Report title]: industry perspectives", desc: "[One-line summary of the trend or market observation.]", cta: "Read report" },
];

const contentTypes = [
  "All content",
  "Case studies / Client stories",
  "Blogs & articles",
  "White papers & research",
  "Brochures & capability documents",
  "Press releases & news",
  "Reports & industry perspectives",
  "Webinars & events",
  "Newsletters",
];
const match: Record<string, string[]> = {
  "Case studies / Client stories": ["Case study"],
  "Blogs & articles": ["Article"],
  "White papers & research": ["White paper"],
  "Brochures & capability documents": ["Brochure"],
  "Press releases & news": ["Press release"],
  "Reports & industry perspectives": ["Report"],
  "Webinars & events": ["Webinar"],
  Newsletters: ["Newsletter"],
};

const NEWSLETTER_EMAIL = "connect@novintix.com";

function Card({ i, n = 0 }: { i: Item; n?: number }) {
  return (
    <article data-reveal={n % 3} className="in-card">
      <div className="in-thumb hexbg">
        <em>{i.type}</em>
        <i />
      </div>
      <div className="in-body">
        <div className="in-chips">
          {i.tags.map((t) => <span key={t}>{t}</span>)}
          {i.model && <span className="on">{i.model}</span>}
        </div>
        <h4>{i.title}</h4>
        <p>{i.desc}</p>
        {i.kpi && <div className="in-kpi">[00] <small>[Key success metric]</small></div>}
        <div className="in-foot"><span>[Date]</span><b>{i.cta} →</b></div>
      </div>
    </article>
  );
}

export default function InsightsView() {
  const [q, setQ] = useState("");
  const [type, setType] = useState("All content");
  const [model, setModel] = useState("All");
  const [industry, setIndustry] = useState("All industries");
  const [shown, setShown] = useState(6);
  const [subscribed, setSubscribed] = useState(false);

  const list = useMemo(
    () =>
      items.filter(
        (i) =>
          (type === "All content" || match[type]?.includes(i.type)) &&
          (model === "All" || i.model === model) &&
          (industry === "All industries" || i.tags.includes(industry)) &&
          (!q || (i.title + i.desc + i.tags.join(" ")).toLowerCase().includes(q.toLowerCase())),
      ),
    [q, type, model, industry],
  );

  function subscribe(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email") ?? "").trim();
    window.location.href = `mailto:${NEWSLETTER_EMAIL}?subject=${encodeURIComponent("Subscribe to NovintiX insights")}&body=${encodeURIComponent(`Please add ${email} to the NovintiX insights list.`)}`;
    setSubscribed(true);
  }

  return (
    <>
      {/* ================= FEATURED ================= */}
      <section className="in-section">
        <div className="in-head">
          <div>
            <p data-reveal className="label in-kicker">Featured insights</p>
            <Split lines={["Perspectives worth your time."]} className="in-h2" />
          </div>
          <a href="#all-insights" data-magnetic className="in-outline">View all insights →</a>
        </div>
        <div className="in-grid">
          {featured.map((f, n) => <Card key={f.title} i={f} n={n} />)}
        </div>

        <div id="all-insights" className="in-filters">
          <input placeholder="Search titles, topics and tags" aria-label="Search insights" value={q} onChange={(e) => setQ(e.target.value)} />
          <select aria-label="Industry" value={industry} onChange={(e) => setIndustry(e.target.value)}>
            {["All industries", "MedTech", "Pharma", "Healthcare", "Life Sciences"].map((o) => <option key={o}>{o}</option>)}
          </select>
          <select aria-label="Capability"><option>All capabilities</option></select>
          <select aria-label="Date"><option>Any time</option></select>
          <select aria-label="Sort"><option>Latest first</option></select>
        </div>
        <div className="in-tabs">
          {contentTypes.map((c) => (
            <button key={c} type="button" className={type === c ? "on" : ""} onClick={() => setType(c)}>{c}</button>
          ))}
        </div>
        <p className="label in-model-label">Engagement model · applies to case studies</p>
        <div className="in-tabs">
          {["All", "Run", "Own", "Build"].map((m) => (
            <button key={m} type="button" className={model === m ? "on" : ""} onClick={() => setModel(m)}>{m}</button>
          ))}
        </div>
        <div className="in-result-line"><b>{type}</b><span>Filters apply together</span></div>
      </section>

      {/* ================= RESULTS ================= */}
      <section className="in-results">
        {list.length === 0 ? (
          <p className="in-empty">No results. Try clearing a filter.</p>
        ) : (
          <div className="in-grid">
            {list.slice(0, shown).map((i, n) => <Card key={i.title} i={i} n={n} />)}
          </div>
        )}
        {shown < list.length && (
          <div className="in-more"><button type="button" className="in-outline" onClick={() => setShown(shown + 3)}>Load more</button></div>
        )}
      </section>

      {/* ================= NUMBERS ================= */}
      <section className="in-numbers hexbg">
        <p data-reveal className="label amber">By the numbers</p>
        <Split lines={["The numbers behind the stories."]} className="in-h2 light-text" />
        <div className="in-nums">
          <div data-reveal><big>80,000+</big><small>[Headline figure description]</small></div>
          {[1, 2, 3].map((n) => (
            <div key={n} data-reveal={n}><big>[00]</big><small>[Metric description]</small></div>
          ))}
        </div>
      </section>

      {/* ================= TESTIMONIALS + NEWSLETTER ================= */}
      <section className="in-section">
        <p data-reveal className="label in-kicker">Client testimonials</p>
        <Split lines={["In their words."]} className="in-h2" />
        <div className="in-quote">
          <div data-reveal className="in-quote-big">
            <span aria-hidden>&ldquo;</span>
            [Client quote: two sentences on what changed once NovintiX owned the programme.]
            <p>[Name] · [Role], [Client] · MedTech</p>
          </div>
          <div className="in-quote-list">
            {["Pharma", "Healthcare", "MedTech"].map((k, n) => (
              <div key={k} data-reveal={n} className="in-quote-small">
                <span className="label in-kicker">{k}</span>
                <p>&ldquo;[Client quote, one or two sentences.]&rdquo;</p>
                <small>[Name], [Role], [Client logo]</small>
              </div>
            ))}
          </div>
        </div>

        <div className="in-inbox">
          <div>
            <h3>Get new insights in your inbox.</h3>
            <p>Curated updates and periodic knowledge releases from NovintiX.</p>
          </div>
          <form onSubmit={subscribe}>
            <input name="email" type="email" required placeholder="Work email" aria-label="Work email" />
            <button type="submit" className="in-pill">Subscribe →</button>
          </form>
          {subscribed && <p role="status" className="in-note">Your email app should have opened to send the request.</p>}
        </div>
      </section>

      {/* ================= TALK ================= */}
      <section className="in-talk">
        <div>
          <p data-reveal className="label amber">Let&rsquo;s build what comes next</p>
          <Split lines={["Have a challenge in mind?", "Let’s talk."]} className="in-h2 light-text" />
        </div>
        <div data-reveal>
          <p>Tell us what you need to own, build or run. We&rsquo;ll come back with a view, not a brochure.</p>
          <Link href="/contact/" data-magnetic className="in-pill big">Start a conversation →</Link>
        </div>
      </section>
    </>
  );
}
