import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero container">
      <div className="hero-content">
        <div className="hero-text">
          <div className="greeting">Hello, I'm</div>
          <h1>Jegadeesh D</h1>
          <h2 className="role">AI Engineer · Agents, RAG & Evaluation</h2>
          <p className="bio">
            AI Engineer building tool-using agents, hybrid RAG pipelines, and evaluation harnesses with Python, FastAPI, and TypeScript/React. Delivered a paid offline billing app to a retail client; Top 10 finalist at Hack4Pashudhan 2026. Focused on deterministic schemas, tested code, and measured LLM and retrieval quality (RAGAS, labelled benchmarks).
          </p>

          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-value">17/20</span>
              <span className="stat-label">Agent Verdicts Correct (Reference Set)</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">0.91</span>
              <span className="stat-label">CVE Reachability Precision (Labelled Eval)</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">Top 10</span>
              <span className="stat-label">Hack4Pashudhan 2026 Finalist</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">9</span>
              <span className="stat-label">Projects Shown</span>
            </div>
          </div>

          <div className="cta-buttons">
            <a href="#projects" className="btn btn-primary">
              View All Projects
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </a>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download Resume
            </a>
          </div>
        </div>
        <div className="hero-image-wrapper">
          <div className="image-decoration"></div>
          <img src="/profile.jpg" alt="Jegadeesh D" className="profile-img" />
        </div>
      </div>
    </section>
  );
};

export default Hero;

