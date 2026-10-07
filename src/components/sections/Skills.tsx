"use client";

import { TechMark, brandTint } from "@/components/ui/TechMark";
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
        <div className="chips" role="tablist" aria-label="Skill families">
          {FAMILIES.map((item) => (
            <button
              key={item}
              className={`chip${family === item ? " on" : ""}`}
              type="button"
              onClick={() => setFamily(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="skills-layout">
          <div className="table">
            {SKILLS.map((skill, index) => {
              const row = Math.floor(index / 8);
              const col = index % 8;
              const dim = family !== "All" && skill.family !== family;
              return (
                <button
                  key={skill.name}
                  className={`tile rv${dim ? " dim" : ""}${selected.name === skill.name ? " on" : ""}`}
                  style={{ ["--i" as string]: row + col }}
                  type="button"
                  onMouseEnter={() => setSelected(skill)}
                  onFocus={() => setSelected(skill)}
                  onClick={() => setSelected(skill)}
                >
                  <small>{String(index + 1).padStart(2, "0")}</small>
                  <b>{skill.symbol}</b>
                  <em>{skill.name}</em>
                </button>
              );
            })}
          </div>
          <aside className="inspector" aria-live="polite">
            <div className="logo-glow" style={{ ["--tint" as string]: brandTint(selected.name) }}>
              <TechMark name={selected.name} />
            </div>
            <p className="family">{selected.family}</p>
            <h3>{selected.name}</h3>
            {selected.projects.length > 0 ? (
              <>
                <p>Used on</p>
                <ul>
                  {selected.projects.map((project) => (
                    <li key={project}>{project}</li>
                  ))}
                </ul>
              </>
            ) : (
              <p>Listed on the résumé as part of the working toolkit.</p>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
