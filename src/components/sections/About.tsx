"use client";

import { ID_BACK, PROFILE } from "@/lib/data";
import Image from "next/image";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { useEffect, useRef, useState } from "react";

export function About() {
  const reduced = usePrefersReducedMotion();
  const [flipped, setFlipped] = useState(false);
  const [angle, setAngle] = useState(0);
  const angleRef = useRef(0);
  const velocity = useRef(0);
  const pointer = useRef(0);

  useEffect(() => {
    if (reduced) return;
    let frame = 0;
    const tick = () => {
      const target = pointer.current;
      velocity.current += (target - angleRef.current) * 0.08;
      velocity.current *= 0.88;
      if (Math.abs(target) < 0.2 && Math.abs(velocity.current) < 0.02) {
        velocity.current += Math.sin(performance.now() / 900) * 0.015;
      }
      angleRef.current += velocity.current;
      setAngle(angleRef.current);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    const onMove = (event: PointerEvent) => {
      const mid = window.innerWidth / 2;
      pointer.current = Math.max(-12, Math.min(12, (event.clientX - mid) / 80));
    };
    const onLeave = () => {
      pointer.current = 0;
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, [reduced]);

  return (
    <section className="section" id="about">
      <div className="wrap about-grid">
        <div>
          <p className="tag">01 — About</p>
          <h2 className="h-display rv-mask">
            <span>
              Hi, I&apos;m <em>{PROFILE.firstName}.</em>
            </span>
          </h2>
          <p className="lede rv" style={{ ["--i" as string]: 1 }}>
            {PROFILE.summary}
          </p>
          <p className="lede rv" style={{ ["--i" as string]: 2 }}>
            Currently {PROFILE.currentRole} at {PROFILE.employer}
          </p>
          <div className="hero-actions rv" style={{ ["--i" as string]: 3, marginTop: 22 }}>
            <a className="btn" href={PROFILE.resume} download>
              Résumé
            </a>
            <a className="btn line" href={PROFILE.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </div>

        <div className="lanyard-wrap">
          <div className="lanyard" style={{ transform: `rotate(${angle}deg)` }}>
            <div className="strap" aria-hidden="true">
              <span>{PROFILE.name} · {PROFILE.role} · </span>
            </div>
            <div className="clip" aria-hidden="true" />
            <div className="card-scene">
              <div
                className={`id-card${flipped ? " flipped" : ""}`}
                role="button"
                tabIndex={0}
                aria-pressed={flipped}
                aria-label="Developer ID card. Activate to flip."
                onMouseEnter={() => setFlipped(true)}
                onMouseLeave={() => setFlipped(false)}
                onClick={() => setFlipped((value) => !value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setFlipped((value) => !value);
                  }
                }}
              >
                <div className="id-face" aria-hidden={flipped}>
                  <div className="id-band">DEVELOPER ID</div>
                  <div className="id-photo-wrap">
                    <span className="id-photo">
                      <Image src={PROFILE.character} alt="" width={542} height={1050} sizes="280px" />
                    </span>
                  </div>
                  <div className="id-body">
                    <strong>{PROFILE.name}</strong>
                    <p>{PROFILE.roleLine}</p>
                    <div className="id-row">
                      <span>Focus</span> Java &amp; React
                    </div>
                    <div className="id-row">
                      <span>Based</span> Hyderabad
                    </div>
                    <div className="id-row">
                      <span>Since</span> Jul 2022
                    </div>
                    <div className="barcode" aria-hidden="true" />
                    <div className="holo" aria-hidden="true" />
                  </div>
                </div>
                <div className="id-face id-back" aria-hidden={!flipped}>
                  <h3>What I am</h3>
                  <ul>
                    {ID_BACK.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                  <p className="sign">{PROFILE.firstName}</p>
                  <p className="found">If found, say hello · {PROFILE.email}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="facts">
          <p className="tag">Quick facts</p>
          <div className="fact">
            <span>Location</span>
            {PROFILE.location}
          </div>
          <div className="fact">
            <span>Education</span>
            B.Tech CSE, JNTUK · 8.21 CGPA
          </div>
          <div className="fact">
            <span>Role</span>
            {PROFILE.currentRole}, {PROFILE.employer}
          </div>
          <div className="fact">
            <span>Email</span>
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
          </div>
          <p className="quote">{PROFILE.quote}</p>
        </div>
      </div>
    </section>
  );
}
