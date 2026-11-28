import Image from "next/image";
import { C, L } from "../../components/LanguageProvider";
import { aboutHighlights, aboutNarrative, historyNarrative, timeline } from "./data";
import "./page.css";

const timelineIcons = [
  "/images/timeline-1970.png",
  "/images/timeline-1980.png",
  "/images/timeline-1990.png",
  "/images/timeline-2000.png",
  "/images/timeline-kini.png",
];

export default function Sejarah() {
  return (
    <section id="sejarah" className="page active">
      <svg
        className="corner-ribbon"
        viewBox="0 0 260 140"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M0,0 L260,0 Q120,75 0,45 Z"
          fill="#F1E1C4"
          opacity="0.15"
        ></path>
        <path
          d="M0,0 L190,0 Q95,55 0,28 Z"
          fill="#C6874A"
          opacity="0.3"
        ></path>
      </svg>

      <div className="sejarah-about-inner">
        <div className="about-media">
          <Image
            className="about-photo-main"
            src="/images/batagor.jpeg"
            alt="Ilustrasi sepiring Batagor hangat dengan saus kacang dan jeruk limau"
            width={736}
            height={736}
            sizes="(max-width: 768px) 100vw, 420px"
            priority
          />

          <Image
            className="about-photo-sauce"
            src="/images/sauss_kacang.jpeg"
            alt="Saus Kacang"
            width={736}
            height={736}
            sizes="180px"
          />
        </div>

        <div className="about-text">
          <h2 className="script-heading">
            <C k="aboutTitle" />
          </h2>

          <p>
            <C k="aboutIntro" />
          </p>

          {aboutNarrative.map((item, idx) => (
            <p key={idx}>
              <L {...item} />
            </p>
          ))}

          <div className="about-highlights">
            {aboutHighlights.map((item) => (
              <div className="about-highlight-card" key={item.label.en}>
                <span className="about-highlight-label">
                  <L {...item.label} />
                </span>
                <strong className="about-highlight-value">
                  <L {...item.value} />
                </strong>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="sejarah-story-inner">

        <div className="history-text">
          <h2 className="script-heading">
            <C k="historyTitle" />
          </h2>

          <p>
            <C k="historyIntro" />
          </p>

          {historyNarrative.map((item, idx) => (
            <p key={idx}>
              <L {...item} />
            </p>
          ))}
        </div>

        <div className="history-illustration">
          <Image
            className="history-photo"
            src="/images/gerobak.jpg"
            alt="Pedagang batagor dengan gerobaknya"
            width={960}
            height={700}
            sizes="(max-width: 768px) 100vw, 550px"
          />
        </div>

      </div>

      <div className="sejarah-timeline-section">
        <h2 className="timeline-title">
          <L
            id="Perjalanan Batagor dari Masa ke Masa"
            en="Batagor Through the Years"
          />
        </h2>

        <div className="timeline-scroll">
          <div className="timeline-track">

            <div className="timeline-item">

              <div className="node-circle">
                <Image
                  src={timelineIcons[0]}
                  alt=""
                  width={64}
                  height={64}
                />
              </div>

              <span className="node-label">
                <L
                  id="~ Akhir 1970-an"
                  en="~ Late 1970s"
                />
              </span>

              <p className="node-desc">
                <L
                  id="Batagor mulai dikenal di Bandung."
                  en="Batagor began gaining recognition in Bandung."
                />
              </p>

            </div>

            {timeline.map((node, idx) => (
              <div
                className="timeline-item"
                key={node.year.en}
              >

                <div className="node-circle">
                  <Image
                    src={timelineIcons[idx + 1] ?? timelineIcons[4]}
                    alt=""
                    width={64}
                    height={64}
                  />
                </div>

                <span className="node-label">
                  <L {...node.year} />
                </span>

                <p className="node-desc">
                  <L {...node.desc} />
                </p>

              </div>
            ))}

          </div>
        </div>
      </div>

    </section>
  );
}
