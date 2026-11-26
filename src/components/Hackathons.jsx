import React from 'react';
import './Hackathons.css';

const hackathons = [
  {
    event: "Hack4Pashudhan 2026 (ImpactHackathon)",
    result: "Top 10 Finalist",
    highlight: true,
    project: "SahiDana",
    detail: "Led the build of an offline dairy-ration optimizer for field paravets (two-stage linear programming, cross-checked against SciPy HiGHS) through the in-person finale in Jaipur.",
    link: { label: "Live app", href: "https://sahidana.vercel.app" }
  },
  {
    event: "Nebius × NVIDIA Global AI Hackathon",
    result: "Submitted",
    project: "ProveItReachable",
    detail: "CVE reachability agent with sandboxed call-path proofs and a labelled eval (see the project card above).",
    link: { label: "Project card", href: "#projects" }
  },
  {
    event: "Relate by Neo4j Hackathon",
    result: "Submitted",
    project: "RelateGraphSaver",
    detail: "A LangGraph checkpointer that stores agent runs in a single Relate graph file, with a CLI for replay and tool-call forensics.",
    link: { label: "GitHub", href: "https://github.com/jegadeesh17/RelateGraphSaver" }
  },
  {
    event: "Kiroween 2026 (Skeleton Crew)",
    result: "Submitted",
    project: "Hexperiment",
    detail: "An ML data-leakage integrity kit that rejects leaky training scripts before a score is reported.",
    link: { label: "Gallery", href: "https://jegadeesh17.github.io/hexperiment/" }
  },
  {
    event: "Scaler × Wispr Flow: India Runs on Voice",
    result: "Round 1 cleared",
    project: "Cyber Thambi",
    detail: "A Tamil-first voice scam check for older people, with a family alert."
  }
];

const Hackathons = () => {
  return (
    <section className="hackathons container" id="hackathons">
      <div className="section-header">
        <h2>Hackathons</h2>
        <p>Judged builds under a deadline.</p>
      </div>

      <div className="hackathon-list">
        {hackathons.map((h, i) => (
          <div key={i} className={`hackathon-item card${h.highlight ? ' hackathon-item--highlight' : ''}`}>
            <div className="hackathon-top-row">
              <h3>{h.event}</h3>
              <span className={`hackathon-result${h.highlight ? ' hackathon-result--highlight' : ''}`}>{h.result}</span>
            </div>
            <p className="hackathon-detail">
              <strong>{h.project}</strong>: {h.detail}
            </p>
            {h.link && (
              <a
                href={h.link.href}
                className="hackathon-link"
                {...(h.link.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {h.link.label} →
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Hackathons;
