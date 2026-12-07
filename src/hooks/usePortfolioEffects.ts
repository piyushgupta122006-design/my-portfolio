import { useEffect } from "react";

export function usePortfolioEffects(routeKey: string) {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

    // Reveal animations via IntersectionObserver
    const revealTargets = Array.from(
      document.querySelectorAll<HTMLElement>(
        "[data-reveal], .contact__title, .signature, .case, .principle"
      )
    );

    let io: IntersectionObserver | undefined;
    if (!("IntersectionObserver" in window)) {
      revealTargets.forEach((el) => el.classList.add("is-in"));
      document.querySelector(".contact")?.classList.add("is-ready");
    } else {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-in");
            if (entry.target.classList.contains("contact__title")) {
              entry.target.parentElement?.classList.add("is-ready");
            }
            io?.unobserve(entry.target);
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
      );
      revealTargets.forEach((el) => io?.observe(el));
    }

    // Scroll progress & timeline fallback when CSS scroll-driven animations aren't supported
    const needsProgress = !CSS.supports("animation-timeline: scroll()");
    let scrollTicking = false;
    const bar = document.querySelector<HTMLElement>(".scroll-progress");
    const timeline = document.querySelector<HTMLElement>("[data-timeline]");

    const updateScrollVars = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar?.style.setProperty("--progress", max > 0 ? (window.scrollY / max).toFixed(4) : "0");
      if (timeline) {
        const r = timeline.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - r.top) / r.height));
        timeline.style.setProperty("--tl", p.toFixed(3));
      }
      scrollTicking = false;
    };

    const onScrollFallback = () => {
      if (!needsProgress || scrollTicking) return;
      scrollTicking = true;
      requestAnimationFrame(updateScrollVars);
    };

    if (needsProgress) {
      window.addEventListener("scroll", onScrollFallback, { passive: true });
      updateScrollVars();
    }

    // Desktop pointer effects (hero spotlight, magnetic CTAs, 3D tilt, bento skill spotlight)
    const cleanupFns: Array<() => void> = [];
    if (finePointer.matches && !reduceMotion.matches) {
      const hero = document.querySelector<HTMLElement>("[data-hero]");
      if (hero) {
        let raf = 0;
        const onHeroMove = (e: PointerEvent) => {
          cancelAnimationFrame(raf);
          raf = requestAnimationFrame(() => {
            const r = hero.getBoundingClientRect();
            hero.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
            hero.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
          });
        };
        hero.addEventListener("pointermove", onHeroMove);
        cleanupFns.push(() => {
          cancelAnimationFrame(raf);
          hero.removeEventListener("pointermove", onHeroMove);
        });
      }

      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
        const strength = 0.22;
        const onMove = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const x = e.clientX - (r.left + r.width / 2);
          const y = e.clientY - (r.top + r.height / 2);
          el.style.setProperty("--mag-x", `${x * strength}px`);
          el.style.setProperty("--mag-y", `${y * strength}px`);
          el.style.setProperty("--bx", `${((e.clientX - r.left) / r.width) * 100}%`);
        };
        const onLeave = () => {
          el.style.setProperty("--mag-x", "0px");
          el.style.setProperty("--mag-y", "0px");
        };
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerleave", onLeave);
        cleanupFns.push(() => {
          el.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerleave", onLeave);
        });
      });

      document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
        const target = el.classList.contains("portrait")
          ? el.querySelector<HTMLElement>(".portrait__frame") ?? el
          : el;
        const max = el.classList.contains("portrait") ? 6 : 7;
        const onMove = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          target.style.setProperty("--ry", `${(px - 0.5) * max * 2}deg`);
          target.style.setProperty("--rx", `${(0.5 - py) * max * 2}deg`);
          target.style.setProperty("--sx", `${px * 100}%`);
          target.style.setProperty("--sy", `${py * 100}%`);
        };
        const onLeave = () => {
          target.style.setProperty("--rx", "0deg");
          target.style.setProperty("--ry", "0deg");
        };
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerleave", onLeave);
        cleanupFns.push(() => {
          el.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerleave", onLeave);
        });
      });

      document.querySelectorAll<HTMLElement>(".panel").forEach((panel) => {
        const onMove = (e: PointerEvent) => {
          const r = panel.getBoundingClientRect();
          panel.style.setProperty("--px", `${e.clientX - r.left}px`);
          panel.style.setProperty("--py", `${e.clientY - r.top}px`);
        };
        panel.addEventListener("pointermove", onMove);
        cleanupFns.push(() => panel.removeEventListener("pointermove", onMove));
      });
    }

    return () => {
      io?.disconnect();
      if (needsProgress) window.removeEventListener("scroll", onScrollFallback);
      cleanupFns.forEach((fn) => fn());
    };
  }, [routeKey]);
}
