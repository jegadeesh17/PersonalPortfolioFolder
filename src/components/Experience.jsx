import React from 'react';
import './Experience.css';

const highlights = [
  "Built and delivered an offline Windows point-of-sale and billing app for a clothing retail store: GST invoices, thermal receipts, stock, returns, sales analytics and AES-256-GCM encrypted backups",
  "English and Tamil interface; runs fully offline on the shop computer, with no network calls",
  "Delivered in three milestones, each accepted by the owner, and released v1.1.1; 700+ automated tests (711 passing in the fast Vitest suite)"
];

const stack = ["Electron", "React", "TypeScript", "SQLite", "Vitest", "Playwright"];

const Experience = () => {
  return (
    <section className="experience container" id="experience">
      <div className="section-header">
        <h2>Experience</h2>
        <p>Paid client work, delivered and accepted by the owner.</p>
      </div>

      <div className="experience-card card">
        <div className="experience-badge">💼</div>
        <div className="experience-body">
          <div className="experience-top-row">
            <h3>Freelance Software Developer</h3>
            <span className="experience-duration">Oct 2026</span>
          </div>
          <p className="experience-client">Retail client (clothing store) · Offline POS &amp; GST billing app</p>
          <ul className="experience-highlights">
            {highlights.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
          <div className="tags">
            {stack.map((tech, i) => (
              <span key={i} className="tag">{tech}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
