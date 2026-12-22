"use client";

import { PROFILE } from "@/lib/data";
import { scrollToId } from "@/lib/scroll";
import Image from "next/image";

export function Hero() {
  return (
    <section className="hero" id="top" aria-label="Introduction">
      <p className="ghost" aria-hidden="true">{PROFILE.firstName.toUpperCase()}</p>
      <div className="hero-figure hero-media">
        <Image className="hero-figure" src={PROFILE.character} alt="Illustrated portrait of Shaik Ashraf" width={542} height={1050} priority />
      </div>
      <div className="wrap hero-copy">
        <div>
          <p className="tag">{PROFILE.name} · {PROFILE.location}</p>
          <h1 className="h-display">Full Stack<br />Developer<em>.</em></h1>
          <p className="hero-specialty">Java, Spring Boot &amp; React · {PROFILE.experience}</p>
        </div>
        <div className="hero-actions">
          <button className="btn" type="button" onClick={() => scrollToId("work")}>Explore work</button>
          <a className="btn line" href={PROFILE.resume} download>Résumé ↓</a>
        </div>
      </div>
    </section>
  );
}
