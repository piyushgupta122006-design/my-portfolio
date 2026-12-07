import { PORTFOLIO_PROFILE, TICKER_ITEMS } from "../data/portfolioData";

interface LandingProps {
  isReady: boolean;
  onOpenResume: () => void;
}

const Landing = ({ isReady, onOpenResume }: LandingProps) => {
  return (
    <section
      className={`hero${isReady ? " is-ready" : ""}`}
      id="top"
      aria-labelledby="hero-title"
      data-hero
    >
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__field hero__field--a"></div>
        <div className="hero__field hero__field--b"></div>
        <div className="hero__grid"></div>
        <div className="hero__spot"></div>
        <svg className="hero__orbits" viewBox="0 0 800 800" fill="none">
          <defs>
            <linearGradient id="orb-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#7DD3FC" stopOpacity=".55" />
              <stop offset="1" stopColor="#1D4ED8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <g className="orbit orbit--1">
            <ellipse cx="400" cy="400" rx="370" ry="370" stroke="url(#orb-g)" />
            <circle cx="770" cy="400" r="3.5" fill="#7DD3FC" />
          </g>
          <g className="orbit orbit--2">
            <ellipse cx="400" cy="400" rx="290" ry="290" stroke="rgba(125,211,252,.14)" strokeDasharray="2 8" />
            <circle cx="110" cy="400" r="2.5" fill="#F2F7FF" />
          </g>
          <g className="orbit orbit--3">
            <ellipse cx="400" cy="400" rx="210" ry="210" stroke="rgba(125,211,252,.1)" />
            <circle cx="400" cy="190" r="2" fill="#7DD3FC" />
          </g>
        </svg>
      </div>

      <div className="hero__inner container">
        <div className="hero__copy">
          <p className="hero__status" data-reveal style={{ "--d": 1 } as React.CSSProperties}>
            <span className="dot" aria-hidden="true"></span>
            {PORTFOLIO_PROFILE.headlineStatus}
          </p>

          <p className="eyebrow" data-reveal style={{ "--d": 2 } as React.CSSProperties}>
            {PORTFOLIO_PROFILE.eyebrow}
          </p>

          <h1 className="hero__title" id="hero-title">
            <span className="line-mask">
              <span style={{ "--d": 0 } as React.CSSProperties}>{PORTFOLIO_PROFILE.firstName}</span>
            </span>
            <span className="line-mask">
              <span style={{ "--d": 1 } as React.CSSProperties} className="italic">
                {PORTFOLIO_PROFILE.lastName}
                <span className="hero__period">.</span>
              </span>
            </span>
          </h1>

          <p className="hero__lede" data-reveal style={{ "--d": 4 } as React.CSSProperties}>
            I build <em>intelligent systems</em>, privacy-first WebAssembly utilities, and fast web
            platforms — from campus academic portals used by 107+ peers to{" "}
            <em>Kairo</em>, a desktop-first AI assistant currently in development.
          </p>

          <div className="hero__ctas" data-reveal style={{ "--d": 5 } as React.CSSProperties}>
            <a className="btn btn--primary" href="#projects" data-magnetic>
              Explore My Work
              <svg className="arrow" aria-hidden="true">
                <use href="#i-arrow" />
              </svg>
            </a>
            <a
              className="btn btn--ghost"
              href="/resume"
              data-magnetic
              onClick={(e) => {
                e.preventDefault();
                onOpenResume();
              }}
            >
              View Resume
              <svg aria-hidden="true">
                <use href="#i-ext" />
              </svg>
            </a>
          </div>

          <ul className="hero__social" role="list" data-reveal style={{ "--d": 6 } as React.CSSProperties}>
            <li>
              <a className="link-u" href={PORTFOLIO_PROFILE.links.github} target="_blank" rel="noopener noreferrer">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-github" />
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a className="link-u" href={PORTFOLIO_PROFILE.links.linkedin} target="_blank" rel="noopener noreferrer">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-linkedin" />
                </svg>
                LinkedIn
              </a>
            </li>
            <li>
              <a className="link-u" href={PORTFOLIO_PROFILE.links.youtube} target="_blank" rel="noopener noreferrer">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-youtube" />
                </svg>
                YouTube
              </a>
            </li>
            <li>
              <a className="link-u" href={PORTFOLIO_PROFILE.links.instagram} target="_blank" rel="noopener noreferrer">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-instagram" />
                </svg>
                Instagram
              </a>
            </li>
          </ul>
        </div>

        <figure className="portrait" data-tilt>
          <div className="portrait__frame">
            <div className="portrait__photo">
              <img
                src={PORTFOLIO_PROFILE.portraitImage}
                width={896}
                height={1200}
                alt={PORTFOLIO_PROFILE.portraitAlt}
                decoding="async"
              />
            </div>
            <span className="portrait__corner portrait__corner--tl" aria-hidden="true"></span>
            <span className="portrait__corner portrait__corner--br" aria-hidden="true"></span>
          </div>
          <figcaption className="portrait__meta">
            <span className="mono">{PORTFOLIO_PROFILE.portraitFigureLabel}</span>
            <span className="mono">{PORTFOLIO_PROFILE.portraitCaption}</span>
          </figcaption>
          <p className="portrait__chip portrait__chip--a glass" aria-hidden="true">
            <span className="mono">{PORTFOLIO_PROFILE.chipA.kicker}</span>
            <b>{PORTFOLIO_PROFILE.chipA.label}</b>
          </p>
          <p className="portrait__chip portrait__chip--b glass" aria-hidden="true">
            <span className="mono">{PORTFOLIO_PROFILE.chipB.kicker}</span>
            <b>{PORTFOLIO_PROFILE.chipB.label}</b>
          </p>
        </figure>
      </div>

      <a className="hero__scroll" href="#about" aria-label="Scroll to About">
        <span className="mono">Scroll</span>
        <span className="hero__scroll-line" aria-hidden="true"></span>
      </a>

      <div className="ticker" aria-label="Highlights">
        <ul role="list" className="ticker__track">
          {TICKER_ITEMS.map((item, idx) => (
            <li key={`t1-${idx}`}>
              <b>{item.bold}</b> {item.label}
            </li>
          ))}
          {TICKER_ITEMS.map((item, idx) => (
            <li key={`t2-${idx}`} aria-hidden="true">
              <b>{item.bold}</b> {item.label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Landing;
