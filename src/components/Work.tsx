import { useState } from "react";
import { PORTFOLIO_PROFILE, ProjectItem, PROJECTS } from "../data/portfolioData";

function renderVisual(visualType: ProjectItem["visualType"]) {
  switch (visualType) {
    case "kavachscan":
      return (
        <svg className="vis-svg" viewBox="0 0 420 300">
          <defs>
            <linearGradient id="ks-edge" x1="0" x2="1">
              <stop offset="0" stopColor="#2563EB" />
              <stop offset="1" stopColor="#7DD3FC" />
            </linearGradient>
          </defs>
          <g stroke="rgba(125,211,252,.07)">
            <path d="M0 60h420M0 120h420M0 180h420M0 240h420M70 0v300M140 0v300M210 0v300M280 0v300M350 0v300" />
          </g>
          <path className="vis-svg__edge" d="M120 92 C 140 92, 140 150, 156 150" stroke="url(#ks-edge)" />
          <path className="vis-svg__edge" d="M120 150 H 156" stroke="url(#ks-edge)" />
          <path className="vis-svg__edge vis-svg__edge--b" d="M120 208 C 140 208, 140 150, 156 150" stroke="rgba(125,211,252,.45)" />
          <path className="vis-svg__edge" d="M260 150 C 270 150, 270 114, 280 114" stroke="url(#ks-edge)" />
          <path className="vis-svg__edge vis-svg__edge--b" d="M260 150 C 270 150, 270 186, 280 186" stroke="rgba(125,211,252,.35)" />
          <circle className="vis-svg__pulse" r="4" fill="#F2F7FF">
            <animateMotion dur="3.4s" repeatCount="indefinite" path="M120 150 H 156 L 260 150 C 270 150, 270 114, 280 114" />
          </circle>
          <g className="vis-svg__node">
            <rect x="24" y="74" width="96" height="36" rx="18" />
            <text x="72" y="96">UPI QR</text>
          </g>
          <g className="vis-svg__node">
            <rect x="24" y="132" width="96" height="36" rx="18" />
            <text x="72" y="154">URL / SSRF</text>
          </g>
          <g className="vis-svg__node">
            <rect x="24" y="190" width="96" height="36" rx="18" />
            <text x="72" y="212">APK Static</text>
          </g>
          <g className="vis-svg__node is-ok">
            <rect x="156" y="128" width="104" height="44" rx="22" />
            <text x="208" y="154">Risk Engine</text>
          </g>
          <g className="vis-svg__node is-ok">
            <rect x="280" y="96" width="122" height="36" rx="18" />
            <text x="341" y="118">0–100 Score</text>
          </g>
          <g className="vis-svg__node is-sub">
            <rect x="280" y="164" width="122" height="44" rx="22" />
            <text x="341" y="183" style={{ fontSize: "9.5px" }}>
              <tspan x="341">SAFE / SUSPICIOUS</tspan>
              <tspan x="341" dy="12">/ DANGER</tspan>
            </text>
          </g>
          <text className="vis-svg__label" x="28" y="38">
            PRE-CLICK RISK TRIAGE · UPI · URL · APK
          </text>
        </svg>
      );

    case "studyhub":
      return (
        <div className="vis-study">
          <div className="doc doc--3"></div>
          <div className="doc doc--2"></div>
          <div className="doc doc--1">
            <i></i>
            <i></i>
            <i className="hl"></i>
            <i></i>
            <i className="hl hl--b"></i>
            <i></i>
            <i></i>
            <span className="doc__scan"></span>
          </div>
          <div className="vis-study__qa glass">
            <span className="mono">Vault · Semesters 1–4</span>
            <span className="mono a">107+ Active CS Students</span>
          </div>
        </div>
      );

    case "flashcrush":
      return (
        <svg className="vis-svg" viewBox="0 0 420 300">
          <defs>
            <linearGradient id="fc-edge" x1="0" x2="1">
              <stop offset="0" stopColor="#2563EB" />
              <stop offset="1" stopColor="#7DD3FC" />
            </linearGradient>
          </defs>
          <g stroke="rgba(125,211,252,.07)">
            <path d="M0 60h420M0 120h420M0 180h420M0 240h420M70 0v300M140 0v300M210 0v300M280 0v300M350 0v300" />
          </g>
          <path className="vis-svg__edge" d="M135 150 C 175 150, 185 90, 248 90" stroke="url(#fc-edge)" />
          <path className="vis-svg__edge vis-svg__edge--b" d="M135 150 C 175 150, 185 210, 248 210" stroke="rgba(125,211,252,.35)" />
          <path className="vis-svg__edge" d="M26 150 H 72" stroke="rgba(125,211,252,.4)" />
          <g className="vis-svg__node">
            <rect x="72" y="128" width="98" height="44" rx="22" />
            <text x="121" y="154">Wasm / ONNX</text>
          </g>
          <g className="vis-svg__node is-ok">
            <rect x="248" y="68" width="128" height="44" rx="22" />
            <text x="312" y="94">29+ Tools Ready</text>
          </g>
          <g className="vis-svg__node is-sub">
            <rect x="248" y="188" width="128" height="44" rx="22" />
            <text x="312" y="214">Zero Upload + P2P</text>
          </g>
          <circle className="vis-svg__pulse" r="4" fill="#F2F7FF">
            <animateMotion dur="3.2s" repeatCount="indefinite" path="M26 150 H 135 C 175 150, 185 90, 248 90 H 312" />
          </circle>
          <text className="vis-svg__label" x="28" y="38">
            CLIENT-SIDE PDF · OCR · AI STUDIO
          </text>
        </svg>
      );

    case "kairo":
      return (
        <div className="vis-kairo">
          <p className="vis-kairo__prompt mono">kairo &gt; “cpu health · ram · local Q&amp;A”</p>
          <ol className="vis-kairo__pipe">
            <li style={{ "--i": 0 } as React.CSSProperties}>Telemetry</li>
            <li style={{ "--i": 1 } as React.CSSProperties}>CPU/RAM</li>
            <li style={{ "--i": 2 } as React.CSSProperties}>Context</li>
            <li style={{ "--i": 3 } as React.CSSProperties}>Remind</li>
            <li style={{ "--i": 4 } as React.CSSProperties}>Local Q&amp;A</li>
          </ol>
          <p className="vis-kairo__out mono">in development · python 77.8% · typescript 18.8%</p>
        </div>
      );

    case "stresssense":
      return (
        <svg className="vis-svg" viewBox="0 0 420 300">
          <g stroke="rgba(125,211,252,.07)">
            <path d="M0 60h420M0 120h420M0 180h420M0 240h420M70 0v300M140 0v300M210 0v300M280 0v300M350 0v300" />
          </g>
          <path
            d="M24 170 H 92 L 116 146 L 138 192 L 164 98 L 190 218 L 216 142 L 242 170 H 310 L 332 138 L 352 170 H 396"
            fill="none"
            stroke="#7DD3FC"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle className="vis-svg__pulse" r="4.5" fill="#F2F7FF">
            <animateMotion
              dur="3.6s"
              repeatCount="indefinite"
              path="M24 170 H 92 L 116 146 L 138 192 L 164 98 L 190 218 L 216 142 L 242 170 H 310 L 332 138 L 352 170 H 396"
            />
          </circle>
          <g className="vis-svg__node is-ok">
            <rect x="234" y="54" width="162" height="36" rx="18" />
            <text x="315" y="76">Load: Low | Mod | High</text>
          </g>
          <text className="vis-svg__label" x="28" y="38">
            KEYSTROKE RHYTHM · COGNITIVE LOAD
          </text>
        </svg>
      );

    case "quickqr":
      return (
        <div className="vis-qr">
          <div className="plane" style={{ "--z": 3 } as React.CSSProperties}>
            <span className="mono">SVG / PNG raster export</span>
          </div>
          <div className="plane" style={{ "--z": 2 } as React.CSSProperties}>
            <span className="mono">custom color matrices</span>
          </div>
          <div className="plane" style={{ "--z": 1 } as React.CSSProperties}>
            <span className="mono">dynamic payload encoder</span>
          </div>
          <div className="plane plane--db" style={{ "--z": 0 } as React.CSSProperties}>
            <span className="mono">100% client-side DOM</span>
          </div>
        </div>
      );
  }
}

const Work = () => {
  const [openMap, setOpenMap] = useState<Record<string, boolean>>({});

  const toggleProject = (id: string) => {
    setOpenMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="section projects" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <header className="section-head">
          <p className="section-index" data-reveal>
            <b>03</b> Selected work
          </p>
          <h2 className="section-title" id="projects-title" data-reveal style={{ "--d": 1 } as React.CSSProperties}>
            Products shipped, and <em>what’s next.</em>
          </h2>
          <p className="section-lede" data-reveal style={{ "--d": 2 } as React.CSSProperties}>
            Practical software engineered around clear constraints — pre-click security triage,
            offline privacy in WebAssembly, campus-scale utility, and desktop-native AI assistance.
          </p>
        </header>

        <div className="work">
          {PROJECTS.map((project) => {
            const isOpen = !!openMap[project.id];
            return (
              <article
                key={project.id}
                className={`case${project.flip ? " case--flip" : ""}`}
                data-reveal
                aria-labelledby={`${project.id}-title`}
              >
                <div className="case__visual" data-tilt aria-hidden="true">
                  {renderVisual(project.visualType)}
                </div>

                <div className="case__body">
                  <p className="case__kicker mono">
                    <span>{project.number}</span> {project.kicker}
                    {project.statusBadge && (
                      <span className="case__status">{project.statusBadge}</span>
                    )}
                  </p>

                  <h3 className="case__title" id={`${project.id}-title`}>
                    {project.title}
                    {project.subtitle && <span className="case__sub">{project.subtitle}</span>}
                  </h3>

                  <p className="case__problem">{project.problem}</p>

                  <ul className="case__metrics" role="list">
                    {project.metrics.map((metric, idx) => (
                      <li key={idx}>
                        <b>{metric.value}</b>
                        <span>{metric.label}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="tags" role="list">
                    {project.tags.map((tag) => (
                      <li className="tag" key={tag}>
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <button
                    className="case__toggle"
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${project.id}-more`}
                    onClick={() => toggleProject(project.id)}
                  >
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-plus" />
                    </svg>
                    {isOpen ? " Close case study" : " Case study"}
                  </button>

                  <div className={`case__more${isOpen ? " is-open" : ""}`} id={`${project.id}-more`}>
                    <div>
                      <h4 className="mono">{project.detailsHeading}</h4>
                      <ul>
                        {project.details.map((line, i) => (
                          <li key={i}>{line}</li>
                        ))}
                      </ul>
                      {project.note && <p className="case__note mono">{project.note}</p>}
                    </div>
                  </div>

                  {(project.liveUrl || project.repoUrl) && (
                    <div className="case__links">
                      {project.liveUrl && (
                        <a
                          className="btn btn--ghost btn--small"
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <svg aria-hidden="true">
                            <use href="#i-ext" />
                          </svg>
                          Live app
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          className="btn btn--ghost btn--small"
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <svg aria-hidden="true">
                            <use href="#i-github" />
                          </svg>
                          Repository
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <p className="work__more" data-reveal>
          <a
            className="link-u"
            href={`${PORTFOLIO_PROFILE.links.github}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
          >
            More repositories on GitHub{" "}
            <svg className="icon" aria-hidden="true">
              <use href="#i-arrow" />
            </svg>
          </a>
        </p>
      </div>
    </section>
  );
};

export default Work;
