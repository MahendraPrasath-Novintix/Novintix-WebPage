/** "Trusted by" strip: client wordmarks scrolling endlessly. */
export default function Marquee() {
  return (
    <section aria-label="Trusted by engineering leaders" className="trusted">
      <p className="label trusted-label">Trusted by engineering leaders</p>
      <div className="marquee">
        {[0, 1].map((r) => (
          <div key={r} className="marquee-row" aria-hidden={r === 1}>
            {Array.from({ length: 4 }).map((_, i) => (
              <span key={i} className="marquee-item">
                <span className="jnj">Johnson&amp;Johnson</span>
                <span className="colo">
                  <span className="colo-mark" />
                  Coloplast
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
