import { useEffect } from "react";
import {
  CERTIFICATIONS,
  EDUCATION_ENTRIES,
  EXPERIENCE_ENTRIES,
  PORTFOLIO_PROFILE,
  PROJECTS,
} from "../data/portfolioData";

interface ResumePageProps {
  onBack: () => void;
}

const ResumePage = ({ onBack }: ResumePageProps) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  return (
    <main className="container resume-shell" style={{ maxWidth: "920px" }}>
      <div className="resume-bar">
        <button className="btn btn--ghost btn--small" type="button" onClick={onBack}>
          ← Back to portfolio
        </button>
        <div className="resume-bar__actions">
          <a
            className="btn btn--ghost btn--small"
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            View Resume PDF ↗
          </a>
          <a
            className="btn btn--primary btn--small"
            href="/resume.pdf"
            download="Piyush_Gupta_Resume.pdf"
          >
            Download Resume ↓
          </a>
          <button
            className="btn btn--ghost btn--small"
            type="button"
            onClick={() => window.print()}
          >
            Print Web Sheet
          </button>
        </div>
      </div>

      <article className="resume-sheet">
        <header className="r-head">
          <h1>
            {PORTFOLIO_PROFILE.firstName} <em>{PORTFOLIO_PROFILE.lastName}</em>
          </h1>
          <p className="role">
            {PORTFOLIO_PROFILE.location} · {PORTFOLIO_PROFILE.degree} ({PORTFOLIO_PROFILE.sgpaSummary})
          </p>
          <ul className="r-links">
            <li>
              <a className="link-u" href={`mailto:${PORTFOLIO_PROFILE.email}`}>
                {PORTFOLIO_PROFILE.email}
              </a>
            </li>
            <li>
              <a className="link-u" href={PORTFOLIO_PROFILE.phoneHref}>
                {PORTFOLIO_PROFILE.phoneDisplay}
              </a>
            </li>
            <li>
              <a className="link-u" href={PORTFOLIO_PROFILE.links.github} target="_blank" rel="noopener noreferrer">
                github.com/{PORTFOLIO_PROFILE.githubUsername}
              </a>
            </li>
            <li>
              <a className="link-u" href={PORTFOLIO_PROFILE.links.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a className="link-u" href={PORTFOLIO_PROFILE.links.vercel} target="_blank" rel="noopener noreferrer">
                Vercel Projects
              </a>
            </li>
          </ul>
        </header>

        <section className="r-sec">
          <h2>Career Objective</h2>
          <p style={{ color: "var(--text-muted)", fontSize: "var(--step--1)" }}>
            {PORTFOLIO_PROFILE.careerObjective}
          </p>
        </section>

        <section className="r-sec">
          <h2>Education</h2>
          <div>
            {EDUCATION_ENTRIES.map((edu, idx) => (
              <div className="r-item" key={idx}>
                <div className="r-item__top">
                  <h3>{edu.org}</h3>
                  <span className="meta">{edu.date}</span>
                </div>
                <p className="sub">
                  {edu.title}
                  {edu.badge ? ` — ${edu.badge}` : ""}
                </p>
                <ul>
                  {edu.points.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="r-sec">
          <h2>Technical Skills</h2>
          <div className="r-skills">
            <p>
              <b>Languages:</b> C++, Python, JavaScript, TypeScript
            </p>
            <p>
              <b>Web &amp; Frontend Systems:</b> HTML5, CSS3, React 19, Next.js, Tailwind CSS, WebAssembly (Wasm), Three.js
            </p>
            <p>
              <b>Databases, AI &amp; Tooling:</b> FastAPI, Docker, Firebase (Firestore &amp; Auth), ONNX Runtime, Tesseract OCR, Git/GitHub, Vite, AI IDEs (Windsurf, Qoder)
            </p>
          </div>
        </section>

        <section className="r-sec">
          <h2>Projects</h2>
          <div>
            {PROJECTS.map((project) => (
              <div className="r-item" key={project.id}>
                <div className="r-item__top">
                  <h3>
                    {project.liveUrl ? (
                      <a
                        className="link-u"
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {project.title}
                      </a>
                    ) : (
                      project.title
                    )}
                    {project.statusBadge ? ` — ${project.statusBadge}` : ""}
                  </h3>
                  <span className="meta">{project.kicker}</span>
                </div>
                <p className="sub">{project.tags.join(", ")}</p>
                <ul>
                  {project.details.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="r-item">
              <div className="r-item__top">
                <h3>Portfolio Websites (1 &amp; 2)</h3>
                <span className="meta">React 19 · TypeScript · Three.js</span>
              </div>
              <p className="sub">React 19, TypeScript, Tailwind CSS, Three.js / Rapier Physics</p>
              <ul>
                <li>
                  Personal engineering portfolios showcasing shipped projects, interactive visuals, and verified credentials —{" "}
                  <a className="link-u" href={PORTFOLIO_PROFILE.links.portfolioPrimary} target="_blank" rel="noopener noreferrer">
                    Live Link
                  </a>{" "}
                  |{" "}
                  <a className="link-u" href={PORTFOLIO_PROFILE.links.portfolioSecondary} target="_blank" rel="noopener noreferrer">
                    Live Link 2
                  </a>
                  .
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="r-sec">
          <h2>Certifications &amp; Strengths</h2>
          <ul className="r-list">
            {CERTIFICATIONS.map((group) => (
              <li key={group.group}>
                <strong>{group.group}:</strong>{" "}
                {group.items.map((item, i) => (
                  <span key={item.label}>
                    {item.url ? (
                      <a className="link-u" href={item.url} target="_blank" rel="noopener noreferrer">
                        {item.label}
                      </a>
                    ) : (
                      item.label
                    )}
                    {i < group.items.length - 1 ? " · " : ""}
                  </span>
                ))}
              </li>
            ))}
          </ul>
        </section>

        <section className="r-sec">
          <h2>Experience</h2>
          {EXPERIENCE_ENTRIES.map((exp, idx) => (
            <div className="r-item" key={idx}>
              <div className="r-item__top">
                <h3>{exp.title}</h3>
                <span className="meta">{exp.date}</span>
              </div>
              <p className="sub">{exp.org}</p>
              <ul>
                {exp.points.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      </article>

      <p className="r-note">
        Use “View Resume PDF” or “Download Resume” above for the latest PDF, or “Print Web Sheet” for a printed copy.
      </p>
    </main>
  );
};

export default ResumePage;
