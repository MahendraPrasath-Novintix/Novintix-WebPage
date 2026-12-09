import Link from "next/link";
import { AutoVideo } from "./AutoVideo";
import Split from "./Split";

const px = (path: string, w = 1400) => `https://images.pexels.com/photos/${path}?auto=compress&cs=tinysrgb&w=${w}`;
const pv = (id: string, file: string) => `https://videos.pexels.com/video-files/${id}/${file}.mp4`;

const industries = [
  {
    name: "Pharma",
    photo: px("5118462/pexels-photo-5118462.jpeg"),
    video: pv("31522467", "13436988_1280_720_50fps"),
    alt: "Scientist in protective gear walking through a pharmaceutical cleanroom",
    body: "Engineering for pharma and biopharma, combination products, CDMOs and API manufacturers, from development through to GMP-compliant supply.",
  },
  {
    name: "MedTech",
    photo: px("8439004/pexels-photo-8439004.jpeg"),
    video: pv("32386519", "13814704_1280_720_100fps"),
    alt: "Precision robotic arm fitted with a surgical-style tool",
    body: "Engineering for medical devices, diagnostics and IVD, connected devices and surgical robotics, from design through to compliant, scalable production.",
  },
  {
    name: "Healthcare",
    photo: px("13176356/pexels-photo-13176356.jpeg"),
    video: pv("7089596", "7089596-hd_1280_720_25fps"),
    alt: "CT scanner in a bright hospital imaging room",
    body: "Engineering for hospitals, health systems and clinical laboratories, keeping equipment, systems and clinical AI safe, connected and accredited.",
  },
];

export default function Industries() {
  return (
    <section id="industries" data-curtain className="industries">
      <div className="ind-head">
        <div>
          <p className="label muted">Capabilities</p>
          <Split lines={["Industries We Serve"]} className="ind-title" />
        </div>
        <p className="muted ind-intro">
          A single engineering foundation across MedTech, Pharma and Healthcare, applied with the rigour and
          regulatory fluency each industry demands.
        </p>
      </div>

      <div className="ind-grid">
        {industries.map((ind, i) => (
          <article key={ind.name} data-cursor-label="Explore" data-video-host className={`ind-card${i === 1 ? " centre" : ""}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={ind.photo} alt={ind.alt} loading="lazy" className="ind-media" />
            <AutoVideo src={ind.video} trigger="hover" className="ind-media" />
            <div className="ind-tint" />
            <div className="ind-fade" />
            <div className="ind-body">
              <h3>{ind.name}</h3>
              <p>{ind.body}</p>
              <Link href="/contact/" className="label amber">Explore {ind.name} →</Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
