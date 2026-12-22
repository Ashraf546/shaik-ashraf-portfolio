"use client";

import { TechMark } from "@/components/ui/TechMark";
import { FAMILIES, SKILLS, type Skill } from "@/lib/data";
import { useState } from "react";

export function Skills() {
  const [family, setFamily] = useState<(typeof FAMILIES)[number]>("All");
  const [selected, setSelected] = useState<Skill>(SKILLS[0]);

  return (
    <section className="section" id="skills">
      <div className="wrap">
        <p className="tag">02 — Skills</p>
        <h2 className="h-display rv-mask">
          <span>
            The periodic table of <em>my stack.</em>
          </span>
        </h2>
        <div className="chips" role="group" aria-label="Skill families">
          {FAMILIES.map((item) => (
            <button
              key={item}
              className={`chip${family === item ? " on" : ""}`}
              type="button"
              aria-pressed={family === item}
              onClick={() => {
                setFamily(item);
                if (item !== "All") setSelected(SKILLS.find((skill) => skill.family === item) ?? SKILLS[0]);
              }}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="skills-layout">
          <div className="skill-grid">
            {SKILLS.map((skill, index) => {
              const dim = family !== "All" && skill.family !== family;
              return (
                <button
                  key={skill.name}
                  data-family={skill.family}
                  aria-pressed={selected.name === skill.name}
                  className={`tile${dim ? " dim" : ""}${selected.name === skill.name ? " on" : ""}`}
                  type="button"
                  onMouseEnter={() => setSelected(skill)}
                  onFocus={() => setSelected(skill)}
                  onClick={() => setSelected(skill)}
                >
                  <small aria-hidden="true">{String(index + 1).padStart(2, "0")}</small>
                  <b aria-hidden="true">{skill.symbol}</b>
                  <em>{skill.name}</em>
                </button>
              );
            })}
          </div>
          <aside className="inspector" aria-live="polite">
            <div className="skill-logo">
              <TechMark name={selected.name} symbol={selected.symbol} />
            </div>
            <p className="family">{selected.family}</p>
            <h3>{selected.name}</h3>
            {selected.projects.length > 0 ? (
              <div className="skill-projects">
                <p>Used on</p>
                <ul role="list">
                  {selected.projects.map((project) => (
                    <li key={project}>{project}</li>
                  ))}
                </ul>
              </div>
            ) : (
              <p>Listed on the résumé as part of the working toolkit.</p>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
