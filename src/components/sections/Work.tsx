"use client";

import { PROJECTS, type Project } from "@/lib/data";
import { useState } from "react";

function Mock({ kind }: { kind: Project["mock"] }) {
  if (kind === "iam") {
    return (
      <div className="mock-ui" aria-hidden="true">
        <div className="bar" style={{ width: "46%" }} />
        <div className="row" />
        <div className="row" />
        <div className="row" />
        <div className="cells">
          <div className="cell" />
          <div className="cell" />
          <div className="cell" />
          <div className="cell" />
        </div>
      </div>
    );
  }
  if (kind === "cards") {
    return (
      <div className="mock-ui" aria-hidden="true">
        <div className="cell" style={{ height: 110 }} />
        <div className="row" />
        <div className="row" />
      </div>
    );
  }
  if (kind === "heatmap") {
    return (
      <div className="mock-ui" aria-hidden="true">
        <div className="heat">
          {[0.2, 0.45, 0.7, 0.3, 0.9, 0.55, 0.35, 0.8, 0.25, 0.6, 0.4, 0.75].map((opacity, index) => (
            <i key={index} style={{ opacity }} />
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="mock-ui" aria-hidden="true">
      <div className="chart">
        {[40, 70, 55, 90, 48, 76].map((height) => (
          <i key={height} style={{ height: `${height}%` }} />
        ))}
      </div>
    </div>
  );
}

export function Work() {
  const [open, setOpen] = useState(PROJECTS[0].id);

  return (
    <section className="section" id="work">
      <div className="wrap">
        <p className="tag">03 — Selected work</p>
        <h2 className="h-display rv-mask">
          <span>
            Things I&apos;ve <em>built.</em>
          </span>
        </h2>
        <div className="work-row" style={{ marginTop: 28 }}>
          {PROJECTS.map((project) => {
            const isOpen = open === project.id;
            return (
              <div
                key={project.id}
                className={`panel${isOpen ? " open" : ""}`}
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                onMouseEnter={() => setOpen(project.id)}
                onFocus={() => setOpen(project.id)}
                onClick={() => setOpen(project.id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setOpen(project.id);
                  }
                }}
              >
                {isOpen ? (
                  <div className="open-grid">
                    <div className="open-copy">
                      <span className="kicker">
                        {project.index} — {project.kicker}
                      </span>
                      <h3>{project.title}</h3>
                      <p>{project.description}</p>
                      <ul className="features">
                        {project.features.map((feature) => (
                          <li key={feature}>{feature}</li>
                        ))}
                      </ul>
                      <div className="techs">
                        {project.tech.map((item) => (
                          <span key={item}>{item}</span>
                        ))}
                      </div>
                    </div>
                    <div className="mock">
                      <Mock kind={project.mock} />
                      <div className="mock-label">Illustrative UI</div>
                    </div>
                  </div>
                ) : (
                  <span className="spine-label">
                    <small className="kicker">{project.index}</small>
                    <b>{project.title}</b>
                    <span className="plus" aria-hidden="true">
                      +
                    </span>
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
