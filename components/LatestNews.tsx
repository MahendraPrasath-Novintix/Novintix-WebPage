import Link from "next/link";

export default function LatestNews() {
  return (
    <section aria-labelledby="news-h" className="news">
      <div className="news-head">
        <h2 id="news-h">Latest News | Insights</h2>
        <Link href="/insights/" className="news-all">All insights</Link>
      </div>
      <div className="news-grid">
        <article className="news-main">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/news-depuy.jpg" alt="Surgeons using VELYS Hip Navigation during total hip arthroplasty" />
          <p className="news-meta">Johnson &amp; Johnson MedTech &nbsp;•&nbsp; 09 June 2026</p>
          <h3>DePuy Synthes Launches VELYS™ Hip Navigation with AI to Support Intraoperative Consistency and Efficiency in Total Hip Arthroplasty</h3>
          <p className="news-body">Use of VELYS™ Hip Navigation with AI Assistance demonstrated reproducible landmark identification and reduced workflow time by 57% compared to manual workflows (5.33 vs. 2.27 minutes). DePuy Synthes, a global leader in orthopaedic technologies and solutions, today announced the U.S. commercial availability of VELYS™ Hip Navigation with AI Assistance. This next-generation software solution, powered by the VELYS™ Hub</p>
          <Link href="/insights/" className="news-read">Read the news →</Link>
        </article>
        <div className="news-side">
          <article>
            <p className="news-meta">Stryker Neurovascular <span aria-hidden>↗</span></p>
            <h3>Stryker launches new coil shape for new possibilities in aneurysm treatment</h3>
            <Link href="/insights/" className="news-read">Read the news →</Link>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/news-stryker.jpg" alt="Embolic coil for aneurysm treatment" />
          </article>
          <article>
            <p className="news-meta">Alcon <span aria-hidden>↗</span></p>
            <h3>Alcon Launches UNITY® CS at COS 2026, Advancing the Next Generation of Surgical Innovation in Canada</h3>
            <Link href="/insights/" className="news-read">Read the news →</Link>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/news-alcon.jpg" alt="Ophthalmic surgical microscope in an operating room" />
          </article>
          <form className="news-sub" action="#">
            <label htmlFor="nl-email">Subscribe for Newsletter</label>
            <div>
              <input id="nl-email" type="email" placeholder="Work email" required />
              <button type="submit">Subscribe</button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
