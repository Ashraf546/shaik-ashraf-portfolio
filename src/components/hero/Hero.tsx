"use client";

import { PROFILE } from "@/lib/data";
import { scrollToId } from "@/lib/scroll";
import Image from "next/image";

export function Hero() {
  return (
    <section className="hero" id="top" aria-label="Introduction">
      <p className="ghost" aria-hidden="true">
        {PROFILE.firstName.toUpperCase()}
      </p>
      <Image
        className="hero-figure"
        src={PROFILE.portrait}
        alt=""
        width={768}
        height={1024}
        priority
      />
      <div className="wrap hero-copy">
        <div>
          <p className="tag">Hyderabad · 3.5 years</p>
          <h1 className="h-display">
            Full Stack
            <br />
            Developer<em>.</em>
          </h1>
        </div>
        <div className="hero-actions">
          <button className="btn" type="button" onClick={() => scrollToId("work")}>
            Explore work
          </button>
          <button className="btn line" type="button" onClick={() => scrollToId("contact")}>
            Let&apos;s talk
          </button>
          <a className="btn line" href={PROFILE.resume} download>
            Résumé ↓
          </a>
        </div>
      </div>
    </section>
  );
}
