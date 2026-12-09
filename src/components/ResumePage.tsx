import { useEffect } from "react";
import {
  CREDENTIAL_SLOTS,
  CS_FUNDAMENTALS,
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
            download="Piyush_Gupta_Resume.pdf"
          >
            Download Resume PDF
          </a>
          <button
            className="btn btn--primary btn--small"
            type="button"
            onClick={() => window.print()}
          >
            Save as PDF / Print
          </button>
        </div>
      </div>

      <article className="resume-sheet">
        <header className="r-head">
          <h1>
            {PORTFOLIO_PROFILE.firstName} <em>{PORTFOLIO_PROFILE.lastName}</em>
          </h1>
          <p className="role">
            Full-Stack Developer &amp; AI Builder — {PORTFOLIO_PROFILE.degree} ({PORTFOLIO_PROFILE.yearBadge})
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
          <h2>Education</h2>
          <div>
            {EDUCATION_ENTRIES.map((edu, idx) => (
              <div className="r-item" key={idx}>
                <div className="r-item__top">
                  <h3>{edu.org}</h3>
                  <span className="meta">{edu.date}</span>
                </div>
                <p className="sub">{edu.title}</p>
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
          <h2>Skills</h2>
          <div className="r-skills">
            <p>
              <b>Languages:</b> JavaScript (ES6+), TypeScript, Python, Java, C++, SQL
            </p>
            <p>
              <b>Frontend:</b> React 18/19, Vite, HTML5, CSS3, Tailwind CSS, Framer Motion, PWA
            </p>
            <p>
              <b>Backend &amp; Data:</b> Firebase (Auth, Firestore), Node.js, REST APIs, IndexedDB
            </p>
            <p>
              <b>AI &amp; Client Compute:</b> Gemini API, WebAssembly (Wasm), ONNX AI, Tesseract OCR
            </p>
            <p>
              <b>Tooling &amp; Deploy:</b> Git, GitHub, GitHub Actions, Vercel
            </p>
            <p>
              <b>CS Fundamentals:</b> {CS_FUNDAMENTALS.join(", ")}
            </p>
          </div>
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
                    {project.statusBadge ? ` (${project.statusBadge})` : ""}
                  </h3>
                  <span className="meta">{project.kicker}</span>
                </div>
                <p className="sub">{project.tags.join(", ")}</p>
                <ul>
                  <li>{project.problem}</li>
                  {project.details.slice(0, 2).map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="r-sec">
          <h2>Status &amp; Channels</h2>
          <ul className="r-list">
            {CREDENTIAL_SLOTS.map((slot) => (
              <li key={slot.group}>
                <strong>{slot.group}:</strong> {slot.items.join(" · ")}
              </li>
            ))}
            <li>
              <strong>Content &amp; Socials:</strong> YouTube (@SigmaHaddi-n5k) · Instagram (@gpiyush66)
            </li>
          </ul>
        </section>
      </article>

      <p className="r-note">
        Use “Save as PDF / Print” above for a formatted print sheet, or click “Download Resume PDF” for the direct PDF copy.
      </p>
    </main>
  );
};

export default ResumePage;
