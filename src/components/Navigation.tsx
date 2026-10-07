"use client";

import { NAV } from "@/lib/data";
import { scrollToId } from "@/lib/scroll";
import { useEffect, useRef, useState } from "react";

export function Navigation() {
  const [active, setActive] = useState<string>(NAV[0].id);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  const links = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const sections = NAV.map((item) => document.getElementById(item.id)).filter(
      (node): node is HTMLElement => Boolean(node),
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const index = NAV.findIndex((item) => item.id === active);
    const el = links.current[index];
    const parent = el?.parentElement;
    if (!el || !parent) return;
    const parentBox = parent.getBoundingClientRect();
    const box = el.getBoundingClientRect();
    setIndicator({ left: box.left - parentBox.left, width: box.width });
  }, [active, scrolled]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <>
      <div className="progress" style={{ width: `${progress * 100}%` }} />
      <header className="nav">
        <a
          className="brand"
          href="#top"
          onClick={(event) => {
            event.preventDefault();
            scrollToId("top");
          }}
        >
          <span className={`mark${scrolled ? " solid" : ""}`}>SA</span>
          <span className={`brand-name${scrolled ? " hide" : ""}`}>Shaik Ashraf</span>
        </a>
        <nav className={`nav-pill${scrolled ? " glass" : ""}`} aria-label="Primary">
          <span className="nav-indicator" style={{ left: indicator.left, width: indicator.width }} />
          {NAV.map((item, index) => (
            <button
              key={item.id}
              ref={(node) => {
                links.current[index] = node;
              }}
              className={`nav-link${active === item.id ? " active" : ""}`}
              onClick={() => go(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
        <button className="btn menu-btn" type="button" onClick={() => setOpen(true)}>
          Menu
        </button>
      </header>
      <div className={`menu-overlay${open ? " open" : ""}`} hidden={!open}>
        <button className="btn line" type="button" onClick={() => setOpen(false)} style={{ alignSelf: "flex-end" }}>
          Close
        </button>
        {NAV.map((item, index) => (
          <button key={item.id} className="menu-link" type="button" onClick={() => go(item.id)}>
            <small>0{index + 1}</small>
            {item.label}
          </button>
        ))}
      </div>
    </>
  );
}
