import Split from "./Split";

/** Closing conversation block that sits directly above the footer. */
export default function FinalCta() {
  return (
    <section className="fcta">
      <svg aria-hidden viewBox="0 0 420 424" preserveAspectRatio="xMaxYMid meet" className="fcta-x">
        <g fill="#5b5b3c">
          <polygon points="68,424 155,424 420,100 420,12" />
          <polygon points="134,27 210,27 299,127 256,178" />
          <polygon points="361,185 420,245 420,343 320,238" />
        </g>
      </svg>
      <div className="fcta-inner">
        <Split lines={["Your challenge. Our", "next conversation."]} className="fcta-h" />
        <p data-reveal className="fcta-tag">
          Engineering <span className="amber">Intelligence</span> Partner
        </p>
        <span data-reveal className="fcta-line" aria-hidden />
      </div>
    </section>
  );
}
