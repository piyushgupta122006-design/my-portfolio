import { useEffect, useRef, useState } from "react";
import { PORTFOLIO_PROFILE } from "../data/portfolioData";

interface NavbarProps {
  onOpenResume: () => void;
}

const NAV_ITEMS = [
  { id: "about", num: "01", label: "About" },
  { id: "projects", num: "02", label: "Projects" },
  { id: "skills", num: "03", label: "Skills" },
  { id: "achievements", num: "04", label: "Recognition" },
  { id: "experience", num: "05", label: "Journey" },
  { id: "contact", num: "06", label: "Contact" },
];

const Navbar = ({ onOpenResume }: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuMountedHidden, setMenuMountedHidden] = useState(true);
  const [activeId, setActiveId] = useState<string | null>(null);

  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 24);
      if (y > 480 && y > lastY + 4) {
        setIsHidden(true);
      } else if (y < lastY - 4) {
        setIsHidden(false);
      }
      lastY = y;
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(onScroll);
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section"));
    if (!("IntersectionObserver" in window) || sections.length === 0) return;

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          const matchesLink = NAV_ITEMS.some((item) => item.id === id);
          setActiveId(matchesLink ? id : null);
        });
      },
      { rootMargin: "-45% 0px -54% 0px" }
    );

    sections.forEach((sec) => spy.observe(sec));
    return () => spy.disconnect();
  }, []);

  const closeMenu = (returnFocus = true) => {
    setMenuOpen(false);
    document.body.style.overflow = "";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setMenuMountedHidden(true);
    } else {
      window.setTimeout(() => {
        setMenuMountedHidden(true);
      }, 700);
    }
    if (returnFocus) toggleRef.current?.focus();
  };

  const openMenu = () => {
    setMenuMountedHidden(false);
    requestAnimationFrame(() => setMenuOpen(true));
    document.body.style.overflow = "hidden";
    window.setTimeout(() => {
      menuRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    }, 50);
  };

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 961px)");
    const onMqChange = (e: MediaQueryListEvent) => {
      if (e.matches && menuOpen) closeMenu(false);
    };
    mq.addEventListener("change", onMqChange);
    return () => mq.removeEventListener("change", onMqChange);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu(true);
        return;
      }
      if (e.key === "Tab" && menuRef.current && toggleRef.current) {
        const focusables = [
          ...Array.from(menuRef.current.querySelectorAll<HTMLElement>("a, button")),
          toggleRef.current,
        ];
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const handleResumeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (menuOpen) closeMenu(false);
    onOpenResume();
  };

  return (
    <header
      ref={navRef}
      className={`nav${isScrolled ? " is-scrolled" : ""}${isHidden ? " is-hidden" : ""}${menuOpen ? " is-open" : ""}`}
      data-nav
    >
      <div className="nav__inner container">
        <a className="nav__brand" href="#top" aria-label={`${PORTFOLIO_PROFILE.fullName} — back to top`}>
          <svg className="nav__mono" viewBox="0 0 40 40" aria-hidden="true">
            <rect x="1" y="1" width="38" height="38" rx="11" />
            <text x="20" y="26.5" textAnchor="middle">
              {PORTFOLIO_PROFILE.initials}
            </text>
          </svg>
          <span className="nav__name">{PORTFOLIO_PROFILE.fullName}</span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          <ul role="list">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  data-navlink
                  aria-current={activeId === item.id ? "true" : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a className="btn btn--ghost btn--small nav__cta" href="/resume" onClick={handleResumeClick}>
          Resume
        </a>

        <button
          ref={toggleRef}
          className="nav__toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          data-menu-toggle
          onClick={() => (menuOpen ? closeMenu(true) : openMenu())}
        >
          <span className="visually-hidden">{menuOpen ? "Close menu" : "Open menu"}</span>
          <span className="nav__burger" aria-hidden="true">
            <i></i>
            <i></i>
          </span>
        </button>
      </div>

      <div
        ref={menuRef}
        className={`mobile-menu${menuOpen ? " is-open" : ""}`}
        id="mobile-menu"
        data-menu
        hidden={menuMountedHidden}
      >
        <nav aria-label="Mobile">
          <ol role="list">
            {NAV_ITEMS.map((item, idx) => (
              <li key={item.id} style={{ "--i": idx } as React.CSSProperties}>
                <a href={`#${item.id}`} onClick={() => closeMenu(false)}>
                  <span className="mono">{item.num}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="mobile-menu__foot">
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
            <a className="btn btn--primary" href="/resume" onClick={handleResumeClick}>
              Resume Page
            </a>
            <a
              className="btn btn--ghost"
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => closeMenu(false)}
            >
              View PDF ↗
            </a>
          </div>
          <a className="mono link-u" href={`mailto:${PORTFOLIO_PROFILE.email}`}>
            {PORTFOLIO_PROFILE.email}
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
