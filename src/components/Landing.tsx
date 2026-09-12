import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <div className="landing-section" id="landingDiv">
      {/* 3D Model Injection */}
      {children}
      
      <div className="bento-hero-content">
        {/* Top Header: Location & Status */}
        <div className="bento-hero-header">
          <div className="bento-status-pill">
            <span className="bento-pulse-ring">
              <span className="bento-pulse-core"></span>
            </span>
            <span className="bento-status-text">Based in India & Worldwide</span>
          </div>
          <span className="bento-version-text">Index 2026 // Vol. 04</span>
        </div>

        {/* Main Typography Block */}
        <div className="bento-hero-body">
          <h1 className="bento-hero-title">
            Product Designer & Creative Technologist crafting precision interfaces.
          </h1>
          <p className="bento-hero-subtitle">
            Bridging architectural ergonomics, modular design systems, and fluid interaction engineering to sculpt quiet, monolithic software experiences.
          </p>
        </div>

        {/* Bottom Footer: Identity */}
        <div className="bento-hero-footer">
          <div className="bento-identity">
            <div className="bento-avatar">PG</div>
            <div className="bento-identity-text">
              <p className="bento-name">Piyush Gupta</p>
              <p className="bento-role">Full-Stack Engineer</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
