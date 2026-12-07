import { useRef, useState } from "react";
import { PORTFOLIO_PROFILE } from "../data/portfolioData";

const Contact = () => {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);
  const [statusMessage, setStatusMessage] = useState("");
  const timerRef = useRef<number>();

  const copyValue = async (value: string, field: "email" | "phone", labelText: string) => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(value);
      ok = true;
    } catch {
      const ta = Object.assign(document.createElement("textarea"), { value });
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;opacity:0";
      document.body.append(ta);
      ta.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      ta.remove();
    }

    if (ok) {
      setCopiedField(field);
      setStatusMessage(`${labelText} copied to clipboard`);
    } else {
      setStatusMessage(`Copy failed — ${labelText} is ${value}`);
    }

    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setCopiedField(null);
    }, 2200);
  };

  return (
    <>
      <section className="section contact" id="contact" aria-labelledby="contact-title">
        <div className="contact__glow" aria-hidden="true"></div>
        <div className="container">
          <p className="section-index" data-reveal>
            <b>07</b> Contact
          </p>
          <h2 className="contact__title" id="contact-title">
            <span className="line-mask">
              <span style={{ "--d": 0 } as React.CSSProperties}>Let’s build</span>
            </span>
            <span className="line-mask">
              <span style={{ "--d": 1 } as React.CSSProperties}>
                something <em>worth</em>
              </span>
            </span>
            <span className="line-mask">
              <span style={{ "--d": 2 } as React.CSSProperties}>
                <em>shipping.</em>
              </span>
            </span>
          </h2>
          <p className="contact__lede" data-reveal style={{ "--d": 3 } as React.CSSProperties}>
            Looking to collaborate on full-stack web apps, client-side AI utilities, or internships?
            Reach out via email, phone, or any social channel below.
          </p>

          <div className="contact__mail" data-reveal style={{ "--d": 4 } as React.CSSProperties}>
            <a
              className="btn btn--primary contact__email"
              href={`mailto:${PORTFOLIO_PROFILE.email}`}
              data-magnetic
            >
              <svg aria-hidden="true">
                <use href="#i-mail" />
              </svg>
              {PORTFOLIO_PROFILE.email}
            </a>

            <button
              className="btn btn--ghost"
              type="button"
              data-magnetic
              onClick={() => copyValue(PORTFOLIO_PROFILE.email, "email", "Email address")}
            >
              <svg aria-hidden="true">
                <use href={copiedField === "email" ? "#i-check" : "#i-copy"} />
              </svg>
              <span>{copiedField === "email" ? "Copied" : "Copy email"}</span>
            </button>

            <a className="btn btn--ghost" href={PORTFOLIO_PROFILE.phoneHref} data-magnetic>
              <svg aria-hidden="true">
                <use href="#i-phone" />
              </svg>
              {PORTFOLIO_PROFILE.phoneDisplay}
            </a>

            <button
              className="btn btn--ghost"
              type="button"
              data-magnetic
              onClick={() => copyValue(PORTFOLIO_PROFILE.phoneDisplay, "phone", "Mobile number")}
            >
              <svg aria-hidden="true">
                <use href={copiedField === "phone" ? "#i-check" : "#i-copy"} />
              </svg>
              <span>{copiedField === "phone" ? "Number copied" : "Copy number"}</span>
            </button>

            <span className="visually-hidden" role="status">
              {statusMessage}
            </span>
          </div>

          <ul className="contact__links" role="list" data-reveal style={{ "--d": 5 } as React.CSSProperties}>
            <li>
              <a href={PORTFOLIO_PROFILE.links.github} target="_blank" rel="noopener noreferrer">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-github" />
                </svg>
                <span>GitHub</span>
                <small className="mono">@{PORTFOLIO_PROFILE.githubUsername}</small>
                <svg className="icon contact__arr" aria-hidden="true">
                  <use href="#i-ext" />
                </svg>
              </a>
            </li>
            <li>
              <a href={PORTFOLIO_PROFILE.links.linkedin} target="_blank" rel="noopener noreferrer">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-linkedin" />
                </svg>
                <span>LinkedIn</span>
                <small className="mono">piyush-gupta</small>
                <svg className="icon contact__arr" aria-hidden="true">
                  <use href="#i-ext" />
                </svg>
              </a>
            </li>
            <li>
              <a href={PORTFOLIO_PROFILE.links.youtube} target="_blank" rel="noopener noreferrer">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-youtube" />
                </svg>
                <span>YouTube</span>
                <small className="mono">@SigmaHaddi-n5k</small>
                <svg className="icon contact__arr" aria-hidden="true">
                  <use href="#i-ext" />
                </svg>
              </a>
            </li>
            <li>
              <a href={PORTFOLIO_PROFILE.links.instagram} target="_blank" rel="noopener noreferrer">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-instagram" />
                </svg>
                <span>Instagram</span>
                <small className="mono">@gpiyush66</small>
                <svg className="icon contact__arr" aria-hidden="true">
                  <use href="#i-ext" />
                </svg>
              </a>
            </li>
            <li>
              <a href={PORTFOLIO_PROFILE.links.vercel} target="_blank" rel="noopener noreferrer">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-vercel" />
                </svg>
                <span>Vercel</span>
                <small className="mono">Live projects hub</small>
                <svg className="icon contact__arr" aria-hidden="true">
                  <use href="#i-ext" />
                </svg>
              </a>
            </li>
          </ul>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer__inner">
          <svg className="signature" viewBox="0 0 360 90" role="img" aria-label={PORTFOLIO_PROFILE.firstName}>
            <text x="4" y="66">{PORTFOLIO_PROFILE.firstName}</text>
          </svg>
          <p className="mono">
            © {new Date().getFullYear()} {PORTFOLIO_PROFILE.fullName} · Engineered in React &amp; TypeScript.
          </p>
          <a className="footer__top" href="#top">
            <span className="mono">Back to top</span>
            <svg className="icon" aria-hidden="true">
              <use href="#i-up" />
            </svg>
          </a>
        </div>
      </footer>
    </>
  );
};

export default Contact;
