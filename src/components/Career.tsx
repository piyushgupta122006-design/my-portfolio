import {
  CERTIFICATIONS,
  EDUCATION_ENTRIES,
  EXPERIENCE_ENTRIES,
  PORTFOLIO_PROFILE,
} from "../data/portfolioData";

const Career = () => {
  return (
    <>
      {/* ====================================================== RECOGNITION */}
      <section className="section honors" id="achievements" aria-labelledby="honors-title">
        <div className="container">
          <header className="section-head">
            <p className="section-index" data-reveal>
              <b>05</b> Recognition &amp; standing
            </p>
            <h2 className="section-title" id="honors-title" data-reveal style={{ "--d": 1 } as React.CSSProperties}>
              Verified credentials, <em>on the record.</em>
            </h2>
          </header>

          <div className="wall">
            <article className="honor honor--hero" data-reveal>
              <p className="honor__label" aria-hidden="true">
                7.73
              </p>
              <div className="honor__body">
                <p className="mono">B.Sc. Computer Science · BNN College (SYCS)</p>
                <h3>Upward Academic Progression</h3>
                <p>
                  Consistent semester-over-semester SGPA growth across Mumbai University coursework:
                  Sem 1 (7.09) → Sem 2 (7.27) → Sem 3 (7.73 SGPA), alongside 5+ shipped platforms.
                </p>
              </div>
            </article>

            <article className="honor honor--tall" data-reveal style={{ "--d": 1 } as React.CSSProperties}>
              <p className="honor__label" aria-hidden="true">
                29+
              </p>
              <div className="honor__body">
                <p className="mono">Flash Crush Studio</p>
                <h3>100% On-Device Suite</h3>
                <p>Zero-upload PDF, ONNX background removal, OCR, and P2P Drop running in WebAssembly.</p>
                <a className="link-u mono" href="#flashcrush-title">
                  See project ↗
                </a>
              </div>
            </article>

            <article className="honor" data-reveal style={{ "--d": 2 } as React.CSSProperties}>
              <p className="honor__label" aria-hidden="true">
                IBM
              </p>
              <div className="honor__body">
                <p className="mono">Credly Verified · Feb 2026</p>
                <h3>AI Fundamentals</h3>
                <p>IBM SkillsBuild certified in Artificial Intelligence, Process Controls &amp; Communication.</p>
                <a
                  className="link-u mono"
                  href="https://www.credly.com/badges/fab13010-9ab5-4bc5-a4b9-71d39992a685"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Verify badge ↗
                </a>
              </div>
            </article>

            <article className="honor honor--code" data-reveal style={{ "--d": 1 } as React.CSSProperties}>
              <div className="honor__body">
                <p className="mono">Production &amp; Deployment Snapshot</p>
                <h3>Shipping across web, Wasm &amp; desktop</h3>
                <p className="honor__fine mono">
                  Live builds hosted on Vercel &amp; open-source repositories on GitHub
                </p>
              </div>
              <ul className="scores" role="list">
                <li>
                  <span className="mono">Flash Crush</span>
                  <b>29+</b>
                  <small>client-side tools</small>
                </li>
                <li>
                  <span className="mono">Study Hub</span>
                  <b>107+</b>
                  <small>active peers</small>
                </li>
                <li>
                  <span className="mono">Sem 3 SGPA</span>
                  <b>7.73</b>
                  <small>B.Sc. CS (SYCS)</small>
                </li>
                <li>
                  <span className="mono">Active R&amp;D</span>
                  <b>Kairo</b>
                  <small>desktop telemetry AI</small>
                </li>
              </ul>
              <p className="honor__links">
                <a
                  className="link-u mono"
                  href={PORTFOLIO_PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub profile ↗
                </a>
                <a
                  className="link-u mono"
                  href={PORTFOLIO_PROFILE.links.vercel}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Vercel deployments ↗
                </a>
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ================================================= EXPERIENCE & EDU */}
      <section className="section path" id="experience" aria-labelledby="path-title">
        <div className="container">
          <header className="section-head">
            <p className="section-index" data-reveal>
              <b>06</b> Experience &amp; education
            </p>
            <h2 className="section-title" id="path-title" data-reveal style={{ "--d": 1 } as React.CSSProperties}>
              The path <em>so far.</em>
            </h2>
          </header>

          <div className="path__grid">
            <div className="timeline" data-timeline>
              <span className="timeline__rail" aria-hidden="true">
                <span className="timeline__fill"></span>
              </span>

              <h3 className="timeline__group mono" data-reveal>
                Building &amp; Engineering
              </h3>
              {EXPERIENCE_ENTRIES.map((entry, idx) => (
                <article className="entry" data-reveal key={`exp-${idx}`}>
                  <p className="entry__date mono">{entry.date}</p>
                  <h4 className="entry__title">{entry.title}</h4>
                  <p className="entry__org">{entry.org}</p>
                  <ul className="entry__points">
                    {entry.points.map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ul>
                </article>
              ))}

              <h3 className="timeline__group mono" data-reveal>
                Education
              </h3>
              {EDUCATION_ENTRIES.map((edu, idx) => (
                <article className="entry" data-reveal key={`edu-${idx}`}>
                  <p className="entry__date mono">{edu.date}</p>
                  <h4 className="entry__title">{edu.title}</h4>
                  <p className="entry__org">{edu.org}</p>
                  {edu.badge && <p className="entry__badge mono">{edu.badge}</p>}
                  <ul className="entry__points">
                    {edu.points.map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div className="certs" aria-labelledby="certs-title">
              <h3 className="certs__title" id="certs-title" data-reveal>
                Certifications &amp; Details <span className="mono">SYCS</span>
              </h3>
              <ul className="certs__list" role="list">
                {CERTIFICATIONS.map((group) => (
                  <li data-reveal key={group.group}>
                    <span className="mono">{group.group}</span>
                    <div>
                      {group.items.map((item) =>
                        item.url ? (
                          <a
                            key={item.label}
                            className="link-u"
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {item.label}
                          </a>
                        ) : (
                          <span key={item.label}>{item.label}</span>
                        )
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Career;
