import {
  ENGINEERING_PRINCIPLES,
  MILESTONES,
  PORTFOLIO_PROFILE,
} from "../data/portfolioData";

const About = () => {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="container">
        <header className="section-head">
          <p className="section-index" data-reveal>
            <b>01</b> About
          </p>
          <h2 className="section-title" id="about-title" data-reveal style={{ "--d": 1 } as React.CSSProperties}>
            Engineering that holds up — from <em>client compute</em> to the last pixel.
          </h2>
        </header>

        <div className="about__grid">
          <div className="about__intro" data-reveal style={{ "--d": 1 } as React.CSSProperties}>
            <p className="about__lead">
              I’m a second-year Computer Science undergraduate (<strong>SYCS</strong>) at BNN College,
              Bhiwandi — turning real student and creator pain points into software people rely on.
            </p>
            <p>
              Instead of leaving projects as classroom demos, I focus on shipped systems:{" "}
              <strong>BNN CS Study Hub</strong> (adopted by 107+ peers across 4 semesters) and{" "}
              <strong>FlashCrush</strong> (a zero-upload WebAssembly &amp; ONNX studio with 17+ tools).
            </p>
            <p>
              Alongside full-stack React, TypeScript, and Firebase work, I’m currently developing{" "}
              <strong>Kairo AI Assistant</strong> — a desktop-first AI companion built for fast everyday workflows.
            </p>
          </div>

          <ol className="principles" role="list">
            {ENGINEERING_PRINCIPLES.map((p, idx) => (
              <li
                key={p.roman}
                className="principle"
                data-reveal
                style={{ "--d": idx + 2 } as React.CSSProperties}
              >
                <span className="principle__n mono">{p.roman}</span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="about__lower">
          <dl className="facts" data-reveal>
            <div>
              <dt className="mono">Degree</dt>
              <dd>{PORTFOLIO_PROFILE.degree}</dd>
            </div>
            <div>
              <dt className="mono">College</dt>
              <dd>{PORTFOLIO_PROFILE.college}</dd>
            </div>
            <div>
              <dt className="mono">Standing</dt>
              <dd>
                <span className="facts__big">SYCS</span>
              </dd>
            </div>
            <div>
              <dt className="mono">Based In</dt>
              <dd>{PORTFOLIO_PROFILE.location}</dd>
            </div>
          </dl>

          <div className="milestones" data-reveal style={{ "--d": 1 } as React.CSSProperties}>
            <h3 className="mono milestones__title">Milestones</h3>
            <ol className="milestones__list" role="list">
              {MILESTONES.map((m, idx) => (
                <li key={idx}>
                  <time className="mono">{m.date}</time>
                  <p>{m.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
