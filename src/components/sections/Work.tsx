"use client";

import { PROJECTS } from "@/lib/data";
import { useState } from "react";
import { ProjectPreview } from "./ProjectPreview";
import { TelecomCaseStudy } from "./TelecomCaseStudy";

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
        <TelecomCaseStudy />
        <h3 className="work-archive-heading">Earlier projects</h3>
        <div className="work-row">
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
                    <ProjectPreview kind={project.mock} />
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
