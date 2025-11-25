// src/components/Landing.jsx
import React from "react";
import { Link } from "react-router-dom";

const Landing = () => {
  return (
    <main className="landing">
      <div className="landing-hero">
        <div className="hero-content">
          <h1>GreenThumb</h1>
          <p>
            GreenThumb makes it easy for beginners to bring houseplants home. We
            handpick low-maintenance, attractive indoor plants and provide clear
            care tips so every plant thrives.
          </p>
          <Link to="/products" className="btn">
            Get Started
          </Link>
        </div>
      </div>
    </main>
  );
};

export default Landing;
