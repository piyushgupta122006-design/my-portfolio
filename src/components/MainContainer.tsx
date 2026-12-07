import About from "./About";
import Career from "./Career";
import CommitHeatmap from "./CommitHeatmap";
import Contact from "./Contact";
import IconSprite from "./IconSprite";
import Landing from "./Landing";
import Navbar from "./Navbar";
import TechStack from "./TechStack";
import Work from "./Work";
import { usePortfolioEffects } from "../hooks/usePortfolioEffects";

interface MainContainerProps {
  isReady: boolean;
  onOpenResume: () => void;
}

const MainContainer = ({ isReady, onOpenResume }: MainContainerProps) => {
  usePortfolioEffects("home");

  return (
    <>
      <IconSprite />
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <div className="intro" aria-hidden="true">
        <svg className="intro__mark" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="54" />
          <text x="60" y="73" textAnchor="middle">
            PG
          </text>
        </svg>
      </div>

      <div className="scroll-progress" aria-hidden="true">
        <span></span>
      </div>

      <Navbar onOpenResume={onOpenResume} />

      <main id="main">
        <Landing isReady={isReady} onOpenResume={onOpenResume} />
        <About />
        <CommitHeatmap />
        <Work />
        <TechStack />
        <Career />
        <Contact />
      </main>
    </>
  );
};

export default MainContainer;
