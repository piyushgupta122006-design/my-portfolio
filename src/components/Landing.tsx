import "./styles/Landing.css";
import { FiArrowUpRight, FiMail } from "react-icons/fi";
import { HiSparkles } from "react-icons/hi2";

const Landing = () => {
  return (
    <div className="landing-section" id="landingDiv">
      <div className="bento-hero-content">
        {/* Top Header: Location & Status */}
        <div className="bento-hero-header">
          <div className="bento-status-pill">
            <span className="bento-pulse-ring">
              <span className="bento-pulse-core"></span>
            </span>
            <span className="bento-status-text">Available for Projects &amp; Roles</span>
          </div>
          <div className="bento-header-meta">
            <span className="bento-location-pill">📍 Mumbai, India</span>
            <span className="bento-version-text">Portfolio // 2026</span>
          </div>
        </div>

        {/* Main Grid: Typography & Metrics */}
        <div className="bento-hero-grid">
          {/* Main Hero Column */}
          <div className="bento-hero-body">
            {/* Main Headline with Name & Role */}
            <div className="bento-hero-name-row">
              <h1 className="bento-hero-title">
                Hi, I'm <span className="hero-name-highlight">Piyush Gupta</span>
              </h1>
              <div className="hero-role-pill">
                <HiSparkles className="hero-sparkle-icon" />
                <span>Full-Stack Engineer &amp; AI Systems Builder</span>
              </div>
            </div>

            {/* Punchy Value Proposition Subheading */}
            <p className="bento-hero-tagline">
              Crafting high-speed web platforms, on-device AI tooling &amp; intuitive digital products.
            </p>

            {/* Core Tech Stack Row */}
            <div className="bento-hero-tech-row">
              <span className="tech-row-label">CORE TECH</span>
              <div className="bento-tech-pills">
                <span className="bento-chip">React 19</span>
                <span className="bento-chip">TypeScript</span>
                <span className="bento-chip">Firebase</span>
                <span className="bento-chip">Gemini AI</span>
                <span className="bento-chip">Wasm</span>
              </div>
            </div>

            {/* About Me & Projects Description */}
            <p className="bento-hero-subtitle">
              Undergraduate Computer Science student (SYCS) based in Mumbai. I turn complex architectures into high-performance, monolithic software — creator of <a href="#work" className="hero-project-link">BNN CS Study Hub</a> (adopted by 107+ college students) and <a href="#work" className="hero-project-link">FlashCrush</a> (client-side Wasm media &amp; AI studio).
            </p>

            {/* Quick Action CTAs */}
            <div className="bento-hero-actions">
              <a
                href="#work"
                className="bento-hero-btn bento-btn-primary"
                data-cursor="disable"
              >
                <span>View Featured Projects</span>
                <FiArrowUpRight className="hero-btn-icon" />
              </a>
              <a
                href="#contact"
                className="bento-hero-btn bento-btn-secondary"
                data-cursor="disable"
              >
                <span>Get In Touch</span>
                <FiMail className="hero-btn-icon" />
              </a>
            </div>
          </div>

          {/* Quick Stats & Highlights Bento Card */}
          <div className="bento-hero-metrics">
            <div className="bento-stat-card">
              <span className="stat-number">107+</span>
              <span className="stat-label">Active Student Users</span>
              <p className="stat-desc">Adopting BNN CS Study Hub across 4 semesters</p>
            </div>
            <div className="bento-stat-card">
              <span className="stat-number">17+</span>
              <span className="stat-label">Wasm &amp; AI Tools</span>
              <p className="stat-desc">Built into FlashCrush with 0% server latency</p>
            </div>
            <div className="bento-stat-card">
              <span className="stat-number">100%</span>
              <span className="stat-label">Client-Side Privacy</span>
              <p className="stat-desc">On-device processing via WebAssembly &amp; ONNX</p>
            </div>
          </div>
        </div>

        {/* Bottom Footer: Education & Highlights Strip */}
        <div className="bento-hero-footer">
          <div className="bento-identity">
            <div className="bento-avatar">PG</div>
            <div className="bento-identity-text">
              <p className="bento-name">BSc Computer Science (SYCS)</p>
              <p className="bento-role">BNN College • Mumbai University</p>
            </div>
          </div>

          <div className="bento-footer-status">
            <span className="bento-badge-highlight">🚀 Open for Full-Stack &amp; AI Roles</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
