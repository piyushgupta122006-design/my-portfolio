import {
  CREDENTIAL_SLOTS,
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
              Currently building, <em>on the record.</em>
            </h2>
          </header>

          <div className="wall">
            <article className="honor honor--hero" data-reveal>
              <p className="honor__label" aria-hidden="true">
                SYCS
              </p>
              <div className="honor__body">
                <p className="mono">B.Sc. Computer Science · BNN College</p>
                <h3>Second Year Undergraduate</h3>
                <p>
                  Pursuing B.Sc. CS (2025–2028) at BNN College, Bhiwandi (University of Mumbai) while
                  actively shipping campus platforms and on-device web tools.
                </p>
              </div>
            </article>

            <article className="honor honor--tall" data-reveal style={{ "--d": 1 } as React.CSSProperties}>
              <p className="honor__label" aria-hidden="true">
                107+
              </p>
              <div className="honor__body">
                <p className="mono">Campus Adoption</p>
                <h3>Real Student Impact</h3>
                <p>Co-built BNN CS Study Hub serving 107+ peers across 4 curriculum semesters.</p>
                <a className="link-u mono" href="#studyhub-title">
                  See project ↗
                </a>
              </div>
            </article>

            <article className="honor" data-reveal style={{ "--d": 2 } as React.CSSProperties}>
              <p className="honor__label" aria-hidden="true">
                AI
              </p>
              <div className="honor__body">
                <p className="mono">Active R&amp;D</p>
                <h3>Kairo AI Assistant</h3>
                <p>Desktop-first AI workflow companion currently in active development.</p>
              </div>
            </article>

            <article className="honor honor--code" data-reveal style={{ "--d": 1 } as React.CSSProperties}>
              <div className="honor__body">
                <p className="mono">Production &amp; Deployment Snapshot</p>
                <h3>Shipping across web, Wasm &amp; cloud</h3>
                <p className="honor__fine mono">
                  Live builds hosted on Vercel &amp; open-source repositories on GitHub
                </p>
              </div>
              <ul className="scores" role="list">
                <li>
                  <span className="mono">Study Hub</span>
                  <b>107+</b>
                  <small>active students</small>
                </li>
                <li>
                  <span className="mono">FlashCrush</span>
                  <b>17+</b>
                  <small>client-side tools</small>
                </li>
                <li>
                  <span className="mono">Privacy</span>
                  <b>100%</b>
                  <small>Wasm &amp; ONNX</small>
                </li>
                <li>
                  <span className="mono">Current Focus</span>
                  <b>Kairo</b>
                  <small>desktop AI (dev)</small>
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
                Academic &amp; Credentials <span className="mono">SYCS</span>
              </h3>
              <ul className="certs__list" role="list">
                {CREDENTIAL_SLOTS.map((slot) => (
                  <li data-reveal key={slot.group}>
                    <span className="mono">{slot.group}</span>
                    <div>
                      {slot.items.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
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
