"use client";

import { PROFILE } from "@/lib/data";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { scrollToId } from "@/lib/scroll";
import { useState } from "react";

function Hopping({ text }: { text: string }) {
  const reduced = usePrefersReducedMotion();
  return (
    <>
      {Array.from(text).map((char, index) => (
        <span
          key={`${char}-${index}`}
          className="hop"
          onMouseEnter={(event) => {
            if (reduced || char === " ") return;
            event.currentTarget.animate(
              [{ transform: "translateY(0)" }, { transform: "translateY(-14px)" }, { transform: "translateY(0)" }],
              { duration: 420, easing: "cubic-bezier(.16,1,.3,1)" },
            );
          }}
        >
          {char === " " ? "\u00a0" : char}
        </span>
      ))}
    </>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <section className="section contact" id="contact">
        <div className="wrap">
          <p className="tag">07 — Contact</p>
          <h2 className="h-display">
            <Hopping text="Let's build" />
            <br />
            <Hopping text="something together." />
          </h2>
          <p>
            <a className="mail" href={`mailto:${PROFILE.email}`}>
              {PROFILE.email}
            </a>{" "}
            <button className="copy" type="button" onClick={copy} aria-live="polite">
              {copied ? "Copied ✓" : "Copy"}
            </button>
          </p>
          <div className="contact-links">
            <a href={PROFILE.phoneHref}>{PROFILE.phone}</a>
            <a href={PROFILE.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <span>{PROFILE.location}</span>
          </div>
          <div className="badge-wrap">
            <div className="badge" aria-hidden="true">
              <span>say hello</span>
            </div>
          </div>
        </div>
      </section>
      <footer className="site">
        <span>© 2026 {PROFILE.name}</span>
        <button type="button" onClick={() => scrollToId("top")}>
          Back to top
        </button>
        <span>Built with Next.js</span>
      </footer>
    </>
  );
}
