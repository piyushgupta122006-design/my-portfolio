import { useCallback, useEffect, useState } from "react";
import MainContainer from "./components/MainContainer";
import ResumePage from "./components/ResumePage";
import { PORTFOLIO_PROFILE } from "./data/portfolioData";

type RouteView = "home" | "resume";

function resolveRoute(): RouteView {
  if (typeof window === "undefined") return "home";
  const path = window.location.pathname.toLowerCase();
  if (path.endsWith("/resume") || path.endsWith("/resume.html")) return "resume";
  return "home";
}

const App = () => {
  const [view, setView] = useState<RouteView>(() => resolveRoute());
  const [isReady, setIsReady] = useState(false);

  // Opening sequence: plays once per session without blocking interaction
  useEffect(() => {
    let alreadyPlayed = false;
    try {
      if (sessionStorage.getItem("pg-intro")) {
        document.documentElement.classList.add("no-intro");
        alreadyPlayed = true;
      }
      sessionStorage.setItem("pg-intro", "1");
    } catch {
      /* storage blocked */
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const delay = alreadyPlayed || reduceMotion || view === "resume" ? 0 : 900;
    const id = window.setTimeout(() => setIsReady(true), delay);
    return () => window.clearTimeout(id);
  }, [view]);

  useEffect(() => {
    document.title =
      view === "resume"
        ? `Resume — ${PORTFOLIO_PROFILE.fullName}`
        : `${PORTFOLIO_PROFILE.fullName} — Full-Stack Developer & AI Builder`;
  }, [view]);

  useEffect(() => {
    const onPopState = () => setView(resolveRoute());
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = useCallback((nextView: RouteView) => {
    const targetPath = nextView === "resume" ? "/resume" : "/";
    const apply = () => {
      if (window.location.pathname !== targetPath) {
        window.history.pushState({}, "", targetPath);
      }
      document.body.style.overflow = "";
      setView(nextView);
    };

    const docWithVT = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };
    if (typeof docWithVT.startViewTransition === "function") {
      docWithVT.startViewTransition(apply);
    } else {
      apply();
    }
  }, []);

  if (view === "resume") {
    return <ResumePage onBack={() => navigate("home")} />;
  }

  return <MainContainer isReady={isReady} onOpenResume={() => navigate("resume")} />;
};

export default App;
