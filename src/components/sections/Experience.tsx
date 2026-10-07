"use client";

import { TIMELINE } from "@/lib/data";
import { useEffect, useRef, useState } from "react";

export function Experience() {
  const ref = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(el.offsetHeight - window.innerHeight * 0.35, 1);
      const seen = Math.min(Math.max(-rect.top + window.innerHeight * 0.3, 0), total);
      setProgress(seen / total);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="section" id="experience" ref={ref}>
      <div className="wrap">
        <p className="tag">05 — Experience</p>
        <h2 className="h-display rv-mask">
          <span>
            Study, then <em>shipping.</em>
          </span>
        </h2>
        <div className="timeline" style={{ marginTop: 36, ["--p" as string]: progress }}>
          <div className="spine" aria-hidden="true">
            <i />
          </div>
          {TIMELINE.map((item, index) => {
            const on = progress >= index / TIMELINE.length;
            return (
              <article className={`stop${on ? " on" : ""}`} key={item.title}>
                <span className="dot" aria-hidden="true" />
                <div>
                  <div className="year">{item.year}</div>
                  <h3>{item.title}</h3>
                  <p>{item.place}</p>
                  <p>{item.detail}</p>
                </div>
              </article>
            );
          })}
        </div>
        <div className="next-card">
          <p className="tag">06</p>
          <h3>Next — your team?</h3>
          <p className="lede">Java, Spring Boot, React, and the systems around them.</p>
        </div>
      </div>
    </section>
  );
}
