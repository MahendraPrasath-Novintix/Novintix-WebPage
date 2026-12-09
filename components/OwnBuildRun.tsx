import Split from "./Split";

/** Three stacked chevrons, light to dark; `flip` points them the other way. */
const Chevrons = ({ flip = false }: { flip?: boolean }) => (
  <svg viewBox="0 0 64 60" className={`obr-chev${flip ? " flip" : ""}`} aria-hidden>
    <path d="M24 4 52 30 24 56h-12l28-26L12 4Z" fill="#f4c98a" />
    <path d="M12 4 40 30 12 56H0l28-26L0 4Z" fill="#f5a302" transform="translate(10 0)" />
    <path d="M12 4 40 30 12 56H0l28-26L0 4Z" fill="#e58a00" transform="translate(-2 0)" />
  </svg>
);

const steps = [
  { word: "OWN", text: "We take full responsibility for programmes with a defined start and finish, from separation to the site transfer." },
  { word: "BUILD", text: "We engineer, validate and handover solutions that work in production, not just in the plan." },
  { word: "RUN", text: "We operate recurring work as a service, with the people, process, tools and systems to sustain it." },
];

export default function OwnBuildRun() {
  return (
    <section className="obr">
      <Split lines={["Accountable from plan to production."]} className="obr-h" />
      <p data-reveal className="obr-lead">
        We don&rsquo;t just deliver solutions. We own the responsibility, build for your needs and run them to deliver lasting outcomes.
      </p>
      <div className="obr-row">
        {steps.map((s, i) => (
          <div key={s.word} className="obr-step-wrap">
            {i > 0 && (<span className="obr-gap"><Chevrons flip /><Chevrons /></span>)}
            <div data-reveal={i} className="obr-step">
              <h3>{s.word}</h3>
              <p>{s.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
