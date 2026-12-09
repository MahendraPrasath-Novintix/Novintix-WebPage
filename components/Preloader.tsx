import Logo from "./Logo";

export default function Preloader() {
  return (
    <div data-preloader className="preloader" aria-hidden>
      <Logo height={36} />
      <div>
        <div className="pre-row">
          <p className="label fog">Accelerate transformation</p>
          <p data-counter className="pre-count">000</p>
        </div>
        <div className="pre-track">
          <div data-preloader-bar className="pre-bar" />
        </div>
      </div>
    </div>
  );
}
